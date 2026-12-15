# Inaa Skincare

Website toko skincare statis menggunakan HTML, CSS, dan JavaScript vanilla. Siap dipublikasikan melalui GitHub Pages.

## Isi proyek
- `index.html` — halaman utama, katalog, kontak, keranjang, dan wishlist.
- `login.html` — contoh form login (belum memakai autentikasi backend).
- `404.html` — halaman tidak ditemukan.
- `css/style.css` — tampilan responsif.
- `js/products.js` — data katalog contoh.
- `js/app.js` — pencarian, filter, keranjang, wishlist, dan pemesanan WhatsApp.
- `js/auth.js` — validasi form demo.
- `assets/images/` — tempat menyimpan foto produk yang telah diverifikasi.

## Jalankan
Buka `index.html` di browser. Untuk pengalaman terbaik, gunakan ekstensi Live Server atau server statis lokal.

## Publikasikan ke GitHub Pages
1. Buat repository baru, misalnya `inaa-skincare`.
2. Upload seluruh isi folder ini ke root repository. `index.html` harus berada di root.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu deployment selesai. Alamat website akan muncul di halaman Pages.

## Informasi toko
- WhatsApp: 081256776788 (tautan menggunakan format internasional `6281256776788`).
- Instagram: [@inaaskincare](https://www.instagram.com/inaaskincare/).
- Alamat: Jl. Perintis Kemerdekaan.

## Mengubah produk dan menambahkan foto
Edit `js/products.js`. Data harga menggunakan angka Rupiah. Untuk menambahkan foto, simpan file gambar legal di `assets/images/`, lalu kembangkan kartu produk agar memakai path gambar tersebut. Saat ini kartu memakai ilustrasi teks, bukan foto kemasan, supaya tidak menampilkan gambar yang salah sebagai produk asli.

## Penting sebelum menerima pesanan
- Data produk, harga, dan stok di file ini adalah contoh; verifikasi semuanya sebelum dipakai.
- Form login hanya demo. Jangan meminta atau menyimpan password pelanggan di website statis.
- Keranjang dan wishlist disimpan di browser pelanggan menggunakan LocalStorage.
- Tombol pesan membuka WhatsApp dengan ringkasan pesanan; penjual tetap harus mengonfirmasi stok dan total.
- Website belum memiliki database, akun pelanggan sungguhan, manajemen stok, atau payment gateway.
- Pastikan alamat lengkap (kota/provinsi) dan informasi operasional toko ditambahkan sebelum publikasi jika diperlukan.
