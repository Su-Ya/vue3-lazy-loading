<script setup>
import VLazyImage from 'v-lazy-image'
</script>

<template>
  <div class="photos-page">
    <h2>實驗多張圖片的 Lazy Loading 效果</h2>
    <p>
      可開啟瀏覽器 DevTools 的 Network 面板選擇 img，上下捲動頁面，觀察圖片分批請求狀況：</p>
    <ul>
      <li><strong>50 張圖片的照片牆：</strong>圖片只有在進入瀏覽器可視範圍（Viewport）時才會觸發下載。</li>
    </ul>
      <div class="photo-wall">
      <v-lazy-image
        v-for="i in 50"
        :key="i"
        :src="`https://placecats.com/${199 + i}/${199 + i}`"
        src-placeholder="https://imagefaker.access.mx.com/375"
      />
    </div>
  </div>
</template>

<style scoped>
.photos-page {
  padding: 2rem;
}

h2 {
  margin-bottom: 2rem;
  text-align: center;
  font-size: 2rem;
}

.photo-wall {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.v-lazy-image {
  width: 100%;
  height: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 8px;
  filter: blur(10px);
  transition: filter 0.7s;
}

.v-lazy-image-loaded {
  filter: blur(0);
}
</style>
