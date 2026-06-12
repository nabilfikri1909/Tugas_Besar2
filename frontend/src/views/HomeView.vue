<template>
  <div class="hero-wrapper">
    <div class="overlay-dark"></div>
    
    <video autoplay loop muted playsinline class="video-bg">
      <source src="/bali.mp4" type="video/mp4">
      
      </video>

    <div class="hero-content">
      <div class="hero-text">
        <h1>Surga Alam <br><span>Pulau Dewata</span></h1>
        <p>Rasakan simfoni alam murni dari deburan ombak pantai rahasia, kemegahan puncak gunung, hingga kedamaian teras siring hijau Bali.</p>
        <router-link to="/wisata" class="cta-btn">Mulai Petualangan</router-link>
      </div>

      <div class="glass-bio-card">
        <div class="card-header">
          <div class="circle-badge"></div>
          <h3>PROFIL</h3>
        </div>
        <hr>
        <div class="bio-row"><span class="label">Nama:</span><span class="val">Muhammad Nabil Fikri</span></div>
        <div class="bio-row"><span class="label">NIM:</span><span class="val">2507411077</span></div>
        <div class="bio-row"><span class="label">Kelas:</span><span class="val">TI-2B</span></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Mengambil font modern dari Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&display=swap');

.hero-wrapper { 
  position: relative; 
  height: 90vh; 
  display: flex; 
  align-items: center; 
  padding: 0 8%; 
  overflow: hidden; 
  font-family: 'Poppins', sans-serif; /* Menerapkan font baru ke seluruh halaman depan */
}

/* BACKGROUND VIDEO */
.video-bg { 
  position: absolute; 
  top: 0; 
  left: 0; 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
  z-index: -2; 
}

.overlay-dark { 
  position: absolute; 
  top: 0; 
  left: 0; 
  width: 100%; 
  height: 100%; 
  background: linear-gradient(135deg, rgba(4,30,26,0.9) 30%, rgba(2,15,13,0.4)); 
  z-index: -1; 
}

/* KONTEN KIRI (TEKS) */
.hero-content { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 50px; width: 100%; z-index: 2; align-items: center; }
.hero-text h1 { font-size: 54px; font-weight: 800; color: #fff; line-height: 1.1; }
.hero-text h1 span { color: #fbbf24; }
.hero-text p { margin: 20px 0 35px 0; color: #cbd5e1; line-height: 1.6; font-size: 16px;}
.cta-btn { background: #fbbf24; color: #041e1a; padding: 14px 30px; text-decoration: none; border-radius: 30px; font-weight: 700; display: inline-block; transition: 0.3s; }
.cta-btn:hover { background: #f59e0b; transform: translateY(-3px); }

/* === KARTU PROFIL PENGEMBANG (Diperbarui) === */
.glass-bio-card { 
  background: rgba(255, 255, 255, 0.08); 
  backdrop-filter: blur(15px); 
  padding: 40px; /* Ukuran card diperbesar */
  border-radius: 20px; 
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 15px 35px rgba(0,0,0,0.3);
  width: 100%;
  max-width: 450px;
}

.card-header h3 { 
  font-size: 24px; /* Ukuran font judul */
  font-weight: 800; 
  letter-spacing: 1.5px;
  color: #fbbf24; /* Aksen warna emas */
  margin-bottom: 12px;
}

.divider { 
  border: 0; 
  height: 2px; 
  background: rgba(255, 255, 255, 0.2); 
  margin-bottom: 25px; 
}

.bio-row { 
  display: flex; 
  justify-content: space-between; /* Membuat nama kiri dan val di kanan */
  align-items: center;
  margin-bottom: 16px; /* Jarak antar baris diperlebar */
  font-size: 17px; /* Ukuran font teks diperbesar */
}

.label { 
  color: #cbd5e1; 
  font-weight: 400; 
}

.val { 
  font-weight: 600; 
  color: #ffffff; 
  text-align: right;
}
</style>