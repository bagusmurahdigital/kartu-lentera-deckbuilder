# Kartu Lentera: Pasar yang Diingat

[![make.fun · best-roguelike-deckbuilder-game-20261211-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261211-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/bagusmurahdigital/kartu-lentera-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261211-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261211-1600/bagusmurahdigital/kartu-lentera-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261211-1600)

Roguelike deckbuilder pasar malam yang dimainkan offline di browser desktop. **Premis satu kalimat: setiap kartu yang kamu mainkan diingat pasar — pedagang yang kamu bantu akan membalas, yang kamu rugikan akan menagih.**

## Twist: Pasar yang Mengingat

Dua angka mengikuti seluruh perjalananmu: **🤝 Jasa** dan **🧾 Utang**. Kartu bertanda "diingat baik" (Sapa Pedagang, Traktir Kopi, Sedekah Subuh…) menaikkan jasa: harga toko turun sampai −30% dan peluang kartu epik di hadiah naik. Kartu bertanda "menambah utang" (Tawar Keras, Janji Manis, Tipu Timbangan, Hujan Koin…) memberi koin dan kerusakan besar sekarang, tapi utang membuat harga toko naik sampai +40% dan musuh penagih menghantam sebesar `4 + utang×2`. Setiap perbuatan — siapa dibantu, siapa dirugikan, tagihan, bunga — tertulis live di **📖 Jurnal Pasar** di sisi layar dan tidak bisa dihapus. Gelar akhirmu ditentukan selisih jasa dan utang, dari "Pedagang Terpercaya Pasar Malam" sampai "Pemenang yang Masih Ditagih".

## Isi Game (terhitung)

- **36 kartu**: 14 serang, 10 bertahan, 12 trik pasar; kelangkaan biasa/langka/epik. Energi 3 per giliran, tangan 5 kartu, deck + tumpukan buang + kocok ulang.
- **Peta 12 ruangan bercabang** (6 kolom): lawan, elite, toko, istirahat, kejadian, dan bos di ujung. Pasar tutup setelah 12 ruangan.
- **6 musuh + 1 bos**: Pencopet Pasar, Penagih Utang, Preman Gang, Pedagang Licik, Satpam Pasar, Rentenir Kecil, dan **Tengkulak Terakhir** (98 HP). Niat (intent) musuh **selalu kelihatan** di atas kepalanya: menyerang, bertahan, menagih, mencuri, bunga, menguat.
- **8 relik lentera** pasif, **4 kejadian** pilihan moral, toko dengan harga yang mengikuti ingatan pasar, warung istirahat (pulih 30% atau relik).
- Status Lemah/Rentan, bertahan (block), kartu habis pakai, suara WebAudio, keyboard 1–5 / E / Spasi / M.

## Cara Main

1. Buka `game/index.html` di browser (atau `node serve.ts`, lalu http://localhost:8080).
2. Klik **MASUK PASAR**, pilih gerbang di peta ruangan yang menyala.
3. Di tempur, baca niat musuh, lalu klik kartu (atau tekan 1–5) selama energi cukup. Akhiri giliran dengan tombol / E / Spasi.
4. Menang tempur: pilih 1 dari 3 kartu hadiah. Elite juga memberi relik.
5. Tumbangkan Tengkulak Terakhir di ruangan ke-12 sebelum lentera padam.

## Yang Terlihat di Screenshot

1. **1-start.jpg** — layar judul "KARTU LENTERA — Pasar yang Diingat" dengan premis dan hitungan isi (36 kartu, 12 ruangan, Jurnal Pasar, 8 relik).
2. **2-play.jpg** — tengah tempur melawan Penagih Utang: niat "Menagih utang: 10 kerusakan" di atas kepala, tangan 5 kartu, energi 2/3, deck 7 / buang 3, Jurnal Pasar di kanan.
3. **3-dialogue.jpg** — peta 12 ruangan bercabang dengan rute menyala menuju BOS, Jurnal Pasar mencatat siapa mengingat apa.
4. **4-win.jpg** — kemenangan: gelar "Pedagang Terpercaya Pasar Malam", statistik 12/12 ruangan, 8 musuh tumbang, jasa 11 / utang 2.

## Status Tes

Harness Node: **48/48 PASS, 0 FAIL** — cek statis (0 URL eksternal, 0 fetch, < 100 KiB), data (36 kartu unik, 6 musuh + bos, 8 relik), peta (12 simpul semua terjangkau), harga mengikuti jasa/utang, alur tempur (tangan, energi, intent, reshuffle, memori kartu, tagihan), dan **60 simulasi bot main penuh**: 39 menang / 21 kalah, semua run berakhir. Screenshot 4/4 JPG 1280×720 dari Chromium headless, diverifikasi visual.

## Status Bounty

Entri untuk bounty make.fun **"Make the best roguelike deckbuilder game"** (https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600): hadiah ~$124,86, 50 tempat dibayar, biaya masuk $0,25 USDC sekali per akun. Ronde 3 tutup Sabtu 2026-12-12 18:00 WITA, final 00:00 WITA 13 Desember.
