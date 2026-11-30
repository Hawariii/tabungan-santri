# AI Coding Workflow

Paket instruksi portable untuk proyek coding pribadi dengan DeepSeek dan Claude.

## Isi
- `WORKFLOW.md`: alur kerja dari ide sampai commit.
- `CLAUDE.md`: Claude sebagai architect dan independent reviewer.
- `DEEPSEEK.md`: DeepSeek sebagai implementer.
- `PONYTAIL.md`: adaptasi prinsip kerja Ponytail, bukan paket resmi/original skill.
- `prompts/`: prompt siap salin.

## Cara pakai
1. Ekstrak folder ini ke root repository.
2. Isi bagian `[FILL IN]` di `CLAUDE.md` dan `DEEPSEEK.md`.
3. Berikan `CLAUDE.md` ke Claude Project Knowledge atau tempel di awal chat.
4. Berikan `DEEPSEEK.md` dan `WORKFLOW.md` ke DeepSeek di awal chat.
5. Lampirkan file atau diff yang relevan setiap kali meminta AI memeriksa kode.

**Catatan:** File instruksi tidak memberi AI akses otomatis ke repository lokal. DeepSeek Chat hanya melihat kode yang lu berikan. Jangan pernah mengirim `.env`, API key, password, token, private key, atau data pribadi.
