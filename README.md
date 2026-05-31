# 📖 Hafalan Tracker

Aplikasi web modern untuk melacak, menghitung, dan mengevaluasi progres hafalan Al-Qur'an, hadits, atau materi pembelajaran lainnya dengan antarmuka yang intuitif dan memotivasi.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)

## ✨ Fitur Utama

### 📊 Dashboard yang Kaya
- **Total Hafalan**: Menampilkan jumlah total surah/materi yang sudah dihafal
- **Statistik Harian**: Jumlah hafalan baru hari ini
- **Streak Counter**: Hitung berapa hari berturut-turut Anda melakukan hafalan 🔥
- **Progress Lancar**: Persentase hafalan yang sudah dikuasai dengan baik
- **Progress Bar Animasi**: Visualisasi real-time dari progress Anda

### 📝 Pencatatan Harian
- Tambah hafalan baru dengan nama surah/materi dan range ayat
- Tandai kualitas hafalan (Lancar / Perlu Diulang)
- Timestamp otomatis untuk setiap entri
- Riwayat lengkap dengan tanggal

### 📈 Analitik & Visualisasi
- Progress minggu ini dengan breakdown detail
- Statistik lancar vs perlu diulang
- Grafik visual untuk motivasi
- Estimasi waktu selesai berdasarkan rata-rata

### 💾 Penyimpanan Data
- Data disimpan di localStorage (tidak perlu login)
- Akses offline-first
- Backup otomatis

## 🚀 Teknologi Stack

```
Frontend:
├── React 18.3.1          - UI Framework
├── Vite                  - Build tool & dev server
├── Tailwind CSS 3.3.5    - Styling
├── Framer Motion 10.16.4 - Animasi
└── Lucide React 0.263.1  - Icons

Development:
├── Node.js 16+
├── npm atau yarn
└── Modern Browser (Chrome, Firefox, Safari, Edge)
```

## 📦 Instalasi

### Prasyarat
- Node.js 16 atau lebih tinggi
- npm atau yarn

### Step-by-Step

1. **Clone repository atau extract files**
```bash
cd hafalan-tracker
```

2. **Install dependencies**
```bash
npm install
# atau
yarn install
```

3. **Copy environment variables**
```bash
cp .env.example .env.local
```

4. **Jalankan development server**
```bash
npm run dev
# atau
yarn dev
```

5. **Buka di browser**
```
http://localhost:5173
```

## 📋 Struktur Direktori

```
hafalan-tracker/
├── src/
│   ├── components/
│   │   └── Toast.jsx              # Notification toast component
│   ├── App.jsx                    # Main app component
│   └── main.jsx                   # Entry point
├── public/                        # Static assets
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
├── vite.config.js                 # Vite configuration
└── README.md                      # Dokumentasi ini
```

## 🎯 Cara Menggunakan

### 1. Dashboard
Ketika membuka aplikasi, Anda akan melihat dashboard dengan:
- Statistik ringkas (Total, Hari Ini, Streak, Lancar)
- Progress bar dengan persentase
- Daftar hafalan terbaru

### 2. Tambah Hafalan Baru
- Klik tombol **+ (plus)** di pojok kanan bawah
- Isi form dengan:
  - **Nama Surah/Materi**: Contoh "Al-Baqarah"
  - **Ayat/Range**: Contoh "1-50" atau "Hadits 1-10"
  - **Kualitas**: Pilih "Lancar" atau "Perlu Diulang"
- Klik **Simpan Hafalan 🎯**

### 3. Kelola Data
- **Hapus**: Klik tombol X di setiap entri
- **Lihat Statistik**: Cek progress bar dan chart secara real-time
- **Streak**: Lihat di card besar untuk motivasi 🔥

### 4. Tips & Trik
- Konsistensi adalah kunci! Setorkan hafalan setiap hari
- Lakukan murojaah (pengulangan) pada hafalan yang sudah lancar
- Pantau progress bar Anda untuk tetap termotivasi
- Tips harian akan membantu Anda di journey hafalan

## 🎨 Desain & UX

### Tema Visual
- **Color Scheme**: Purple gradient dengan dark mode untuk mata yang nyaman
- **Typography**: Poppins untuk body, Playfair Display untuk heading
- **Animasi**: Smooth transitions dengan Framer Motion
- **Responsive**: Fully responsive dari mobile hingga desktop

### Aksesibilitas
- ✅ ARIA labels pada elemen interaktif
- ✅ Kontras warna sesuai WCAG AA
- ✅ Keyboard navigation support
- ✅ Touch-friendly buttons dan inputs

## 💾 Data Storage

Data disimpan di **localStorage** dengan struktur:

```javascript
{
  id: timestamp,
  surah: "Al-Baqarah",
  ayat: "1-50",
  quality: "lancar",
  date: "2026-05-30T10:30:00.000Z"
}
```

### Clear Data
Untuk reset semua data:
```javascript
// Di browser console
localStorage.clear()
// Kemudian refresh halaman
```

## 🔧 Development

### Scripts Tersedia

```bash
# Development server dengan hot reload
npm run dev

# Build untuk production
npm run build

# Preview build production
npm preview

# Lint code (jika sudah setup ESLint)
npm run lint
```

### Customization

#### Mengubah Warna
Edit di `tailwind.config.js`:
```js
colors: {
  'purple': '#a855f7',  // Ubah warna utama
  'indigo': '#4f46e5',
}
```

#### Mengubah Font
Edit di `index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
```

#### Menambah Fitur Baru
1. Buat component baru di `src/components/`
2. Import dan gunakan di `App.jsx`
3. Update state management jika perlu

## 📱 Responsive Breakpoints

```
Mobile:     320px - 640px
Tablet:     640px - 1024px
Desktop:    1024px - 1280px
Large:      1280px+
```

## 🐛 Troubleshooting

### Masalah: Data hilang setelah refresh
**Solusi**: Pastikan localStorage tidak di-clear oleh browser. Cek privacy settings.

### Masalah: UI tidak muncul dengan benar
**Solusi**: 
- Clear cache browser (Ctrl+Shift+Delete)
- Pastikan Tailwind CSS terload dengan baik
- Check console untuk error messages

### Masalah: Animasi terasa lambat
**Solusi**: 
- Reduce GPU-intensive animations di settings
- Update browser ke versi terbaru
- Cek performa device

## 📊 Performance Tips

1. **Optimize Images**: Gunakan format WebP jika memungkinkan
2. **Lazy Load**: Implementasikan untuk component besar
3. **Code Split**: Split component untuk load yang lebih cepat
4. **Cache Strategy**: Gunakan service workers untuk offline support

## 🤝 Contributing

Kontribusi sangat diterima! Untuk berkontribusi:

1. Fork repository
2. Buat branch untuk fitur Anda (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 Lisensi

Project ini menggunakan lisensi MIT - lihat file `LICENSE` untuk detail.

## 🙏 Terima Kasih

- Terima kasih kepada React, Vite, Tailwind CSS, dan Framer Motion
- Inspirasi dari berbagai aplikasi learning dan productivity tools
- Support dari komunitas open source

## 📞 Kontak & Support

Untuk pertanyaan, saran, atau bug report:
- 📧 Email: your.email@example.com
- 🐙 GitHub Issues: [Create an issue](https://github.com/yourusername/hafalan-tracker/issues)
- 💬 Discord: [Join our community](https://discord.gg/yourserver)

## 🗺️ Roadmap v2.0

- [ ] Backend dengan authentication
- [ ] Cloud sync untuk multi-device
- [ ] Push notifications
- [ ] Leaderboard komunitas
- [ ] Recording & playback hafalan
- [ ] Jadwal murojaah otomatis
- [ ] Export PDF report
- [ ] Multi-bahasa support (AR, EN)
- [ ] Dark/Light mode toggle
- [ ] Social sharing features

## 🎓 Learning Resources

Jika Anda ingin belajar lebih lanjut:
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

---

**Made with 💜 by Hafalan Tracker Team**

⭐ Jika Anda menyukai project ini, jangan lupa untuk memberikan bintang!