# Portofolio Karier — Human Resource & General Affair

Website portofolio statis (HTML, CSS, JavaScript) dengan dua bahasa (Indonesia / English).

## Struktur folder

```
index.html          → kerangka halaman
css/style.css       → tampilan (warna, layout, responsif)
js/data.js          → ISI WEBSITE (edit file ini)
js/main.js          → logika tampilan (tidak perlu diubah)
assets/img/         → foto profil
assets/CV.pdf       → taruh CV Anda di sini (nama file harus CV.pdf)
```

## Cara mengganti isi

1. Buka `js/data.js`.
2. Ganti nama, email, LinkedIn, pengalaman, proyek, pendidikan, dan sertifikasi.
3. Setiap teks punya versi `id` (Indonesia) dan `en` (English).
4. Untuk mengganti foto, timpa `assets/img/profile.jpg` dengan foto baru (nama file sama).
5. Taruh CV Anda sebagai `assets/CV.pdf`.

## Melihat di komputer

Buka `index.html` langsung di browser (klik dua kali), atau jalankan:

```
npx serve .
```

## Deploy: GitHub (private) + Vercel (gratis)

1. Buat repo **private** baru di https://github.com/new (misalnya `portfolio`), tanpa README.
2. Di folder ini, jalankan:
   ```
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/portfolio.git
   git push -u origin main
   ```
3. Masuk ke https://vercel.com → **Add New… → Project** → pilih repo `portfolio` → **Deploy**.
   - Framework Preset: **Other** (tidak perlu build command).
4. Website online di `https://portfolio-xxxx.vercel.app`. Setiap `git push` berikutnya otomatis memperbarui website.

© Hans Juliandi Joan. All rights reserved.
