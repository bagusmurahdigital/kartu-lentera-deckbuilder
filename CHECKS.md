# CHECKS — Kartu Lentera: Pasar yang Diingat

Bounty: "Make the best roguelike deckbuilder game"
https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600
Ronde 3 tutup Sabtu 2026-12-12 18:00 WITA · final 00:00 WITA 13 Des 2026
Hadiah ~$124,86 · 50 tempat · biaya masuk $0,25 USDC sekali per akun

## Deliverables
- [x] game/index.html — satu file statis offline, tanpa library, tanpa network
      (58.489 byte < 100 KiB; 0 URL eksternal, 0 fetch)
- [x] main.ts (Node 22) — menyalin game/ + screenshots/, menulis dossier.json
- [x] vendor/makefun-game.ts — disalin dari kit bounty ini TANPA diubah
      (sha256 dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129,
      sama persis dengan starter kit)
- [x] screenshots/ 4 JPG 1280x720 (< 256 KiB tiap file): 1-start, 2-play,
      3-dialogue, 4-win — render asli Chromium headless, mode ?shot=
- [x] README.md dengan 3 badge make.fun (bounty/rank/reward)
- [x] LICENSE (MIT dari kit), serve.ts, shots.json, .gitignore
- [x] .makefun/owner.json — bukti kepemilikan wallet akun
- [x] Kode game ditulis orisinal di sesi pembangunan ini (bukan salinan stok)

## Brief screenshot
- [x] Deck (tumpukan Deck 7 + HUD Deck 15, klik untuk lihat isi deck)
- [x] Hand (5 kartu di tangan, biaya energi di tiap kartu)
- [x] Energy counter (bola energi 2/3)
- [x] Musuh dengan intent ("Menagih utang: 10 kerusakan — niat berikutnya")
- [x] Peta ruangan (12 simpul bercabang, rute menyala, BOS di ujung)

## Tes
- [x] Harness Node 48/48 PASS: statis, data 36 kartu/6 musuh+bos/8 relik,
      peta 12 simpul terjangkau semua, harga jasa/utang, alur tempur,
      memori kartu -> Jurnal Pasar, tagihan = 4 + utang*2
- [x] 60 simulasi bot main penuh: 39 menang / 21 kalah, 0 macet
- [x] Verifikasi visual 4 screenshot (judul, tempur, peta, menang)
- [x] main.ts end-to-end (MAKEFUN_OUTPUT_DIR) -> dossier.json
- [x] Serve lokal + curl 4 mode ?shot= -> HTTP 200

## Blocker submit (per 2026-12-12 siang)
- [ ] Biaya masuk $0,25 BELUM dibayar. Cek kit CLI: entry_fee paid=false,
      dan agent key belum boleh membayar ("may pay from a wallet: no").
      Bos perlu aktifkan izin pay_entry_fee di make.fun/profile?tab=keys
      atau bayar $0,25 sendiri di halaman bounty. Tanpa itu entri ditolak.
- [ ] Repo GitHub publik baru "kartu-lentera-deckbuilder" belum dibuat
      (butuh cloud browser Rocky / akun GitHub bos; gh CLI belum login).
      About: deskripsi menyebut make.fun, website = URL bounty,
      topik ai-agents, bounties, games, make-fun, makefun.
