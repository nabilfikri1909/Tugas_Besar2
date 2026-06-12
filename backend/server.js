const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Database Sementara Wisata Alam Bali (Sudah Diperbanyak)
let destinasiBali = [
  // --- KATEGORI PANTAI ---
  { id: 1, nama: "Pantai Kelingking", kategori: "Pantai", lokasi: "Nusa Penida", deskripsi: "Tebing batu karang ikonik yang menyerupai bentuk T-Rex dengan pasir putih halus di bawahnya.", gambar: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80", likes: 320, reviews: ["Pemandangannya magis banget!"] },
  { id: 2, nama: "Pantai Melasti", kategori: "Pantai", lokasi: "Ungasan", deskripsi: "Pantai eksotis dengan akses jalan membelah tebing kapur putih yang menjulang tinggi.", gambar: "/pantai-melasti.jpg", likes: 215, reviews: [] },
  { id: 3, nama: "Pantai Pandawa", kategori: "Pantai", lokasi: "Kuta Selatan", deskripsi: "Dikenal sebagai 'Secret Beach' yang diapit oleh tebing berukir patung pewayangan Pandawa Lima.", gambar: "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=800&q=80", likes: 450, reviews: ["Bagus banget buat foto-foto."] },

  // --- KATEGORI GUNUNG ---
  { id: 4, nama: "Gunung Batur", kategori: "Gunung", lokasi: "Kintamani", deskripsi: "Gunung berapi aktif yang menawarkan pemandangan matahari terbit (sunrise) terbaik di Bali.", gambar: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=80", likes: 245, reviews: ["Mendaki subuh-subuh dingin banget, tapi worth it!"] },
  { id: 5, nama: "Gunung Agung", kategori: "Gunung", lokasi: "Karangasem", deskripsi: "Titik tertinggi di Bali. Tempat suci yang menantang para pendaki profesional dengan panorama lautan awan.", gambar: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=800&q=80", likes: 512, reviews: [] },

  // --- KATEGORI AIR TERJUN ---
  { id: 6, nama: "Air Terjun Sekumpul", kategori: "Air Terjun", lokasi: "Buleleng", deskripsi: "Kumpulan beberapa air terjun megah yang tersembunyi di dalam hutan tropis lebat di utara Bali.", gambar: "/air-terjun-sekumpul.png", likes: 189, reviews: [] },
  { id: 7, nama: "Air Terjun Tegenungan", kategori: "Air Terjun", lokasi: "Gianyar", deskripsi: "Air terjun berdebit besar yang sangat mudah diakses dan dikelilingi pepohonan hijau nan asri.", gambar: "/air-terjun-tegenungan.jpg", likes: 378, reviews: ["Seger banget airnya!"] },

  // --- KATEGORI SAWAH ---
  { id: 8, nama: "Teras Sawah Tegallalang", kategori: "Sawah", lokasi: "Gianyar", deskripsi: "Sistem irigasi tradisional berundak (Subak) yang membentuk pola persawahan hijau artistik.", gambar: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=800&q=80", likes: 412, reviews: ["Tempat adem, cocok buat cari inspirasi."] },
  { id: 9, nama: "Sawah Jatiluwih", kategori: "Sawah", lokasi: "Tabanan", deskripsi: "Hamparan sawah terasering terluas di Bali yang diakui sebagai warisan budaya dunia oleh UNESCO.", gambar: "/sawah-jatiluwih.jpg", likes: 630, reviews: [] }
];

// Endpoint API
app.get('/api/wisata', (req, res) => res.json(destinasiBali));
app.get('/api/wisata/:id', (req, res) => {
  const item = destinasiBali.find(d => d.id === parseInt(req.params.id));
  item ? res.json(item) : res.status(404).json({ message: "Data tidak ditemukan" });
});
app.post('/api/wisata/:id/like', (req, res) => {
  const item = destinasiBali.find(d => d.id === parseInt(req.params.id));
  if (item) { item.likes += 1; res.json({ success: true, likes: item.likes }); }
});
app.post('/api/wisata/:id/review', (req, res) => {
  const item = destinasiBali.find(d => d.id === parseInt(req.params.id));
  if (item && req.body.review) { item.reviews.push(req.body.review); res.json({ success: true, reviews: item.reviews }); }
});

app.listen(PORT, () => console.log(`Backend Bali aktif di http://localhost:${PORT}`));