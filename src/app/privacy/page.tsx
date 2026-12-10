import type { Metadata } from 'next';
import { LegalShell } from '@/components/site/LegalShell';

export const metadata: Metadata = {
  title: 'Privacy Policy — VIBR',
  description: 'Bagaimana VIBR mengumpulkan, menggunakan, dan melindungi data kamu.',
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="09 Dec 2026">
      <p>
        VIBR (&ldquo;kami&rdquo;) menghormati privasi pengguna. Dokumen ini menjelaskan data apa yang kami kumpulkan, bagaimana kami menggunakannya, dan hak kamu atas data tersebut. Dengan menggunakan VIBR, kamu menyetujui praktik di bawah.
      </p>

      <h2>1. Data yang kami kumpulkan</h2>
      <ul>
        <li><b>Data akun</b>: nama, email, password (di-hash dengan bcrypt), opsional Google ID + avatar.</li>
        <li><b>Data brand</b>: nama brand, industri, warna, tone of voice, logo yang kamu upload.</li>
        <li><b>Token platform</b>: OAuth access token dari Instagram, Facebook, Threads — disimpan ter-enkripsi (AES-256) dan hanya dipakai untuk aksi yang kamu minta.</li>
        <li><b>Konten yang kamu buat</b>: caption, gambar yang di-generate AI, jadwal post, hasil publish.</li>
        <li><b>Metadata interaksi</b>: tanggal login, aksi penting (audit log — anonim setelah akun dihapus).</li>
      </ul>

      <h2>2. Data yang TIDAK kami kumpulkan</h2>
      <ul>
        <li>Daftar kontak kamu, lokasi GPS, atau isi notifikasi di handphone.</li>
        <li>Password akun Instagram/Facebook — kami pakai OAuth, kamu login langsung ke Meta.</li>
        <li>Data analytics third-party yang bisa mengidentifikasi individu (tidak ada Google Analytics, Facebook Pixel, dll).</li>
      </ul>

      <h2>3. Bagaimana data dipakai</h2>
      <ul>
        <li>Menjalankan fitur inti: menghasilkan caption AI, menjadwalkan post, menampilkan insights.</li>
        <li>Mengirim notifikasi yang kamu izinkan (publish gagal, jadwal akan tayang, dll).</li>
        <li>Debugging dan perbaikan bug — log teknis anonim, tanpa isi konten kamu.</li>
      </ul>

      <h2>4. Pihak ketiga</h2>
      <p>Kami mengirim data minimum ke penyedia AI (OpenAI untuk caption, Replicate untuk gambar) sesuai yang kamu minta. Data tersebut tidak dipakai untuk melatih model mereka (opt-out oleh default).</p>
      <p>Kami TIDAK menjual data ke advertiser atau broker data.</p>

      <h2>5. Penyimpanan & keamanan</h2>
      <ul>
        <li>Database di-host di server kami (Indonesia region), enkripsi at-rest.</li>
        <li>Komunikasi API via HTTPS (TLS 1.2+).</li>
        <li>OAuth token di-encrypt di database. Hanya service akun yang bisa decrypt saat perlu.</li>
        <li>Password di-hash dengan bcrypt cost factor 10+. Kami tidak bisa melihat password kamu.</li>
      </ul>

      <h2>6. Hak kamu (GDPR / PDP Indonesia)</h2>
      <ul>
        <li><b>Akses</b>: minta salinan semua data kamu via Profile → Export my data.</li>
        <li><b>Koreksi</b>: edit profil kapan saja lewat app.</li>
        <li><b>Hapus</b>: delete akun → soft-delete 30 hari → permanent delete. Audit log tetap (anonim).</li>
        <li><b>Portabilitas</b>: export dalam format JSON.</li>
      </ul>

      <h2>7. Cookies</h2>
      <p>Website ini (<code>vibr.app</code>) tidak pakai cookie tracking. Admin dashboard pakai 1 cookie session (<code>vibr_admin_token</code>) untuk auth.</p>

      <h2>8. Perubahan kebijakan</h2>
      <p>Kalau kami update kebijakan, kami akan kirim email + notifikasi in-app 7 hari sebelum berlaku.</p>

      <h2>9. Kontak</h2>
      <p>Pertanyaan privasi? Email <code>privacy@vibr.app</code> — kami respond dalam 48 jam kerja.</p>
    </LegalShell>
  );
}
