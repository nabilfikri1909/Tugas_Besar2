<template>
  <div id="app-container">
    <nav class="main-navbar">
      <div class="logo">🌴 Pesona<span>Bali</span></div>
      <div class="menu-links">
        <router-link to="/">Beranda</router-link>
        <router-link to="/wisata">Katalog Wisata</router-link>
        <router-link to="/galeri">Galeri Visual</router-link>
        <router-link to="/kontak">Hubungi Kami</router-link>
      </div>
    </nav>
    <router-view />
  </div>
</template>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
body { background-color: #041e1a; color: #e2e8f0; overflow-x: hidden; }
.main-navbar { display: flex; justify-content: space-between; align-items: center; padding: 20px 8%; background: rgba(2, 28, 24, 0.9); backdrop-filter: blur(10px); position: sticky; top: 0; z-index: 999; border-bottom: 1px solid #064e3b; }
.logo { font-size: 24px; font-weight: 800; color: #fff; letter-spacing: 1px; }
.logo span { color: #fbbf24; }
.menu-links a { color: #a7f3d0; text-decoration: none; margin-left: 30px; font-weight: 600; font-size: 15px; transition: all 0.3s ease; position: relative; padding-bottom: 5px; }
.menu-links a:hover, .menu-links a.router-link-exact-active { color: #fbbf24; }
.menu-links a.router-link-exact-active::after { content: ''; position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #fbbf24; }
</style>