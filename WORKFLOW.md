# Workflow Kolaborasi AI

## Peran
- **Lu / Project Owner:** menentukan kebutuhan, menyetujui rencana, menjalankan tes, dan mengambil keputusan.
- **Claude / Architect + Reviewer:** memperjelas requirement, merancang pendekatan, mengidentifikasi risiko, dan mereview diff secara independen.
- **DeepSeek / Implementer:** mengerjakan perubahan kode berdasarkan rencana yang disetujui.

Peran ini fleksibel. Nilai hasil aktual, bukan merek model.

## Siklus fitur
1. Jelaskan masalah dan hasil yang diinginkan.
2. Berikan struktur proyek dan file terkait agar AI memahami konteks.
3. Minta Claude membuat rencana, acceptance criteria, daftar file, edge cases, dan test plan.
4. Periksa dan setujui rencana.
5. Berikan rencana ke DeepSeek untuk implementasi kecil dan terarah.
6. Jalankan tes yang relevan. Jangan klaim tes lulus jika belum dijalankan.
7. Kirim diff dan hasil tes ke Claude untuk independent review.
8. Validasi temuan Claude. Minta DeepSeek memperbaiki temuan yang benar.
9. Periksa `git diff`, lalu commit jika aman.

## Aturan
- Satu AI menjadi implementer utama untuk satu perubahan. Jangan biarkan dua AI mengedit file yang sama bersamaan.
- Reviewer harus melihat diff dan kode terkait, bukan hanya ringkasan.
- Jangan mengirim seluruh repo jika struktur, diff, dan file terkait sudah cukup.
- Gunakan data dummy. Jangan kirim kredensial, `.env`, token, private key, atau data pribadi.
- Buat commit/branch checkpoint sebelum perubahan besar atau berisiko.
- Untuk autentikasi, permission, database, pembayaran, dan penghapusan data, lakukan review ekstra.
- Jangan menerima semua saran AI secara otomatis. Minta bukti dan reproduksi.

## Definition of Done
- Sesuai acceptance criteria.
- Tes relevan ditambahkan/diperbarui dan benar-benar dijalankan, atau keterbatasannya dijelaskan.
- Diff diperiksa, tidak ada secret atau perubahan tak terkait.
- Dokumentasi diperbarui bila perlu.
- Lu memahami perubahan utama.

## Format laporan implementasi
1. Ringkasan perubahan.
2. File dibuat/diubah.
3. Logika dan keputusan penting.
4. Perintah tes yang dijalankan dan hasil aktual.
5. Risiko dan pekerjaan tersisa.
