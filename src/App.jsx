import brandLogo from './assets/images/logo.png'
import heroIllustration from './assets/icons/light/woman-rocket-flying.svg'
import questionIllustration from './assets/icons/light/man-question-marks.svg'
import visualIllustration from './assets/icons/light/woman-laptop-chart.svg'
import tryIllustration from './assets/icons/light/woman-tutoring-classroom.svg'
import './App.css'

const quizUrl = import.meta.env.VITE_QUIZ_URL || '../BelajarPas/'

const benefits = [
  {
    number: '01',
    title: 'Tahu cara yang terasa cocok',
    description: 'Kenali kecenderunganmu saat menerima dan mengingat informasi.',
    illustration: visualIllustration,
    alt: 'Ilustrasi seseorang belajar dengan laptop dan catatan',
    color: 'lilac',
  },
  {
    number: '02',
    title: 'Punya ide buat mulai lagi',
    description: 'Dapatkan tips ringan yang bisa langsung kamu coba di sesi belajar berikutnya.',
    illustration: tryIllustration,
    alt: 'Ilustrasi kegiatan belajar bersama',
    color: 'lime',
  },
]

const steps = [
  {
    number: '01',
    title: 'Jawab dengan santai',
    description: 'Pilih yang paling mirip dengan kebiasaanmu. Ada 8 pertanyaan.',
  },
  {
    number: '02',
    title: 'Lihat hasil personal',
    description: 'Kenali kecenderungan belajarmu, lengkap dengan tips sederhana.',
  },
  {
    number: '03',
    title: 'Coba satu tips',
    description: 'Pilih saran yang terasa pas. Nggak perlu mengubah semuanya sekaligus.',
  },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20" fill="none">
      <path d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833" />
    </svg>
  )
}

function QuizLink({ children, className = '' }) {
  return (
    <a className={`button ${className}`} href={quizUrl}>
      {children}
      <ArrowIcon />
    </a>
  )
}

function App() {
  return (
    <div className="page-shell">
      <div className="announcement">
        <span className="announcement-dot" />
        Kenali kebiasaan belajarmu lewat kuis singkat
        <span className="announcement-time">± 2 menit</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="BelajarPas, kembali ke beranda">
          <span className="brand-mark"><img className="brand-logo" src={brandLogo} alt="" /></span>
          <span>BelajarPas</span>
        </a>
        <nav className="main-nav" aria-label="Navigasi utama">
          <a href="#manfaat">Kenapa BelajarPas?</a>
          <a href="#cara-kerja">Cara kerja</a>
          <QuizLink className="button--nav">Mulai kuis</QuizLink>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="hero-label"><span>BUAT BELAJAR JADI PUNYA ARAH</span></div>
            <h1>Belajar lama,<br />hasilnya masih <span>“hah?”</span></h1>
            <p className="hero-description">
              Mungkin bukan kurang usaha. Bisa jadi kamu belum menemukan cara belajar yang paling terasa cocok buatmu.
            </p>
            <div className="hero-actions">
              <QuizLink className="button--lime">Cari tahu caraku</QuizLink>
              <span className="hero-note">Gratis · tanpa jawaban benar atau salah</span>
            </div>
            <div className="hero-proof">
              <span className="proof-star">✳</span>
              <span><strong>8 pertanyaan singkat</strong><br />langsung ke hal yang penting</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-top"><span>LEARN YOUR WAY</span><span className="visual-menu">•••</span></div>
            <div className="hero-image-wrap">
              <span className="orbit orbit--one" />
              <span className="orbit orbit--two" />
              <img src={heroIllustration} alt="Ilustrasi pelajar melesat menuju tujuan" />
              <div className="visual-sticker visual-sticker--time">2 min<br /><strong>quiz</strong></div>
              <div className="visual-sticker visual-sticker--spark">✳</div>
            </div>
            <div className="hero-visual-bottom">
              <span>YOUR STUDY STYLE</span>
              <span className="visual-progress"><i /></span>
              <span>01 — 08</span>
            </div>
          </div>
          <span className="hero-decoration hero-decoration--one" aria-hidden="true">✳</span>
          <span className="hero-decoration hero-decoration--two" aria-hidden="true">+</span>
        </section>

        <section className="problem-section" aria-labelledby="problem-title">
          <div className="problem-copy">
            <span className="section-tag">KEDENGARAN FAMILIAR?</span>
            <h2 id="problem-title">Bukan kamu yang aneh.<br /><span>Mungkin caranya belum pas.</span></h2>
            <p>
              Catatan sudah penuh, video sudah diputar ulang, tapi pelajaran tetap terasa lewat begitu saja? BelajarPas membantumu mulai memahami kebiasaan belajarmu.
            </p>
            <QuizLink className="button--outline">Kenali kebiasaanku</QuizLink>
          </div>
          <div className="problem-art">
            <div className="problem-art-caption">“Kok belum nyantol juga?”</div>
            <img src={questionIllustration} alt="Ilustrasi seseorang yang sedang mencari jawaban" />
            <span className="problem-art-badge">YOU’RE NOT ALONE</span>
          </div>
        </section>

        <section className="benefit-section" id="manfaat">
          <div className="section-intro">
            <span className="section-tag">BUKAN SEKADAR HASIL KUIS</span>
            <h2>Kenal diri.<br /><span>Lalu belajar dengan lebih sadar.</span></h2>
          </div>
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <article className={`benefit-card benefit-card--${benefit.color}`} key={benefit.number}>
                <div className="benefit-card-copy">
                  <span className="benefit-number">{benefit.number} / 02</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
                <img src={benefit.illustration} alt={benefit.alt} />
                <span className="benefit-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
          <p className="benefit-disclaimer">Hasilnya adalah bahan refleksi, bukan label tetap. Setiap orang bisa belajar dengan beberapa cara.</p>
        </section>

        <section className="process-section" id="cara-kerja">
          <div className="process-heading">
            <span className="section-tag">GAMPANG BANGET</span>
            <h2>Tiga langkah.<br /><span>Satu titik mulai baru.</span></h2>
            <QuizLink className="button--lime">Mulai kuis</QuizLink>
          </div>
          <div className="process-steps">
            {steps.map((step) => (
              <article className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <span className="process-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta-copy">
            <span className="section-tag">YUK, MULAI DARI DIRIMU</span>
            <h2>Nggak harus langsung jago.<br /><span>Cukup mulai dengan kenal.</span></h2>
            <p>Temukan satu cara baru untuk membuat belajarmu terasa lebih pas.</p>
            <QuizLink className="button--dark">Mulai kuis gratis</QuizLink>
          </div>
          <img src={tryIllustration} alt="" aria-hidden="true" />
          <span className="final-cta-spark" aria-hidden="true">✳</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand brand--footer" href="#home"><span className="brand-mark"><img className="brand-logo" src={brandLogo} alt="" /></span><span>BelajarPas</span></a>
        <span>Belajar dengan cara yang terasa pas buatmu.</span>
        <a href="#home" className="back-to-top">Kembali ke atas ↑</a>
      </footer>
    </div>
  )
}

export default App
