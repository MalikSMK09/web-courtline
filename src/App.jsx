import { useState } from 'react'

function whatsappHref(phone) {
  const digits = phone.replace(/\D/g, "")
  return digits ? `https://wa.me/${digits}` : "#"
}

const venueData = {
  name: "Courtline Padel Jakarta",
  tagline: "Nikmati sensasi bermain padel di venue premium",
  description:
    "Courtline menghadirkan pengalaman bermain padel dengan fasilitas terbaik di kelasnya: lantai sintetis berstandar internasional, pencahayaan profesional, dan ruang tunggu yang nyaman. Kami berkomitmen pada layanan prima untuk semua pemain, dari pemula hingga yang berpengalaman.",
  location: "Jl. Kemang Raya No. 88, Jakarta Selatan",
  rating: 4.8,
  reviewCount: 247,
  pricePerSession: "Rp 250.000",
  priceNote: "/ sesi (90 menit)",
  phoneDisplay: "+62 812 3456 7890",
  email: "info@courtline.id",
  image: "https://images.unsplash.com/photo-1626245027680-80a0880cf248?w=800&q=80"
}

const facilities = [
  { icon: "🚗", name: "Parkir Luas", desc: "150+ tempat parkir aman" },
  { icon: "🚿", name: "Shower Bersih", desc: "Air panas & dingin" },
  { icon: "🍳", name: "Cafe & Resto", desc: "Makanan & minuman" },
  { icon: "📶", name: "Wi-Fi Gratis", desc: "Koneksi cepat" },
  { icon: "🧹", name: "Toilet Bersih", desc: "Selalu terjaga" },
  { icon: "🕌", name: "Musholla", desc: "Fasilitas lengkap" }
]

const rules = [
  "Pembayaran minimal 30 menit sebelum bermain",
  "Batasi waktu bermain 90 menit per sesi",
  "Tidak membawa makanan dari luar area cafe",
  "Gunakan sepatu olahraga yang bersih",
  "Simpan barang berharga di loker yang disediakan",
  "Tidak boleh membawa hewan peliharaan",
  "Anak-anak di bawah 12 tahun wajib didampingi orang dewasa"
]

const reviews = [
  { name: "Ahmad Riyadi", rating: 5, comment: "Lapangan bagus, kualitas bola dan raket sangat baik. Staff ramah!", date: "2 minggu lalu" },
  { name: "Siti Rahayu", rating: 5, comment: "Tempatnya bersih dan nyaman. Sering booking di sini!", date: "1 bulan lalu" },
  { name: "Budi Santoso", rating: 4, comment: "Overall memuaskan, kadang sore terlalu penuh. Sebaiknya booking jauh hari.", date: "1 bulan lalu" }
]

const bookingSteps = [
  { step: "01", title: "Pilih Jadwal", desc: "Pilih tanggal dan waktu yang tersedia sesuai keinginan Anda" },
  { step: "02", title: "Isi Data", desc: "Masukkan nama, nomor telepon, dan detail pemesanan" },
  { step: "03", title: "Bayar", desc: "Lakukan pembayaran via transfer atau e-wallet" },
  { step: "04", title: "Konfirmasi", desc: "Terima bukti booking via WhatsApp dan datang tepat waktu" }
]

const scheduleData = {
  days: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"],
  slots: [
    { time: "07:00", status: "booked" },
    { time: "08:00", status: "available" },
    { time: "09:00", status: "available" },
    { time: "10:00", status: "pending" },
    { time: "11:00", status: "available" },
    { time: "12:00", status: "booked" },
    { time: "13:00", status: "available" },
    { time: "14:00", status: "available" },
    { time: "15:00", status: "booked" },
    { time: "16:00", status: "available" },
    { time: "17:00", status: "pending" },
    { time: "18:00", status: "booked" },
    { time: "19:00", status: "available" },
    { time: "20:00", status: "available" },
    { time: "21:00", status: "booked" }
  ]
}

const socialLinks = {
  instagram: "#",
  facebook: "#",
  twitter: "#",
  whatsapp: "+6281234567890"
}

export default function App() {
  const [selectedDay, setSelectedDay] = useState("Sabtu")
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const closeMobileNav = () => setMobileNavOpen(false)

  const getStatusClass = (status) => {
    if (selectedFilter === "all") return status
    return selectedFilter === status ? status : "disabled"
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />

      <header className={`topbar ${mobileNavOpen ? "nav-open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">CL</span>
          <span>Courtline</span>
        </div>
        <nav className="nav" aria-label="Navigasi utama">
          <a href="#venue" onClick={closeMobileNav}>
            Venue
          </a>
          <a href="#jadwal" onClick={closeMobileNav}>
            Jadwal
          </a>
          <a href="#fasilitas" onClick={closeMobileNav}>
            Fasilitas
          </a>
          <a href="#rules" onClick={closeMobileNav}>
            Kebijakan
          </a>
          <a href="#ulasan" onClick={closeMobileNav}>
            Ulasan
          </a>
          <a className="nav-cta" href="#booking" onClick={closeMobileNav}>
            Booking Sekarang
          </a>
        </nav>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileNavOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main className="page">
        <section className="hero" id="venue">
          <div className="hero-content">
            <div className="hero-text">
              <span className="badge-premium">✨ Venue Premium</span>
              <h1>{venueData.name}</h1>
              <p className="hero-tagline">{venueData.tagline}</p>
              <p className="hero-description">
                {venueData.description}
              </p>
              <div className="hero-meta">
                <div className="meta-item">
                  <span className="meta-icon">📍</span>
                  <span>{venueData.location}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">⭐</span>
                  <span>{venueData.rating} ({venueData.reviewCount} ulasan)</span>
                </div>
              </div>
              <div className="hero-price">
                <span className="price-amount">{venueData.pricePerSession}</span>
                <span className="price-note">{venueData.priceNote}</span>
              </div>
              <div className="hero-actions">
                <a href="#jadwal" className="btn btn-primary">
                  Booking Sekarang
                </a>
                <a href="#jadwal" className="btn btn-secondary">
                  Lihat Jadwal
                </a>
              </div>
            </div>
            <div className="hero-image">
              <div className="image-card">
                <img src={venueData.image} alt="Lapangan padel Courtline Padel Jakarta" />
                <div className="image-overlay">
                  <span>Lihat Virtual Tour</span>
                </div>
              </div>
              <div className="quick-stats">
                <div className="stat-item">
                  <strong>4</strong>
                  <span>Lapangan</span>
                </div>
                <div className="stat-item">
                  <strong>15</strong>
                  <span>Slot/Hari</span>
                </div>
                <div className="stat-item">
                  <strong>98%</strong>
                  <span>Kepuasan</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="jadwal">
          <div className="section-header">
            <p className="eyebrow">KETERSEDIAAN LAPANGAN</p>
            <h2>Pilih Jadwal Main Anda</h2>
            <p className="section-desc">
              Temukan waktu terbaik untuk bermain. Warna hijau berarti slot masih bisa dipesan.
            </p>
          </div>

          <div className="schedule-filters">
            <div className="day-tabs">
              {scheduleData.days.map((day) => (
                <button
                  key={day}
                  className={`day-tab ${selectedDay === day ? "active" : ""}`}
                  onClick={() => setSelectedDay(day)}
                >
                  {day}
                </button>
              ))}
            </div>
            <div className="status-filters">
              <button
                className={`filter-btn ${selectedFilter === "all" ? "active" : ""}`}
                onClick={() => setSelectedFilter("all")}
              >
                Semua
              </button>
              <button
                className={`filter-btn available ${selectedFilter === "available" ? "active" : ""}`}
                onClick={() => setSelectedFilter("available")}
              >
                Tersedia
              </button>
              <button
                className={`filter-btn booked ${selectedFilter === "booked" ? "active" : ""}`}
                onClick={() => setSelectedFilter("booked")}
              >
                Terbooking
              </button>
              <button
                className={`filter-btn pending ${selectedFilter === "pending" ? "active" : ""}`}
                onClick={() => setSelectedFilter("pending")}
              >
                Menunggu
              </button>
            </div>
          </div>

          <div className="schedule-grid">
            {scheduleData.slots.map((slot, idx) => (
              <div
                key={idx}
                className={`schedule-slot ${getStatusClass(slot.status)}`}
              >
                <span className="slot-time">{slot.time}</span>
                <span className={`slot-status status-${slot.status}`}>
                  {slot.status === "available" && "Tersedia"}
                  {slot.status === "booked" && "Terbooking"}
                  {slot.status === "pending" && "Menunggu"}
                </span>
                {slot.status === "available" && (
                  <button className="slot-book-btn">Book</button>
                )}
              </div>
            ))}
          </div>

          <div className="schedule-legend">
            <div className="legend-item">
              <span className="legend-dot available"></span>
              <span>Tersedia - Siap dipesan</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot booked"></span>
              <span>Sudah terbooking</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot pending"></span>
              <span>Menunggu konfirmasi</span>
            </div>
          </div>
        </section>

        <section className="section" id="fasilitas">
          <div className="section-header">
            <p className="eyebrow">FASILITAS LENGKAP</p>
            <h2>Fasilitas Untuk Kenyamanan Anda</h2>
            <p className="section-desc">Nikmati bermain dengan dukungan fasilitas lengkap yang kami sediakan</p>
          </div>

          <div className="facilities-grid">
            {facilities.map((facility) => (
              <div className="facility-card" key={facility.name}>
                <span className="facility-icon">{facility.icon}</span>
                <h3 className="facility-name">{facility.name}</h3>
                <p className="facility-desc">{facility.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="rules">
          <div className="section-header">
            <p className="eyebrow">ATURAN VENUE</p>
            <h2>Kebijakan Bermain</h2>
            <p className="section-desc">Demi kenyamanan bersama, mohon patuhi aturan berikut.</p>
          </div>

          <div className="rules-container">
            <div className="rules-list">
              {rules.map((rule, idx) => (
                <div className="rule-item" key={idx}>
                  <span className="rule-number">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="rule-text">{rule}</span>
                </div>
              ))}
            </div>
            <div className="rules-highlight">
              <div className="highlight-card">
                <span className="highlight-icon">⚠️</span>
                <h4>Informasi Penting</h4>
                <p>Pembatalan jadwal minimal 2 jam sebelum waktu booking untuk mendapatkan refund penuh.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="ulasan">
          <div className="section-header">
            <p className="eyebrow">TESTIMONI PEMAIN</p>
            <h2>Apa Kata Mereka?</h2>
            <p className="section-desc">Kepuasan Anda adalah prioritas kami</p>
          </div>

          <div className="reviews-grid">
            {reviews.map((review, idx) => (
              <div className="review-card" key={idx}>
                <div className="review-header">
                  <div className="reviewer-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="reviewer-info">
                    <h4 className="reviewer-name">{review.name}</h4>
                    <span className="review-date">{review.date}</span>
                  </div>
                </div>
                <div className="review-rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`star ${i < review.rating ? "filled" : ""}`}>★</span>
                  ))}
                </div>
                <p className="review-comment">"{review.comment}"</p>
              </div>
            ))}
          </div>

          <div className="reviews-cta">
            <span>Lihat semua {venueData.reviewCount} ulasan →</span>
          </div>
        </section>

        <section className="section" id="booking">
          <div className="section-header">
            <p className="eyebrow">CARA BOOKING</p>
            <h2>Langkah Mudah Booking</h2>
            <p className="section-desc">Proses pemesanan cepat dan mudah dalam 4 langkah sederhana</p>
          </div>

          <div className="booking-flow">
            {bookingSteps.map((step, idx) => (
              <div className="flow-step" key={step.step}>
                <div className="step-number">{step.step}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-desc">{step.desc}</p>
                </div>
                {idx < bookingSteps.length - 1 && <div className="step-connector" />}
              </div>
            ))}
          </div>

          <div className="booking-cta">
            <a href="#jadwal" className="btn btn-primary btn-large">
              Mulai Booking Sekarang
            </a>
            <p className="cta-note">Tidak perlu akun. Langsung booking via WhatsApp!</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="brand">
                <span className="brand-mark">CL</span>
                <span>Courtline</span>
              </div>
              <p className="footer-desc">
                Venue padel premium dengan fasilitas lengkap dan layanan terbaik di Jakarta Selatan.
              </p>
              <div className="footer-social">
                <a href={socialLinks.instagram} className="social-link" aria-label="Instagram">📷</a>
                <a href={socialLinks.facebook} className="social-link" aria-label="Facebook">📘</a>
                <a href={socialLinks.twitter} className="social-link" aria-label="Twitter">🐦</a>
                <a href={whatsappHref(socialLinks.whatsapp)} className="social-link" aria-label="WhatsApp">
                  💬
                </a>
              </div>
            </div>

            <div className="footer-links">
              <div className="footer-column">
                <h4>Lokasi</h4>
                <p>{venueData.location}</p>
                <a href="#" className="footer-link">Buka di Maps →</a>
              </div>
              <div className="footer-column">
                <h4>Jam Operasional</h4>
                <p>Senin - Minggu</p>
                <p>07:00 - 22:00 WIB</p>
                <p className="footer-note">Hari libur tetap buka</p>
              </div>
              <div className="footer-column">
                <h4>Kontak</h4>
                <p>📞 {venueData.phoneDisplay}</p>
                <p>✉️ {venueData.email}</p>
                <p>💬 WA: 0812 3456 7890</p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Courtline. Hak cipta dilindungi.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}