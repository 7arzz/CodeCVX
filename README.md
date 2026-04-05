# ✨ CodeCVX — Portfolio & CV Developer Premium

Portfolio developer **premium dengan Mode Terang & Gelap** yang dibangun menggunakan React 19 dan Vite 8. Dilengkapi fitur CV profesional, riwayat pendidikan, animasi halus, dan arsitektur berbasis data — cukup edit satu file untuk menjadikannya profil profesional milikmu.

---

## 🚀 Mulai Cepat

### Prasyarat

- [Node.js](https://nodejs.org/) **v18+**
- npm (sudah termasuk bersama Node.js)

### Instalasi

```bash
# 1. Clone atau download proyek ini

# 2. Install dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

Buka URL yang muncul di terminal (biasanya `http://localhost:5173`) untuk melihat portfolio kamu secara langsung.

---

## 🎨 Menjadiannya Milikmu

> **Kamu hanya perlu mengedit SATU file** untuk mempersonalisasi seluruh isi CV/Portfolio.

### Langkah 1 — Edit Data Kamu

Buka **`src/data/cvData.js`** dan ganti nilainya dengan data milikmu:

```js
const cvData = {
  name: "Nama Kamu",
  role: "Frontend Developer",
  tagline: "Kalimat singkat yang menarik perhatian.",
  summary: "Ringkasan profesional tentang keahlian dan pengalamanmu.",
  
  // Kontak & Media Sosial
  contact: {
    email: "kontak@email.com",
    location: "Jakarta, Indonesia",
    linkedin: "linkedin.com/in/kamu",
    github: "github.com/kamu",
  },

  social: [
    { label: "GitHub", url: "https://github.com/kamu", icon: "gh" },
    { label: "LinkedIn", url: "https://linkedin.com/in/kamu", icon: "li" },
  ],

  // Keahlian (Bisa ditambah/dikurangi)
  skills: [
    { category: "Frontend Stack", items: ["React", "TypeScript", "Tailwind"] },
    { category: "Backend", items: ["Node.js", "PostgreSQL"] },
  ],

  // Pengalaman Kerja
  experience: [
    {
      role: "Jabatan",
      company: "Nama Perusahaan",
      period: "Jan 2024 – Sekarang",
      desc: "Deskripsi pencapaian dan tanggung jawabmu.",
    },
  ],

  // Pendidikan & Sertifikasi
  education: [
    {
      degree: "S1 Teknik Informatika",
      school: "Universitas Indonesia",
      period: "2021 – 2025",
      desc: "Fokus pada Software Engineering.",
    },
  ],

  // Proyek Unggulan
  projects: [
    {
      title: "Nama Proyek",
      desc: "Deskripsi singkat aplikasi.",
      tags: ["React", "Vite"],
      url: "#",
    },
  ],
};
```

### Langkah 2 — Ganti Foto Profil

Ganti file foto kamu di **`src/assets/avatar.jpg`**. Gunakan foto profesional dengan aspek rasio 1:1 (kotak) untuk hasil terbaik.

### Langkah 3 — Setup Download CV (PDF)

1. Letakkan file PDF CV kamu di folder `public/`.
2. Buka `src/components/Hero.jsx`.
3. Ganti fungsi `onClick` pada tombol "Download CV" dengan tautan ke file PDF tersebut:
   ```jsx
   <a href="/cv-kamu.pdf" download className="btn btn-outline">Download CV</a>
   ```

---

## 📁 Struktur Proyek

```
CodeCVX/
├── index.html              # HTML utama dengan SEO meta tags
├── src/
│   ├── index.css            # 🎨 Sistem desain (Light/Dark variables)
│   ├── App.css              # 🧩 Layout & Gaya komponen
│   ├── data/
│   │   └── cvData.js        # 📝 SEMUA isi konten ada di sini
│   ├── components/
│   │   ├── Navbar.jsx       # Navigasi dengan Theme Toggle
│   │   ├── ThemeToggle.jsx  # Switch Mode Terang/Gelap
│   │   ├── Hero.jsx         # Header dengan Summary & CTA
│   │   ├── Education.jsx    # Bagian Riwayat Pendidikan
│   │   ├── Experience.jsx   # Bagian Pengalaman Kerja
│   │   └── ...              # Komponen lainnya
│   └── pages/
│       └── Home.jsx         # Komponen penyusun halaman utama
```

---

## 🛠️ Perintah yang Tersedia

| Perintah          | Deskripsi                                       |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Jalankan server lokal (Development)             |
| `npm run build`   | Build untuk produksi (Output di folder `dist/`) |
| `npm run preview` | Cek hasil build produksi secara lokal           |

---

## 🎯 Fitur Unggulan

- 🌓 **Mode Terang & Gelap** — UI premium yang nyaman di mata kapan saja.
- 🎓 **Academic Tracking** — Bagian pendidikan khusus untuk menonjolkan kualifikasi Anda.
- 📄 **Professional Summary** — Menampilkan jati diri profesional Anda di bagian awal.
- ⚡ **Kilat & Modern** — Dibangun dengan React 19 + Vite 8 terbaru.
- 📱 **Fully Responsive** — Terlihat cantik di HP maupun Desktop.
- 🔍 **SEO & Accessibility** — Struktur kode bersih dan ramah mesin pencari.
- ✨ **Gelas & Cahaya** — Efek Glassmorphism dan orb animasi yang elegan.

- 🎨 **Mudah Dikustomisasi** — Edit satu file data + theming via variabel CSS.
- 🧩 **Modular** — Setiap bagian adalah komponen mandiri.

---

<p align="center">
  Dibuat dengan ♥ menggunakan <strong>React</strong> & <strong>Vite</strong>
</p>
