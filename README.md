# Portfolio — Pradipta Pramatya Panhar

Halaman portfolio statis (HTML + CSS + JS biasa, tanpa build). Buka `index.html` langsung di browser untuk melihat hasilnya. Beberapa gambar yang dimuat lewat JS lebih aman dicek lewat server lokal: `python -m http.server 8765` di folder ini, lalu buka http://127.0.0.1:8765.

## Struktur

```
portfolio/
├── index.html      Kerangka halaman: nav, hero, semua section, footer, lightbox, command palette
├── css/style.css   Semua styling (warna, font, layout, mode gelap, responsive, animasi)
├── js/main.js      Data (bagian atas) + render & interaksi (bagian bawah)
└── img/
    ├── profile.jpg Foto profil (nav + kartu About)
    ├── doc/        Foto dokumentasi untuk galeri "In the field" & hero
    └── *.jpg       Gambar sertifikat
```

## Yang paling sering diubah (semua di bagian atas `js/main.js`)

| Mau ubah | Array | Catatan |
|---|---|---|
| Pengalaman | `experience` | `now:1` = masih berjalan, `stat` = angka besar opsional |
| Project | `projects` | `feat:1` = kartu besar; `cat` = web / data / game |
| Foto dokumentasi | `gallery` | `src`, `t` judul, `s` keterangan, `size`: `"tall"`, `"wide"` atau `""` |
| Sertifikat | `certs` | `short` = nama singkat untuk chip filter issuer; HackerRank otomatis dapat link verifikasi dari `id` |
| Badge Google Dev | `badges` | `d` tanggal `YYYY-MM-DD`, `c` warna, `i` ikon dari `ICON` |
| Skill | `skills` | |
| Minat (focus lens) | `focus` | kunci `k` dipakai di `tags` item lain |
| Pendidikan | `education` | |
| Tulisan berjalan di bawah hero | `marquee` | |

Kode `tags` dipakai untuk focus lens: `sec` Cybersecurity, `net` Networking, `ai` AI & Data, `cloud` Cloud, `dev` Software & Databases, `med` Medical Technology.

Semua yang ditambahkan ke array otomatis ikut muncul di pencarian **Ctrl K** dan di perintah terminal.

## Fitur interaktif

- **Ctrl K** (atau `/`): command palette untuk lompat ke section, project, sertifikat, badge, atau foto.
- **Terminal** di About: perintah `help`, `whoami`, `projects`, `certs`, `focus sec`, `goto skills`, `contact`, `clear`. Perintah ada di objek `CMD` di `js/main.js`.
- **Focus lens**: klik kartu minat untuk menyorot item terkait di seluruh halaman.
- **Hero**: kartu melayang bergerak mengikuti kursor (diatur lewat `data-depth` di `index.html`).
- Filter project, filter issuer + pencarian sertifikat, urutan badge, lightbox foto/sertifikat, progress bar, dan tombol kembali ke atas.
- Semua animasi otomatis mati kalau pengunjung mengaktifkan "reduce motion".

## Menambah foto / gambar

- Foto dokumentasi: simpan di `img/doc/` (lebar ±1200px cukup), lalu tambahkan ke `gallery`. Tutupi dulu info pribadi (tanggal lahir, nomor, dll.) sebelum dipasang.
- Sertifikat: simpan di `img/`, lalu arahkan `img:` di `certs` ke file itu.
- Foto di hero dan kartu melayangnya ditulis langsung di `index.html` (bagian `.stage`).
