<template>
  <div class="detail-box" v-if="detail">
    <router-link to="/wisata" class="back-link">⬅ Kembali ke Katalog</router-link>
    <div class="layout-detail">
      <img :src="detail.gambar" :alt="detail.nama">
      <div class="detail-text">
        <h2>{{ detail.nama }}</h2>
        <span class="badge-lok">📍 {{ detail.lokasi }}</span>
        <p class="desc">{{ detail.deskripsi }}</p>
        
        <div class="review-box">
          <h3>Ulasan Pengunjung ({{ detail.reviews.length }})</h3>
          <div class="list-reviews">
            <p v-for="(rev, idx) in detail.reviews" :key="idx" class="rev-item">💬 {{ rev }}</p>
            <p v-if="detail.reviews.length === 0" class="empty-rev">Belum ada ulasan. Jadilah yang pertama!</p>
          </div>
          <form @submit.prevent="submitReview" class="form-rev">
            <input type="text" v-model="newReview" placeholder="Tulis opini/pengalaman kamu di sini..." required>
            <button type="submit">Kirim</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  data() { return { detail: null, newReview: '' } },
  mounted() {
    const id = this.$route.params.id;
    axios.get(`http://localhost:3000/api/wisata/${id}`).then(res => this.detail = res.data);
  },
  methods: {
    submitReview() {
      const id = this.detail.id;
      axios.post(`http://localhost:3000/api/wisata/${id}/review`, { review: this.newReview }).then(res => {
        this.detail.reviews = res.data.reviews;
        this.newReview = '';
      });
    }
  }
}
</script>

<style scoped>
.detail-box { padding: 50px 8%; }
.back-link { color: #fbbf24; text-decoration: none; font-weight: bold; display: inline-block; margin-bottom: 25px; }
.layout-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; background: #021c18; padding: 30px; border-radius: 20px; border: 1px solid #064e3b; }
.layout-detail img { width: 100%; height: 400px; object-fit: cover; border-radius: 12px; }
.detail-text h2 { font-size: 36px; color: #fff; }
.badge-lok { color: #fbbf24; display: inline-block; margin: 10px 0 20px 0; font-weight: 600; }
.desc { line-height: 1.6; color: #cbd5e1; font-size: 15px; }
.review-box { margin-top: 30px; padding-top: 25px; border-top: 1px solid #064e3b; }
.review-box h3 { font-size: 18px; margin-bottom: 15px; }
.list-reviews { max-height: 120px; overflow-y: auto; margin-bottom: 15px; }
.rev-item { background: #043e35; padding: 8px 12px; border-radius: 6px; margin-bottom: 8px; font-size: 13px; }
.empty-rev { font-size: 13px; color: #94a3b8; font-style: italic; }
.form-rev { display: flex; gap: 10px; }
.form-rev input { flex: 1; padding: 10px; background: #041e1a; border: 1px solid #064e3b; border-radius: 6px; color: white; }
.form-rev button { background: #fbbf24; color: #041e1a; padding: 0 20px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; }
</style>