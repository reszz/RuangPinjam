<template>
  <f7-page name="fasilitas-detail">
    <f7-navbar :title="fasilitasItem ? fasilitasItem.nama : 'Detail Fasilitas'" back-link="Kembali"></f7-navbar>

    <template v-if="fasilitasItem">
      <div class="pb-28">
        <!-- Banner Foto Fasilitas dengan Indikator Slide -->
        <div class="relative">
          <div
            ref="sliderRef"
            class="flex overflow-x-auto snap-x snap-mandatory rp-no-scrollbar"
            @scroll="handleSliderScroll"
          >
            <div
              v-for="(slide, idx) in fasilitasItem.fotoSlides"
              :key="idx"
              class="w-full shrink-0 snap-center relative overflow-hidden"
              :style="{ height: '220px', background: slide.gradient }"
            >
              <!-- Pola dekoratif halus -->
              <div
                class="pointer-events-none absolute inset-0 opacity-15"
                style="background-image: radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 70%, #ffffff 1px, transparent 1px); background-size: 28px 28px;"
              ></div>
              <div
                class="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 rounded-full opacity-20"
                style="background: radial-gradient(circle, #93C5FD 0%, transparent 70%);"
              ></div>

              <div class="relative h-full p-5 flex flex-col justify-between text-white">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/15 backdrop-blur-xs border border-solid border-white/25">
                    {{ slide.badge }}
                  </span>
                  <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-navy/60 backdrop-blur-xs">
                    {{ idx + 1 }} / {{ fasilitasItem.fotoSlides.length }}
                  </span>
                </div>

                <div>
                  <div class="text-xs font-medium text-blue-200">{{ fasilitasItem.kode }}</div>
                  <div class="text-lg font-bold leading-snug mt-0.5">{{ slide.judul }}</div>
                  <p class="m-0 mt-1 text-xs text-slate-200 leading-relaxed">
                    {{ slide.subjudul }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Dot Indikator Slide -->
          <div
            v-if="fasilitasItem.fotoSlides.length > 1"
            class="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5"
          >
            <button
              v-for="(_, idx) in fasilitasItem.fotoSlides"
              :key="idx"
              type="button"
              class="h-1.5 rounded-full border-0 transition-all cursor-pointer p-0"
              :class="activeSlide === idx ? 'w-5 bg-white' : 'w-1.5 bg-white/45'"
              :aria-label="`Slide ${idx + 1}`"
              @click="scrollToSlide(idx)"
            ></button>
          </div>
        </div>

        <div class="px-4 pt-4 space-y-4">
          <!-- Nama Ruang, Lokasi, Badge Status -->
          <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-4 shadow-2xs">
            <div class="flex items-start justify-between gap-2.5">
              <div class="min-w-0 flex-1">
                <span class="inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold bg-brand-soft text-brand">
                  {{ fasilitasItem.kategori }}
                </span>
                <h1 class="m-0 mt-1.5 text-lg font-bold text-navy leading-snug">
                  {{ fasilitasItem.nama }}
                </h1>
                <p class="m-0 mt-1 text-xs text-slate-500 flex items-center gap-1">
                  <f7-icon ios="f7:placemark_fill" md="material:location_on" size="14px" class="text-slate-400"></f7-icon>
                  <span>{{ fasilitasItem.gedung }} · {{ fasilitasItem.lantai }}</span>
                </p>
              </div>

              <span
                class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-solid"
                :class="statusBadgeClass"
              >
                <span class="w-1.5 h-1.5 rounded-full" :class="statusDotClass"></span>
                <span>{{ fasilitasItem.statusLabel }}</span>
              </span>
            </div>

            <p class="m-0 mt-3 pt-3 border-t border-solid border-slate-100 text-xs text-slate-600 leading-relaxed">
              {{ fasilitasItem.deskripsi }}
            </p>
          </div>

          <!-- 3 Metrik Ringkas: Kapasitas, Luas, Jam Buka -->
          <div class="grid grid-cols-3 gap-2.5">
            <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-3 text-center shadow-2xs">
              <div class="w-8 h-8 mx-auto rounded-xl bg-brand-soft text-brand flex items-center justify-center">
                <f7-icon ios="f7:person_2_fill" md="material:groups" size="18px"></f7-icon>
              </div>
              <div class="text-[11px] text-slate-500 mt-2">Kapasitas</div>
              <div class="text-sm font-bold text-navy mt-0.5">{{ fasilitasItem.kapasitas }} org</div>
            </div>

            <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-3 text-center shadow-2xs">
              <div class="w-8 h-8 mx-auto rounded-xl bg-brand-soft text-brand flex items-center justify-center">
                <f7-icon ios="f7:square_grid_2x2_fill" md="material:square_foot" size="18px"></f7-icon>
              </div>
              <div class="text-[11px] text-slate-500 mt-2">Luas</div>
              <div class="text-sm font-bold text-navy mt-0.5">{{ fasilitasItem.luas }}</div>
            </div>

            <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-3 text-center shadow-2xs">
              <div class="w-8 h-8 mx-auto rounded-xl bg-brand-soft text-brand flex items-center justify-center">
                <f7-icon ios="f7:clock_fill" md="material:schedule" size="18px"></f7-icon>
              </div>
              <div class="text-[11px] text-slate-500 mt-2">Jam buka</div>
              <div class="text-xs font-bold text-navy mt-1 leading-tight">{{ fasilitasItem.jamOperasional }}</div>
            </div>
          </div>

          <!-- Chip Perlengkapan -->
          <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-4 shadow-2xs">
            <h2 class="m-0 text-sm font-bold text-navy">Perlengkapan</h2>
            <div class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="eq in fasilitasItem.perlengkapan"
                :key="eq.label"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-soft text-brand-dark text-xs font-semibold border border-solid border-blue-100"
              >
                <f7-icon :ios="eq.iconIos" :md="eq.iconMd" size="15px" class="text-brand"></f7-icon>
                <span>{{ eq.label }}</span>
              </span>
            </div>
          </div>

          <!-- Daftar Aturan Pemakaian -->
          <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-4 shadow-2xs">
            <h2 class="m-0 text-sm font-bold text-navy">Aturan Pemakaian</h2>
            <ul class="m-0 mt-3 p-0 list-none space-y-2.5">
              <li
                v-for="(rule, idx) in fasilitasItem.aturan"
                :key="idx"
                class="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed"
              >
                <span class="shrink-0 w-5 h-5 rounded-full bg-surface text-brand font-bold text-[11px] flex items-center justify-center border border-solid border-slate-200 mt-0.5">
                  {{ idx + 1 }}
                </span>
                <span>{{ rule }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </template>

    <div v-else class="px-4 py-10 text-center">
      <p class="m-0 text-sm font-semibold text-navy">Fasilitas tidak ditemukan</p>
      <p class="m-0 mt-1 text-xs text-slate-500">Data ruang yang diminta tidak tersedia.</p>
    </div>

    <!-- Sticky Bottom CTA -->
    <template #fixed>
      <div
        v-if="fasilitasItem"
        class="rp-sticky-bar bg-white/95 backdrop-blur-md border-t border-solid border-slate-200 px-4 py-3"
      >
        <f7-button
          large
          fill
          :href="`/fasilitas/${fasilitasItem.id}/ketersediaan/`"
          class="font-semibold"
        >
          Lihat Ketersediaan
        </f7-button>
      </div>
    </template>
  </f7-page>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'framework7-vue';

const props = defineProps({
  f7route: Object,
});

const fasilitas = useStore('fasilitas');
const sliderRef = ref(null);
const activeSlide = ref(0);

const fasilitasItem = computed(() => {
  const id = props.f7route?.params?.id;
  return fasilitas.value.find((item) => item.id === id) || fasilitas.value[0] || null;
});

const statusBadgeClass = computed(() => {
  const st = fasilitasItem.value?.statusKetersediaan;
  if (st === 'tersedia') return 'bg-emerald-50 text-ok border-emerald-200';
  if (st === 'menunggu') return 'bg-amber-50 text-warn border-amber-200';
  return 'bg-red-50 text-danger border-red-200';
});

const statusDotClass = computed(() => {
  const st = fasilitasItem.value?.statusKetersediaan;
  if (st === 'tersedia') return 'bg-ok';
  if (st === 'menunggu') return 'bg-warn';
  return 'bg-danger';
});

const handleSliderScroll = () => {
  const el = sliderRef.value;
  if (!el || !el.clientWidth) return;
  activeSlide.value = Math.round(el.scrollLeft / el.clientWidth);
};

const scrollToSlide = (idx) => {
  const el = sliderRef.value;
  if (!el) return;
  el.scrollTo({
    left: idx * el.clientWidth,
    behavior: 'smooth',
  });
  activeSlide.value = idx;
};
</script>
