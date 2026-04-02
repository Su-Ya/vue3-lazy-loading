# Vue 3 Lazy Loading Demo

**實驗一張圖片的 Lazy Loading 效果：**
- image placeholder：在原始圖片載入完成前，先顯示低解析度的佔位圖。
- sizes：提前告知瀏覽器該圖片在實際網頁排版中所佔據的寬度比例。
- srcset：提供瀏覽器一組有多個視窗尺寸 (w) 的圖片清單，讓瀏覽器根據此時的「視窗寬度」與 sizes 屬性來選擇最適合的圖片。
  💡 補充：瀏覽器還會考量裝置的螢幕像素密度 (DPI / DPR)，例如平板螢幕寬度是 576w，但裝置的 DPR = 2，則瀏覽器可能會選擇 1024w 的圖片。
- css `aspect-ratio`：提前告知瀏覽器圖片容器在版面的比例。

**實驗多張圖片的 Lazy Loading 效果：**
- 50 張圖片的照片牆：圖片只有在進入瀏覽器可視範圍（Viewport）時才會觸發下載。
  💡 補充：開啟瀏覽器 DevTools 的 Network 面板選擇 img，上下捲動頁面，可觀察到圖片的分批請求。

**過渡動畫效果：**
- css `filter:blur` & `transition`：加入模糊濾鏡動畫，消除圖片載入瞬間的生硬感。

Online Demo: https://su-ya.github.io/vue3-lazy-loading

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
