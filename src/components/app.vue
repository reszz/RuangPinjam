<template>
  <f7-app v-bind="f7params">
    <f7-views tabs class="safe-areas">
      <!-- Bottom Tabbar (4 tab utama RuangPinjam) -->
      <f7-toolbar tabbar icons bottom>
        <f7-toolbar-pane>
          <f7-link
            tab-link="#view-beranda"
            tab-link-active
            icon-ios="f7:house_fill"
            icon-md="material:home"
            text="Beranda"
          ></f7-link>
          <f7-link
            tab-link="#view-fasilitas"
            icon-ios="f7:building_2_fill"
            icon-md="material:meeting_room"
            text="Fasilitas"
          ></f7-link>
          <f7-link
            tab-link="#view-jadwal"
            icon-ios="f7:calendar_today"
            icon-md="material:event_note"
            text="Jadwal"
          ></f7-link>
          <f7-link
            tab-link="#view-profil"
            icon-ios="f7:person_crop_circle_fill"
            icon-md="material:account_circle"
            text="Profil"
          ></f7-link>
        </f7-toolbar-pane>
      </f7-toolbar>

      <!-- Main Beranda View -->
      <f7-view id="view-beranda" name="beranda" main tab tab-active url="/"></f7-view>

      <!-- Fasilitas View -->
      <f7-view id="view-fasilitas" name="fasilitas" tab url="/fasilitas/"></f7-view>

      <!-- Jadwal View -->
      <f7-view id="view-jadwal" name="jadwal" tab url="/jadwal/"></f7-view>

      <!-- Profil View -->
      <f7-view id="view-profil" name="profil" tab url="/profil/"></f7-view>
    </f7-views>
  </f7-app>
</template>

<script setup>
import { onMounted } from 'vue';
import { f7, f7ready } from 'framework7-vue';
import { getDevice } from 'framework7/lite-bundle';
import capacitorApp from '../js/capacitor-app.js';
import routes from '../js/routes.js';
import store from '../js/store.js';

const device = getDevice();

const resolveTheme = () => {
  const params = new URLSearchParams(window.location.search);
  const theme = params.get('theme');
  if (theme === 'ios' || theme === 'md') {
    return theme;
  }
  return 'auto';
};

const f7params = {
  name: 'RuangPinjam',
  theme: resolveTheme(),
  store,
  routes,
  input: {
    scrollIntoViewOnFocus: device.capacitor,
    scrollIntoViewCentered: device.capacitor,
  },
  statusbar: {
    iosOverlaysWebView: true,
    androidOverlaysWebView: false,
  },
};

onMounted(() => {
  f7ready(() => {
    if (device.capacitor) {
      capacitorApp.init(f7);
    }
  });
});
</script>
