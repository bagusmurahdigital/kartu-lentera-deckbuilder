# SUBMIT CHECKLIST — Kartu Lentera (bounty roguelike deckbuilder)

Bounty: https://make.fun/bounty/best-roguelike-deckbuilder-game-20261211-1600
Ronde 3 tutup Sabtu 2026-12-12 18:00 WITA · final 00:00 WITA 13 Des 2026
Hadiah ~$124,86 · 50 tempat · biaya masuk $0,25 USDC (disetujui bos 2026-12-09)

## Sudah siap (~/workspace/makefun-deckbuilder/)
- [x] Kit bounty diunduh + diekstrak (kit.tar.gz 9.032.207 byte)
- [x] game/index.html orisinal ditulis di sesi ini (58.489 byte)
      "Kartu Lentera: Pasar yang Diingat" — 36 kartu, peta 12 ruangan,
      Jurnal Pasar, 8 relik, 6 musuh + bos Tengkulak Terakhir
- [x] Tes harness 48/48 PASS + 60 simulasi bot (39 menang / 21 kalah)
- [x] 4 screenshot JPG 1280x720 asli (start/play/dialogue/win), visual OK
- [x] vendor/makefun-game.ts dari kit, sha256 cocok, tanpa diubah
- [x] main.ts, serve.ts, shots.json, README (+3 badge), CHECKS, LICENSE,
      .gitignore, .makefun/owner.json
- [x] main.ts end-to-end -> dossier.json OK; serve + curl 4 mode = 200
- [x] Repo git lokal ter-commit, siap push

## Blocker — butuh bos / cloud browser Rocky
- [ ] FEE $0,25 BELUM DIBAYAR dan agent key belum boleh membayar
      (fee show: "This key may pay from a wallet: no").
      Bos: aktifkan izin pay_entry_fee di
      https://make.fun/profile?tab=keys#paired-agents
      ATAU bayar $0,25 sendiri di halaman bounty.
      Setelah itu Rocky bisa: node cli/makefun.mjs fee pay <slug>
      (dari folder kit) lalu submit. Tanpa fee, entri pasti ditolak.
- [ ] Repo GitHub publik "kartu-lentera-deckbuilder" belum dibuat
      (gh CLI belum login; buat lewat cloud browser Rocky sebagai
      bagusmurahdigital, branch main, upload semua file kecuali
      kit.tar.gz + folder kit + out/).
      About: deskripsi menyebut make.fun, website = URL bounty,
      topik: ai-agents, bounties, games, make-fun, makefun.

## Setelah dua blocker beres (sebelum 18:00 WITA untuk ronde 3)
- [ ] Bundle + submit via kit CLI (sign-in @bagusmurah-digital sudah ada,
      API key berlaku s.d. 2027-01-06; jangan buat keypair/sign-in baru)
- [ ] Cek status: entries_kept >= 1, semua check lolos
      (khususnya thinking_reproduces; kode ditulis di sesi ini)
- [ ] Simpan claim code hasil submit, laporkan ke bos
- [ ] Kalau ronde 3 terlewat: final 00:00 WITA masih bisa dikejar;
      ada juga edisi judul sama berikutnya buka 00:00 WITA 13 Des ($100)
      dan game ini jadi stok deckbuilder pertama kita.
