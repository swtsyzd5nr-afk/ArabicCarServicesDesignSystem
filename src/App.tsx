import { useState, type ReactNode } from "react";

type IconName =
  | "arrow-left"
  | "battery"
  | "camera"
  | "car"
  | "check"
  | "chevron-left"
  | "clock"
  | "engine"
  | "fuel"
  | "garage"
  | "home"
  | "location"
  | "menu"
  | "mic"
  | "moon"
  | "oil"
  | "phone"
  | "search"
  | "shield"
  | "sparkles"
  | "star"
  | "sun"
  | "tire"
  | "tow"
  | "user";

const iconPaths: Record<IconName, ReactNode> = {
  "arrow-left": <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  battery: <><rect x="3" y="6" width="16" height="12" rx="2" /><path d="M21 10v4M7 10v4M11 10v4M15 10v4" /></>,
  camera: <><path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3z" /><circle cx="12" cy="13" r="3" /></>,
  car: <><path d="m5 17-1 2M19 17l1 2M5 9l2-4h10l2 4" /><path d="M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  engine: <><path d="M7 8h9l3 3v6H7l-3-3V9h3z" /><path d="M10 8V5h4v3M19 12h2M4 11H2M9 12h5" /></>,
  fuel: <><path d="M5 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M3 20h14M15 7h2l3 3v7a2 2 0 0 1-4 0v-4" /><path d="M8 7h4" /></>,
  garage: <><path d="m3 10 9-7 9 7v10H3z" /><path d="M7 20v-7h10v7M7 16h10" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
  location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>,
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />,
  oil: <><path d="m5 8 9 1 4 4-3 4H6a3 3 0 0 1-3-3v-3z" /><path d="m8 8 2-3h4M19 7v.01" /></>,
  phone: <path d="M8 3 5 4.5C3.5 12 12 20.5 19.5 19l1.5-3-5-2-1.5 2c-3-1.3-5.2-3.5-6.5-6.5L10 8z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  sparkles: <><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2z" /><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8zM5 14l.7 1.3L7 16l-1.3.7L5 18l-.7-1.3L3 16l1.3-.7z" /></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m8 4 2 4M16 4l-2 4M20 8l-4 2M20 16l-4-2M16 20l-2-4M8 20l2-4M4 16l4-2M4 8l4 2" /></>,
  tow: <><path d="M3 15h12l3-4h3v6H3zM6 15l2-5h5l2 5" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

function Section({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <section className="ds-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{label}</span>
          <h2>{title}</h2>
        </div>
        <span className="section-index">{label.replace(/\D/g, "")}</span>
      </div>
      {children}
    </section>
  );
}

function Button({ tone, icon, children }: { tone: "primary" | "secondary" | "sos"; icon?: IconName; children: ReactNode }) {
  return <button className={`button button-${tone}`}>{icon && <Icon name={icon} />}{children}</button>;
}

function Category({ icon, label, active }: { icon: IconName; label: string; active?: boolean }) {
  return <button className={`category ${active ? "active" : ""}`}><span className="category-icon"><Icon name={icon} size={28} /></span><span>{label}</span></button>;
}

function WorkshopCard() {
  return (
    <article className="workshop-card">
      <div className="workshop-mark"><Icon name="garage" size={30} /></div>
      <div className="workshop-copy">
        <div className="card-title-row"><h3>مركز أوتو كير</h3><span className="verified"><Icon name="check" size={12} /> موثّق</span></div>
        <p><Icon name="location" size={16} /> مدينة نصر · ١٫٢ كم</p>
        <div className="rating"><Icon name="star" size={16} /><strong>٤٫٨</strong><span>(١٢٤ تقييم)</span></div>
      </div>
      <button className="icon-button" aria-label="عرض المركز"><Icon name="chevron-left" /></button>
    </article>
  );
}

function OfferCard() {
  return (
    <article className="offer-card">
      <div className="offer-top">
        <span className="best-badge"><Icon name="sparkles" size={14} /> الأنسب ليك</span>
        <span className="offer-time"><Icon name="clock" size={15} /> خلال ٣٠ دقيقة</span>
      </div>
      <div className="offer-main">
        <div><span className="caption">السعر شامل الخدمة</span><strong className="price">٤٥٠ <small>ج.م</small></strong></div>
        <div className="provider"><div className="avatar">م</div><div><strong>محمد السيد</strong><span>فني معتمد</span></div></div>
      </div>
      <button className="mini-cta">اختار العرض <Icon name="arrow-left" size={18} /></button>
    </article>
  );
}

function StatusTimeline() {
  const steps = [
    ["تم تأكيد الطلب", "١٠:٣٠ ص"],
    ["الفني في الطريق", "١٠:٤٥ ص"],
    ["جاري تنفيذ الخدمة", "الخطوة الحالية"],
    ["تمت الخدمة", "—"],
  ];
  return (
    <div className="timeline">
      {steps.map(([name, meta], i) => (
        <div className={`timeline-step ${i < 2 ? "done" : i === 2 ? "current" : ""}`} key={name}>
          <div className="timeline-rail"><span>{i < 2 ? <Icon name="check" size={14} /> : i + 1}</span>{i < 3 && <i />}</div>
          <div><strong>{name}</strong><small>{meta}</small></div>
        </div>
      ))}
    </div>
  );
}

function Skeleton() {
  return <div className="skeleton-card"><div className="skeleton sk-avatar" /><div className="sk-lines"><div className="skeleton sk-long" /><div className="skeleton sk-mid" /><div className="skeleton sk-short" /></div></div>;
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [activeChip, setActiveChip] = useState("الكل");
  const [activeTab, setActiveTab] = useState("الرئيسية");

  return (
    <main className="canvas">
      <div className={`phone ${dark ? "dark" : ""}`} dir="rtl">
        <header className="app-header">
          <div className="brand-lockup">
            <div className="logo-mark"><Icon name="car" size={26} /></div>
            <div><h1>صلحهالي</h1><span>SALLAHALY · UI SYSTEM</span></div>
          </div>
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}>
            <Icon name={dark ? "sun" : "moon"} size={20} />
          </button>
        </header>

        <div className="intro">
          <span className="version-pill">الإصدار ١٫٠</span>
          <h2>خدمة عربيتك،<br /><em>ببساطة.</em></h2>
          <p>نظام تصميم واضح وسريع لخدمات السيارات في مصر.</p>
          <div className="token-strip">
            <div><span style={{ background: "#18181B" }} /><small>INK</small></div>
            <div><span style={{ background: "#A3E635" }} /><small>LIME</small></div>
            <div><span style={{ background: "#F4F4EF" }} /><small>BASE</small></div>
            <div><span style={{ background: "#DC2626" }} /><small>SOS</small></div>
          </div>
        </div>

        <Section title="الأزرار" label="01 · ACTIONS">
          <div className="stack">
            <Button tone="primary">احجز خدمة دلوقتي <Icon name="arrow-left" /></Button>
            <Button tone="secondary">اعرض كل المراكز</Button>
            <Button tone="sos" icon="tow">اطلب ونش طوارئ</Button>
          </div>
        </Section>

        <Section title="الاختيارات السريعة" label="02 · CHIPS & TILES">
          <div className="chips">
            {["الكل", "صيانة", "إطارات", "كهرباء"].map((chip) => <button key={chip} className={`chip ${activeChip === chip ? "active" : ""}`} onClick={() => setActiveChip(chip)}>{chip}</button>)}
          </div>
          <div className="categories">
            <Category icon="oil" label="زيوت" active />
            <Category icon="tire" label="إطارات" />
            <Category icon="battery" label="بطارية" />
            <Category icon="engine" label="موتور" />
          </div>
        </Section>

        <Section title="البحث" label="03 · SEARCH">
          <div className="search-bar">
            <Icon name="search" />
            <input aria-label="البحث" placeholder="بتدور على إيه؟" />
            <button aria-label="بحث بالصورة"><Icon name="camera" size={21} /></button>
            <button aria-label="بحث بالصوت"><Icon name="mic" size={21} /></button>
          </div>
        </Section>

        <Section title="الكروت" label="04 · CARDS">
          <div className="stack cards"><WorkshopCard /><OfferCard /></div>
        </Section>

        <Section title="حالة الطلب" label="05 · STATUS">
          <div className="status-card"><div className="status-header"><div><span className="caption">رقم الطلب #٢٤٨١</span><h3>تغيير بطارية</h3></div><span className="live-pill"><i /> مباشر</span></div><StatusTimeline /></div>
          <div className="progress-demo">
            <div className="progress-label"><span>تقدم الخدمة</span><strong>٦٥٪</strong></div>
            <div className="progress-track"><span /></div>
          </div>
        </Section>

        <Section title="التحكم والتقدم" label="06 · CONTROLS">
          <div className="control-row"><div><strong>تنبيهات حالة الطلب</strong><span>هنبلغك بكل تحديث</span></div><label className="switch"><input type="checkbox" defaultChecked /><span /></label></div>
          <div className="stepper-wrap"><div className="stepper-label"><strong>تفاصيل العربية</strong><span>الخطوة ٢ من ٣</span></div><div className="stepper"><i className="done" /><i className="active" /><i /></div></div>
          <div className="badges-row"><span className="verified large"><Icon name="shield" size={16} /> مقدم خدمة موثّق</span><span className="warning-badge"><Icon name="clock" size={16} /> رد خلال ٥ دقايق</span></div>
        </Section>

        <Section title="الحالات" label="07 · STATES">
          <div className="empty-state"><div className="empty-icon"><Icon name="search" size={30} /></div><h3>مفيش نتائج لسه</h3><p>جرّب تغيّر منطقة البحث أو نوع الخدمة.</p><button>مسح الفلاتر</button></div>
          <Skeleton />
        </Section>

        <Section title="الـ Bottom Sheet" label="08 · OVERLAYS">
          <div className="sheet-demo">
            <div className="sheet-backdrop"><div className="bottom-sheet"><span className="sheet-handle" /><div className="sheet-icon"><Icon name="location" size={26} /></div><h3>اختار موقع الخدمة</h3><p>هنستخدم موقعك عشان نعرض أقرب فنيين.</p><Button tone="primary">استخدم موقعي الحالي</Button></div></div>
          </div>
        </Section>

        <Section title="التنقل الأساسي" label="09 · NAVIGATION">
          <div className="tab-showcase">
            {([["الرئيسية", "home"], ["خدماتي", "car"], ["المراكز", "garage"], ["حسابي", "user"]] as [string, IconName][]).map(([label, icon]) => (
              <button key={label} className={activeTab === label ? "active" : ""} onClick={() => setActiveTab(label)}><span><Icon name={icon} size={22} /></span><small>{label}</small></button>
            ))}
          </div>
        </Section>

        <footer className="system-footer"><div className="logo-mark small"><Icon name="car" size={20} /></div><div><strong>صلحهالي</strong><span>اتصممت للطريق المصري</span></div><span>390 × 844</span></footer>
      </div>
    </main>
  );
}
