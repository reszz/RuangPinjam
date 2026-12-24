import LoginPage from '../pages/auth/login.vue';
import BerandaPage from '../pages/peminjam/beranda.vue';
import FasilitasPage from '../pages/peminjam/fasilitas.vue';
import FasilitasDetailPage from '../pages/peminjam/fasilitas-detail.vue';
import KetersediaanPage from '../pages/peminjam/ketersediaan.vue';
import FormPengajuanPage from '../pages/peminjam/form-pengajuan.vue';
import JadwalSayaPage from '../pages/peminjam/jadwal-saya.vue';
import DetailPeminjamanPage from '../pages/peminjam/detail-peminjaman.vue';
import BuktiQrPage from '../pages/peminjam/bukti-qr.vue';
import NotifikasiPage from '../pages/peminjam/notifikasi.vue';
import ProfilPage from '../pages/peminjam/profil.vue';
import AdminPemantauanPage from '../pages/admin/pemantauan.vue';
import AdminScanQrPage from '../pages/admin/scan-qr.vue';
import NotFoundPage from '../pages/404.vue';

const routes = [
  {
    path: '/',
    component: BerandaPage,
  },
  {
    path: '/login/',
    component: LoginPage,
  },
  {
    path: '/fasilitas/',
    component: FasilitasPage,
  },
  {
    path: '/fasilitas/:id/',
    component: FasilitasDetailPage,
  },
  {
    path: '/fasilitas/:id/ketersediaan/',
    component: KetersediaanPage,
  },
  {
    path: '/ketersediaan/',
    component: KetersediaanPage,
  },
  {
    path: '/ketersediaan/:fasilitasId/',
    component: KetersediaanPage,
  },
  {
    path: '/pengajuan/baru/',
    component: FormPengajuanPage,
  },
  {
    path: '/pengajuan/',
    component: FormPengajuanPage,
  },
  {
    path: '/pengajuan/:fasilitasId/',
    component: FormPengajuanPage,
  },
  {
    path: '/jadwal/',
    component: JadwalSayaPage,
  },
  {
    path: '/peminjaman/:id/',
    component: DetailPeminjamanPage,
  },
  {
    path: '/peminjaman/:id/qr/',
    component: BuktiQrPage,
  },
  {
    path: '/notifikasi/',
    component: NotifikasiPage,
  },
  {
    path: '/profil/',
    component: ProfilPage,
  },
  {
    path: '/admin/pemantauan/',
    component: AdminPemantauanPage,
  },
  {
    path: '/admin/scan-qr/',
    component: AdminScanQrPage,
  },
  {
    path: '(.*)',
    component: NotFoundPage,
  },
];

export default routes;
