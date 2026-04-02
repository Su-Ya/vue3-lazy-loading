<script setup>
const props = defineProps({
  menuItems: {
    type: Array,
    default: () => [],
  },
})
// const changeBurgerIcon = evt => {
//   const icon = document.querySelector('.q-expansion-item__toggle-focus.q-icon.q-focus-helper')
//   icon.classList.toggle('change')
// }
</script>

<template>
  <nav class="navbar menu">
    <!-- <q-expansion-item switch-toggle-side expand-icon-toggle @update:model-value="changeBurgerIcon"> -->
    <q-expansion-item switch-toggle-side expand-icon-toggle>
      <template v-slot:header>
        <q-item-section>
          <h1 class="site-name">
            <router-link :to="{ name: 'home' }">Lazy Loading</router-link>
          </h1>
        </q-item-section>
        <!-- <q-item-section avatar>
          <div class="bird-icon bird-icon-mobile">
            <div class="head head-mobile">
              <div class="eye eye-mobile"></div>
              <div class="beak beak-mobile"></div>
            </div>
          </div>
        </q-item-section> -->
      </template>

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
    </q-expansion-item>
  </nav>
</template>

<style lang="scss" scoped>
/*
* modify quasar style start
*/
.q-list {
  padding-bottom: 2rem;
}
.menu {
  :deep(.q-expansion-item__toggle-focus.q-icon.q-focus-helper) {
    width: 15px !important;
    height: 4px !important;
    background-color: black;
    opacity: 1;
    transition: 0.4s;
  }
  :deep(.q-expansion-item__toggle-focus.q-icon.q-focus-helper.change) {
    background-color: white;
  }
  :deep(.q-expansion-item__toggle-focus.q-icon.q-focus-helper::before) {
    content: '';
    position: absolute;
    top: -8px;
    left: 0;
    width: 24px !important;
    height: 4px !important;
    background-color: black;
    opacity: 1;
    transition: 0.4s;
  }
  :deep(.q-expansion-item__toggle-focus.q-icon.q-focus-helper.change::before) {
    transform: translate(-3px, 6px) rotate(45deg);
  }
  :deep(.q-expansion-item__toggle-focus.q-icon.q-focus-helper::after) {
    content: '';
    position: absolute;
    top: revert;
    bottom: -8px;
    left: 0;
    width: 24px !important;
    height: 4px !important;
    background-color: black;
    opacity: 1;
    transition: 0.4s;
  }
  :deep(.q-expansion-item__toggle-focus.q-icon.q-focus-helper.change::after) {
    transform: translate(-3px, -10px) rotate(-45deg);
  }
  :deep(.q-expansion-item__toggle-icon) {
    opacity: 0;
  }
}
/*
* modify quasar style end
*/

.navbar {
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.5);

  .site-name {
    font-weight: 700;
    font-size: 20px;
    line-height: 27.24px;
    a {
      display: inline-block;
      width: 100%;
    }
  }
}
</style>
