<script setup>
const props = defineProps({
  menuItems: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <div class="sidebar menu">
    <h1 class="site-name">
      <router-link :to="{ name: 'home' }">Lazy Loading</router-link>
    </h1>
    <!-- <div class="bird-icon bird-icon-desktop">
      <div class="head head-desktop">
        <div class="eye eye-desktop"></div>
        <div class="beak beak-desktop"></div>
      </div>
    </div> -->

    <q-list>
      <template v-for="item in menuItems">
        <q-item clickable v-ripple>
          <q-item-section>
            <router-link class="menu-item" activeClass="menu-item-active" :to="{ name: item.routerName }">{{
              item.menuName
            }}</router-link>
          </q-item-section>
        </q-item>
      </template>
    </q-list>
  </div>
</template>

<style lang="scss" scoped>
.sidebar {
  box-shadow: 1px 0 4px rgba(0, 0, 0, 0.25);

  .site-name {
    font-weight: 700;
    font-size: 30px;
    line-height: 40.86px;
    padding: 4rem 1rem 2rem;
  }

  position: relative;
  .bird-icon {
    position: absolute;
    top: 30px;
    right: -55px;
    z-index: 2;
    @media (min-width: 768px) and (max-width: 880px) {
      transform: scale(0.6);
      right: -60px;
    }
  }
}
</style>
