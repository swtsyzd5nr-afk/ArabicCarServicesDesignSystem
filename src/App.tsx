import { useState, type ReactNode } from "react";

type IconName =
  | "arrow-left"
  | "arrow-right"
  | "battery"
  | "bell"
  | "camera"
  | "car"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "engine"
  | "filter"
  | "garage"
  | "home"
  | "mic"
  | "oil"
  | "package"
  | "search"
  | "shield"
  | "store"
  | "tow"
  | "user";

const paths: Record<IconName, ReactNode> = {
  "arrow-left": <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  "arrow-right": <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  battery: <><rect x="3" y="6" width="16" height="12" rx="2" /><path d="M21 10v4M8 10h6M11 7v6" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  camera: <><path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3z" /><circle cx="12" cy="13" r="3" /></>,
  car: <><path d="m5 17-1 2M19 17l1 2M5 9l2-4h10l2 4" /><path d="M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  engine: <><path d="M7 8h9l3 3v6H7l-3-3V9h3z" /><path d="M10 8V5h4v3M19 12h2M4 11H2" /></>,
  filter: <><path d="M4 6h16M7 12h10M10 18h4" /></>,
  garage: <><path d="m3 10 9-7 9 7v10H3z" /><path d="M7 20v-7h10v7M7 16h10" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>,
  oil: <><path d="m5 8 9 1 4 4-3 4H6a3 3 0 0 1-3-3v-3z" /><path d="m8 8 2-3h4M19 7v.01" /></>,
  package: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.2l8 4.5" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  store: <><path d="M4 10v10h16V10M3 4h18l-2 6H5z" /><path d="M8 20v-6h8v6" /></>,
  tow: <><path d="M3 15h12l3-4h3v6H3zM6 15l2-5h5l2 5" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const onboarding = [
  {
    kicker: "قطع الغيار",
    title: "اطلب قطعة غيار\nبسهولة",
    copy: "صوّر القطعة أو اكتب اسمها، واستقبل عروض من محلات موثوقة حواليك.",
    icon: "package" as IconName,
    satellites: ["camera", "engine"] as IconName[],
    number: "١",
  },
  {
    kicker: "ورش موثوقة",
    title: "دوّر على ورشة\nموثوقة",
    copy: "اختار من ورش قريبة، شوف التقييمات واحجز الخدمة اللي تناسب عربيتك.",
    icon: "garage" as IconName,
    satellites: ["shield", "car"] as IconName[],
    number: "٢",
  },
  {
    kicker: "طوارئ الطريق",
    title: "ونش في أي وقت",
    copy: "لو عطلت على الطريق، ونش موثوق هيوصلك بسرعة على مدار ٢٤ ساعة.",
    icon: "tow" as IconName,
    satellites: ["car", "check"] as IconName[],
    number: "٣",
  },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? "compact" : ""}`}>
      <span className="brand-mark"><Icon name="car" size={compact ? 23 : 27} /></span>
      <span><strong>صلحهالي</strong>{!compact && <small>SALLAHALY</small>}</span>
    </div>
  );
}

function Onboarding({ step, onNext, onSkip }: { step: number; onNext: () => void; onSkip: () => void }) {
  const item = onboarding[step];
  return (
    <section className="screen onboarding-screen">
      <header className="onboarding-header">
        <Brand />
        <button className="skip-button" onClick={onSkip}>تخطي</button>
      </header>

      <div className={`hero-art art-${step + 1}`}>
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
        <span className="art-grid" />
        <span className="art-number">{item.number}</span>
        <div className="hero-icon"><Icon name={item.icon} size={70} /></div>
        <div className="satellite satellite-one"><Icon name={item.satellites[0]} size={24} /></div>
        <div className="satellite satellite-two"><Icon name={item.satellites[1]} size={24} /></div>
        <span className="verified-dot"><Icon name="check" size={15} /></span>
      </div>

      <div className="onboarding-copy">
        <span className="kicker">{item.kicker}</span>
        <h1>{item.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
        <p>{item.copy}</p>
      </div>

      <footer className="onboarding-footer">
        <div className="pagination" aria-label={`الخطوة ${step + 1} من 3`}>
          {onboarding.map((_, index) => <span className={index === step ? "active" : ""} key={index} />)}
        </div>
        <button className="next-button" onClick={onNext}>
          <span>{step === 2 ? "ابدأ دلوقتي" : "التالي"}</span>
          <Icon name="arrow-left" />
        </button>
      </footer>
    </section>
  );
}

function RoleSelection({ onSelect, onBack }: { onSelect: () => void; onBack: () => void }) {
  return (
    <section className="screen role-screen">
      <header className="simple-header">
        <Brand compact />
        <button className="round-button" onClick={onBack} aria-label="رجوع"><Icon name="arrow-right" size={21} /></button>
      </header>
      <div className="role-intro">
        <span className="step-label">خطوة واحدة بس</span>
        <h1>إزاي هتستخدم<br /><em>صلحهالي؟</em></h1>
        <p>اختار اللي بيوصفك عشان نظبطلك التجربة.</p>
      </div>
      <div className="role-options">
        <button className="role-card customer" onClick={onSelect}>
          <span className="role-icon"><Icon name="car" size={38} /></span>
          <span className="role-copy"><strong>عايز قطعة لعربيتي</strong><small>قطع غيار، ورش وخدمات طريق</small></span>
          <span className="role-arrow"><Icon name="chevron-left" /></span>
          <span className="recommended">الأكثر استخداماً</span>
        </button>
        <button className="role-card provider" onClick={onSelect}>
          <span className="role-icon"><Icon name="store" size={38} /></span>
          <span className="role-copy"><strong>عندي محل قطع غيار أو ورشة</strong><small>اعرض خدماتك واستقبل طلبات</small></span>
          <span className="role-arrow"><Icon name="chevron-left" /></span>
        </button>
      </div>
      <div className="role-note"><Icon name="shield" size={18} /><span>تقدر تغيّر نوع الحساب بعدين من الإعدادات</span></div>
      <div className="role-decoration"><Icon name="engine" size={110} /></div>
    </section>
  );
}

const quickItems = [
  ["زيت المحرك", "oil"],
  ["فلتر هواء", "filter"],
  ["بطارية", "battery"],
  ["تيل فرامل", "car"],
] as [string, IconName][];

function Home({ onRestart }: { onRestart: () => void }) {
  const [car, setCar] = useState(0);
  const [activeTab, setActiveTab] = useState("الرئيسية");
  const [ordered, setOrdered] = useState("");
  const cars = ["نيسان صني ٢٠٢٠", "كيا سبورتاج ٢٠٢٢"];

  return (
    <section className="screen home-screen">
      <header className="home-header">
        <div className="home-top">
          <Brand compact />
          <button className="notification" aria-label="الإشعارات"><Icon name="bell" size={22} /><i /></button>
        </div>
        <button className="car-pill" onClick={() => setCar((car + 1) % cars.length)}>
          <span><Icon name="car" size={19} /></span>
          <span className="car-copy"><small>عربيتك</small><strong>{cars[car]}</strong></span>
          <Icon name="chevron-down" size={18} />
        </button>
      </header>

      <div className="home-content">
        <div className="greeting">
          <span>مساء الخير يا أحمد</span>
          <h1>عربيتك محتاجة إيه؟</h1>
        </div>

        <div className="search-card">
          <div className="search-input"><Icon name="search" size={22} /><input aria-label="ابحث عن خدمة أو قطعة" placeholder="اكتب اسم القطعة أو الخدمة" /></div>
          <div className="search-actions">
            <button className="camera-button" aria-label="ابحث بالكاميرا"><Icon name="camera" size={23} /></button>
            <button className="mic-button" aria-label="ابحث بالصوت"><Icon name="mic" size={23} /></button>
          </div>
        </div>

        <div className="primary-actions">
          <button className="action-tile part"><span><Icon name="package" size={29} /></span><strong>اطلب قطعة</strong><small>في دقايق</small></button>
          <button className="action-tile workshop"><span><Icon name="garage" size={29} /></span><strong>ورشة قريبة</strong><small>موثوقة</small></button>
          <button className="action-tile towing"><span><Icon name="tow" size={29} /></span><strong>ونش ٢٤ ساعة</strong><small>يوصلك بسرعة</small></button>
        </div>

        <div className="section-title"><h2>طلب سريع</h2><span>اختار وابدأ فوراً</span></div>
        <div className="quick-scroll">
          {quickItems.map(([label, icon]) => (
            <button className={ordered === label ? "selected" : ""} onClick={() => setOrdered(label)} key={label}>
              <span><Icon name={ordered === label ? "check" : icon} size={20} /></span>{label}
            </button>
          ))}
        </div>
        {ordered && <div className="order-toast"><Icon name="check" size={17} /> بدأنا طلب «{ordered}»</div>}

        <div className="section-title requests-title"><h2>آخر طلب</h2><button>كل الطلبات <Icon name="chevron-left" size={16} /></button></div>
        <article className="latest-card">
          <div className="latest-icon"><Icon name="filter" size={28} /></div>
          <div className="latest-copy"><span>طلب قطع غيار</span><h3>فلتر هواء</h3><p><i /> وصلك ٣ عروض</p></div>
          <button className="view-offers">شوفها <Icon name="arrow-left" size={17} /></button>
        </article>
      </div>

      <button className="floating-sos" aria-label="طوارئ الطريق"><Icon name="tow" size={24} /><span>SOS</span></button>
      <nav className="bottom-tabs">
        {([["الرئيسية", "home"], ["الخدمات", "garage"], ["طلباتي", "package"], ["حسابي", "user"]] as [string, IconName][]).map(([label, icon]) => (
          <button className={activeTab === label ? "active" : ""} onClick={() => label === "حسابي" ? onRestart() : setActiveTab(label)} key={label}>
            <span><Icon name={icon} size={21} /></span><small>{label}</small>
          </button>
        ))}
      </nav>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState(0);

  return (
    <main className="canvas" dir="rtl">
      <div className="phone">
        {screen < 3 && <Onboarding step={screen} onNext={() => setScreen(screen + 1)} onSkip={() => setScreen(3)} />}
        {screen === 3 && <RoleSelection onSelect={() => setScreen(4)} onBack={() => setScreen(2)} />}
        {screen === 4 && <Home onRestart={() => setScreen(0)} />}
      </div>
    </main>
  );
}
