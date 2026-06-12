<template>
  <div class="kontak-frame">
    <h2>Hubungi Konservasi Wisata</h2>
    <p class="desc">Kirimkan rekomendasi lokasi wisata alam tersembunyi di Bali lainnya untuk diverifikasi tim kami.</p>
    
    <form @submit.prevent="handleKirim" class="box-form">
      <div class="field">
        <label>Nama Anda</label>
        <input type="text" v-model="kontak.user" placeholder="Ketik nama di sini..." required>
      </div>
      <div class="field">
        <label>Nama Destinasi Usulan</label>
        <input type="text" v-model="kontak.wisata" placeholder="Contoh: Air Terjun Aling-Aling" required>
      </div>
      <div class="field">
        <label>Alasan Direkomendasikan</label>
        <textarea v-model="kontak.pesan" placeholder="Ceritakan keistimewaan tempat tersebut..." required></textarea>
      </div>
      <button type="submit" class="submit-btn">Kirim Masukan Data</button>
    </form>
  </div>
</template>

<script>
export default {
  data() { return { kontak: { user: '', wisata: '', pesan: '' } } },
  methods: {
    handleKirim() {
      alert(`Halo ${this.kontak.user}, terima kasih atas masukannya! Usulan destinasi [ ${this.kontak.wisata} ] telah sukses masuk ke antrean validasi data.`);
      this.kontak.user = ''; this.kontak.wisata = ''; this.kontak.pesan = '';
    }
  }
}
</script>

<style scoped>
.kontak-frame { padding: 60px 8%; max-width: 600px; margin: 0 auto; text-align: center; }
.kontak-frame h2 { font-size: 32px; color: #fff; }
.desc { color: #94a3b8; font-size: 14px; margin: 10px 0 30px 0; line-height: 1.5; }
.box-form { background: #021c18; border: 1px solid #064e3b; padding: 35px; border-radius: 15px; text-align: left; box-shadow: 0 15px 30px rgba(0,0,0,0.4); }
.field { margin-bottom: 20px; display: flex; flex-direction: column; }
.field label { color: #fbbf24; font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.field input, .field textarea { padding: 12px; background: #041e1a; border: 1px solid #064e3b; border-radius: 6px; color: white; }
.field input:focus, .field textarea:focus { outline: none; border-color: #fbbf24; }
.field textarea { height: 100px; resize: none; }
.submit-btn { width: 100%; background: #fbbf24; color: #041e1a; border: none; padding: 14px; border-radius: 6px; font-weight: bold; font-size: 15px; cursor: pointer; transition: 0.3s; }
.submit-btn:hover { background: #f59e0b; }
</style>