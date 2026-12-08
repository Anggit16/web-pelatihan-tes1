# Pedoman UI/UX dan Frontend Anti-Slop

> **Berlaku untuk:** semua pembuatan dan perubahan halaman, komponen React, stylesheet, layout, serta interaksi frontend Fresh Consultant. Baca dokumen ini sebelum mulai mengerjakan UI. Jika instruksi pengguna yang lebih baru secara eksplisit berbeda, ikuti instruksi pengguna untuk tugas tersebut.

Tujuan desain adalah menghasilkan tampilan korporat untuk layanan K3, pelatihan, dan sertifikasi: bersih, profesional, mudah dipindai, konsisten, responsif, dan dapat diakses. Setiap elemen visual harus membantu pengguna memahami informasi atau menyelesaikan tindakan.

## Design Tokens

Gunakan token berikut secara konsisten. Bila proyek sudah memiliki token atau sistem warna yang setara, sesuaikan implementasinya tanpa memperluas palet secara sembarang.

### Warna

| Peran | Token acuan | Penggunaan |
|---|---|---|
| Primary | `#15549A` | CTA utama, tautan penting, tab aktif, fokus, indikator progres |
| Primary hover / emphasis | `#1D63B8` | Hover CTA dan aksen biru yang memerlukan penekanan |
| Deep navy | `#06142E` atau `#081733` | Footer, panel konteks gelap, tabel atau area gelap terbatas |
| Background | `#FFFFFF` | Latar konten utama, form, dan kartu |
| Soft section background | `#F4F7FB` | Pemisah section yang lembut |
| Heading dan body | `#1E293B` | Teks utama |
| Muted text | `#64748B` | Metadata, keterangan, teks sekunder |
| Border | `#E2E8F0` | Garis pemisah dan batas input/kartu yang tipis |

- Jaga kontras teks dan kontrol agar terbaca. Jangan memakai warna muted untuk teks penting berukuran kecil tanpa memeriksa kontrasnya.
- Teks pada panel navy harus putih atau warna terang yang memiliki kontras kuat.
- Warna status tambahan hanya boleh digunakan bila memiliki makna antarmuka yang jelas; gunakan nada yang tenang dan konsisten.
- Jangan gunakan gradasi pelangi/neon, glow dekoratif, atau dark mode untuk seluruh area konten utama.

### Spasi, radius, dan elevasi

- Gunakan skala spasi berbasis kelipatan 4px/8px; jangan menambahkan angka acak tanpa alasan layout.
- Berikan ruang section yang lega, umumnya setara `py-16` sampai `py-20` pada desktop, lalu sesuaikan untuk layar kecil.
- Gunakan radius pil (`rounded-full`) untuk tombol dan badge; `rounded-xl` atau `rounded-2xl` untuk kartu, gambar, dan kontainer.
- Gunakan border tipis `#E2E8F0` dan elevasi sangat halus (`shadow-sm`) bila dibutuhkan. Hindari bayangan hitam pekat dan banyak lapisan shadow.
- Hindari garis batas kasar antar-section; gunakan perubahan latar putih dan soft slate atau pemisah tipis seperlunya.

## Typography Rules

- Gunakan sans-serif modern yang bersih dan mudah dibaca, seperti Plus Jakarta Sans atau Inter. Utamakan font yang sudah tersedia dalam proyek dan hindari menambah dependensi font tanpa kebutuhan.
- Buat hierarki ukuran yang konsisten: judul halaman paling menonjol, heading section jelas, lalu body dan metadata dengan ukuran lebih kecil namun tetap terbaca.
- Heading menggunakan bobot tegas (umumnya `700`), `letter-spacing: -0.02em` bila sesuai, dan kalimat lugas.
- Tulis dalam bahasa Indonesia formal-profesional yang relevan dengan pelatihan, K3, dan sertifikasi. Gunakan kapitalisasi normal, bukan huruf kapital penuh untuk paragraf atau heading panjang.
- Rata kiri untuk paragraf dan deskripsi. Hindari paragraf terlalu lebar; gunakan lebar baca yang nyaman.
- Metadata harus ringkas. Ikon metadata, jika digunakan, kecil, monokrom, konsisten, dan tidak menggantikan label yang diperlukan.
- Hindari slogan klise pemasaran dan klaim yang tidak diberikan oleh pengguna atau sumber konten proyek.

## Component Patterns

### Navbar

- Gunakan latar putih yang bersih; latar transparan hanya bila navbar berada di atas hero gelap dan kontras tetap terjaga.
- Susun navigasi secara horizontal dan jelas di desktop, rata tengah atau kiri sesuai struktur situs.
- Sediakan pencarian minimalis hanya jika memang ada fungsi pencarian.
- Tempatkan satu CTA utama berbentuk pil di sisi kanan, dengan label baku **Hubungi Kami** bila sesuai konteks halaman.
- Pada layar kecil, sediakan navigasi yang dapat dioperasikan dengan keyboard dan pembaca layar; jangan memaksakan seluruh menu desktop ke satu baris.

### Hero section

- Pilih satu pola yang paling sesuai dengan tujuan halaman:
  1. **Katalog:** foto industri full-bleed, overlay navy secukupnya untuk keterbacaan, dan teks putih rata kiri.
  2. **Detail:** layout dua kolom, judul dan badge informasi di kiri, foto profesional bertema keselamatan kerja di kanan dengan radius `rounded-2xl`.
- Gunakan foto yang relevan, berkualitas, dan tidak terasa seperti stok generik bila tersedia aset proyek yang lebih sesuai.
- Pastikan judul, ringkasan, dan CTA tetap terbaca di atas gambar serta pada layar kecil.
- Jangan menumpuk banyak badge, ornamen, atau CTA yang bersaing di hero.

### Cards katalog dan rekomendasi

- Gunakan permukaan putih, border tipis, radius `rounded-xl`, serta shadow yang sangat ringan bila dibutuhkan.
- Pada desktop, pola kartu dapat menempatkan thumbnail di sisi kiri dan judul, lokasi, serta tanggal di sisi kanan. Pada layar sempit, susun ulang menjadi satu kolom tanpa memotong konten.
- Badge pil biru pada gambar hanya untuk kategori atau status yang benar-benar membantu pemindaian.
- Buat seluruh area kartu interaktif hanya jika perilaku tautannya jelas; sediakan fokus keyboard yang tampak.
- Jaga tinggi gambar dan susunan informasi konsisten di antara kartu sejenis.

### Form dan multi-step wizard

- Gunakan kontainer dua panel bila konteksnya membantu: panel visual/konteks navy di kiri dan area form putih di kanan. Pada layar kecil, susun vertikal dengan form tetap mudah ditemukan.
- Tampilkan progres langkah dengan indikator horizontal biru atau hijau yang jelas, termasuk label atau nomor langkah yang dapat dipahami tanpa mengandalkan warna saja.
- Letakkan label tegas di atas setiap field; placeholder bukan pengganti label.
- Gunakan input dengan radius konsisten, jarak antarkontrol yang cukup, petunjuk validasi dekat dengan field, serta pesan error yang menjelaskan cara memperbaikinya.
- Letakkan aksi utama dan sekunder dengan urutan serta posisi yang konsisten; tombol aksi dapat rata kanan pada layar lebar dan memenuhi lebar yang wajar pada layar kecil.

### Halaman detail

- Gunakan layout dua kolom asimetris: konten utama di kiri dan sidebar pendaftaran di kanan.
- Konten utama dapat mencakup tab horizontal, deskripsi terstruktur, accordion modul, daftar poin/checklist, dan tabel jadwal dengan header navy.
- Pastikan tab dan accordion memiliki state aktif/fokus yang terlihat serta dapat dioperasikan dengan keyboard.
- Sidebar pendaftaran boleh sticky pada layar lebar jika tidak menutupi konten; nonaktifkan atau susun ulang perilaku sticky pada layar kecil.
- Tabel harus tetap terbaca pada perangkat sempit, misalnya dengan tata letak responsif atau area gulir yang terkontrol.

### Footer

- Gunakan deep navy (`#06142E`) dengan teks berkontras tinggi.
- Susun beberapa kolom secara teratur: identitas perusahaan dan alamat serta logo sertifikasi/akreditasi yang benar di kiri, tautan navigasi di tengah, dan telepon/email di kanan.
- Ikon kontak boleh berada dalam lingkaran biru jika membantu identifikasi; jaga ukuran dan gaya ikon konsisten.
- Pisahkan bar copyright dan tautan media sosial di area bawah dengan jarak yang cukup.
- Jangan membuat atau menampilkan logo, sertifikasi, akreditasi, alamat, kontak, maupun klaim perusahaan yang tidak tersedia atau belum diverifikasi dalam materi proyek.

### Tombol, tautan, ikon, dan status

- Gunakan primary blue untuk satu aksi utama per area. Aksi sekunder harus terlihat lebih ringan dan tidak bersaing.
- Setiap kontrol interaktif harus memiliki state default, hover, fokus keyboard, aktif, dan disabled yang jelas bila relevan.
- Gunakan ikon dari sistem yang sudah ada di proyek. Hindari mencampur banyak keluarga ikon atau emoji sebagai pengganti ikon antarmuka.
- Jangan gunakan warna sebagai satu-satunya pembeda status; tambahkan teks atau ikon yang bermakna.

## Layout Constraints

- Pertahankan grid, lebar konten, alignment, dan ritme vertikal yang konsisten di seluruh halaman.
- Gunakan whitespace untuk mengelompokkan informasi; hindari menjejalkan banyak kartu, badge, garis, dan panel ke satu viewport.
- Terapkan responsivitas mobile-first. Periksa navbar, hero, grid kartu, tabel, form, sidebar, dan footer pada lebar layar kecil maupun besar.
- Cegah overflow horizontal, teks terpotong, gambar terdistorsi, dan target sentuh yang terlalu kecil.
- Gunakan gambar yang relevan dengan layanan profesional/K3. Berikan ukuran/aspect ratio yang konsisten dan teks alternatif yang mendeskripsikan fungsi atau isi gambar; gunakan alt kosong untuk gambar dekoratif.
- Hormati struktur aplikasi React, route, komponen, dan stylesheet yang sudah ada. Hindari menambahkan markup atau CSS yang menduplikasi sistem desain proyek.
- Utamakan HTML semantik, urutan heading yang logis, label form yang terhubung, navigasi keyboard, dan indikator fokus yang terlihat.
- Hormati preferensi `prefers-reduced-motion`; informasi penting tidak boleh bergantung pada animasi.
- Jangan menambahkan elemen hanya untuk mengisi ruang. Setiap bagian harus menjawab kebutuhan pengguna atau tujuan halaman.

## Interaction and Motion

- Gunakan transisi mikro yang fungsional dan singkat, umumnya setara `duration-200 ease-out`, untuk hover/fokus atau perubahan state.
- Hover kartu dan tombol cukup berupa perubahan warna, border, atau elevasi yang lembut.
- Animasi tidak boleh menghalangi pembacaan, navigasi, atau penyelesaian form.
- Jangan gunakan bounce, parallax berlebihan, animasi masuk lambat, gerakan dekoratif berulang, atau efek yang memicu gangguan.

## Frontend Code Rules

- Ikuti bahasa, framework, konvensi penamaan, struktur direktori, dan sistem styling yang sudah digunakan proyek; jangan memperkenalkan framework atau pola baru tanpa kebutuhan.
- Gunakan komponen React yang sudah ada, React Router untuk navigasi, Tailwind untuk styling, Framer Motion untuk motion seperlunya, dan Lucide React untuk ikon.
- Kirim perubahan data melalui context yang ada; hindari manipulasi DOM langsung atau menyimpan state duplikat di luar pola project.
- Gunakan kembali komponen, token, dan utilitas yang tersedia sebelum membuat varian baru.
- Pisahkan konten, presentasi, dan perilaku sesuai pola codebase. Hindari komponen terlalu besar, selector CSS global yang tidak perlu, serta style inline berulang.
- Beri nama class, komponen, dan variabel berdasarkan fungsi yang jelas; hindari nama generik yang menyulitkan pemeliharaan.
- Jangan menambahkan placeholder konten, tautan mati, kontrol palsu, atau interaksi yang tidak berfungsi. Jika data belum tersedia, gunakan pola kosong yang disengaja dan informatif.
- Pertahankan kompatibilitas dengan struktur React dan pola komponen yang ada. Jangan memasukkan perubahan UI ke file yang tidak relevan.

## Forbidden Patterns

- Teks dummy seperti “Lorem ipsum”, “Elevate your business”, “Unlock potential”, atau slogan generik lain.
- Gradasi pelangi/neon, glow berlebihan, dark mode penuh pada konten utama, dan aksen warna tanpa fungsi.
- Ilustrasi abstrak 3D murahan, blob SVG acak, ornamen dekoratif yang tidak mendukung isi, border tebal warna-warni, serta shadow hitam pekat.
- Layout berantakan: alignment tidak konsisten, jarak acak, kolom sesak, terlalu banyak kartu/badge, atau beberapa CTA utama yang saling bersaing.
- Animasi bouncing, parallax berlebihan, efek masuk lambat, dan gerakan dekoratif yang tidak membantu interaksi.
- Teks rata tengah untuk paragraf panjang, tipografi dengan terlalu banyak keluarga/gaya, dan metadata yang lebih dominan daripada isi.
- Klaim pemasaran, angka, testimoni, logo sertifikasi, atau informasi perusahaan yang tidak didukung sumber proyek.
- Kontrol yang hanya tampak interaktif, tetapi tidak memiliki fungsi, state, label, atau dukungan keyboard yang sesuai.

## Pemeriksaan Sebelum Menyelesaikan UI

- Palet, tipografi, radius, spasi, dan gaya komponen konsisten dengan pedoman ini serta codebase.
- Halaman berfungsi pada ukuran layar kecil dan besar tanpa overflow atau konten hilang.
- Teks nyata dan relevan; tidak ada dummy, klaim tak terverifikasi, atau kontrol palsu.
- Kontras, semantik, label, alt text, keyboard, fokus, serta reduced motion telah dipertimbangkan.
- Tidak ada dekorasi atau animasi yang tidak membantu pengguna memahami informasi atau menyelesaikan tugas.
