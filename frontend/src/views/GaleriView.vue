<template>
  <div class="container-page">
    <div class="header-section">
      <h2>Fotografi Lanskap Bali</h2>
      <p>Klik salah satu gambar untuk memicu jendela fokus resolusi penuh</p>
    </div>

    <div class="gallery-layout">
      <div v-for="(img, idx) in galeriFoto" :key="idx" class="gallery-item" @click="activeImg = img">
        <img :src="img" alt="Dokumentasi Bali">
        <div class="photo-overlay"><span>Klik Zoom 🔍</span></div>
      </div>
    </div>

    <div v-if="activeImg" class="lightbox-modal" @click="activeImg = null">
      <div class="modal-content">
        <img :src="activeImg" alt="Fokus Gambar">
        <p>Klik di luar gambar untuk menutup kembali</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeImg: null,
      galeriFoto: [
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=80",
        "/bali3.jpg",
        "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=800&q=80",
        "/bali6.jpg"
      ]
    }
  }
}
</script>

<style scoped>
.container-page { padding: 60px 8%; }
.header-section { text-align: center; margin-bottom: 40px; }
.header-section h2 { font-size: 36px; color: #fff; }
.header-section p { color: #fbbf24; font-size: 14px; }
.gallery-layout { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
.gallery-item { position: relative; border-radius: 12px; overflow: hidden; height: 200px; cursor: pointer; border: 1px solid #064e3b; }
.gallery-item img { width: 100%; height: 100%; object-fit: cover; }
.photo-overlay { position: absolute; top:0; left:0; width:100%; height:100%; background: rgba(4,30,26,0.8); display:flex; align-items:center; justify-content:center; opacity:0; transition:0.3s; }
.gallery-item:hover .photo-overlay { opacity: 1; }
.photo-overlay span { color: #fbbf24; font-weight: bold; font-size: 14px; }
.lightbox-modal { position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.9); display:flex; align-items:center; justify-content:center; z-index: 9999; padding: 20px; }
.modal-content { text-align: center; max-width: 700px; }
.modal-content img { width: 100%; max-height: 80vh; object-fit: contain; border-radius: 8px; }
.modal-content p { color: #fbbf24; font-size: 13px; margin-top: 15px; }
</style>