// Kartu Lentera: Pasar yang Diingat — roguelike deckbuilder pasar malam
// untuk bounty make.fun "Make the best roguelike deckbuilder game".
//
// Premis: setiap kartu yang kamu mainkan diingat pasar. Pedagang yang kamu
// bantu akan membalas (jasa naik, harga toko turun); yang kamu rugikan akan
// menagih (utang naik, harga naik, penagih makin sakit). Semua perbuatan
// tercatat di Jurnal Pasar yang selalu tampil di sisi layar.
//
// Isi game (folder game/, satu file statis offline, tanpa library):
//   - 36 kartu (14 serang / 10 bertahan / 12 trik pasar), energi 3 per
//     giliran, tangan 5 kartu, deck + tumpukan buang + kocok ulang.
//   - Musuh dengan niat (intent) yang selalu kelihatan: menyerang,
//     bertahan, menagih utang, mencuri, bunga, atau menguat.
//   - Peta 12 ruangan bercabang: lawan, elite, toko, istirahat, kejadian,
//     dan bos Tengkulak Terakhir di ujung. Pasar tutup setelah 12 ruangan.
//   - 8 relik lentera pasif, 6 jenis musuh, 4 kejadian pilihan, gelar
//     akhir berdasarkan selisih jasa dan utang.
//
// Cara main:
//   1. Klik MASUK PASAR, pilih gerbang di peta ruangan.
//   2. Di tempur, klik kartu (atau tekan 1-5) selama energi cukup;
//      baca niat musuh di atas kepalanya sebelum memutuskan.
//   3. Akhiri giliran (tombol / E / Spasi), musuh menjalankan niatnya.
//   4. Menang: pilih 1 dari 3 kartu hadiah. Elite memberi relik.
//   5. Toko: harga mengikuti ingatan pasar. Istirahat: pulih atau relik.
//   6. Tumbangkan Tengkulak Terakhir di ruangan ke-12 untuk menang.
//
// Program ini menyerahkan game itu: menyalin game/ dan screenshots/ ke
// /output lalu menulis /output/dossier.json memakai library make.fun yang
// di-vendor (vendor/makefun-game.ts, disalin dari kit tanpa diubah).
// Jalankan lokal: `node serve.ts` lalu buka http://localhost:8080.
// Di luar container grader: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json tertulis di ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: dossier tidak ditulis: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
