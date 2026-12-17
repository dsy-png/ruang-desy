import { Reveal } from "./components/Reveal";

const coursework = [
  { name: "IPPL", desc: "Implementasi & Pengujian Perangkat Lunak" },
  { name: "IMK", desc: "Interaksi Manusia & Komputer" },
  { name: "PWeb Framework", desc: "Pengembangan Web Berbasis Framework" },
  { name: "Data Mining", desc: "Pengolahan & Pola Data" },
  { name: "Arsitektur Sistem Informasi", desc: "Perancangan Struktur Sistem" },
  { name: "Etika Profesi", desc: "Tanggung Jawab & Etika di Bidang IT" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#FAF6F0]/90 border-b border-[#E6DDD0]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a
            href="#intro"
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1B2A4A] flex items-center gap-2"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#8C3B2B]" />
            Ruang Desy
          </a>
          <nav className="hidden sm:flex items-center gap-7 text-sm font-medium text-[#1B2A4A]/80">
            <a href="#tentang" className="hover:text-[#8C3B2B] transition-colors">
              Tentang
            </a>
            <a href="#belajar" className="hover:text-[#8C3B2B] transition-colors">
              Belajar & Kuliah
            </a>
            <a href="#proyek" className="hover:text-[#8C3B2B] transition-colors">
              Proyek
            </a>
            <a
              href="#kontak"
              className="px-4 py-1.5 rounded-full bg-[#1B2A4A] text-[#FAF6F0] hover:bg-[#8C3B2B] transition-colors"
            >
              Kontak
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero / Intro */}
        <section id="intro" className="max-w-5xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="animate-fade-in max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C59B43]/50 bg-[#FFFDF9] text-xs font-semibold uppercase tracking-widest text-[#8C3B2B] mb-6">
              <span>Catatan & Karya</span>
              <span className="text-[#C59B43]">•</span>
              <span>Untuk Komunitas</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl font-bold leading-tight text-[#1B2A4A] mb-6">
              Halo, aku <span className="text-[#8C3B2B] italic">Desy</span>.
              <br />
              Belajar Python, bercerita, dan berkarya.
            </h1>

            <p className="text-base sm:text-lg text-[#1B2A4A]/80 leading-relaxed mb-8 max-w-2xl">
              Selamat datang di <strong>Ruang Desy</strong>—tempatku berbagi perjalanan belajar
              pemrograman dari nol, hobi menggambar dan menulis cerita, serta proyek kecil yang
              sedang kubangun.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#proyek"
                className="px-6 py-3 rounded-lg bg-[#1B2A4A] text-[#FAF6F0] font-medium hover:bg-[#8C3B2B] transition-all duration-300 shadow-sm hover:-translate-y-0.5"
              >
                Lihat Proyek Sean Asisten
              </a>
              <a
                href="#tentang"
                className="px-6 py-3 rounded-lg border border-[#1B2A4A]/25 bg-[#FFFDF9] text-[#1B2A4A] font-medium hover:border-[#8C3B2B] hover:text-[#8C3B2B] transition-all duration-300"
              >
                Kenalan Lebih Dekat
              </a>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-[#C59B43]/50 to-transparent" />
        </div>

        {/* Tentang Desy */}
        <section id="tentang" className="max-w-5xl mx-auto px-6 py-20">
          <Reveal>
            <div className="grid md:grid-cols-12 gap-10 items-start">
              <div className="md:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C3B2B] mb-2">
                  01 / Tentang
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#1B2A4A]">
                  Sedikit Tentangku
                </h2>
              </div>

              <div className="md:col-span-8 space-y-5 text-[#1B2A4A]/85 leading-relaxed">
                <p>
                  Saat ini aku masih pemula dan sedang bersemangat mendalami <strong>Python</strong>.
                  Bagiku, belajar teknologi itu seperti menyusun cerita: dimulai dari ide sederhana,
                  lalu dirangkai pelan-pelan sampai bisa berjalan nyata.
                </p>
                <p>
                  Di luar coding, aku paling suka <strong>menggambar</strong> dan{" "}
                  <strong>membuat cerita</strong>. Dua hobi ini membantuku melihat masalah dari sisi
                  kreatif dan membuat setiap hal yang kubangun terasa lebih hidup.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-5 rounded-xl bg-[#FFFDF9] border border-[#E6DDD0] hover:border-[#C59B43] transition-colors">
                    <h3 className="font-serif text-lg font-semibold text-[#1B2A4A] mb-1">
                      Menggambar
                    </h3>
                    <p className="text-sm text-[#1B2A4A]/75">
                      Menuangkan imajinasi dan detail visual lewat sketsa dan ilustrasi.
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-[#FFFDF9] border border-[#E6DDD0] hover:border-[#C59B43] transition-colors">
                    <h3 className="font-serif text-lg font-semibold text-[#1B2A4A] mb-1">
                      Membuat Cerita
                    </h3>
                    <p className="text-sm text-[#1B2A4A]/75">
                      Merangkai alur, karakter, dan pesan yang hangat untuk dibaca.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Belajar & Mata Kuliah */}
        <section id="belajar" className="bg-[#F3ECE1]/70 border-y border-[#E6DDD0]">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <Reveal>
              <div className="mb-12">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C3B2B] mb-2">
                  02 / Proses Belajar
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#1B2A4A] mb-3">
                  Fokus & Tugas Kuliah
                </h2>
                <p className="text-[#1B2A4A]/80 max-w-2xl">
                  Selain belajar Python secara mandiri, ini beberapa mata kuliah yang sedang dan
                  pernah kupelajari di kampus.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mb-8 p-6 rounded-xl bg-[#1B2A4A] text-[#FAF6F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#C59B43] font-semibold">
                    Fokus Utama Saat Ini
                  </span>
                  <h3 className="font-serif text-2xl font-bold mt-1">Python Programming</h3>
                  <p className="text-sm text-[#FAF6F0]/80 mt-1">
                    Mempelajari dasar-dasar Python untuk membangun logika dan proyek kecil yang bermanfaat.
                  </p>
                </div>
                <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full bg-[#FAF6F0]/10 border border-[#FAF6F0]/20 text-xs font-medium whitespace-nowrap">
                  Pemula • Terus Belajar
                </span>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {coursework.map((item, idx) => (
                <Reveal key={item.name} delay={idx * 60}>
                  <div className="h-full p-5 rounded-xl bg-[#FFFDF9] border border-[#E6DDD0] hover:border-[#8C3B2B]/50 hover:-translate-y-0.5 transition-all duration-300">
                    <h3 className="font-serif text-lg font-bold text-[#1B2A4A] mb-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#1B2A4A]/75">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Proyek */}
        <section id="proyek" className="max-w-5xl mx-auto px-6 py-20">
          <Reveal>
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C3B2B] mb-2">
                03 / Proyek Kecil
              </p>
              <h2 className="font-serif text-3xl font-bold text-[#1B2A4A]">
                Yang Sudah Kubangun
              </h2>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="p-8 rounded-2xl bg-[#FFFDF9] border border-[#E6DDD0] shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#8C3B2B]/10 text-[#8C3B2B] text-xs font-semibold">
                  Sudah Berjalan
                </span>
                <span className="text-xs font-medium text-[#1B2A4A]/60">Proyek Personal</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B2A4A] mb-3">
                Sean Asisten
              </h3>
              <p className="text-[#1B2A4A]/80 leading-relaxed max-w-2xl mb-6">
                Proyek kecil pertamaku berupa asisten yang sudah berhasil dijalankan. Proyek ini
                menjadi langkah awal yang seru untuk mempraktikkan logika pemrograman secara nyata.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-[#1B2A4A]/75">
                <span className="px-3 py-1 rounded-md bg-[#F3ECE1]">Eksperimen Pemula</span>
                <span className="px-3 py-1 rounded-md bg-[#F3ECE1]">Asisten</span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Kontak */}
        <section id="kontak" className="bg-[#1B2A4A] text-[#FAF6F0]">
          <div className="max-w-5xl mx-auto px-6 py-20">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C59B43] mb-2">
                  04 / Terhubung
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
                  Yuk ngobrol atau belajar bareng!
                </h2>
                <p className="text-[#FAF6F0]/80 leading-relaxed mb-8">
                  Kalau kamu sesama pemula yang lagi belajar Python, suka gambar, atau suka nulis
                  cerita, senang banget bisa kenalan dan berbagi cerita di komunitas.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="mailto:desy@example.com"
                    className="px-6 py-3 rounded-lg bg-[#8C3B2B] text-[#FAF6F0] font-medium hover:bg-[#a34634] transition-colors"
                  >
                    Kirim Email (Isi Email Kamu)
                  </a>
                  <a
                    href="#intro"
                    className="px-6 py-3 rounded-lg border border-[#FAF6F0]/30 text-[#FAF6F0] font-medium hover:bg-[#FAF6F0]/10 transition-colors"
                  >
                    Kembali ke Atas
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#141F38] text-[#FAF6F0]/60 text-sm py-6 border-t border-[#FAF6F0]/10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Ruang Desy. Dibuat dengan semangat belajar.</p>
          <p className="text-xs">Code Circle • Next.js Static</p>
        </div>
      </footer>
    </div>
  );
}
