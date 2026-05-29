const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk serving file statis dari folder public
app.use(express.static("public"));
app.use("/css", express.static(path.join(__dirname, "public/css")));

// API endpoint untuk gambar slider kegiatan perusahaan
app.get("/api/slider-images", (req, res) => {
  const sliderImages = [
    {
      id: 1,
      url: "https://picsum.photos/id/15/800/500",
      title: "Ekspedisi Pendakian Gunung Rinjani",
      description: "Tim Eiger menaklukkan puncak Rinjani",
    },
    {
      id: 2,
      url: "https://picsum.photos/id/29/800/500",
      title: "Kegiatan Panjat Tebing di Tebing Batu",
      description: "Pelatihan panjat tebing bersama komunitas",
    },
    {
      id: 3,
      url: "https://picsum.photos/id/104/800/500",
      title: "Eiger Adventure Ride 2024",
      description: "Penjelajahan sepeda motor melintasi Jawa",
    },
    {
      id: 4,
      url: "https://picsum.photos/id/96/800/500",
      title: "Camping Ground Eiger",
      description: "Acara berkemah bersama keluarga pecinta alam",
    },
    {
      id: 5,
      url: "https://picsum.photos/id/118/800/500",
      title: "Eiger Women Charity Walk",
      description: "Aksi sosial untuk keberlanjutan lingkungan",
    },
  ];
  res.json(sliderImages);
});

// API endpoint untuk foto brosur (dummy)
app.get("/api/brochure-images", (req, res) => {
  const brochureImages = [
    {
      id: 1,
      url: "https://picsum.photos/id/20/400/300",
      title: "Koleksi Mountaineering 2025",
      description: "Perlengkapan pendakian gunung terbaru",
    },
    {
      id: 2,
      url: "https://picsum.photos/id/41/400/300",
      title: "Eiger Riding Series",
      description: "Jaket dan perlengkapan touring motor",
    },
    {
      id: 3,
      url: "https://picsum.photos/id/39/400/300",
      title: "Eiger 1989 Lifestyle",
      description: "Koleksi kasual stylish untuk sehari-hari",
    },
    {
      id: 4,
      url: "https://picsum.photos/id/58/400/300",
      title: "Ramadan Special Edition",
      description: "Hampers eksklusif dan koleksi spesial",
    },
  ];
  res.json(brochureImages);
});

// Handle 404 - halaman tidak ditemukan
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "index.html"));
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server Eiger Adventure berjalan di http://localhost:${PORT}`);
});
