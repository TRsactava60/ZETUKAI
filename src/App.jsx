import React, { useMemo, useState } from "react";
import "./App.css";

const purposes = [
  { id: "gaming", label: "Oyun", icon: "🎮" },
  { id: "stream", label: "Yayın", icon: "◉" },
  { id: "video", label: "Video Düzenleme", icon: "▣" },
  { id: "software", label: "Yazılım Geliştirme", icon: "</>" },
];

const readySystems = [
  {
    title: "Oyun Sistemi",
    description: "Yüksek FPS, akıcı oyun deneyimi.",
    image: "🎮",
    accent: "cyan",
  },
  {
    title: "İçerik Üretim Sistemi",
    description: "Video düzenleme, yayın ve üretkenlik.",
    image: "📷",
    accent: "purple",
  },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="ZETUKAİ ana sayfa">
      <span className="brand-mark">Z</span>
      <span>ZETUKAİ</span>
    </a>
  );
}

function PcTower() {
  return (
    <div
      className="tower-scene"
      aria-label="Neon mavi ışıklı bilgisayar kasası"
    >
      <div className="neon-z">Z</div>

      <div className="tower">
        <div className="tower-top">
          <span />
        </div>

        <div className="tower-glass">
          <div className="motherboard" />

          <div className="gpu">
            <b>ZETUKAI</b>
          </div>

          <div className="cooler">
            <span>Z</span>
          </div>

          <div className="fan fan-one">
            <i />
          </div>

          <div className="fan fan-two">
            <i />
          </div>
        </div>

        <div className="tower-front">
          <div className="front-fan">
            <i />
          </div>

          <div className="front-fan">
            <i />
          </div>

          <div className="front-fan">
            <i />
          </div>
        </div>

        <div className="tower-foot" />
      </div>

      <div className="tower-label">
        ZETUKAI <span>●</span>
      </div>

      <div className="glow-floor" />
    </div>
  );
}

function Assistant() {
  const [budget, setBudget] = useState("50000");
  const [purpose, setPurpose] = useState("gaming");
  const [result, setResult] = useState(false);

  const numericBudget = Number(budget.replace(/\D/g, "")) || 0;

  const suggestion = useMemo(() => {
    if (numericBudget < 25000) {
      return {
        cpu: "Ryzen 5 5600",
        gpu: "Radeon RX 6600 / RTX 3050",
        ram: "16 GB DDR4",
        note: "Giriş seviyesi, dengeli oyun sistemi",
      };
    }

    if (numericBudget < 45000) {
      return {
        cpu: "Ryzen 5 7500F",
        gpu: "Radeon RX 7700 XT / RTX 4060 Ti",
        ram: "32 GB DDR5",
        note: "1080p ve 1440p için güçlü seçenek",
      };
    }

    if (numericBudget < 75000) {
      return {
        cpu: "Ryzen 7 7800X3D",
        gpu: "RTX 4070 SUPER / RX 7900 GRE",
        ram: "32 GB DDR5",
        note: "Yüksek FPS ve 1440p deneyimi",
      };
    }

    return {
      cpu: "Ryzen 7 9800X3D",
      gpu: "RTX 4080 SUPER sınıfı",
      ram: "32–64 GB DDR5",
      note: "Üst seviye oyun ve üretim performansı",
    };
  }, [numericBudget]);

  return (
    <section className="assistant-panel" id="builder">
      <div className="assistant-heading">
        <div className="section-title">
          <span className="chip-icon">▦</span>
          <h2>PC Toplama Asistanı</h2>
        </div>

        <p>Bütçene ve ihtiyacına göre en uygun sistemi oluştur.</p>
      </div>

      <div className="assistant-grid">
        <div className="budget-area">
          <div className="step">
            <span>1</span>

            <div>
              <b>Bütçen</b>
              <small>Ne kadar bütçen var?</small>
            </div>
          </div>

          <label className="budget-input">
            <input
              value={budget}
              inputMode="numeric"
              onChange={(e) => {
                setBudget(e.target.value.replace(/[^\d]/g, ""));
                setResult(false);
              }}
              aria-label="Bütçe TL"
            />

            <strong>₺</strong>
          </label>
        </div>

        <div className="purpose-area">
          <div className="step">
            <span>2</span>

            <div>
              <b>Kullanım Amacı</b>
              <small>Bu sistemi ne için kullanacaksın?</small>
            </div>
          </div>

          <div className="purpose-options">
            {purposes.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`purpose-card ${
                  purpose === item.id ? "selected" : ""
                }`}
                onClick={() => {
                  setPurpose(item.id);
                  setResult(false);
                }}
              >
                <span>{item.icon}</span>
                <b>{item.label}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="action-area">
          <button
            className="primary-button create-button"
            onClick={() => setResult(true)}
          >
            ✦ Sistem Önerisini Oluştur <span>↗</span>
          </button>

          <small className="verified">
            ✓ YZ tarafından optimize edilmiş öneri
          </small>
        </div>
      </div>

      {result && (
        <div className="recommendation" aria-live="polite">
          <div>
            <span className="recommend-tag">ZETUKAİ ÖNERİSİ</span>

            <h3>{suggestion.note}</h3>

            <p>
              <b>İşlemci:</b> {suggestion.cpu}　
              <b>Ekran kartı:</b> {suggestion.gpu}　
              <b>RAM:</b> {suggestion.ram}
            </p>

            <p className="disclaimer">
              Bu öneri örnek bileşen sınıflarına dayanır. Güncel fiyat ve parça
              uyumluluğunu satın almadan önce kontrol et.
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={() => setResult(false)}
          >
            Kapat
          </button>
        </div>
      )}
    </section>
  );
}

export default function App() {
  return (
    <div className="site-shell" id="top">
      <header className="topbar">
        <div className="nav-inner">
          <Brand />

          <div className="nav-divider" />

          <nav>
            <a href="#builder">PC Toplama Asistanı</a>
            <a href="#features">Özellikler</a>
            <a href="#systems">Hazır Sistemler</a>
          </nav>

          <a className="nav-cta" href="#builder">
            Hemen Başla <span>↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span />
              YAPAY ZEKÂ DESTEKLİ PC TOPLAMA
            </div>

            <h1>
              Hayalindeki
              <br />
              Sistemi, <em>Yapay Zekâ</em>
              <br />
              ile Topla.
            </h1>

            <p className="hero-description">
              Bütçeni belirle, kullanım amacını seç. ZETUKAİ senin için en
              uyumlu ve en iyi performanslı bilgisayar sistemini önerir.
            </p>

            <div className="hero-buttons">
              <a className="primary-button" href="#builder">
                ▦　PC Toplamaya Başla <span>↗</span>
              </a>

              <a className="secondary-button" href="#systems">
                ▦　Hazır Sistemleri İncele
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <span className="stat-symbol">ϟ</span>
                <b>YZ Destekli</b>
                <small>Akıllı Öneriler</small>
              </div>

              <div>
                <span className="stat-symbol">⬡</span>
                <b>%100</b>
                <small>Parça Uyumluluğu*</small>
              </div>

              <div>
                <span className="stat-symbol">∞</span>
                <b>Sınırsız</b>
                <small>Sistem Kombinasyonu</small>
              </div>
            </div>
          </div>

          <PcTower />
        </section>

        <Assistant />

        <section className="features-section" id="features">
          <h2>
            ZETUKAİ ile <em>Neler Yapabilirsin?</em>
          </h2>

          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-icon">▦</span>

              <div>
                <h3>Yapay Zekâ Önerileri</h3>
                <p>
                  Bütçene ve kullanımına göre en uygun bileşenleri önerir.
                </p>
              </div>
            </article>

            <article className="feature-card">
              <span className="feature-icon">▱</span>

              <div>
                <h3>Parça Uyumluluğu</h3>
                <p>
                  Tüm bileşenlerin birbiriyle uyumlu olmasına yardımcı olur.
                </p>
              </div>
            </article>

            <article className="feature-card">
              <span className="feature-icon">▥</span>

              <div>
                <h3>Fiyat Karşılaştırması</h3>
                <p>
                  Güncel fiyatlarla performans/fiyat oranını değerlendir.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="systems-section" id="systems">
          <div className="systems-heading">
            <h2>Hazır Sistemler</h2>
            <p>
              Farklı ihtiyaçlara göre hazırlanmış, optimize edilmiş sistemler.
            </p>
          </div>

          <div className="systems-grid">
            {readySystems.map((system) => (
              <a
                className={`system-card ${system.accent}`}
                href="#builder"
                key={system.title}
              >
                <div className="system-art">{system.image}</div>

                <div>
                  <h3>{system.title}</h3>
                  <p>{system.description}</p>
                </div>

                <span className="system-arrow">→</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <Brand />

        <p>Hayalindeki Sistemi, Yapay Zekâ ile Topla.</p>

        <span>© 2026 ZETUKAİ</span>
      </footer>
    </div>
  );
}
