import { useState } from "react";
import "./App.css";

const usageOptions = [
  { title: "Oyun", icon: "🎮", detail: "Oyun deneyimi" },
  { title: "Yayın", icon: "◉", detail: "Canlı yayın" },
  { title: "Video Düzenleme", icon: "▣", detail: "Video üretimi" },
  { title: "Yazılım Geliştirme", icon: "</>", detail: "Kodlama" },
];

function Logo() {
  return (
    <div className="logo">
      <span className="logo-mark">Z</span>
      <span>ZETUKAİ</span>
    </div>
  );
}

function App() {
  const [budget, setBudget] = useState("50000");
  const [usage, setUsage] = useState("Oyun");
  const [showResult, setShowResult] = useState(false);

  return (
    <div className="site-shell">
      <header className="navbar">
        <a href="#top" className="brand-link"><Logo /></a>
        <nav className="nav-links">
          <a href="#builder">PC Toplama Asistanı</a>
          <a href="#features">Özellikler</a>
          <a href="#builds">Hazır Sistemler</a>
        </nav>
        <a href="#builder" className="nav-cta">Hemen Başla <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="status-pill"><span className="pulse-dot" /> YAPAY ZEKÂ DESTEKLİ PC TOPLAMA</div>
            <h1>Hayalindeki<br />Sistemi, <span>Yapay Zekâ</span><br />ile Topla.</h1>
            <p className="hero-description">
              Bütçeni belirle, kullanım amacını seç. ZETUKAİ senin için
              en uyumlu ve en iyi performanslı bilgisayar sistemini önerir.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#builder"><span className="button-icon">▦</span> PC Toplamaya Başla <span>↗</span></a>
              <a className="button-secondary" href="#builds"><span>▦</span> Hazır Sistemleri İncele</a>
            </div>
            <div className="hero-stats">
              <div className="stat"><span className="stat-icon">ϟ</span><div><strong>YZ Destekli</strong><small>Akıllı Öneriler</small></div></div>
              <div className="stat"><span className="stat-icon">⬡</span><div><strong>%100</strong><small>Parça Uyumluluğu*</small></div></div>
              <div className="stat"><span className="stat-icon">∞</span><div><strong>Sınırsız</strong><small>Sistem Kombinasyonu</small></div></div>
            </div>
          </div>

          <div className="hero-art" aria-label="ZETUKAİ neon RGB bilgisayar kasası görseli">
            <img src="/zetukai-pc.png" alt="ZETUKAİ neon mavi RGB oyun bilgisayarı ve akıllı sistem analizi" />
          </div>
        </section>

        <section className="builder-panel" id="builder">
          <div className="panel-heading">
            <div><span className="panel-icon">▦</span><h2>PC Toplama Asistanı</h2></div>
            <p>Bütçene ve ihtiyacına göre sistemini şekillendir.</p>
          </div>
          <div className="builder-content">
            <div className="budget-column">
              <div className="step-title"><span className="step-number">1</span><div><b>Bütçen</b><small>Ne kadar bütçen var?</small></div></div>
              <label className="budget-field"><input type="number" min="1" value={budget} onChange={(e) => { setBudget(e.target.value); setShowResult(false); }} aria-label="Bütçe" /><span>₺</span></label>
            </div>
            <div className="usage-column">
              <div className="step-title"><span className="step-number">2</span><div><b>Kullanım Amacı</b><small>Bu sistemi ne için kullanacaksın?</small></div></div>
              <div className="usage-grid">
                {usageOptions.map((item) => <button key={item.title} className={`usage-option ${usage === item.title ? "selected" : ""}`} onClick={() => { setUsage(item.title); setShowResult(false); }}><span className="usage-icon">{item.icon}</span><span>{item.title}</span>{usage === item.title && <i className="selected-check">✓</i>}</button>)}
              </div>
            </div>
            <div className="submit-column">
              <button className="button-primary create-button" onClick={() => setShowResult(true)} disabled={!budget || Number(budget) <= 0}>✦ Sistem Önerisini Oluştur ↗</button>
              <small className="submit-note"><span>✓</span> Yapay zekâ destekli öneri</small>
            </div>
          </div>
          {showResult && <div className="result-box"><b>✦ Talebin hazır!</b><p>{Number(budget).toLocaleString("tr-TR")} TL bütçe ve “{usage}” kullanım amacı seçildi.</p><small>Bu prototip henüz gerçek bileşenleri veya güncel fiyatları getirmiyor. Bunları sonraki geliştirme aşamasında bağlayacağız.</small></div>}
        </section>

        <section className="features-section" id="features">
          <h2 className="section-title">ZETUKAİ ile <span>Neler Yapabilirsin?</span></h2>
          <div className="feature-grid">
            <article className="feature-card"><div className="feature-icon">▦</div><div><h3>Yapay Zekâ Önerileri</h3><p>Bütçene ve kullanımına göre uygun bileşenleri önerir.</p></div></article>
            <article className="feature-card"><div className="feature-icon">◇</div><div><h3>Parça Uyumluluğu</h3><p>Bileşenlerin birbiriyle uyumlu olmasına yardımcı olur.</p></div></article>
            <article className="feature-card"><div className="feature-icon">▥</div><div><h3>Fiyat Karşılaştırması</h3><p>Parça fiyatlarını ve sistem maliyetini karşılaştırmanı sağlar.</p></div></article>
          </div>
        </section>

        <section className="ready-section" id="builds">
          <div className="ready-heading"><h2>Hazır Sistemler</h2><p>Farklı ihtiyaçlara göre sistem fikirleri.</p></div>
          <a className="ready-card gaming-card" href="#builder"><div className="ready-art game-art"><span>🎮</span></div><div><small>OYUN</small><h3>Oyun Sistemi</h3><p>Akıcı oyun deneyimi ve yüksek performans.</p></div><span className="ready-arrow">→</span></a>
          <a className="ready-card creator-card" href="#builder"><div className="ready-art creator-art"><span>🎬</span></div><div><small>ÜRETİM</small><h3>İçerik Üretim Sistemi</h3><p>Video düzenleme, yayın ve üretkenlik.</p></div><span className="ready-arrow">→</span></a>
        </section>
      </main>

      <footer className="footer"><Logo /><p>Hayalindeki Sistemi, Yapay Zekâ ile Topla.</p><span>© 2026 ZETUKAİ</span></footer>
    </div>
  );
}

export default App;
