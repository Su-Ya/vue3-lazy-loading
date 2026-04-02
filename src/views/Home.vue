<script setup>
import VLazyImage from 'v-lazy-image'
const base = import.meta.env.BASE_URL
</script>

<template>
  <section>
    <figure>
      <div class="img-container">
        <v-lazy-image
          :src="`${base}images/bird_flower.jpg`"
          src-placeholder="https://imagefaker.access.mx.com/375"
          sizes="100vw"
          :srcset="`
            https://imagefaker.access.mx.com/576 576w, 
            https://imagefaker.access.mx.com/768 768w, 
            https://imagefaker.access.mx.com/1024 1024w, 
            ${base}images/bird_flower.jpg 1200w
          `"
        />
      </div>
      <!-- <figcaption>
        <h2 class="title">白頭翁 (Chinese bulbul)</h2>
        <p class="subtitle">又名白頭鵯。以果實、昆蟲為主食，無法消化小米、穀類。平均壽命約 8~10 年。</p>
      </figcaption> -->
    </figure>
    <div class="lazy-image-description">
      <h2>實驗一張圖片的 Lazy Loading 效果</h2>
      <p>可隨意改變視窗大小觀察變化：</p>
      <ul>
        <li><strong>src-placeholder：</strong>在原始圖片載入完成前，先顯示低解析度的佔位圖。</li>
        <li><strong>sizes：</strong>提前告知瀏覽器該圖片在實際網頁排版中所佔據的寬度比例。</li>
        <li>
          <strong>srcset：</strong>提供瀏覽器一組有多個視窗尺寸 (w) 的圖片清單，讓瀏覽器根據此時的「視窗寬度」與 sizes 屬性來選擇最適合的圖片。<br/>
          💡 補充：瀏覽器還會考量<strong>裝置的螢幕像素密度 (DPI / DPR)</strong>，例如平板螢幕寬度是 576w，但裝置的 DPR = 2，則瀏覽器可能會選擇 <code>1024w</code> 的圖片。
        </li>
        <li><strong>css `aspect-ratio`：</strong>提前告知瀏覽器圖片容器在版面的比例。</li>
      </ul>
      <pre><code>&lt;v-lazy-image
  src="/images/bird_flower.jpg"
  src-placeholder="https://imagefaker.access.mx.com/375"
  sizes="100vw"
  srcset="
    https://imagefaker.access.mx.com/576 576w, 
    https://imagefaker.access.mx.com/768 768w, 
    https://imagefaker.access.mx.com/1024 1024w, 
    /vue3-lazy-loading/images/bird_flower.jpg 1200w
  "
/&gt;</code></pre>
    </div>
    <div class="article-container">
      <!-- <article>
        <h2 class="title">外觀</h2>
        <p class="context">
          白頭鵯體長約17到22公分，額至頭頂純黑色而富有光澤，兩眼上方至後枕白色，形成一白色枕環。耳羽後部有一白斑，此白環與白斑在黑色的頭部均極為醒目，老鳥的枕羽(後頭部)更潔白，所以又叫「白頭翁」。
        </p>
      </article>
      <article>
        <h2 class="title">棲地</h2>
        <p class="context">
          白頭翁和麻雀、綠繡眼合稱「城市三寶」，常成群出現在平原區灌木叢、丘陵樹林地帶，以及校園、公園、庭院、行道中的各種高高的電線與樹上。
        </p>
      </article>
      <article>
        <h2 class="title">食性</h2>
        <p class="context">
          以果樹的漿果和種子為主食，並時常飛入果園偷吃果實，還會吃嫩葉嫩芽，尤其是胡蝶蘭的嫩葉嫩芽葉，偶爾啄食昆蟲。
        </p>
      </article> -->
    </div>
  </section>
</template>

<style lang="scss" scoped>
figure {
  margin: 0;

  .img-container {
    .v-lazy-image {
      filter: blur(10px);
      transition: filter 0.7s;
    }

    .v-lazy-image-loaded {
      filter: blur(0);
    }

    .v-lazy-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    @include breakpoint.media(sm) {
      aspect-ratio: 1/0.7;
      overflow: hidden;
      .v-lazy-image {
        object-position: right top;
      }
    }
    @include breakpoint.media(md) {
      aspect-ratio: 16/9;
      .v-lazy-image {
        object-position: right center;
      }
    }
  }

  .title {
    font-weight: 700;
    font-size: 48px;
    line-height: 50px;
    color: white;
  }
  .subtitle {
    font-weight: 400;
    font-size: 18px;
    line-height: 24.52px;
    color: white;
  }
}

figure {
  position: relative;
  figcaption {
    position: absolute;
    right: 0;
    bottom: 2rem;
  }
  .title {
    text-align: right;
    width: 300px;
    margin-left: auto;
    padding: 1rem 2rem;
    @include breakpoint.media(lg) {
      width: 100%;
    }
  }
  .subtitle {
    padding: 0 2rem;
    @include breakpoint.media(sm) {
      width: 70%;
      margin-left: auto;
    }
    @include breakpoint.media(lg) {
      width: 100%;
    }
  }
}

h2 {
  font-size: 2rem;
}
.lazy-image-description {
  padding: 2rem 1rem;
  @include breakpoint.media(md) {
    padding: 2rem;
  }
  
  pre {
    background-color: #1e1e1e;
    color: #d4d4d4;
    padding: 1rem;
    border-radius: 8px;
    overflow-x: auto;
    font-size: 14px;
    line-height: 1.5;
    margin-top: 0.5rem;
  }
}
.article-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding: 2rem 1rem;
  @include breakpoint.media(md) {
    grid-template-columns: 1fr 1fr 1fr;
    gap: 1rem;
    padding: 2rem;
  }
  @include breakpoint.media(lg) {
    gap: 6rem;
  }
  article {
    display: grid;
    grid-template-columns: 1rem 1fr;
    gap: 3.2rem;
    @include breakpoint.media(md) {
      gap: 2rem;
    }
    @include breakpoint.media(lg) {
      gap: 3.2rem;
    }
  }

  color: black;
  .title {
    font-weight: 700;
    font-size: 36px;
    line-height: 40px;
    writing-mode: vertical-lr;
  }
  .title {
    position: relative;
  }
  .title::after {
    content: '';
    width: 25px;
    height: 25px;
    position: absolute;
    right: -38px;
    top: 60px;
    border: 8px solid #aa666699;
    border-radius: 50%;
  }
  .context {
    font-weight: 400;
    font-size: 16px;
    line-height: 21.79px;
  }
}
</style>
