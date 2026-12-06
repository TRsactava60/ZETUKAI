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

const pcParts = {
cpu:[{id:"r5600",name:"Ryzen 5 5600 (AM4)",price:3200,socket:"AM4",icon:"🧠"},{id:"r7500f",name:"Ryzen 5 7500F (AM5)",price:5200,socket:"AM5",icon:"🧠"},{id:"r7800x3d",name:"Ryzen 7 7800X3D (AM5)",price:12500,socket:"AM5",icon:"🧠"},{id:"i514400",name:"Intel i5-14400F (LGA1700)",price:6500,socket:"LGA1700",icon:"🧠"}],
gpu:[{id:"rx6600",name:"Radeon RX 6600 8GB",price:8500,icon:"🎮"},{id:"rtx4060",name:"GeForce RTX 4060 8GB",price:12500,icon:"🎮"},{id:"rx7700",name:"Radeon RX 7700 XT 12GB",price:18500,icon:"🎮"},{id:"rtx4070s",name:"GeForce RTX 4070 SUPER 12GB",price:26500,icon:"🎮"},{id:"rtx5080",name:"GeForce RTX 5080 16GB",price:57000,icon:"🎮"}],
motherboard:[{id:"b450",name:"B450M AM4 / DDR4",price:2600,socket:"AM4",ram:"DDR4",icon:"🧩"},{id:"b550",name:"B550 AM4 / DDR4",price:3500,socket:"AM4",ram:"DDR4",icon:"🧩"},{id:"b650",name:"B650 AM5 / DDR5",price:5200,socket:"AM5",ram:"DDR5",icon:"🧩"},{id:"z790",name:"Z790 Intel LGA1700 / DDR5",price:8500,socket:"LGA1700",ram:"DDR5",icon:"🧩"}],
ram:[{id:"16d4",name:"16 GB DDR4",price:1400,type:"DDR4",icon:"💾"},{id:"32d4",name:"32 GB DDR4",price:2400,type:"DDR4",icon:"💾"},{id:"32d5",name:"32 GB DDR5",price:3200,type:"DDR5",icon:"💾"},{id:"64d5",name:"64 GB DDR5",price:5900,type:"DDR5",icon:"💾"}],
storage:[{id:"1t3",name:"1 TB NVMe Gen3",price:2200,icon:"🗄️"},{id:"1t4",name:"1 TB NVMe Gen4",price:2900,icon:"🗄️"},{id:"2t4",name:"2 TB NVMe Gen4",price:4800,icon:"🗄️"}],
psu:[{id:"650",name:"650W 80+ Bronze",price:2200,watt:650,icon:"🔌"},{id:"750",name:"750W 80+ Gold",price:3500,watt:750,icon:"🔌"},{id:"850",name:"850W 80+ Gold",price:4600,watt:850,icon:"🔌"},{id:"1000",name:"1000W 80+ Gold",price:6200,watt:1000,icon:"🔌"}],
case:[{id:"mesh",name:"Mesh hava akışlı kasa",price:2400,icon:"🖥️"},{id:"rgb",name:"RGB fanlı mid-tower",price:3500,icon:"🖥️"},{id:"panoramic",name:"Premium panoramik kasa",price:6500,icon:"🖥️"}],
cooler:[{id:"air",name:"Standart hava soğutucu",price:900,icon:"❄️"},{id:"tower",name:"Çift kule hava soğutucu",price:2200,icon:"❄️"},{id:"aio240",name:"240 mm sıvı soğutma",price:3800,icon:"❄️"},{id:"aio360",name:"360 mm sıvı soğutma",price:5600,icon:"❄️"}]};
const partLabels={cpu:"İşlemci",gpu:"Ekran kartı",motherboard:"Anakart",ram:"RAM",storage:"SSD",psu:"Güç kaynağı",case:"Kasa",cooler:"İşlemci soğutucu"};
function ManualBuilder(){
const [selected,setSelected]=useState({cpu:"r7500f",gpu:"rx7700",motherboard:"b650",ram:"32d5",storage:"1t4",psu:"750",case:"rgb",cooler:"tower"});
const chosen=Object.fromEntries(Object.entries(selected).map(([k,id])=>[k,pcParts[k].find(p=>p.id===id)]));
const total=Object.values(chosen).reduce((s,p)=>s+(p?.price||0),0);
const fmt=n=>new Intl.NumberFormat("tr-TR").format(n)+" ₺";
const socketOk=chosen.cpu?.socket===chosen.motherboard?.socket,ramOk=chosen.ram?.type===chosen.motherboard?.ram;
const neededW=chosen.gpu?.id==="rtx5080"?850:["rtx4070s","rx7700"].includes(chosen.gpu?.id)?750:650,psuOk=(chosen.psu?.watt||0)>=neededW;
return <section className="manual-builder" id="manual-builder"><div className="manual-heading"><div><span className="manual-kicker">KENDİN OLUŞTUR</span><h2>Manuel PC Toplama</h2><p>Parçaları seç, toplam fiyat anında hesaplansın.</p></div><div className="manual-total"><small>TAHMİNİ TOPLAM</small><strong>{fmt(total)}</strong></div></div><div className="parts-grid">{Object.entries(pcParts).map(([key,options])=>{const part=chosen[key];return <label className="part-card" key={key}><span className="part-icon">{part?.icon}</span><span className="part-name">{partLabels[key]}</span><select value={selected[key]} onChange={e=>setSelected(prev=>({...prev,[key]:e.target.value}))}>{options.map(o=><option value={o.id} key={o.id}>{o.name} — {fmt(o.price)}</option>)}</select><strong className="part-price">{fmt(part?.price||0)}</strong></label>})}</div><div className={socketOk&&ramOk&&psuOk?"compat-status good":"compat-status warning"}><b>{socketOk&&ramOk&&psuOk?"✓ Temel uyumluluk kontrolleri geçti":"⚠ Uyumluluk uyarısı"}</b>{!socketOk&&<span>İşlemci ve anakart soketi uyuşmuyor.</span>}{!ramOk&&<span>RAM tipi anakartla uyuşmuyor (DDR4/DDR5).</span>}{!psuOk&&<span>Ekran kartı için daha yüksek watt PSU seç.</span>}</div><p className="parts-note">Buradaki fiyatlar temsili başlangıç değerleridir, canlı mağaza fiyatı değildir. Uyumluluk denetimi temel soket/RAM/güç kontrolü yapar.</p></section>}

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
        <ManualBuilder />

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
