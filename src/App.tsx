import { useState, type ReactNode } from "react";

type IconName =
  | "ac"
  | "arrow-left"
  | "back"
  | "calendar"
  | "car"
  | "check"
  | "chevron-left"
  | "clock"
  | "close"
  | "directions"
  | "engine"
  | "filter"
  | "garage"
  | "image"
  | "info"
  | "lightning"
  | "list"
  | "location"
  | "map"
  | "message"
  | "phone"
  | "search"
  | "shield"
  | "sparkles"
  | "star"
  | "tools";

const paths: Record<IconName, ReactNode> = {
  ac: <><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /><path d="m9 5 3 2 3-2M9 19l3-2 3 2" /></>,
  "arrow-left": <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  back: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  car: <><path d="m5 17-1 2M19 17l1 2M5 9l2-4h10l2 4" /><path d="M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  directions: <><path d="m12 3 9 9-9 9-9-9z" /><path d="M8 12h7M13 9l3 3-3 3" /></>,
  engine: <><path d="M7 8h9l3 3v6H7l-3-3V9h3z" /><path d="M10 8V5h4v3M19 12h2M4 11H2M9 12h5" /></>,
  filter: <><path d="M4 6h16M7 12h10M10 18h4" /></>,
  garage: <><path d="m3 10 9-7 9 7v10H3z" /><path d="M7 20v-7h10v7M7 16h10" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="m21 15-5-5L5 20" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  lightning: <path d="m13 2-8 12h7l-1 8 8-12h-7z" />,
  list: <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></>,
  location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15M15 6v15" /></>,
  message: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></>,
  phone: <path d="M8 3 5 4.5C3.5 12 12 20.5 19.5 19l1.5-3-5-2-1.5 2c-3-1.3-5.2-3.5-6.5-6.5L10 8z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  sparkles: <><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2z" /><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z" /></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9z" />,
  tools: <><path d="M14.5 6.5a4 4 0 0 0-5-5L12 4l-3 3-2.5-2.5a4 4 0 0 0 5 5L20 18a2 2 0 0 1-3 3l-8.5-8.5" /><path d="m5 19 3-3" /></>,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const problemTypes = [
  ["ميكانيكا", "engine"],
  ["تكييف", "ac"],
  ["كهرباء", "lightning"],
  ["سمكرة", "tools"],
] as [string, IconName][];

type Workshop = {
  name: string;
  area: string;
  rating: string;
  reviews: string;
  distance: string;
  updated: string;
  color: string;
};

const workshops: Workshop[] = [
  { name: "مركز أوتو كير", area: "مدينة نصر", rating: "٤٫٨", reviews: "١٢٤", distance: "١٫٢ كم", updated: "منذ ١٠ دقائق", color: "lime" },
  { name: "ورشة المتحدة", area: "مصر الجديدة", rating: "٤٫٦", reviews: "٨٧", distance: "٢٫٨ كم", updated: "منذ ساعة", color: "ink" },
  { name: "مركز الماهر", area: "العباسية", rating: "٤٫٥", reviews: "٦٢", distance: "٣٫٤ كم", updated: "منذ ٣ ساعات", color: "sand" },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return <button className={`switch ${checked ? "on" : ""}`} onClick={onChange} role="switch" aria-checked={checked}><span /></button>;
}

function MapVisual({ expanded = false }: { expanded?: boolean }) {
  return (
    <div className={`map-visual ${expanded ? "expanded" : ""}`}>
      <span className="road r1" /><span className="road r2" /><span className="road r3" /><span className="road r4" />
      <span className="block b1" /><span className="block b2" /><span className="block b3" /><span className="block b4" />
      <i className="pin p1"><Icon name="garage" size={17} /></i>
      <i className="pin p2"><Icon name="garage" size={17} /></i>
      <i className="pin p3"><Icon name="garage" size={17} /></i>
      <i className="user-pin"><span /></i>
      <button className="locate" aria-label="حدد موقعي"><Icon name="location" size={21} /></button>
      {expanded && <div className="map-workshop-pill"><strong>مركز أوتو كير</strong><span>١٫٢ كم · مفتوح</span></div>}
    </div>
  );
}

function WorkshopCard({ workshop, onOpen }: { workshop: Workshop; onOpen: () => void }) {
  return (
    <article className="workshop-card">
      <button className="card-main" onClick={onOpen}>
        <span className={`workshop-logo ${workshop.color}`}><Icon name="garage" size={29} /></span>
        <span className="workshop-copy">
          <span className="name-row"><strong>{workshop.name}</strong><i className="verified"><Icon name="shield" size={13} /> موثّق</i></span>
          <span className="rating-row"><Icon name="star" size={14} /><b>{workshop.rating}</b><small>({workshop.reviews})</small><i>مفتوح</i></span>
          <span className="meta-row"><Icon name="location" size={14} /> {workshop.area} · {workshop.distance}</span>
        </span>
        <Icon name="chevron-left" size={20} />
      </button>
      <div className="updated"><Icon name="clock" size={13} /> آخر تحديث {workshop.updated}</div>
      <div className="card-actions">
        <button className="call"><Icon name="phone" size={18} /> اتصل</button>
        <button aria-label="واتساب"><Icon name="message" size={19} /></button>
        <button aria-label="الاتجاهات"><Icon name="directions" size={19} /></button>
      </div>
    </article>
  );
}

function FilterSheet({ onClose }: { onClose: () => void }) {
  const [distance, setDistance] = useState(10);
  const [rating, setRating] = useState("٤+");
  const [open, setOpen] = useState(true);
  const [verified, setVerified] = useState(true);
  const [brand, setBrand] = useState("كل الماركات");
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="filter-sheet" onClick={(event) => event.stopPropagation()}>
        <span className="sheet-handle" />
        <div className="sheet-title"><div><span>فلترة النتائج</span><h2>تدوّر على إيه بالظبط؟</h2></div><button onClick={onClose}><Icon name="close" size={21} /></button></div>
        <div className="filter-group"><label>ماركة العربية</label><div className="brand-pills">{["كل الماركات", "نيسان", "كيا", "هيونداي"].map((item) => <button className={brand === item ? "active" : ""} onClick={() => setBrand(item)} key={item}>{item}</button>)}</div></div>
        <div className="filter-group">
          <div className="filter-label"><label>المسافة</label><span>لحد {distance} كم</span></div>
          <input className="range" type="range" min="1" max="25" value={distance} onChange={(event) => setDistance(Number(event.target.value))} style={{ "--range": `${((distance - 1) / 24) * 100}%` } as React.CSSProperties} />
          <div className="range-labels"><span>١ كم</span><span>٢٥ كم</span></div>
        </div>
        <div className="filter-group"><label>أقل تقييم</label><div className="rating-pills">{["أي تقييم", "٣+", "٤+", "٤٫٥+"].map((item) => <button className={rating === item ? "active" : ""} onClick={() => setRating(item)} key={item}><Icon name="star" size={14} /> {item}</button>)}</div></div>
        <div className="toggle-row"><div><strong>مفتوح دلوقتي</strong><span>اعرض الورش المتاحة حالياً بس</span></div><Toggle checked={open} onChange={() => setOpen(!open)} /></div>
        <div className="toggle-row"><div><strong>ورش موثّقة بس</strong><span>تم مراجعتها بواسطة صلحهالي</span></div><Toggle checked={verified} onChange={() => setVerified(!verified)} /></div>
        <button className="sheet-cta" onClick={onClose}>دوّر على ٢٠ ورشة <Icon name="arrow-left" size={20} /></button>
      </div>
    </div>
  );
}

function Workshops({ onProfile }: { onProfile: () => void }) {
  const [problem, setProblem] = useState("ميكانيكا");
  const [view, setView] = useState<"list" | "map">("list");
  const [filter, setFilter] = useState(false);
  return (
    <section className="screen workshops-screen">
      <header className="workshops-header">
        <div className="title-row"><div><span>حواليك دلوقتي</span><h1>ورش قريبة</h1></div><button className="filter-button" onClick={() => setFilter(true)}><Icon name="filter" size={20} /><i>٢</i></button></div>
        <div className="problem-scroll">{problemTypes.map(([label, icon]) => <button className={problem === label ? "active" : ""} onClick={() => setProblem(label)} key={label}><Icon name={icon} size={18} />{label}</button>)}</div>
        <div className="quick-filters"><button className="active"><span /> مفتوح دلوقتي</button><button className="active"><Icon name="shield" size={14} /> موثّق</button></div>
      </header>
      <div className="finder-content">
        {view === "map" ? <MapVisual expanded /> : <MapVisual />}
        <div className="results-head"><div><h2>{view === "list" ? "أقرب الورش ليك" : "الورش على الخريطة"}</h2><span>٢٠ ورشة متاحة</span></div><div className="view-toggle"><button className={view === "list" ? "active" : ""} onClick={() => setView("list")}><Icon name="list" size={18} /></button><button className={view === "map" ? "active" : ""} onClick={() => setView("map")}><Icon name="map" size={18} /></button></div></div>
        <div className="workshop-list">{workshops.slice(0, view === "map" ? 1 : 3).map((workshop) => <WorkshopCard workshop={workshop} onOpen={onProfile} key={workshop.name} />)}</div>
      </div>
      {filter && <FilterSheet onClose={() => setFilter(false)} />}
    </section>
  );
}

function Profile({ onBack, onBook }: { onBack: () => void; onBook: () => void }) {
  return (
    <section className="screen profile-screen">
      <div className="profile-scroll">
        <header className="profile-hero">
          <div className="profile-nav"><button onClick={onBack}><Icon name="back" size={21} /></button><span>تفاصيل الورشة</span><button><Icon name="message" size={20} /></button></div>
          <div className="hero-pattern" />
          <div className="profile-logo"><Icon name="garage" size={38} /></div>
          <span className="open-badge"><i /> مفتوح دلوقتي</span>
          <h1>مركز أوتو كير</h1>
          <p><Icon name="location" size={15} /> مدينة نصر، شارع الطيران · ١٫٢ كم</p>
          <div className="hero-badges"><span><Icon name="shield" size={14} /> موثّق</span><span><Icon name="image" size={14} /> صور شغل</span></div>
        </header>
        <div className="profile-content">
          <div className="stats">
            <div><Icon name="star" size={19} /><strong>٤٫٨</strong><span>تقييم</span></div>
            <div><Icon name="tools" size={19} /><strong>١٢</strong><span>سنة خبرة</span></div>
            <div><Icon name="clock" size={19} /><strong>٥ د</strong><span>متوسط الرد</span></div>
          </div>
          <section className="profile-section"><div className="profile-section-title"><h2>عن الورشة</h2></div><p className="about">مركز متخصص في صيانة وإصلاح السيارات الياباني والكوري، بفنيين معتمدين وقطع غيار مضمونة.</p></section>
          <section className="profile-section"><div className="profile-section-title"><h2>الخدمات</h2><span>٨ خدمات</span></div><div className="service-pills">{["ميكانيكا", "كهرباء", "تكييف", "فرامل", "كشف كمبيوتر", "تغيير زيوت"].map((item) => <span key={item}>{item}</span>)}</div></section>
          <section className="profile-section">
            <div className="profile-section-title"><h2>آراء العملاء</h2><button>كل التقييمات <Icon name="chevron-left" size={15} /></button></div>
            <article className="review"><div className="review-head"><span className="review-avatar">م</span><div><strong>محمد أحمد</strong><span>من أسبوع</span></div><b><Icon name="star" size={13} /> ٥٫٠</b></div><p>ناس محترمة وشغل نضيف جداً، خلصوا العربية في نفس اليوم والسعر كان واضح من الأول.</p></article>
            <article className="review"><div className="review-head"><span className="review-avatar">ع</span><div><strong>عمر خالد</strong><span>من ٣ أسابيع</span></div><b><Icon name="star" size={13} /> ٤٫٥</b></div><p>خدمة كويسة والمهندس شرحلي المشكلة بالتفصيل.</p></article>
          </section>
          <div className="data-update"><div><Icon name="info" size={18} /><span>آخر تحديث للبيانات: من ١٠ دقائق</span></div><button>بلّغ عن بيانات غلط</button></div>
        </div>
      </div>
      <footer className="profile-actions"><button className="book" onClick={onBook}>احجز <Icon name="calendar" size={19} /></button><button className="profile-call"><Icon name="phone" size={19} /> اتصل</button></footer>
    </section>
  );
}

function Booking({ onBack }: { onBack: () => void }) {
  const [service, setService] = useState("كشف وصيانة");
  const [date, setDate] = useState("السبت ١٨");
  const [time, setTime] = useState("١:٠٠ م");
  const [confirmed, setConfirmed] = useState(false);
  if (confirmed) {
    return <section className="screen booking-success"><span><Icon name="check" size={44} /></span><small>تم الحجز بنجاح</small><h1>ميعادك اتأكد</h1><p>مركز أوتو كير مستنيك السبت ١٨ مايو الساعة ١:٠٠ م.</p><div className="booking-ticket"><Icon name="calendar" size={25} /><div><strong>السبت، ١٨ مايو</strong><span>١:٠٠ م · كشف وصيانة</span></div></div><button onClick={onBack}>ارجع للورشة</button></section>;
  }
  return (
    <section className="screen booking-screen">
      <header className="booking-header"><button onClick={onBack}><Icon name="back" size={21} /></button><div><span>مركز أوتو كير</span><h1>احجز ميعاد</h1></div></header>
      <div className="booking-content">
        <div className="booking-step"><div className="step-title"><span>١</span><div><h2>اختار الخدمة</h2><p>إيه اللي محتاج تعمله؟</p></div></div><div className="booking-options">{["كشف وصيانة", "تغيير زيت", "فرامل", "تكييف"].map((item) => <button className={service === item ? "active" : ""} onClick={() => setService(item)} key={item}>{item}{service === item && <Icon name="check" size={14} />}</button>)}</div></div>
        <div className="booking-step"><div className="step-title"><span>٢</span><div><h2>اختار اليوم</h2><p>المواعيد المتاحة</p></div></div><div className="date-options">{[["الخميس", "١٦"], ["السبت", "١٨"], ["الأحد", "١٩"], ["الإثنين", "٢٠"]].map(([day, number]) => { const value = `${day} ${number}`; return <button className={date === value ? "active" : ""} onClick={() => setDate(value)} key={value}><span>{day}</span><strong>{number}</strong><small>مايو</small></button>; })}</div></div>
        <div className="booking-step"><div className="step-title"><span>٣</span><div><h2>اختار الوقت</h2></div></div><div className="time-options">{["١٠:٠٠ ص", "١١:٣٠ ص", "١:٠٠ م", "٣:٣٠ م"].map((item) => <button className={time === item ? "active" : ""} onClick={() => setTime(item)} key={item}>{item}</button>)}</div></div>
        <label className="notes"><span>ملاحظات <small>اختياري</small></span><textarea placeholder="احكيلنا المشكلة باختصار..." /></label>
      </div>
      <footer className="booking-footer"><div><span>ميعادك</span><strong>{date} · {time}</strong></div><button onClick={() => setConfirmed(true)}>تأكيد الحجز <Icon name="arrow-left" size={19} /></button></footer>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState<"workshops" | "profile" | "booking">("workshops");
  return <main className="canvas" dir="rtl"><div className="phone">{screen === "workshops" && <Workshops onProfile={() => setScreen("profile")} />}{screen === "profile" && <Profile onBack={() => setScreen("workshops")} onBook={() => setScreen("booking")} />}{screen === "booking" && <Booking onBack={() => setScreen("profile")} />}</div></main>;
}
