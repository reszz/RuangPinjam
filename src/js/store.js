import { createStore } from 'framework7/lite';

const formatIsoDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const getOffsetIso = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatIsoDate(date);
};

const today = getOffsetIso(0);
const tomorrow = getOffsetIso(1);
const yesterday = getOffsetIso(-1);

const store = createStore({
  state: {
    user: {
      id: 'usr-001',
      nama: 'Ahmad Fauzan',
      namaDepan: 'Fauzan',
      nim: '24010042',
      email: 'ahmad.fauzan@kampus.ac.id',
      fakultas: 'Fakultas Teknologi Informasi',
      prodi: 'Teknik Informatika',
      role: 'peminjam', // 'peminjam' | 'admin'
      isAuthenticated: true,
    },
    fasilitas: [
      {
        id: 'fas-01',
        kode: 'LAB-KOM-01',
        nama: 'Lab Komputer Terpadu 01',
        kategori: 'Lab',
        gedung: 'Gedung FTI',
        lantai: 'Lt. 2',
        kapasitas: 40,
        luas: '84 m²',
        jamOperasional: '07.00 - 17.00',
        statusKetersediaan: 'tersedia',
        statusLabel: 'Tersedia hari ini',
        perlengkapan: [
          { label: '40 PC Desktop', iconIos: 'f7:desktopcomputer', iconMd: 'material:computer' },
          { label: 'Proyektor FHD', iconIos: 'f7:tv', iconMd: 'material:cast' },
          { label: 'AC Sentral', iconIos: 'f7:snow', iconMd: 'material:ac_unit' },
          { label: 'Wi-Fi 6', iconIos: 'f7:wifi', iconMd: 'material:wifi' },
        ],
        aturan: [
          'Dilarang membawa makanan dan minuman ke area meja komputer.',
          'Wajib check-in menggunakan Bukti QR ke petugas lab maksimal 15 menit sebelum jadwal.',
          'Matikan proyektor dan pastikan seluruh PC dalam kondisi shut down setelah selesai.',
          'Laporkan segera jika terdapat kendala perangkat keras atau jaringan.',
        ],
        fotoSlides: [
          {
            judul: 'Area Praktikum Utama',
            subjudul: '40 workstation tertata ergonomis dengan jaringan LAN gigabit',
            gradient: 'linear-gradient(135deg, #1D4ED8 0%, #1E3A8A 60%, #0F172A 100%)',
            badge: 'Tampak Depan',
          },
          {
            judul: 'Meja Instruktur & Proyektor',
            subjudul: 'Dilengkapi dual screen proyeksi dan sistem audio ruang',
            gradient: 'linear-gradient(135deg, #1E40AF 0%, #312E81 60%, #0F172A 100%)',
            badge: 'Area Dosen',
          },
          {
            judul: 'Rak Jaringan & Panel Kontrol',
            subjudul: 'Akses Wi-Fi 6 berkecepatan tinggi untuk seluruh peserta',
            gradient: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #1D4ED8 100%)',
            badge: 'Fasilitas Teknis',
          },
        ],
        deskripsi:
          'Laboratorium komputasi dengan 40 unit PC siap pakai untuk praktikum pemrograman, ujian berbasis komputer, dan pelatihan perangkat lunak.',
        slotPola: {
          '07.00': { status: 'dipesan', keterangan: 'Praktikum Basis Data' },
          '08.00': { status: 'dipesan', keterangan: 'Praktikum Basis Data' },
          '09.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '10.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '11.00': { status: 'menunggu', keterangan: 'Menunggu persetujuan HMTI' },
          '12.00': { status: 'perawatan', keterangan: 'Istirahat & cek perangkat' },
          '13.00': { status: 'dipesan', keterangan: 'Praktikum Pemrograman Mobile' },
          '14.00': { status: 'dipesan', keterangan: 'Praktikum Pemrograman Mobile' },
          '15.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '16.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
        },
      },
      {
        id: 'fas-02',
        kode: 'KLS-B301',
        nama: 'Ruang Kelas B-301',
        kategori: 'Ruang Kelas',
        gedung: 'Gedung Kuliah B',
        lantai: 'Lt. 3',
        kapasitas: 50,
        luas: '68 m²',
        jamOperasional: '07.00 - 17.00',
        statusKetersediaan: 'menunggu',
        statusLabel: '1 slot menunggu',
        perlengkapan: [
          { label: 'Proyektor', iconIos: 'f7:tv', iconMd: 'material:cast' },
          { label: 'Whiteboard', iconIos: 'f7:rectangle_on_rectangle', iconMd: 'material:dashboard' },
          { label: 'AC Split', iconIos: 'f7:snow', iconMd: 'material:ac_unit' },
          { label: 'Audio Ruang', iconIos: 'f7:speaker_2_fill', iconMd: 'material:volume_up' },
        ],
        aturan: [
          'Susun kembali kursi dan meja sesuai tata letak semula setelah kegiatan.',
          'Hapus seluruh tulisan di papan tulis sebelum meninggalkan ruangan.',
          'Matikan AC, lampu, dan proyektor saat ruang tidak lagi digunakan.',
        ],
        fotoSlides: [
          {
            judul: 'Ruang Kuliah B-301',
            subjudul: 'Pencahayaan alami optimal dengan 50 kursi ergonomis',
            gradient: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 60%, #0F172A 100%)',
            badge: 'Interior Kelas',
          },
          {
            judul: 'Papan Tulis & Layar Proyeksi',
            subjudul: 'Layar elektrik 120 inci dengan konektivitas HDMI & USB-C',
            gradient: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 60%, #0F172A 100%)',
            badge: 'Media Ajar',
          },
        ],
        deskripsi:
          'Ruang kelas reguler berkapasitas 50 mahasiswa untuk perkuliahan pengganti, responsi, diskusi kelompok besar, dan seminar kelas.',
        slotPola: {
          '07.00': { status: 'dipesan', keterangan: 'Kuliah Struktur Data' },
          '08.00': { status: 'dipesan', keterangan: 'Kuliah Struktur Data' },
          '09.00': { status: 'menunggu', keterangan: 'Pengajuan Responsi Kalkulus' },
          '10.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '11.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '12.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '13.00': { status: 'dipesan', keterangan: 'Kuliah Rekayasa Perangkat Lunak' },
          '14.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '15.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '16.00': { status: 'perawatan', keterangan: 'Pembersihan rutin gedung' },
        },
      },
      {
        id: 'fas-03',
        kode: 'AUL-REKT',
        nama: 'Aula Utama Rektorat',
        kategori: 'Aula',
        gedung: 'Gedung Rektorat',
        lantai: 'Lt. 3',
        kapasitas: 250,
        luas: '320 m²',
        jamOperasional: '07.00 - 17.00',
        statusKetersediaan: 'tersedia',
        statusLabel: 'Tersedia hari ini',
        perlengkapan: [
          { label: 'LED Videotron', iconIos: 'f7:tv', iconMd: 'material:live_tv' },
          { label: 'Sound System', iconIos: 'f7:speaker_3_fill', iconMd: 'material:campaign' },
          { label: '4 Mic Wireless', iconIos: 'f7:mic_fill', iconMd: 'material:mic' },
          { label: 'AC Sentral', iconIos: 'f7:snow', iconMd: 'material:ac_unit' },
        ],
        aturan: [
          'Wajib melampirkan surat izin kegiatan organisasi/fakultas untuk acara >100 peserta.',
          'Koordinasi teknis audio & LED dilakukan bersama operator gedung minimal H-1.',
          'Dilarang menempel dekorasi permanen pada dinding panel akustik.',
          'Kebersihan aula menjadi tanggung jawab panitia penyelenggara.',
        ],
        fotoSlides: [
          {
            judul: 'Panggung & LED Videotron',
            subjudul: 'Kapasitas hingga 250 kursi teater dengan akustik auditorium',
            gradient: 'linear-gradient(135deg, #0F172A 0%, #1E40AF 55%, #2563EB 100%)',
            badge: 'Panggung Utama',
          },
          {
            judul: 'Area Tribun & Balkon',
            subjudul: 'Akses keluar-masuk luas serta pencahayaan panggung preset',
            gradient: 'linear-gradient(135deg, #1E3A8A 0%, #0F172A 60%, #1D4ED8 100%)',
            badge: 'Area Peserta',
          },
          {
            judul: 'Ruang Operator Audio',
            subjudul: 'Mixer digital 24 channel & kamera dokumentasi terpasang',
            gradient: 'linear-gradient(135deg, #1D4ED8 0%, #0F172A 100%)',
            badge: 'Kontrol Audio',
          },
        ],
        deskripsi:
          'Aula representatif kampus untuk kuliah umum, wisuda prodi, seminar nasional, dan pelantikan organisasi mahasiswa.',
        slotPola: {
          '07.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '08.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '09.00': { status: 'dipesan', keterangan: 'Kuliah Umum Industri Digital' },
          '10.00': { status: 'dipesan', keterangan: 'Kuliah Umum Industri Digital' },
          '11.00': { status: 'dipesan', keterangan: 'Kuliah Umum Industri Digital' },
          '12.00': { status: 'perawatan', keterangan: 'Sterilisasi & penataan kursi' },
          '13.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '14.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '15.00': { status: 'menunggu', keterangan: 'Pengajuan UKM Paduan Suara' },
          '16.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
        },
      },
      {
        id: 'fas-04',
        kode: 'LAP-FTS-01',
        nama: 'Lapangan Futsal Indoor',
        kategori: 'Lapangan',
        gedung: 'Sport Center',
        lantai: 'Area Barat',
        kapasitas: 120,
        luas: '640 m²',
        jamOperasional: '07.00 - 17.00',
        statusKetersediaan: 'penuh',
        statusLabel: 'Penuh hari ini',
        perlengkapan: [
          { label: 'Lantai Interlock', iconIos: 'f7:sportscourt_fill', iconMd: 'material:sports_soccer' },
          { label: 'Papan Skor LED', iconIos: 'f7:stopwatch_fill', iconMd: 'material:scoreboard' },
          { label: 'Lampu Stadion', iconIos: 'f7:lightbulb_fill', iconMd: 'material:light_mode' },
          { label: 'Tribun Penonton', iconIos: 'f7:person_3_fill', iconMd: 'material:groups' },
        ],
        aturan: [
          'Wajib menggunakan sepatu olahraga bersol karet (non-marking).',
          'Dilarang merokok dan membawa botol kaca di seluruh area Sport Center.',
          'Penggunaan di luar jam operasional wajib izin tertulis dari bagian Kemahasiswaan.',
        ],
        fotoSlides: [
          {
            judul: 'Arena Futsal Standar Kampus',
            subjudul: 'Permukaan interlock anti-slip lengkap dengan gawang dan jaring pengaman',
            gradient: 'linear-gradient(135deg, #0F172A 0%, #1D4ED8 65%, #3B82F6 100%)',
            badge: 'Arena Utama',
          },
          {
            judul: 'Tribun & Papan Skor',
            subjudul: 'Menampung hingga 120 penonton dengan papan skor digital',
            gradient: 'linear-gradient(135deg, #1E40AF 0%, #0F172A 100%)',
            badge: 'Tribun',
          },
        ],
        deskripsi:
          'Fasilitas olahraga indoor untuk latihan UKM futsal, pertandingan antarfakultas, serta kegiatan olahraga sivitas akademika.',
        slotPola: {
          '07.00': { status: 'dipesan', keterangan: 'Latihan UKM Futsal Putra' },
          '08.00': { status: 'dipesan', keterangan: 'Latihan UKM Futsal Putra' },
          '09.00': { status: 'dipesan', keterangan: 'Kelas Olahraga MKU' },
          '10.00': { status: 'dipesan', keterangan: 'Kelas Olahraga MKU' },
          '11.00': { status: 'perawatan', keterangan: 'Pembersihan lantai interlock' },
          '12.00': { status: 'dipesan', keterangan: 'Turnamen Internal FTI' },
          '13.00': { status: 'dipesan', keterangan: 'Turnamen Internal FTI' },
          '14.00': { status: 'dipesan', keterangan: 'Turnamen Internal FTI' },
          '15.00': { status: 'dipesan', keterangan: 'Latihan UKM Futsal Putri' },
          '16.00': { status: 'dipesan', keterangan: 'Latihan UKM Futsal Putri' },
        },
      },
      {
        id: 'fas-05',
        kode: 'LAB-IOT-03',
        nama: 'Lab Jaringan & IoT',
        kategori: 'Lab',
        gedung: 'Gedung FTI',
        lantai: 'Lt. 3',
        kapasitas: 30,
        luas: '64 m²',
        jamOperasional: '07.00 - 17.00',
        statusKetersediaan: 'tersedia',
        statusLabel: 'Tersedia hari ini',
        perlengkapan: [
          { label: 'Rack Router', iconIos: 'f7:wifi', iconMd: 'material:router' },
          { label: 'Kit IoT', iconIos: 'f7:cpu', iconMd: 'material:memory' },
          { label: 'Proyektor', iconIos: 'f7:tv', iconMd: 'material:cast' },
          { label: 'AC Sentral', iconIos: 'f7:snow', iconMd: 'material:ac_unit' },
        ],
        aturan: [
          'Peminjaman perangkat mikrokontroler dan kabel patch wajib dicatat di log teknisi.',
          'Kembalikan semua kit praktikum dalam kondisi lengkap sebelum check-out.',
          'Dilarang mengubah konfigurasi router utama tanpa izin asisten lab.',
        ],
        fotoSlides: [
          {
            judul: 'Meja Kerja Jaringan & IoT',
            subjudul: 'Dilengkapi catu daya terukur dan perangkat simulasi jaringan',
            gradient: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 55%, #0F172A 100%)',
            badge: 'Lab IoT',
          },
          {
            judul: 'Rack Server & Switch',
            subjudul: 'Tersedia perangkat router, switch manageable, dan access point',
            gradient: 'linear-gradient(135deg, #0F172A 0%, #1E40AF 100%)',
            badge: 'Perangkat Jaringan',
          },
        ],
        deskripsi:
          'Laboratorium khusus praktikum jaringan komputer, sistem tertanam, dan riset Internet of Things untuk mahasiswa dan dosen.',
        slotPola: {
          '07.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '08.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '09.00': { status: 'dipesan', keterangan: 'Praktikum Jaringan Komputer' },
          '10.00': { status: 'dipesan', keterangan: 'Praktikum Jaringan Komputer' },
          '11.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '12.00': { status: 'perawatan', keterangan: 'Kalibrasi perangkat' },
          '13.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '14.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '15.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '16.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
        },
      },
      {
        id: 'fas-06',
        kode: 'KLS-A104',
        nama: 'Ruang Kelas A-104',
        kategori: 'Ruang Kelas',
        gedung: 'Gedung Kuliah A',
        lantai: 'Lt. 1',
        kapasitas: 36,
        luas: '56 m²',
        jamOperasional: '07.00 - 17.00',
        statusKetersediaan: 'menunggu',
        statusLabel: '1 slot menunggu',
        perlengkapan: [
          { label: 'Smart TV 65"', iconIos: 'f7:tv', iconMd: 'material:tv' },
          { label: 'Whiteboard', iconIos: 'f7:rectangle_on_rectangle', iconMd: 'material:dashboard' },
          { label: 'AC Split', iconIos: 'f7:snow', iconMd: 'material:ac_unit' },
          { label: 'Wi-Fi Kampus', iconIos: 'f7:wifi', iconMd: 'material:wifi' },
        ],
        aturan: [
          'Jaga kebersihan lantai dan buang sampah pada tempatnya.',
          'Gunakan spidol whiteboard non-permanen pada papan tulis.',
          'Pastikan pintu dan jendela terkunci kembali setelah pemakaian.',
        ],
        fotoSlides: [
          {
            judul: 'Ruang Kelas A-104',
            subjudul: 'Akses mudah di lantai dasar, cocok untuk kelas diskusi & presentasi',
            gradient: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #0F172A 100%)',
            badge: 'Lantai Dasar',
          },
        ],
        deskripsi:
          'Ruang kelas modern dengan Smart TV 65 inci yang ideal untuk presentasi kelompok, rapat himpunan, dan kelas tutorial.',
        slotPola: {
          '07.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '08.00': { status: 'dipesan', keterangan: 'Tutorial Algoritma' },
          '09.00': { status: 'dipesan', keterangan: 'Tutorial Algoritma' },
          '10.00': { status: 'menunggu', keterangan: 'Pengajuan Rapat BEM' },
          '11.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '12.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '13.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '14.00': { status: 'dipesan', keterangan: 'Bimbingan Tugas Akhir' },
          '15.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
          '16.00': { status: 'tersedia', keterangan: 'Siap dipinjam' },
        },
      },
    ],
    jadwalPeminjaman: [
      {
        id: 'pmj-101',
        kodeBooking: 'RP-2026-0101',
        fasilitasId: 'fas-01',
        namaFasilitas: 'Lab Komputer Terpadu 01',
        gedung: 'Gedung FTI • Lt. 2',
        tanggal: today,
        jamMulai: '13.00',
        jamSelesai: '15.00',
        keperluan: 'Praktikum Pemrograman Mobile',
        peminjam: 'Ahmad Fauzan (24010042)',
        jumlahPeserta: 32,
        lampiran: 'Surat_Praktikum_Mobile.pdf',
        status: 'disetujui',
        checkedIn: false,
        waktuDiajukan: 'Kemarin, 09.15 WIB',
        waktuDitinjau: 'Kemarin, 11.40 WIB',
        waktuKeputusan: 'Kemarin, 13.05 WIB',
        catatanAdmin: 'Disetujui. Silakan tunjukkan QR ke petugas Lab FTI 15 menit sebelum mulai.',
        qrPayload: 'RUANGPINJAM|RP-2026-0101|fas-01',
      },
      {
        id: 'pmj-102',
        kodeBooking: 'RP-2026-0102',
        fasilitasId: 'fas-03',
        namaFasilitas: 'Aula Utama Rektorat',
        gedung: 'Gedung Rektorat • Lt. 3',
        tanggal: tomorrow,
        jamMulai: '09.00',
        jamSelesai: '11.30',
        keperluan: 'Workshop UI/UX & Capacitor',
        peminjam: 'Himpunan Informatika',
        jumlahPeserta: 120,
        lampiran: 'Surat_Izin_Workshop_HMTI.pdf',
        status: 'menunggu',
        checkedIn: false,
        waktuDiajukan: 'Hari ini, 08.20 WIB',
        waktuDitinjau: 'Sedang ditinjau Admin Sarpras',
        waktuKeputusan: null,
        qrPayload: 'RUANGPINJAM|RP-2026-0102|fas-03',
      },
      {
        id: 'pmj-103',
        kodeBooking: 'RP-2026-0103',
        fasilitasId: 'fas-02',
        namaFasilitas: 'Ruang Kelas B-301',
        gedung: 'Gedung Kuliah B • Lt. 3',
        tanggal: yesterday,
        jamMulai: '10.00',
        jamSelesai: '12.00',
        keperluan: 'Rapat Panitia Seminar Nasional',
        peminjam: 'Ahmad Fauzan (24010042)',
        jumlahPeserta: 28,
        lampiran: 'Surat_Rapat_Semnas.pdf',
        status: 'selesai',
        checkedIn: true,
        waktuDiajukan: '3 hari lalu, 14.00 WIB',
        waktuDitinjau: '2 hari lalu, 09.10 WIB',
        waktuKeputusan: '2 hari lalu, 10.30 WIB',
        catatanAdmin: 'Kegiatan telah selesai dan ruangan dikembalikan dengan baik.',
        qrPayload: 'RUANGPINJAM|RP-2026-0103|fas-02',
      },
      {
        id: 'pmj-104',
        kodeBooking: 'RP-2026-0104',
        fasilitasId: 'fas-04',
        namaFasilitas: 'Lapangan Futsal Indoor',
        gedung: 'Sport Center • Area Barat',
        tanggal: tomorrow,
        jamMulai: '14.00',
        jamSelesai: '16.00',
        keperluan: 'Latihan Sparring Futsal Angkatan',
        peminjam: 'Ahmad Fauzan (24010042)',
        jumlahPeserta: 24,
        lampiran: 'Permohonan_Lapangan_Futsal.pdf',
        status: 'ditolak',
        checkedIn: false,
        waktuDiajukan: 'Kemarin, 15.10 WIB',
        waktuDitinjau: 'Kemarin, 16.05 WIB',
        waktuKeputusan: 'Kemarin, 16.45 WIB',
        alasanPenolakan:
          'Bentrok dengan jadwal turnamen resmi UKM Olahraga tingkat universitas. Silakan pilih hari lain atau fasilitas olahraga alternatif.',
        qrPayload: 'RUANGPINJAM|RP-2026-0104|fas-04',
      },
    ],
    notifikasi: [
      {
        id: 'ntf-01',
        judul: 'Peminjaman Disetujui',
        pesan: 'Pengajuan Lab Komputer Terpadu 01 hari ini pukul 13.00 - 15.00 telah disetujui admin.',
        waktu: '15 menit lalu',
        tipe: 'ok',
        kanal: 'Sistem',
        dibaca: false,
        peminjamanId: 'pmj-101',
      },
      {
        id: 'ntf-02',
        judul: 'Surat Izin Terkirim ke Email',
        pesan: 'Salinan PDF surat izin dan Bukti QR RP-2026-0101 telah dikirim ke ahmad.fauzan@kampus.ac.id.',
        waktu: '18 menit lalu',
        tipe: 'info',
        kanal: 'Email',
        dibaca: false,
        peminjamanId: 'pmj-101',
      },
      {
        id: 'ntf-03',
        judul: 'Menunggu Verifikasi Admin',
        pesan: 'Pengajuan Aula Utama Rektorat untuk besok sedang ditinjau oleh admin sarpras.',
        waktu: '2 jam lalu',
        tipe: 'warn',
        kanal: 'Sistem',
        dibaca: true,
        peminjamanId: 'pmj-102',
      },
      {
        id: 'ntf-04',
        judul: 'Pemberitahuan Penolakan Jadwal',
        pesan: 'Pengajuan Lapangan Futsal Indoor (RP-2026-0104) ditolak karena bentrok jadwal turnamen resmi.',
        waktu: 'Kemarin',
        tipe: 'danger',
        kanal: 'Email',
        dibaca: true,
        peminjamanId: 'pmj-104',
      },
    ],
    draftPengajuan: {
      fasilitasId: null,
      tanggal: today,
      jamMulai: null,
      jamSelesai: null,
      slots: [],
    },
  },
  getters: {
    user({ state }) {
      return state.user;
    },
    fasilitas({ state }) {
      return state.fasilitas;
    },
    jadwalPeminjaman({ state }) {
      return state.jadwalPeminjaman;
    },
    jadwalAktifHariIni({ state }) {
      const hariIni = getOffsetIso(0);
      return state.jadwalPeminjaman.filter(
        (item) =>
          item.tanggal === hariIni &&
          ['disetujui', 'berlangsung', 'menunggu'].includes(item.status),
      );
    },
    peminjamanDisetujuiHariIni({ state }) {
      const hariIni = getOffsetIso(0);
      return (
        state.jadwalPeminjaman.find(
          (item) => item.tanggal === hariIni && item.status === 'disetujui',
        ) || null
      );
    },
    notifikasi({ state }) {
      return state.notifikasi;
    },
    notifikasiBelumDibaca({ state }) {
      return state.notifikasi.filter((item) => !item.dibaca);
    },
    draftPengajuan({ state }) {
      return state.draftPengajuan;
    },
  },
  actions: {
    setUserRole({ state }, role) {
      state.user = { ...state.user, role };
    },
    loginUser({ state }, payload) {
      state.user = {
        ...state.user,
        ...payload,
        isAuthenticated: true,
      };
    },
    logoutUser({ state }) {
      state.user = {
        ...state.user,
        isAuthenticated: false,
      };
    },
    setDraftPengajuan({ state }, draft) {
      state.draftPengajuan = {
        ...state.draftPengajuan,
        ...draft,
      };
    },
    tambahPeminjaman({ state }, peminjaman) {
      state.jadwalPeminjaman = [peminjaman, ...state.jadwalPeminjaman];
    },
    tambahNotifikasi({ state }, notif) {
      state.notifikasi = [
        { kanal: 'Sistem', ...notif },
        ...state.notifikasi,
      ];
    },
    updateStatusPeminjaman({ state }, { id, status, checkedIn }) {
      state.jadwalPeminjaman = state.jadwalPeminjaman.map((item) =>
        item.id === id
          ? {
              ...item,
              ...(status !== undefined ? { status } : {}),
              ...(checkedIn !== undefined ? { checkedIn } : {}),
            }
          : item,
      );
    },
    tandaiNotifikasiDibaca({ state }, id) {
      state.notifikasi = state.notifikasi.map((item) =>
        item.id === id ? { ...item, dibaca: true } : item,
      );
    },
    tandaiSemuaNotifikasiDibaca({ state }) {
      state.notifikasi = state.notifikasi.map((item) => ({ ...item, dibaca: true }));
    },
  },
});

export default store;
