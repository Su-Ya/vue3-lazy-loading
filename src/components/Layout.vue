<script setup>
import Navbar from '@/components/Navbar.vue'
import Sidebar from '@/components/Sidebar.vue'
const menuItems = [
  {
    menuName: '多尺寸圖片載入',
    routerName: 'home',
  },
  // {
  //   menuName: '白頭翁的故事',
  //   routerName: 'story',
  // },
  {
    menuName: '多張圖片載入',
    routerName: 'photos',
  },
  // {
  //   menuName: '白頭翁的危機',
  //   routerName: 'crisis',
  // },
]
</script>

<template>
  <div class="layout-container">
    <Navbar :menuItems="menuItems" />
    <Sidebar :menuItems="menuItems" />
    <main>
      <slot></slot>
    </main>
  </div>
</template>

<style lang="scss">
html,
body,
#app {
  height: 100%;
}
$sidebarMinWidth: 200px;
$sidebarMaxWidth: 345px;
.layout-container {
  height: 100%;

  display: grid;
  @include breakpoint.media(md) {
    grid-template-columns: minmax(200px, 345px) minmax(600px, 1fr);
  }
  @include breakpoint.media(xl) {
    main {
      width: 100%;
    }
  }
}
.layout-container {
  .navbar {
    display: block;
    position: fixed;
    z-index: 2;
    width: 100%;
  }
  .sidebar {
    display: none;
  }
  main {
    margin-top: 66px;
  }
  @include breakpoint.media(md) {
    .navbar {
      display: none;
    }
    .sidebar {
      display: block;
    }
    main {
      margin-top: 0;
    }
  }
}
</style>
