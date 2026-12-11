package app.igexport.fotos;

import android.app.Activity;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.database.Cursor;
import android.media.MediaCodecInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.provider.OpenableColumns;

import androidx.activity.result.ActivityResult;
import androidx.media3.common.Effect;
import androidx.media3.common.MediaItem;
import androidx.media3.common.MimeTypes;
import androidx.media3.effect.Presentation;
import androidx.media3.transformer.AudioEncoderSettings;
import androidx.media3.transformer.Composition;
import androidx.media3.transformer.DefaultEncoderFactory;
import androidx.media3.transformer.EditedMediaItem;
import androidx.media3.transformer.EditedMediaItemSequence;
import androidx.media3.transformer.Effects;
import androidx.media3.transformer.ExportException;
import androidx.media3.transformer.ExportResult;
import androidx.media3.transformer.ProgressHolder;
import androidx.media3.transformer.Transformer;
import androidx.media3.transformer.VideoEncoderSettings;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Convierte videos al formato de Instagram (Reels/Historias):
 * 1080x1920 (9:16), H.264 High, AAC, 30 fps, ~8 Mbps, color SDR (HDR -> SDR).
 * Los guarda en Movies/IG Export.
 */
@CapacitorPlugin(name = "VideoConvert")
public class VideoConvertPlugin extends Plugin {
    private static final int OUT_W = 1080, OUT_H = 1920;

    private final Handler main = new Handler(Looper.getMainLooper());
    private final ProgressHolder holder = new ProgressHolder();

    private PluginCall pending;
    private final List<Uri> queue = new ArrayList<>();
    private boolean cover;
    private int index;
    private Transformer current;
    private File currentOut;
    private String currentName;
    private final JSArray saved = new JSArray();
    private final JSArray failed = new JSArray();

    @PluginMethod
    public void convert(PluginCall call) {
        if (pending != null) {
            call.reject("Ya hay una conversión en curso");
            return;
        }
        cover = !"fit".equals(call.getString("mode", "cover"));
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("video/*");
        intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
        startActivityForResult(call, intent, "onPicked");
    }

    @ActivityCallback
    private void onPicked(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || data == null) {
            JSObject r = new JSObject();
            r.put("cancelled", true);
            call.resolve(r);
            return;
        }
        queue.clear();
        ClipData clip = data.getClipData();
        if (clip != null) {
            for (int i = 0; i < clip.getItemCount(); i++) queue.add(clip.getItemAt(i).getUri());
        } else if (data.getData() != null) {
            queue.add(data.getData());
        }
        if (queue.isEmpty()) {
            call.reject("No se eligió ningún video");
            return;
        }
        call.setKeepAlive(true);
        pending = call;
        index = 0;
        clearArray(saved);
        clearArray(failed);
        processNext();
    }

    private static void clearArray(JSArray a) {
        while (a.length() > 0) a.remove(a.length() - 1);
    }

    private void processNext() {
        if (index >= queue.size()) {
            finish();
            return;
        }
        Uri uri = queue.get(index);
        currentName = displayName(uri);
        String base = currentName.replaceAll("\\.[^.]+$", "");
        File dir = new File(getContext().getCacheDir(), "igexport");
        dir.mkdirs();
        currentOut = new File(dir, base + "_ig.mp4");
        if (currentOut.exists()) currentOut.delete();

        try {
            Presentation presentation = Presentation.createForWidthAndHeight(
                OUT_W, OUT_H, cover ? Presentation.LAYOUT_SCALE_TO_FIT_WITH_CROP : Presentation.LAYOUT_SCALE_TO_FIT);
            List<Effect> videoEffects = Collections.<Effect>singletonList(presentation);
            EditedMediaItem item = new EditedMediaItem.Builder(MediaItem.fromUri(uri))
                .setFrameRate(30)
                .setEffects(new Effects(Collections.emptyList(), videoEffects))
                .build();

            VideoEncoderSettings video = new VideoEncoderSettings.Builder()
                .setBitrate(8_000_000)
                .setEncodingProfileLevel(
                    MediaCodecInfo.CodecProfileLevel.AVCProfileHigh,
                    MediaCodecInfo.CodecProfileLevel.AVCLevel41)
                .build();
            AudioEncoderSettings audio = new AudioEncoderSettings.Builder().setBitrate(128_000).build();

            Transformer transformer = new Transformer.Builder(getContext())
                .setVideoMimeType(MimeTypes.VIDEO_H264)
                .setAudioMimeType(MimeTypes.AUDIO_AAC)
                .setEncoderFactory(new DefaultEncoderFactory.Builder(getContext())
                    .setRequestedVideoEncoderSettings(video)
                    .setRequestedAudioEncoderSettings(audio)
                    .build())
                .addListener(new Transformer.Listener() {
                    @Override
                    public void onCompleted(Composition composition, ExportResult exportResult) {
                        current = null;
                        onItemDone(null);
                    }

                    @Override
                    public void onError(Composition composition, ExportResult exportResult, ExportException e) {
                        current = null;
                        onItemDone(e.getMessage() != null ? e.getMessage() : "Error de conversión");
                    }
                })
                .build();

            Composition composition = new Composition.Builder(new EditedMediaItemSequence.Builder(item).build())
                .setHdrMode(Composition.HDR_MODE_TONE_MAP_HDR_TO_SDR_USING_OPEN_GL)
                .build();

            current = transformer;
            transformer.start(composition, currentOut.getAbsolutePath());
            notifyProgress(0);
            main.postDelayed(poll, 400);
        } catch (Exception e) {
            current = null;
            onItemDone(e.getMessage() != null ? e.getMessage() : e.toString());
        }
    }

    private final Runnable poll = new Runnable() {
        @Override
        public void run() {
            Transformer t = current;
            if (t == null) return;
            if (t.getProgress(holder) == Transformer.PROGRESS_STATE_AVAILABLE) notifyProgress(holder.progress);
            main.postDelayed(this, 400);
        }
    };

    private void notifyProgress(int percent) {
        JSObject o = new JSObject();
        o.put("index", index + 1);
        o.put("total", queue.size());
        o.put("percent", percent);
        o.put("name", currentName);
        notifyListeners("progress", o);
    }

    private void onItemDone(String error) {
        if (error == null) {
            try {
                saveToGallery(currentOut, currentOut.getName());
                saved.put(currentOut.getName());
            } catch (Exception e) {
                error = "No se pudo guardar: " + e.getMessage();
            }
        }
        if (error != null) {
            JSObject f = new JSObject();
            f.put("name", currentName);
            f.put("error", error);
            failed.put(f);
        }
        if (currentOut != null) currentOut.delete();
        index++;
        processNext();
    }

    private void finish() {
        PluginCall call = pending;
        pending = null;
        if (call == null) return;
        JSObject r = new JSObject();
        r.put("saved", saved);
        r.put("failed", failed);
        call.resolve(r);
        getBridge().releaseCall(call);
    }

    private String displayName(Uri uri) {
        try (Cursor c = getContext().getContentResolver().query(uri, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (c != null && c.moveToFirst()) {
                String n = c.getString(0);
                if (n != null && !n.isEmpty()) return n;
            }
        } catch (Exception ignored) { }
        return "video_" + System.currentTimeMillis() + ".mp4";
    }

    private void saveToGallery(File file, String name) throws Exception {
        ContentResolver resolver = getContext().getContentResolver();
        if (Build.VERSION.SDK_INT >= 29) {
            ContentValues v = new ContentValues();
            v.put(MediaStore.Video.Media.DISPLAY_NAME, name);
            v.put(MediaStore.Video.Media.MIME_TYPE, "video/mp4");
            v.put(MediaStore.Video.Media.RELATIVE_PATH, Environment.DIRECTORY_MOVIES + "/IG Export");
            v.put(MediaStore.Video.Media.IS_PENDING, 1);
            Uri uri = resolver.insert(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, v);
            if (uri == null) throw new Exception("MediaStore no creó el archivo");
            try (InputStream in = new FileInputStream(file); OutputStream out = resolver.openOutputStream(uri)) {
                copy(in, out);
            }
            v.clear();
            v.put(MediaStore.Video.Media.IS_PENDING, 0);
            resolver.update(uri, v, null, null);
        } else {
            File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_MOVIES), "IG Export");
            if (!dir.exists() && !dir.mkdirs()) throw new Exception("Android 8/9 necesita permiso de almacenamiento");
            File dest = new File(dir, name);
            try (InputStream in = new FileInputStream(file); OutputStream out = new FileOutputStream(dest)) {
                copy(in, out);
            }
            android.media.MediaScannerConnection.scanFile(getContext(), new String[]{dest.getAbsolutePath()}, new String[]{"video/mp4"}, null);
        }
    }

    private static void copy(InputStream in, OutputStream out) throws Exception {
        byte[] buf = new byte[1 << 16];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
    }
}
