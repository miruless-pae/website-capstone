import type { Metadata } from 'next';
import { LegalShell } from '@/components/site/LegalShell';

export const metadata: Metadata = {
  title: 'Terms of Service — VIBR',
  description: 'Syarat dan ketentuan penggunaan VIBR.',
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Service" updated="09 Dec 2026">
      <p>
        Dengan menggunakan VIBR, kamu setuju dengan syarat dan ketentuan berikut. Baca baik-baik — jika ada yang tidak setuju, mohon berhenti menggunakan layanan ini.
      </p>

      <h2>1. Siapa yang boleh pakai</h2>
      <ul>
        <li>Minimal usia 13 tahun.</li>
        <li>Kalau mewakili perusahaan, kamu harus punya wewenang untuk mengikat perusahaan dengan terms ini.</li>
        <li>Akun social media yang di-connect harus kamu sendiri yang berhak mengelolanya.</li>
      </ul>

      <h2>2. Akun & kredensial</h2>
      <ul>
        <li>Satu akun = satu user. Berbagi akun tidak diperbolehkan.</li>
        <li>Password adalah tanggung jawab kamu. Jangan share, jangan tulis di tempat umum.</li>
        <li>Lapor segera via <code>security@vibr.app</code> kalau ada indikasi akun di-hack.</li>
      </ul>

      <h2>3. Konten yang kamu buat</h2>
      <ul>
        <li>Kamu <b>pemilik penuh</b> konten yang kamu generate / upload di VIBR. Kami tidak claim ownership.</li>
        <li>Kami butuh izin terbatas untuk menyimpan, memproses, dan menampilkan konten kamu — semata untuk menjalankan fitur.</li>
        <li>Kamu bertanggung jawab memastikan konten tidak melanggar hak orang lain (copyright, merek dagang, privasi).</li>
      </ul>

      <h2>4. Konten yang DILARANG</h2>
      <ul>
        <li>Kekerasan, pelecehan, hate speech, konten seksual yang eksplisit.</li>
        <li>Spam, scam, phishing, misinformation.</li>
        <li>Konten yang melanggar aturan platform tujuan (Instagram/Facebook/Threads Community Guidelines).</li>
        <li>Mengimpersonasi orang/brand lain tanpa izin.</li>
      </ul>
      <p>Kami berhak menghapus konten atau menangguhkan akun yang melanggar, tanpa pemberitahuan sebelumnya.</p>

      <h2>5. AI generation</h2>
      <ul>
        <li>Hasil AI (caption, gambar) tidak dijamin akurat atau bebas bias. Kamu wajib review sebelum publish.</li>
        <li>Jangan pakai AI untuk menghasilkan konten yang melanggar bagian 4.</li>
        <li>Limit AI (caption + gambar per bulan) bisa berubah tanpa notifikasi untuk menjaga stabilitas sistem.</li>
      </ul>

      <h2>6. Koneksi platform third-party</h2>
      <p>VIBR terhubung ke Instagram, Facebook, dan Threads lewat OAuth resmi Meta. Kami tidak bertanggung jawab atas:</p>
      <ul>
        <li>Downtime atau perubahan API dari pihak platform.</li>
        <li>Perubahan kebijakan Meta yang membatasi fitur (misal: Story API tiba-tiba dibatasi).</li>
        <li>Akun kamu di-suspend oleh platform karena pelanggaran yang kamu lakukan.</li>
      </ul>

      <h2>7. Pembayaran (future)</h2>
      <p>Saat ini VIBR gratis. Kalau ada tier berbayar di masa depan, kami akan umumkan 30 hari sebelumnya.</p>

      <h2>8. Penghentian layanan</h2>
      <ul>
        <li>Kamu bisa hapus akun kapan saja (Profile → Delete).</li>
        <li>Kami bisa menangguhkan akun yang melanggar bagian 4, dengan notifikasi email.</li>
        <li>Kami bisa menghentikan seluruh layanan dengan notifikasi 90 hari — dengan export data tersedia.</li>
      </ul>

      <h2>9. Pembatasan tanggung jawab</h2>
      <p>VIBR disediakan &ldquo;sebagaimana adanya&rdquo;. Kami tidak bertanggung jawab atas:</p>
      <ul>
        <li>Kehilangan follower, engagement, atau revenue akibat downtime atau bug.</li>
        <li>Keputusan platform untuk menolak / menurunkan reach post kamu.</li>
        <li>Kerugian tidak langsung (lost profit, reputational damage).</li>
      </ul>

      <h2>10. Hukum yang berlaku</h2>
      <p>Terms ini tunduk pada hukum Republik Indonesia. Sengketa diselesaikan di Pengadilan Negeri Jakarta Selatan.</p>

      <h2>11. Perubahan</h2>
      <p>Kami bisa update terms kapan saja. Perubahan signifikan akan diumumkan via email + in-app 30 hari sebelum berlaku.</p>

      <h2>12. Kontak</h2>
      <p>Pertanyaan legal? Email <code>legal@vibr.app</code>.</p>
    </LegalShell>
  );
}
