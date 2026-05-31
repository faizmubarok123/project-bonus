# 🚀 Panduan Setup Lengkap Hafalan Tracker

Ikuti panduan step-by-step ini untuk setup aplikasi dari nol.

## ✅ Checklist Pre-requisite

- [ ] Node.js 16+ terinstall (`node -v` untuk check)
- [ ] npm atau yarn terinstall (`npm -v` atau `yarn -v`)
- [ ] Code editor (VS Code, WebStorm, dll)
- [ ] Terminal/Command Prompt

## 📋 Step-by-Step Setup

### Step 1: Persiapan Folder

```bash
# Buat folder baru untuk project
mkdir hafalan-tracker
cd hafalan-tracker
```

### Step 2: Copy Semua File

Copy semua file yang sudah dibuat ke folder `hafalan-tracker/`:
- `package.json`
- `index.html`
- `vite.config.js`
- `tailwind.config.js`
- `postcss.config.js`
- `.env.example`
- `README.md`

Struktur folder harus seperti ini:
```
hafalan-tracker/
├── src/
│   ├── components/
│   │   └── Toast.jsx
│   ├── App.jsx
│   └── main.jsx
├── public/
├── node_modules/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

### Step 3: Buat Folder Structure

```bash
# Buat folder src dan components
mkdir -p src/components

# Pindahkan file-file ke tempat yang sesuai
# App.jsx → src/App.jsx
# main.jsx → src/main.jsx
# Toast.jsx → src/components/Toast.jsx
# index.css → src/index.css
```

### Step 4: Install Dependencies

```bash
# Menggunakan npm
npm install

# Atau jika menggunakan yarn
yarn install
```

Dependencies yang akan diinstall:
- `react@^18.3.1`
- `react-dom@^18.3.1`
- `framer-motion@^10.16.4`
- `lucide-react@^0.263.1`
- `tailwindcss@^3.3.5`
- `vite@^5.0.0`
- Dan beberapa dev dependencies lainnya

Wait for installation complete (~2-5 minutes)

### Step 5: Setup Environment

```bash
# Copy env template
cp .env.example .env.local

# Edit .env.local jika diperlukan (optional untuk MVP)
```

### Step 6: Jalankan Development Server

```bash
npm run dev
```

Expected output:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### Step 7: Buka di Browser

Buka link di browser (biasanya auto-open):
```
http://localhost:5173
```

Anda seharusnya melihat aplikasi dengan:
- Background gradient purple-blue
- Header "📖 Hafalan Tracker"
- 4 stat cards (Total, Hari Ini, Streak, Lancar)
- Progress bar
- Tombol + untuk tambah hafalan

✅ Setup selesai!

## 🎮 Testing Aplikasi

### Test Fitur Dasar

1. **Tambah Hafalan**
   - Klik tombol + (plus) di kanan bawah
   - Isi form dengan:
     - Nama: "Al-Fatiha"
     - Ayat: "1-7"
     - Kualitas: "Lancar"
   - Klik "Simpan Hafalan 🎯"
   - Toast notification muncul ✅

2. **Lihat Data**
   - Hafalan baru muncul di list
   - Total meningkat di card atas ✅

3. **Hapus Hafalan**
   - Klik tombol X di entri
   - Confirm di popup
   - Data terhapus ✅

4. **Reload Page**
   - Tekan F5 atau Cmd+R
   - Data masih ada (localStorage) ✅

## 🔧 Troubleshooting

### Error: "Cannot find module 'react'"
**Solusi**:
```bash
rm -rf node_modules
npm install
```

### Error: "Port 5173 already in use"
**Solusi**:
```bash
# Gunakan port lain
npm run dev -- --port 3000
```

### Tailwind CSS tidak jalan
**Solusi**:
```bash
# Rebuild Tailwind
npm run build:css

# Atau restart dev server
npm run dev
```

### Component tidak reload dengan cepat
**Solusi**:
- Pastikan `vite.config.js` benar
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server

## 📦 Build untuk Production

Ketika siap untuk production:

```bash
# Build optimized
npm run build

# Output ada di folder 'dist'
```

Untuk test production build:
```bash
npm run preview
```

## 🚀 Deploy ke Internet

### Opsi 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Opsi 2: Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Opsi 3: GitHub Pages
```bash
# Edit vite.config.js tambahkan:
export default {
  base: '/hafalan-tracker/',
  // ...
}

npm run build
# Push ke GitHub dengan folder dist
```

## 📱 Test di Mobile

### Local Network
```bash
npm run dev

# Lihat di output, biasanya:
# ➜  Local:   http://localhost:5173/
# ➜  Network: http://YOUR_IP:5173/
```

Akses dari mobile yang sama network:
```
http://YOUR_IP:5173/
```

### Device Emulation
1. Buka DevTools (F12)
2. Klik Ctrl+Shift+M (atau ⌘+Shift+M di Mac)
3. Pilih device dari dropdown

## 🎨 Customization Tips

### Ubah Warna Utama
Edit `tailwind.config.js`:
```js
colors: {
  'purple': '#YOUR_COLOR',
}
```

### Ubah Font
Edit `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont');
```

### Ubah Layout
Edit `src/App.jsx` - semua component ada di satu file untuk mudah dimodifikasi

## 📚 Next Steps

Setelah setup berhasil:

1. **Explore Kode**: Pahami struktur App.jsx
2. **Modifikasi**: Tambahkan fitur sesuai kebutuhan
3. **Testing**: Test di berbagai browser dan device
4. **Optimization**: Optimize performance jika diperlukan
5. **Deploy**: Deploy ke internet

## 🤔 FAQ

**Q: Apakah perlu backend?**
A: Tidak untuk MVP. Data disimpan di localStorage. Backend bisa ditambah di v2.0.

**Q: Apakah bisa install di Windows?**
A: Ya, prosesnya sama. Gunakan Command Prompt atau PowerShell.

**Q: Bagaimana cara backup data?**
A: Buka DevTools > Application > LocalStorage > Copy semua data.

**Q: Bisa pakai npm create vite@latest juga?**
A: Ya, tapi setup ini sudah ready-to-use untuk hafalan tracker.

## 📞 Butuh Bantuan?

- 📖 Baca README.md untuk dokumentasi lengkap
- 🐛 Check console (F12) untuk error messages
- 💬 Ask di komunitas React/Vite
- 📧 Email untuk pertanyaan spesifik

---

**Happy Coding! 🎉 Semoga sukses dalam hafalan Anda!**