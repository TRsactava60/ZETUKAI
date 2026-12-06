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
    const tier = numericBudget < 25000 ? 0 : numericBudget < 45000 ? 1 : numericBudget < 75000 ? 2 : 3;
    const profiles = {
      gaming: [
        {cpu:"Ryzen 5 5600",gpu:"Radeon RX 6600 sınıfı",ram:"16 GB DDR4",note:"Başlangıç seviyesi 1080p oyun sistemi"},
        {cpu:"Ryzen 5 7500F",gpu:"Radeon RX 7700 XT sınıfı",ram:"32 GB DDR5",note:"Dengeli 1080p / 1440p oyun sistemi"},
        {cpu:"Ryzen 7 7800X3D",gpu:"RTX 4070 SUPER sınıfı",ram:"32 GB DDR5",note:"Yüksek FPS odaklı oyun sistemi"},
        {cpu:"Ryzen 7 9800X3D",gpu:"RTX 4080 SUPER sınıfı",ram:"32–64 GB DDR5",note:"Üst seviye oyun performansı"}
      ],
      stream: [
        {cpu:"Ryzen 5 5600",gpu:"RX 6600 sınıfı",ram:"16 GB DDR4",note:"Başlangıç yayın ve oyun sistemi"},
        {cpu:"Ryzen 7 7700",gpu:"RTX 4060 Ti sınıfı",ram:"32 GB DDR5",note:"Oyun ve yayın için dengeli sistem"},
        {cpu:"Ryzen 7 7800X3D",gpu:"RTX 4070 SUPER sınıfı",ram:"32 GB DDR5",note:"Yüksek kaliteli oyun ve yayın"},
        {cpu:"Ryzen 9 9900X",gpu:"RTX 4080 SUPER sınıfı",ram:"64 GB DDR5",note:"Gelişmiş yayın ve çoklu görev sistemi"}
      ],
      video: [
        {cpu:"Ryzen 5 5600",gpu:"RX 6600 sınıfı",ram:"16 GB DDR4",note:"Temel video düzenleme sistemi"},
        {cpu:"Ryzen 7 7700",gpu:"RTX 4060 Ti sınıfı",ram:"32 GB DDR5",note:"1080p / orta ölçekli video işleme"},
        {cpu:"Ryzen 9 7900",gpu:"RTX 4070 SUPER sınıfı",ram:"32–64 GB DDR5",note:"Yüksek çözünürlüklü kurgu için güçlü sistem"},
        {cpu:"Ryzen 9 9900X",gpu:"RTX 4080 SUPER sınıfı",ram:"64 GB DDR5",note:"Yoğun video üretimi için üst seviye"}
      ],
      software: [
        {cpu:"Ryzen 5 5600",gpu:"RX 6600 sınıfı",ram:"16 GB DDR4",note:"Öğrenme ve başlangıç geliştirme sistemi"},
        {cpu:"Ryzen 5 7600",gpu:"RTX 4060 sınıfı",ram:"32 GB DDR5",note:"Geliştirme ve çoklu görev için dengeli"},
        {cpu:"Ryzen 7 7700",gpu:"RTX 4070 sınıfı",ram:"32 GB DDR5",note:"Derleme, sanal makineler ve üretkenlik"},
        {cpu:"Ryzen 9 9900X",gpu:"RTX 4080 sınıfı",ram:"64 GB DDR5",note:"Yoğun geliştirme ve sanallaştırma"}
      ]
    };
    return profiles[purpose]?.[tier] || profiles.gaming[tier];
  }, [numericBudget, purpose]);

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
            ✓ Bütçe ve kullanım amacına göre örnek öneri
          </small>
        </div>
      </div>

      {result && (
        <div className="recommendation" aria-live="polite">
          <div>
            <span className="recommend-tag">ZETUKAİ ÖRNEK SİSTEM ÖNERİSİ</span>

            <h3>{suggestion.note}</h3>

            <p>
              <b>İşlemci:</b> {suggestion.cpu}　
              <b>Ekran kartı:</b> {suggestion.gpu}　
              <b>RAM:</b> {suggestion.ram}
            </p>

            <p className="disclaimer">
              Bu çıktı gerçek zamanlı yapay zekâ veya mağaza verisi kullanmaz; örnek bileşen sınıflarına dayanır. Güncel fiyat ve parça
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
return <section className="manual-builder" id="manual-builder"><div className="manual-heading"><div><span className="manual-kicker">KENDİN OLUŞTUR</span><h2>Manuel PC Toplama</h2><p>Parçaları seç, toplam fiyat anında hesaplansın.</p></div><div className="manual-total"><small>TAHMİNİ TOPLAM</small><strong>{fmt(total)}</strong></div></div><div className="builder-layout"><div className="builder-categories"><section className="builder-category"><div className="category-heading"><span>01 — PERFORMANS BİLEŞENLERİ</span><h3>Temel parçalar</h3><p>Sistemin performansını belirleyen ana bileşenler.</p></div><div className="parts-grid">{["cpu","gpu","motherboard","ram"].map(key=>{const options=pcParts[key],part=chosen[key];return <label className="part-card" key={key}><span className="part-icon">{part?.icon}</span><span className="part-name">{partLabels[key]}</span><select value={selected[key]} onChange={e=>setSelected(prev=>({...prev,[key]:e.target.value}))}>{options.map(o=><option value={o.id} key={o.id}>{o.name} — {fmt(o.price)}</option>)}</select><strong className="part-price">{fmt(part?.price||0)}</strong></label>})}</div></section><section className="builder-category"><div className="category-heading"><span>02 — TAMAMLAYICI BİLEŞENLER</span><h3>Diğer parçalar</h3><p>Depolama, güç, kasa ve soğutma seçimlerini tamamla.</p></div><div className="parts-grid">{["storage","psu","case","cooler"].map(key=>{const options=pcParts[key],part=chosen[key];return <label className="part-card" key={key}><span className="part-icon">{part?.icon}</span><span className="part-name">{partLabels[key]}</span><select value={selected[key]} onChange={e=>setSelected(prev=>({...prev,[key]:e.target.value}))}>{options.map(o=><option value={o.id} key={o.id}>{o.name} — {fmt(o.price)}</option>)}</select><strong className="part-price">{fmt(part?.price||0)}</strong></label>})}</div></section></div><aside className="builder-aside"><div className="builder-total-panel"><span className="manual-kicker">BUILD SUMMARY</span><h3>Sistem özeti</h3><div className="summary-lines">{Object.entries(chosen).map(([key,part])=><div key={key}><span>{partLabels[key]}</span><b>{part?.name||"Seçilmedi"}</b></div>)}</div><div className="summary-total"><small>Tahmini toplam</small><strong>{fmt(total)}</strong></div><p>Fiyatlar örnek değerlerdir.</p></div></aside></div><div className={socketOk&&ramOk&&psuOk?"compat-status good":"compat-status warning"}><b>{socketOk&&ramOk&&psuOk?"✓ Temel uyumluluk kontrolleri geçti":"⚠ Uyumluluk uyarısı"}</b>{!socketOk&&<span>İşlemci ve anakart soketi uyuşmuyor.</span>}{!ramOk&&<span>RAM tipi anakartla uyuşmuyor (DDR4/DDR5).</span>}{!psuOk&&<span>Ekran kartı için daha yüksek watt PSU seç.</span>}</div><p className="parts-note">Buradaki fiyatlar temsili başlangıç değerleridir, canlı mağaza fiyatı değildir. Uyumluluk denetimi temel soket/RAM/güç kontrolü yapar.</p></section>}

export default function App(){
 const [page,setPage]=useState("home");
 const go=(p)=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});};
 const choices=[{id:"ai",icon:"✦",tag:"AKILLI ÖNERİ",title:"İhtiyacından sistem önerisine",text:"Bütçeni ve kullanım senaryonu anlat. Öneri akışında hangi parçaların neden seçildiğini gör."},{id:"manual",icon:"▦",tag:"TAM KONTROL",title:"Parçaları kendim seçeceğim",text:"Kataloğu adım adım gez; seçimlerini, tahmini toplamı ve kontrol notlarını aynı yerde takip et."},{id:"ready",icon:"▣",tag:"SİSTEMLER",title:"Başlangıç sistemlerini incele",text:"Senaryolara göre taslak sistemleri karşılaştır; kendi yapılandırmana başlangıç olarak kullan."}];
 return <div className="site-shell" id="top">
 <header className="topbar"><div className="nav-inner"><button className="brand brand-button" onClick={()=>go("home")}><span className="brand-mark">Z</span><span>ZETUKAİ</span></button><div className="nav-divider"/><nav><button onClick={()=>go("home")}>Ana Sayfa</button><button onClick={()=>go("guide")}>Nasıl Çalışır?</button><button onClick={()=>go("ready")}>Hazır Sistemler</button></nav><button className="nav-cta" onClick={()=>go("ai")}>Hemen Başla ↗</button></div></header>
 <main>
 {page==="home"&&<><section className="welcome-hero"><div className="welcome-copy"><div className="eyebrow"><span/> DONANIM KARAR MERKEZİ</div><h1>Parçaları değil,<br/><em>doğru sistemi seç.</em></h1><p className="hero-description">Oyun tarzını, bütçeni ve beklentini bir araya getir. Seçimlerini neden yaptığını bilerek sistemini şekillendir.</p><div className="welcome-actions"><button className="primary-button" onClick={()=>go("manual")}>Sistemini keşfet ↗</button><button className="secondary-button" onClick={()=>go("guide")}>Önce rehberi gör</button></div><div className="welcome-note">İhtiyaca göre başlangıç · Parça kontrolü · Açık fiyat yaklaşımı</div></div><PcTower/></section>
 <section className="intro-section"><div className="intro-title"><span className="manual-kicker">NEREDEN BAŞLAMAK İSTERSİN?</span><h2>Nasıl bir yol izlemek istersin?</h2><p>Önce ihtiyacını netleştir; ardından sana uygun çalışma alanına geç.</p></div><div className="choice-grid">{choices.map(x=><button className="choice-card" key={x.id} onClick={()=>go(x.id)}><span className="choice-tag">{x.tag}</span><span className="choice-icon">{x.icon}</span><h3>{x.title}</h3><p>{x.text}</p><span className="choice-link">Bölüme Git ↗</span></button>)}</div></section>
 <section className="workflow-strip"><div className="workflow-head"><span className="manual-kicker">BASİT BİR AKIŞ</span><h2>Karar sürecini üç parçaya böl.</h2></div><div className="workflow-steps"><article><span>01</span><h3>İhtiyacını belirle</h3><p>Bütçeni ve bilgisayarı ne için kullanacağını seç.</p></article><article><span>02</span><h3>Yolunu seç</h3><p>Örnek akıllı öneriden başla veya parçaları kendin belirle.</p></article><article><span>03</span><h3>Kontrol ederek ilerle</h3><p>Toplamı ve temel uyumluluk notlarını incele; satın almadan doğrula.</p></article></div></section><section className="platform-benefits"><div className="benefits-heading"><span className="manual-kicker">ZETUKAİ BUILD LAB</span><h2>Seçimlerinde görünürlük.</h2><p>Sistem kurma sürecini tek bir yerde anlaşılır şekilde yönet.</p></div><div className="benefits-grid"><article><span className="benefit-symbol">⌘</span><h3>Uyumluluğu düşün</h3><p>İşlemci soketi, RAM nesli ve güç ihtiyacı için temel kontrol notları.</p></article><article><span className="benefit-symbol">◫</span><h3>Bütçeni takip et</h3><p>Seçimlerin değiştikçe sistem toplamını anında görüntüle.</p></article><article><span className="benefit-symbol">✦</span><h3>İhtiyacına göre planla</h3><p>Oyun, yayın, içerik üretimi ve yazılım için farklı başlangıç yolları.</p></article></div></section><section className="home-info"><div><span className="info-icon">ⓘ</span><div><h3>ZETUKAİ ne yapar?</h3><p>Örnek sistem önerileri sunar, bileşen seçimine yardımcı olur ve temel uyumluluk kontrolleri yapar.</p></div></div><div><span className="info-icon">⚠</span><div><h3>Bilmen gerekenler</h3><p>Gösterilen fiyatlar temsili değerlerdir, canlı mağaza fiyatı değildir. Temel kontroller tam teknik doğrulama yerine geçmez.</p></div></div><button className="text-link" onClick={()=>go("guide")}>Kullanım rehberini oku →</button></section></>}
 {page==="ai"&&<section className="subpage"><div className="subpage-top"><button className="back-button" onClick={()=>go("home")}>← Ana Sayfaya Dön</button><span className="manual-kicker">AKILLI SİSTEM PLANLAMA</span><h1>Yapay Zekâ ile <em>PC Topla</em></h1><p>Bütçeni ve kullanım amacını seç. Bu sürüm örnek bileşen sınıflarına dayalı öneri üretir.</p></div><Assistant/></section>}
 {page==="manual"&&<section className="subpage"><div className="subpage-top"><button className="back-button" onClick={()=>go("home")}>← Ana Sayfaya Dön</button><span className="manual-kicker">BİLEŞENLERİ SEN SEÇ</span><h1>Manuel <em>PC Toplama</em></h1><p>Parçaları tek tek seçerek yaklaşık maliyeti hesapla.</p></div><ManualBuilder/></section>}
 {page==="ready"&&<section className="subpage"><div className="subpage-top"><button className="back-button" onClick={()=>go("home")}>← Ana Sayfaya Dön</button><span className="manual-kicker">SENARYOLARA GÖRE</span><h1>Hazır Sistemleri <em>Keşfet</em></h1><p>Şimdilik örnek kategoriler; gerçek ürün ve mağaza bağlantıları sonraki aşamada eklenecek.</p></div><div className="ready-grid">{readySystems.map((s,k)=><article className="ready-card" key={s.title}><div className="ready-art">{s.image}</div><span className="choice-tag">{k===0?"OYUN":"ÜRETİM"}</span><h2>{s.title}</h2><p>{s.description}</p><button className="secondary-button" onClick={()=>go("ai")}>Bu amaçla sistem planla ↗</button></article>)}</div></section>}
 {page==="guide"&&<section className="subpage guide-page"><div className="subpage-top"><button className="back-button" onClick={()=>go("home")}>← Ana Sayfaya Dön</button><span className="manual-kicker">ZETUKAİ'YE HOŞ GELDİN</span><h1>Nasıl <em>Çalışır?</em></h1><p>PC toplama sürecini adım adım anlaşılır hale getirmek için tasarlandı.</p></div><div className="guide-grid">{[["01","İhtiyacını belirle","Oyun, yayın, video düzenleme veya yazılım kullanım amacını ve bütçeni düşün."],["02","Bir yol seç","YZ destekli örnek öneri alabilir veya parçaları manuel seçebilirsin."],["03","Parçaları incele","İşlemci, ekran kartı, anakart, RAM ve diğer bileşenlerin görevlerini öğren."],["04","Sonuçları doğrula","Satın almadan önce fiyatları ve teknik uyumluluğu üretici ve mağaza kaynaklarından kontrol et."]].map(x=><article key={x[0]}><span>{x[0]}</span><h2>{x[1]}</h2><p>{x[2]}</p></article>)}</div><div className="guide-disclaimer"><b>Şeffaflık notu</b><p>ZETUKAİ şu an prototiptir. Fiyatlar temsili olabilir; öneriler ve uyumluluk kontrolleri satın alma garantisi ya da profesyonel doğrulama değildir. Canlı mağaza fiyatları daha sonra entegre edilebilir.</p></div><button className="primary-button guide-start" onClick={()=>go("ai")}>Sistem planlamaya başla ↗</button></section>}
 </main><footer className="footer"><button className="brand brand-button" onClick={()=>go("home")}><span className="brand-mark">Z</span><span>ZETUKAİ</span></button><p>Donanım kararlarını daha anlaşılır hale getir.</p><span>© 2026 ZETUKAİ · Prototip</span></footer></div>;
}
