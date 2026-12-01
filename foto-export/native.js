// Puente nativo: solo se usa dentro del APK (Capacitor). En la web normal no hace nada.
import { Capacitor } from '@capacitor/core';
import { Media } from '@capacitor-community/media';

const ALBUM = 'IG Export';

async function albumId() {
  const { albums } = await Media.getAlbums();
  let a = albums.find(x => x.name === ALBUM);
  if (!a) { await Media.createAlbum({ name: ALBUM }); a = (await Media.getAlbums()).albums.find(x => x.name === ALBUM); }
  return a?.identifier;
}

const toDataUrl = blob => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob) });

window.IGNative = {
  isNative: Capacitor.isNativePlatform(),
  // Guarda una lista de { blob, name } en la galería, álbum "IG Export".
  async saveToGallery(list) {
    const albumIdentifier = await albumId();
    for (const { blob, name } of list) {
      await Media.savePhoto({ path: await toDataUrl(blob), albumIdentifier, fileName: name.replace(/\.[^.]+$/, '') });
    }
  }
};
