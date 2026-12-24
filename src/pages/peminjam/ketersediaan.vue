<template>
  <f7-page name="ketersediaan">
    <f7-navbar title="Ketersediaan Ruang" back-link="Kembali"></f7-navbar>

    <div v-if="fasilitasItem" class="px-4 pt-3 pb-28 space-y-4">
      <!-- Ringkasan Fasilitas -->
      <div class="rounded-2xl bg-white border border-solid border-slate-200/90 p-3.5 shadow-2xs flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="text-[11px] font-semibold uppercase tracking-wide text-brand">
            {{ fasilitasItem.kategori }} · {{ fasilitasItem.kode }}
          </div>
          <h1 class="m-0 mt-0.5 text-base font-bold text-navy truncate">
            {{ fasilitasItem.nama }}
          </h1>
          <p class="m-0 mt-0.5 text-xs text-slate-500">
            {{ fasilitasItem.gedung }} · {{ fasilitasItem.lantai }} · Kapasitas {{ fasilitasItem.kapasitas }} org
          </p>
        </div>
        <div class="shrink-0 w-10 h-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center">
          <f7-icon ios="f7:calendar" md="material:event_available" size="20px"></f7-icon>
        </div>
      </div>

      <!-- Switcher Tampilan: Hari / Minggu / Bulan -->
      <div class="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-slate-200/70">
        <button
          v-for="mode in viewModes"
          :key="mode.id"
          type="button"
          class="py-2 rounded-xl text-xs font-semibold border-0 transition cursor-pointer"
          :class="
            viewMode === mode.id
              ? 'bg-white text-brand shadow-xs'
              : 'bg-transparent text-slate-600'
          "
          @click="viewMode = mode.id"
        >
          {{ mode.label }}
        </button>
      </div>

      <!-- Strip Tanggal Mingguan (tampil di Hari & Minggu) -->
      <div v-if="viewMode === 'hari' || viewMode === 'minggu'" class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-navy">{{ selectedDateFullLabel }}</span>
          <span class="text-[11px] text-slate-500">Pilih tanggal</span>
        </div>

        <div class="grid grid-cols-7 gap-1.5">
          <button
            v-for="day in weekDays"
            :key="day.iso"
            type="button"
            class="flex flex-col items-center justify-center py-2.5 px-1 rounded-2xl border border-solid transition cursor-pointer"
            :class="
              selectedDateIso === day.iso
                ? 'bg-brand text-white border-brand shadow-xs'
                : 'bg-white text-navy border-slate-200'
            "
            @click="selectDate(day.iso)"
          >
            <span
              class="text-[10px] font-medium"
              :class="selectedDateIso === day.iso ? 'text-blue-100' : 'text-slate-400'"
            >
              {{ day.shortDay }}
            </span>
            <span class="text-sm font-bold mt-0.5">{{ day.dayNum }}</span>
            <span
              class="w-1.5 h-1.5 rounded-full mt-1"
              :class="
                selectedDateIso === day.iso
                  ? 'bg-white'
                  : day.availableCount > 0
                    ? 'bg-ok'
                    : 'bg-danger'
              "
            ></span>
          </button>
        </div>
      </div>

      <!-- Ringkasan Mode Minggu -->
      <div
        v-if="viewMode === 'minggu'"
        class="rounded-2xl bg-white border border-solid border-slate-200/90 p-3.5 shadow-2xs space-y-2.5"
      >
        <div class="text-xs font-bold text-navy">Ringkasan Ketersediaan 7 Hari</div>
        <div class="space-y-2">
          <button
            v-for="day in weekDays"
            :key="`summary-${day.iso}`"
            type="button"
            class="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-solid text-left transition cursor-pointer"
            :class="
              selectedDateIso === day.iso
                ? 'bg-brand-soft border-brand text-navy'
                : 'bg-surface border-slate-200/70 text-slate-700'
            "
            @click="selectDate(day.iso)"
          >
            <div>
              <div class="text-xs font-semibold">{{ day.fullShort }}</div>
              <div class="text-[11px] text-slate-500">
                {{ day.availableCount }} slot tersedia · {{ day.bookedCount }} dipesan
              </div>
            </div>
            <span
              class="px-2 py-0.5 rounded-full text-[11px] font-semibold"
              :class="day.availableCount > 0 ? 'bg-emerald-50 text-ok' : 'bg-red-50 text-danger'"
            >
              {{ day.availableCount > 0 ? `${day.availableCount} kosong` : 'Penuh' }}
            </span>
          </button>
        </div>
      </div>

      <!-- Tampilan Mode Bulan -->
      <div
        v-if="viewMode === 'bulan'"
        class="rounded-2xl bg-white border border-solid border-slate-200/90 p-3.5 shadow-2xs"
      >
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-bold text-navy">{{ currentMonthLabel }}</span>
          <span class="text-[11px] text-slate-500">Ketuk tanggal</span>
        </div>
        <div class="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-slate-400 mb-1.5">
          <span v-for="h in ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']" :key="h">{{ h }}</span>
        </div>
        <div class="grid grid-cols-7 gap-1">
          <div
            v-for="cell in monthCalendarCells"
            :key="cell.key"
            class="flex items-center justify-center"
          >
            <button
              v-if="cell.iso"
              type="button"
              :disabled="cell.isPast"
              class="w-9 h-9 rounded-xl border-0 flex flex-col items-center justify-center text-xs font-semibold transition"
              :class="[
                cell.isPast
                  ? 'bg-transparent text-slate-300 cursor-not-allowed'
                  : selectedDateIso === cell.iso
                    ? 'bg-brand text-white shadow-xs cursor-pointer'
                    : 'bg-surface text-navy cursor-pointer',
              ]"
              @click="!cell.isPast && selectDate(cell.iso)"
            >
              <span>{{ cell.dayNum }}</span>
              <span
                v-if="!cell.isPast"
                class="w-1 h-1 rounded-full mt-0.5"
                :class="
                  selectedDateIso === cell.iso
                    ? 'bg-white'
                    : cell.availableCount > 0
                      ? 'bg-ok'
                      : 'bg-danger'
                "
              ></span>
            </button>
          </div>
        </div>
      </div>

      <!-- Legenda Status -->
      <div class="rounded-2xl bg-white border border-solid border-slate-200/90 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-600">
        <span class="inline-flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-ok"></span>
          Tersedia
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-warn"></span>
          Menunggu
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-danger"></span>
          Dipesan
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
          Perawatan
        </span>
      </div>

      <!-- Timeline Slot Waktu (07.00 - 17.00) -->
      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <h2 class="m-0 text-sm font-bold text-navy">Slot Waktu (07.00 – 17.00)</h2>
          <button
            v-if="selectedSlots.length > 0"
            type="button"
            class="border-0 bg-transparent text-xs font-semibold text-brand cursor-pointer p-0"
            @click="selectedSlots = []"
          >
            Reset pilihan
          </button>
        </div>

        <div class="space-y-2">
          <div
            v-for="slot in dailySlots"
            :key="slot.start"
            class="flex items-stretch gap-2.5"
          >
            <!-- Kolom Jam -->
            <div class="w-12 shrink-0 pt-3 text-right">
              <div class="text-xs font-bold text-navy">{{ slot.start }}</div>
              <div class="text-[10px] text-slate-400">{{ slot.end }}</div>
            </div>

            <!-- Kartu Slot -->
            <button
              type="button"
              :disabled="slot.status !== 'tersedia'"
              class="flex-1 min-w-0 flex items-center justify-between gap-3 px-3.5 py-3 rounded-2xl border border-solid text-left transition"
              :class="slotCardClass(slot)"
              @click="toggleSlot(slot)"
            >
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <span
                    class="w-2 h-2 rounded-full shrink-0"
                    :class="slotDotClass(slot)"
                  ></span>
                  <span
                    class="text-xs font-bold"
                    :class="isSlotSelected(slot.start) ? 'text-white' : 'text-navy'"
                  >
                    {{ slot.start }} - {{ slot.end }} WIB
                  </span>
                </div>
                <p
                  class="m-0 mt-1 text-[11px] truncate"
                  :class="isSlotSelected(slot.start) ? 'text-blue-100' : 'text-slate-500'"
                >
                  {{ isSlotSelected(slot.start) ? 'Slot dipilih untuk pengajuan' : slot.keterangan }}
                </p>
              </div>

              <div class="shrink-0 flex items-center gap-1.5">
                <template v-if="isSlotSelected(slot.start)">
                  <span class="text-[11px] font-semibold text-white">Dipilih</span>
                  <f7-icon
                    ios="f7:checkmark_circle_fill"
                    md="material:check_circle"
                    size="20px"
                    color="white"
                  ></f7-icon>
                </template>
                <template v-else>
                  <span
                    class="px-2 py-0.5 rounded-full text-[11px] font-semibold border border-solid"
                    :class="slotStatusPillClass(slot.status)"
                  >
                    {{ slotStatusLabel(slot.status) }}
                  </span>
                </template>
              </div>
            </button>
          </div>
        </div>
      </div>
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
          :disabled="selectedSlots.length === 0"
          class="font-semibold"
          @click="goToPengajuan"
        >
          {{
            selectedSlots.length > 0
              ? `Ajukan · ${selectedRangeLabel}`
              : 'Pilih slot tersedia untuk mengajukan'
          }}
        </f7-button>
      </div>
    </template>
  </f7-page>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'framework7-vue';
import store from '../../js/store.js';

const props = defineProps({
  f7route: Object,
  f7router: Object,
});

const fasilitas = useStore('fasilitas');

const viewModes = [
  { id: 'hari', label: 'Hari' },
  { id: 'minggu', label: 'Minggu' },
  { id: 'bulan', label: 'Bulan' },
];
const viewMode = ref('hari');

const hours = [
  { start: '07.00', end: '08.00' },
  { start: '08.00', end: '09.00' },
  { start: '09.00', end: '10.00' },
  { start: '10.00', end: '11.00' },
  { start: '11.00', end: '12.00' },
  { start: '12.00', end: '13.00' },
  { start: '13.00', end: '14.00' },
  { start: '14.00', end: '15.00' },
  { start: '15.00', end: '16.00' },
  { start: '16.00', end: '17.00' },
];

const formatIso = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const todayDate = new Date();
todayDate.setHours(0, 0, 0, 0);
const todayIso = formatIso(todayDate);

const selectedDateIso = ref(todayIso);
const selectedSlots = ref([]);

const fasilitasItem = computed(() => {
  const id = props.f7route?.params?.id || props.f7route?.params?.fasilitasId;
  return fasilitas.value.find((item) => item.id === id) || fasilitas.value[0] || null;
});

const getDayOffsetFromToday = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - todayDate.getTime()) / (1000 * 60 * 60 * 24));
};

const getSlotsForDate = (iso) => {
  const item = fasilitasItem.value;
  if (!item) return [];
  const offset = getDayOffsetFromToday(iso);
  const basePattern = item.slotPola || {};

  return hours.map((h, idx) => {
    const base = basePattern[h.start] || { status: 'tersedia', keterangan: 'Siap dipinjam' };
    if (offset === 0) {
      return { ...h, ...base };
    }
    // Variasi deterministik untuk hari-hari berikutnya agar kalender realistis
    if (h.start === '12.00') {
      return { ...h, status: 'perawatan', keterangan: 'Istirahat & pengecekan ruang' };
    }
    const seed = (idx + offset * 3 + item.id.charCodeAt(item.id.length - 1)) % 7;
    if (seed === 0 || seed === 4) {
      return { ...h, status: 'dipesan', keterangan: 'Jadwal perkuliahan / kegiatan rutin' };
    }
    if (seed === 2) {
      return { ...h, status: 'menunggu', keterangan: 'Menunggu persetujuan admin' };
    }
    return { ...h, status: 'tersedia', keterangan: 'Siap dipinjam' };
  });
};

const dailySlots = computed(() => getSlotsForDate(selectedDateIso.value));

const weekDays = computed(() => {
  const shortDayFmt = new Intl.DateTimeFormat('id-ID', { weekday: 'short' });
  const fullShortFmt = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(todayDate);
    d.setDate(todayDate.getDate() + i);
    const iso = formatIso(d);
    const slots = getSlotsForDate(iso);
    const availableCount = slots.filter((s) => s.status === 'tersedia').length;
    const bookedCount = slots.filter((s) => s.status === 'dipesan').length;
    return {
      iso,
      dayNum: d.getDate(),
      shortDay: shortDayFmt.format(d).replace('.', ''),
      fullShort: fullShortFmt.format(d),
      availableCount,
      bookedCount,
    };
  });
});

const selectedDateFullLabel = computed(() => {
  const [y, m, d] = selectedDateIso.value.split('-').map(Number);
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(y, m - 1, d));
});

const currentMonthLabel = computed(() =>
  new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(todayDate),
);

const monthCalendarCells = computed(() => {
  const year = todayDate.getFullYear();
  const month = todayDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];

  for (let i = 0; i < firstDay; i += 1) {
    cells.push({ key: `empty-${i}`, iso: null });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const d = new Date(year, month, day);
    d.setHours(0, 0, 0, 0);
    const iso = formatIso(d);
    const isPast = d.getTime() < todayDate.getTime();
    const availableCount = isPast
      ? 0
      : getSlotsForDate(iso).filter((s) => s.status === 'tersedia').length;
    cells.push({
      key: iso,
      iso,
      dayNum: day,
      isPast,
      availableCount,
    });
  }
  return cells;
});

const selectDate = (iso) => {
  selectedDateIso.value = iso;
  selectedSlots.value = [];
};

const isSlotSelected = (start) => selectedSlots.value.includes(start);

const toggleSlot = (slot) => {
  if (slot.status !== 'tersedia') return;
  if (isSlotSelected(slot.start)) {
    selectedSlots.value = selectedSlots.value.filter((s) => s !== slot.start);
  } else {
    selectedSlots.value = [...selectedSlots.value, slot.start].sort();
  }
};

const selectedRange = computed(() => {
  if (selectedSlots.value.length === 0) return null;
  const sorted = [...selectedSlots.value].sort();
  const firstStart = sorted[0];
  const lastStart = sorted[sorted.length - 1];
  const lastObj = hours.find((h) => h.start === lastStart);
  return {
    jamMulai: firstStart,
    jamSelesai: lastObj ? lastObj.end : lastStart,
    slots: sorted,
  };
});

const selectedRangeLabel = computed(() => {
  if (!selectedRange.value) return '';
  return `${selectedRange.value.jamMulai} - ${selectedRange.value.jamSelesai}`;
});

const slotCardClass = (slot) => {
  if (isSlotSelected(slot.start)) {
    return 'bg-brand border-brand text-white shadow-sm cursor-pointer';
  }
  if (slot.status === 'tersedia') {
    return 'bg-white border-slate-200/90 hover:border-brand cursor-pointer';
  }
  if (slot.status === 'menunggu') {
    return 'bg-amber-50/50 border-amber-200/80 opacity-85 cursor-not-allowed';
  }
  if (slot.status === 'dipesan') {
    return 'bg-red-50/40 border-red-200/70 opacity-80 cursor-not-allowed';
  }
  return 'bg-slate-100/80 border-slate-200 opacity-75 cursor-not-allowed';
};

const slotDotClass = (slot) => {
  if (isSlotSelected(slot.start)) return 'bg-white';
  if (slot.status === 'tersedia') return 'bg-ok';
  if (slot.status === 'menunggu') return 'bg-warn';
  if (slot.status === 'dipesan') return 'bg-danger';
  return 'bg-slate-400';
};

const slotStatusPillClass = (status) => {
  if (status === 'tersedia') return 'bg-emerald-50 text-ok border-emerald-200';
  if (status === 'menunggu') return 'bg-amber-50 text-warn border-amber-200';
  if (status === 'dipesan') return 'bg-red-50 text-danger border-red-200';
  return 'bg-slate-100 text-slate-600 border-slate-200';
};

const slotStatusLabel = (status) => {
  if (status === 'tersedia') return 'Tersedia';
  if (status === 'menunggu') return 'Menunggu';
  if (status === 'dipesan') return 'Dipesan';
  return 'Perawatan';
};

const goToPengajuan = () => {
  if (!fasilitasItem.value || !selectedRange.value) return;
  const { jamMulai, jamSelesai, slots } = selectedRange.value;
  store.dispatch('setDraftPengajuan', {
    fasilitasId: fasilitasItem.value.id,
    tanggal: selectedDateIso.value,
    jamMulai,
    jamSelesai,
    slots,
  });
  const query = new URLSearchParams({
    fasilitasId: fasilitasItem.value.id,
    tanggal: selectedDateIso.value,
    jamMulai,
    jamSelesai,
  }).toString();
  props.f7router.navigate(`/pengajuan/baru/?${query}`);
};
</script>
