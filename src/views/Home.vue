<script setup>
import VLazyImage from 'v-lazy-image'
</script>

<template>
  <section>
    <figure>
      <div class="img-container">
        <v-lazy-image
          src="https://hackmd.io/_uploads/r1Z9JZGfC.png"
          srcset="https://hackmd.io/_uploads/r1Z9JZGfC.png 576w, https://hackmd.io/_uploads/r1Z9JZGfC.png"
          src-placeholder="https://fakeimg.pl/375x311/"
          sizes="(min-width: 576px) 1292px"
          />
      </div>
      <figcaption>
        <h2 class="title">白頭翁 (Chinese bulbul)</h2>
        <p class="subtitle">又名白頭鵯。以果實、昆蟲為主食，無法消化小米、穀類。平均壽命約 8~10 年。</p>
      </figcaption>
    </figure>
    <div class="article-container">
      <article>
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
      </article>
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
    }

    @include breakpoint.media(sm) {
      aspect-ratio: 1/0.7;
      overflow: hidden;
      .v-lazy-image {
        transform: scale(1.45);
        transform-origin: right top;
      }
    }
    @include breakpoint.media(md) {
      aspect-ratio: 16/9;
      .v-lazy-image {
        transform-origin: right center;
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
