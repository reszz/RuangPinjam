<template>
  <f7-page name="admin-pemantauan">
    <f7-navbar title="Pemantauan Sarpras" back-link="Kembali">
      <f7-nav-right>
        <f7-link href="/admin/scan-qr/">
          <f7-icon ios="f7:qrcode_viewfinder" md="material:qr_code_scanner" size="22px" class="text-brand"></f7-icon>
        </f7-link>
      </f7-nav-right>
    </f7-navbar>

    <div class="px-4 pt-3 pb-28 space-y-4">
      <!-- Kartu Ringkasan Navy: Ruang Sedang Terpakai -->
      <div
        class="rounded-3xl p-5 text-white relative overflow-hidden shadow-md"
        style="background: linear-gradient(135deg, #0F172A 0%, #172554 100%);"
      >
        <div
          class="pointer-events-none absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-20"
          style="background: radial-gradient(circle, #3B82F6 0%, transparent 70%);"
        ></div>

        <div class="relative flex items-start justify-between gap-3">
          <div>
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-200 border border-solid border-blue-400/30">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Mode Admin Sarpras</span>
            </div>
            <div class="text-xs text-slate-300 mt-3">Ruang sedang terpakai</div>
            <div class="flex items-baseline gap-1.5 mt-0.5">
              <span class="text-3xl font-bold text-white">{{ ruangTerpakaiCount }}</span>
              <span class="text-sm text-slate-300">/ {{ fasilitas.length }} ruang</span>
            </div>
          </div>

          <div class="w-12 h-12 rounded-2xl bg-white/10 border border-solid border-white/15 flex items-center justify-center shrink-0">
            <f7-icon ios="f7:building_2_fill" md="material:domain" size="24px" color="white"></f7-icon>
          </div>
        </div>

        <!-- Bar Okupansi -->
        <div class="relative mt-4">
          <div class="flex items-center justify-between text-[11px] text-slate-300 mb-1.5">
            <span>Okupansi fasilitas saat ini</span>
            <span class="font-bold text-white">{{ okupansiPersen }}%</span>
          </div>
          <div class="w-full h-2 rounded-full bg-white/15 overflow-hidden">
            <div
              class="h-full rounded-full bg-brand transition-all"
              :style="{ width: `${okupansiPersen}%` }"
            ></div>
          </div>
        </div>
      </div>

      <!-- 2 Kartu Angka: Menunggu Persetujuan & Peminjaman Hari Ini -->
      <div class="grid grid-cols-2 gap-3">
        <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-4 shadow-2xs">
          <div class="w-9 h-9 rounded-xl bg-amber-50 text-warn flex items-center justify-center">
            <f7-icon ios="f7:clock_fill" md="material:pending_actions" size="20px"></f7-icon>
          </div>
          <div class="text-2xl font-bold text-navy mt-2.5">{{ menungguCount }}</div>
          <div class="text-xs font-medium text-slate-500 mt-0.5">Menunggu persetujuan</div>
        </div>

        <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-4 shadow-2xs">
          <div class="w-9 h-9 rounded-xl bg-brand-soft text-brand flex items-center justify-center">
            <f7-icon ios="f7:calendar_today" md="material:today" size="20px"></f7-icon>
          </div>
          <div class="text-2xl font-bold text-navy mt-2.5">{{ peminjamanHariIniCount }}</div>
          <div class="text-xs font-medium text-slate-500 mt-0.5">Peminjaman hari ini</div>
        </div>
      </div>

      <!-- Grafik Batang Pemakaian Mingguan Sederhana -->
      <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-4 shadow-2xs">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="m-0 text-sm font-bold text-navy">Pemakaian Mingguan</h2>
            <p class="m-0 mt-0.5 text-[11px] text-slate-500">Jumlah sesi peminjaman ruang per hari</p>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-soft text-brand">
            {{ totalMingguan }} sesi
          </span>
        </div>

        <div class="grid grid-cols-7 gap-2 items-end h-36 pt-4">
          <div
            v-for="bar in weeklyChart"
            :key="bar.hari"
            class="flex flex-col items-center justify-end h-full gap-1.5"
          >
            <span
              class="text-[11px] font-bold"
              :class="bar.isToday ? 'text-brand' : 'text-slate-500'"
            >
              {{ bar.jumlah }}
            </span>
            <div class="w-full max-w-8 flex-1 flex items-end justify-center bg-surface rounded-xl overflow-hidden p-0.5">
              <div
                class="w-full rounded-lg transition-all"
                :class="bar.isToday ? 'bg-brand' : 'bg-blue-200'"
                :style="{ height: `${Math.max(12, Math.round((bar.jumlah / maxWeekly) * 100))}%` }"
              ></div>
            </div>
            <span
              class="text-[10px] font-semibold"
              :class="bar.isToday ? 'text-brand' : 'text-slate-400'"
            >
              {{ bar.hari }}
            </span>
          </div>
        </div>
      </div>

      <!-- Daftar Sedang Berlangsung -->
      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <h2 class="m-0 text-sm font-bold text-navy">Sedang Berlangsung</h2>
          <span class="text-xs text-slate-500">{{ sedangBerlangsungList.length }} jadwal</span>
        </div>

        <div v-if="sedangBerlangsungList.length > 0" class="space-y-2.5">
          <div
            v-for="item in sedangBerlangsungList"
            :key="item.id"
            role="button"
            tabindex="0"
            class="rounded-2xl bg-white border border-solid border-slate-200/90 p-4 shadow-2xs transition active:scale-[0.99] cursor-pointer"
            @click="props.f7router.navigate(`/peminjaman/${item.id}/`)"
            @keydown.enter="props.f7router.navigate(`/peminjaman/${item.id}/`)"
          >
            <div class="flex items-start justify-between gap-2.5">
              <div class="min-w-0 flex-1">
                <div class="text-[11px] font-mono text-slate-400">{{ item.kodeBooking }}</div>
                <div class="text-sm font-bold text-navy mt-0.5 truncate">{{ item.namaFasilitas }}</div>
                <div class="text-xs text-slate-500 mt-0.5">{{ item.gedung }}</div>
              </div>
              <span
                class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-solid"
                :class="
                  item.checkedIn
                    ? 'bg-emerald-50 text-ok border-emerald-200'
                    : 'bg-amber-50 text-warn border-amber-200'
                "
              >
                <span
                  class="w-1.5 h-1.5 rounded-full"
                  :class="item.checkedIn ? 'bg-ok' : 'bg-warn'"
                ></span>
                <span>{{ item.checkedIn ? 'Sudah Check-in' : 'Belum Check-in' }}</span>
              </span>
            </div>

            <div class="mt-2.5 pt-2.5 border-t border-solid border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-600">
              <span class="truncate">{{ item.peminjam }}</span>
              <span class="shrink-0 font-semibold text-navy">
                {{ item.jamMulai }} - {{ item.jamSelesai }}
              </span>
            </div>
          </div>
        </div>

        <div
          v-else
          class="rounded-2xl bg-white border border-solid border-slate-200 p-5 text-center text-xs text-slate-500"
        >
          Tidak ada peminjaman aktif yang sedang berlangsung saat ini.
        </div>
      </div>
    </div>

    <!-- Tombol Cepat Menuju Scan QR Check-in -->
    <template #fixed>
      <div class="rp-sticky-bar bg-white/95 backdrop-blur-md border-t border-solid border-slate-200 px-4 py-3">
        <f7-button large fill href="/admin/scan-qr/" class="font-semibold">
          <f7-icon ios="f7:qrcode_viewfinder" md="material:qr_code_scanner" size="19px" class="mr-1.5"></f7-icon>
          <span>Scan QR Check-in</span>
        </f7-button>
      </div>
    </template>
  </f7-page>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'framework7-vue';

const props = defineProps({
  f7router: Object,
});

const fasilitas = useStore('fasilitas');
const jadwalPeminjaman = useStore('jadwalPeminjaman');
const jadwalAktifHariIni = useStore('jadwalAktifHariIni');

const sedangBerlangsungList = computed(() =>
  jadwalPeminjaman.value.filter((item) =>
    ['berlangsung', 'disetujui'].includes(item.status),
  ),
);

const ruangTerpakaiCount = computed(() => {
  const fromBookings = new Set(sedangBerlangsungList.value.map((item) => item.fasilitasId));
  const fromStatus = fasilitas.value.filter((item) => item.statusKetersediaan === 'penuh');
  fromStatus.forEach((r) => fromBookings.add(r.id));
  return Math.min(fasilitas.value.length, fromBookings.size);
});

const okupansiPersen = computed(() => {
  if (!fasilitas.value.length) return 0;
  return Math.round((ruangTerpakaiCount.value / fasilitas.value.length) * 100);
});

const menungguCount = computed(
  () => jadwalPeminjaman.value.filter((item) => item.status === 'menunggu').length,
);

const peminjamanHariIniCount = computed(() =>
  Math.max(jadwalAktifHariIni.value.length, sedangBerlangsungList.value.length),
);

const todayWeekdayIndex = (new Date().getDay() + 6) % 7; // 0=Sen .. 6=Min

const weeklyChart = computed(() => {
  const baseData = [
    { hari: 'Sen', jumlah: 9 },
    { hari: 'Sel', jumlah: 12 },
    { hari: 'Rab', jumlah: 10 },
    { hari: 'Kam', jumlah: 14 },
    { hari: 'Jum', jumlah: 11 },
    { hari: 'Sab', jumlah: 6 },
    { hari: 'Min', jumlah: 3 },
  ];
  return baseData.map((item, idx) => ({
    ...item,
    isToday: idx === todayWeekdayIndex,
  }));
});

const maxWeekly = computed(() => Math.max(...weeklyChart.value.map((d) => d.jumlah), 1));
const totalMingguan = computed(() =>
  weeklyChart.value.reduce((acc, item) => acc + item.jumlah, 0),
);
</script>
