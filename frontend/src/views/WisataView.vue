<template>
  <div class="container-page">
    <div class="header-section">
      <h2>Arsip Eksplorasi Bali</h2>
      
      <p class="dynamic-desc">{{ categoryDescriptions[currentCategory] }}</p>
      
      <div class="data-counter">
        Menampilkan <strong>{{ filteredWisata.length }}</strong> destinasi
      </div>

      <div class="filter-tab">
        <button 
          v-for="cat in categories" 
          :key="cat" 
          :class="{active: currentCategory === cat}" 
          @click="currentCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <transition-group name="fade-slide" tag="div" class="grid-cards">
      <div v-for="item in filteredWisata" :key="item.id" class="wisata-card">
        <div class="img-zoom">
          <img :src="item.gambar" :alt="item.nama">
        </div>
        <div class="card-info">
          <span class="tag-cat">{{ item.kategori }}</span>
          <h3>{{ item.nama }}</h3>
          <p class="lok">📍 {{ item.lokasi }}</p>
          <div class="actions">
            <button @click="likePlace(item.id)" class="like-counter">💚 {{ item.likes }}</button>
            <router-link :to="'/wisata/' + item.id" class="detail-link">Eksplor ➜</router-link>
          </div>
        </div>
      </div>
    </transition-group>
    
    <div v-if="filteredWisata.length === 0" class="empty-state">
      <p>Belum ada destinasi untuk kategori ini. Coba kategori lain!</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() { 
    return { 
      wisataList: [], 
      categories: ['Semua', 'Pantai', 'Gunung', 'Air Terjun', 'Sawah'], 
      currentCategory: 'Semua',
      // Kamus data untuk deskripsi dinamis
      categoryDescriptions: {
        'Semua': 'Jelajahi seluruh pesona alam Pulau Dewata dalam satu katalog komprehensif.',
        'Pantai': 'Rasakan deburan ombak, pasir putih, dan magisnya lautan eksotis Bali.',
        'Gunung': 'Taklukkan ketinggian dan nikmati panorama spektakuler dari puncak tertinggi.',
        'Air Terjun': 'Temukan permata tersembunyi dengan aliran air murni di tengah hutan lebat.',
        'Sawah': 'Selami kedamaian sistem irigasi Subak yang membentuk harmoni hijau memukau.'
      }
    } 
  },
  computed: {
    // Logika Filter (Sudah ada, tapi digabungkan dengan animasi)
    filteredWisata() {
      if (this.currentCategory === 'Semua') return this.wisataList;
      return this.wisataList.filter(w => w.kategori === this.currentCategory);
    }
  },
  mounted() { 
    this.fetchData(); 
  },
  methods: {
    fetchData() {
      axios.get('http://localhost:3000/api/wisata').then(res => this.wisataList = res.data);
    },
    likePlace(id) {
      axios.post(`http://localhost:3000/api/wisata/${id}/like`).then(res => {
        const place = this.wisataList.find(w => w.id === id);
        if (place) place.likes = res.data.likes;
      });
    }
  }
}
</script>

<style scoped>
.container-page { padding: 60px 8%; min-height: 80vh; }
.header-section { text-align: center; margin-bottom: 50px; }
.header-section h2 { font-size: 36px; color: #fff; margin-bottom: 10px; }

/* Styling Deskripsi Dinamis & Counter */
.dynamic-desc { color: #fbbf24; font-size: 15px; margin-bottom: 10px; font-style: italic; transition: 0.3s; }
.data-counter { display: inline-block; background: rgba(251, 191, 36, 0.1); color: #a7f3d0; padding: 5px 15px; border-radius: 20px; font-size: 13px; margin-bottom: 20px; border: 1px solid rgba(251, 191, 36, 0.3); }
.data-counter strong { color: #fbbf24; }

.filter-tab { display: flex; justify-content: center; gap: 15px; flex-wrap: wrap; }
.filter-tab button { background: #022c22; border: 1px solid #064e3b; color: #a7f3d0; padding: 10px 20px; border-radius: 20px; font-weight: 600; cursor: pointer; transition: 0.3s; }
.filter-tab button:hover, .filter-tab button.active { background: #fbbf24; color: #041e1a; border-color: #fbbf24; transform: scale(1.05); }

.grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px; position: relative; }
.wisata-card { background: #021c18; border-radius: 15px; overflow: hidden; border: 1px solid #064e3b; transition: 0.3s; width: 100%; }
.wisata-card:hover { transform: translateY(-10px); border-color: #fbbf24; box-shadow: 0 15px 30px rgba(0,0,0,0.5); }
.img-zoom { width: 100%; height: 200px; overflow: hidden; }
.img-zoom img { width: 100%; height: 100%; object-fit: cover; transition: 0.5s ease; }
.wisata-card:hover .img-zoom img { transform: scale(1.1); }
.card-info { padding: 20px; }
.tag-cat { background: #064e3b; color: #fbbf24; font-size: 11px; padding: 4px 10px; border-radius: 10px; font-weight: bold; }
.card-info h3 { font-size: 20px; color: #fff; margin: 10px 0 5px 0; }
.lok { font-size: 13px; color: #94a3b8; }
.actions { display: flex; justify-content: space-between; align-items: center; margin-top: 20px; padding-top: 15px; border-top: 1px solid #064e3b; }
.like-counter { background: none; border: none; color: #f43f5e; font-weight: bold; cursor: pointer; transition: 0.2s; }
.like-counter:hover { transform: scale(1.1); }
.detail-link { color: #fbbf24; text-decoration: none; font-weight: bold; font-size: 14px; }
.empty-state { text-align: center; color: #94a3b8; margin-top: 40px; font-style: italic; }

/* === LOGIKA ANIMASI TRANSISI VUE === */
.fade-slide-enter-active, .fade-slide-leave-active { transition: all 0.5s ease; }
.fade-slide-enter-from { opacity: 0; transform: translateY(30px); }
.fade-slide-leave-to { opacity: 0; transform: scale(0.9); }
/* Memastikan kartu lain bergeser mulus saat ada kartu yang hilang */
.fade-slide-leave-active { position: absolute; }
</style>