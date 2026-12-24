<template>
  <f7-page name="beranda">
    <f7-navbar :outline="false">
      <f7-nav-title>
        <span class="font-bold text-navy tracking-tight">RuangPinjam</span>
      </f7-nav-title>
      <f7-nav-right>
        <f7-link href="/notifikasi/" class="relative">
          <f7-icon ios="f7:bell_fill" md="material:notifications" size="22px" class="text-navy">
            <f7-badge v-if="notifikasiBelumDibaca.length > 0" color="red">
              {{ notifikasiBelumDibaca.length }}
            </f7-badge>
          </f7-icon>
        </f7-link>
      </f7-nav-right>
    </f7-navbar>

    <div class="px-4 pt-3 pb-8 space-y-4">
      <!-- Sapaan Pengguna -->
      <div class="flex items-center justify-between gap-3">
        <div>
          <p class="m-0 text-xs font-medium text-slate-500">{{ tanggalHariIniLabel }}</p>
          <h1 class="m-0 mt-0.5 text-xl font-bold text-navy leading-tight">
            Halo, {{ user.namaDepan || user.nama }}
          </h1>
          <p class="m-0 mt-0.5 text-xs text-slate-500">
            {{ user.prodi }} · NIM {{ user.nim }}
          </p>
        </div>
        <div class="w-11 h-11 rounded-2xl bg-brand-soft text-brand font-bold text-sm flex items-center justify-center border border-solid border-blue-200 shrink-0">
          {{ inisialUser }}
        </div>
      </div>

      <!-- Kartu Pintasan QR (1-Tap) jika ada peminjaman disetujui & aktif hari ini -->
      <QrShortcutCard
        v-if="peminjamanDisetujuiHariIni"
        :booking="peminjamanDisetujuiHariIni"
      />

      <!-- Search Bar Pencarian Fasilitas -->
      <div class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white border border-solid border-slate-200 shadow-2xs focus-within:border-brand">
        <f7-icon ios="f7:search" md="material:search" size="18px" class="text-slate-400 shrink-0"></f7-icon>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari ruang, gedung, atau perlengkapan..."
          class="flex-1 min-w-0 border-0 outline-none bg-transparent text-sm text-navy placeholder:text-slate-400"
        />
        <button
          v-if="searchQuery"
          type="button"
          class="border-0 bg-slate-100 text-slate-500 rounded-full w-6 h-6 flex items-center justify-center cursor-pointer"
          aria-label="Hapus pencarian"
          @click="searchQuery = ''"
        >
          <f7-icon ios="f7:xmark" md="material:close" size="13px"></f7-icon>
        </button>
      </div>

      <!-- Chip Filter Kategori -->
      <div class="flex items-center gap-2 overflow-x-auto rp-no-scrollbar -mx-4 px-4 py-0.5">
        <button
          v-for="cat in kategoriList"
          :key="cat"
          type="button"
          class="shrink-0 px-3.5 py-2 rounded-full text-xs font-semibold border border-solid transition cursor-pointer"
          :class="
            selectedKategori === cat
              ? 'bg-brand text-white border-brand shadow-xs'
              : 'bg-white text-slate-600 border-slate-200'
          "
          @click="selectedKategori = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Header Daftar Fasilitas -->
      <div class="flex items-center justify-between pt-1">
        <h2 class="m-0 text-sm font-bold text-navy">Fasilitas Kampus</h2>
        <span class="text-xs font-medium text-slate-500">
          {{ filteredFasilitas.length }} ruang ditemukan
        </span>
      </div>

      <!-- Daftar Kartu Fasilitas -->
      <div v-if="filteredFasilitas.length > 0" class="space-y-3">
        <FasilitasCard
          v-for="item in filteredFasilitas"
          :key="item.id"
          :item="item"
          @select="openDetail"
        />
      </div>

      <!-- Empty State -->
      <div
        v-else
        class="rounded-2xl bg-white border border-solid border-slate-200 p-6 text-center"
      >
        <f7-icon ios="f7:building_2_fill" md="material:meeting_room" size="32px" class="text-slate-300"></f7-icon>
        <p class="m-0 mt-2 text-sm font-semibold text-navy">Fasilitas tidak ditemukan</p>
        <p class="m-0 mt-1 text-xs text-slate-500">
          Coba ubah kata kunci pencarian atau pilih kategori lain.
        </p>
        <button
          type="button"
          class="mt-3 px-4 py-2 rounded-xl bg-brand-soft text-brand text-xs font-semibold border-0 cursor-pointer"
          @click="resetFilter"
        >
          Reset Filter
        </button>
      </div>
    </div>
  </f7-page>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'framework7-vue';
import QrShortcutCard from '../../components/QrShortcutCard.vue';
import FasilitasCard from '../../components/FasilitasCard.vue';

const props = defineProps({
  f7router: Object,
});

const user = useStore('user');
const fasilitas = useStore('fasilitas');
const peminjamanDisetujuiHariIni = useStore('peminjamanDisetujuiHariIni');
const notifikasiBelumDibaca = useStore('notifikasiBelumDibaca');

const kategoriList = ['Semua', 'Ruang Kelas', 'Lab', 'Aula', 'Lapangan'];
const searchQuery = ref('');
const selectedKategori = ref('Semua');

const tanggalHariIniLabel = computed(() =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date()),
);

const inisialUser = computed(() => {
  const parts = (user.value?.nama || 'RP').trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
});

const filteredFasilitas = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  return fasilitas.value.filter((item) => {
    const matchKategori =
      selectedKategori.value === 'Semua' || item.kategori === selectedKategori.value;
    if (!matchKategori) return false;
    if (!q) return true;
    const inName = item.nama.toLowerCase().includes(q);
    const inBuilding = `${item.gedung} ${item.lantai}`.toLowerCase().includes(q);
    const inCategory = item.kategori.toLowerCase().includes(q);
    const inEquip = item.perlengkapan.some((eq) => eq.label.toLowerCase().includes(q));
    return inName || inBuilding || inCategory || inEquip;
  });
});

const openDetail = (item) => {
  props.f7router.navigate(`/fasilitas/${item.id}/`);
};

const resetFilter = () => {
  searchQuery.value = '';
  selectedKategori.value = 'Semua';
};
</script>
