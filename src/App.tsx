import { useEffect, useState, type ReactNode } from "react";

type IconName =
  | "arrow"
  | "back"
  | "bell"
  | "camera"
  | "car"
  | "chat"
  | "check"
  | "clock"
  | "close"
  | "engine"
  | "filter"
  | "garage"
  | "home"
  | "location"
  | "mic"
  | "moon"
  | "oil"
  | "package"
  | "phone"
  | "plus"
  | "search"
  | "shield"
  | "star"
  | "sun"
  | "tire"
  | "tow"
  | "user";

const paths: Record<IconName, ReactNode> = {
  arrow: <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  back: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  camera: <><path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3z" /><circle cx="12" cy="13" r="3" /></>,
  car: <><path d="m5 17-1 2M19 17l1 2M5 9l2-4h10l2 4" /><path d="M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>,
  chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  engine: <><path d="M7 8h9l3 3v6H7l-3-3V9h3z" /><path d="M10 8V5h4v3M19 12h2M4 11H2" /></>,
  filter: <><path d="m5 8 9 1 4 4-3 4H6a3 3 0 0 1-3-3v-3z" /><path d="m8 8 2-3h4" /></>,
  garage: <><path d="m3 10 9-7 9 7v10H3z" /><path d="M7 20v-7h10v7M7 16h10" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
  location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>,
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />,
  oil: <><path d="m5 8 9 1 4 4-3 4H6a3 3 0 0 1-3-3v-3z" /><path d="m8 8 2-3h4M19 7v.01" /></>,
  package: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  phone: <path d="M8 3 5 4.5C3.5 12 12 20.5 19.5 19l1.5-3-5-2-1.5 2c-3-1.3-5.2-3.5-6.5-6.5L10 8z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M19 19l-1.5-1.5" /></>,
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m8 4 2 4M16 4l-2 4M20 8l-4 2" /></>,
  tow: <><path d="M3 15h12l3-4h3v6H3zM6 15l2-5h5l2 5" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

type Screen =
  | "onboarding" | "home" | "request1" | "request2" | "request3" | "success" | "offers"
  | "requests" | "workshops" | "workshop" | "booking"
  | "sos" | "searching" | "tracking" | "completed" | "profile" | "cars" | "maintenance";

function Brand() {
  return <div className="brand"><span><Icon name="car" size={23} /></span><strong>صلحهالي</strong></div>;
}

function Top({ title, subtitle, back }: { title: string; subtitle?: string; back?: () => void }) {
  return <header className="top">{back && <button onClick={back}><Icon name="back" size={20} /></button>}<div><span>{subtitle}</span><h1>{title}</h1></div></header>;
}

function Tabs({ screen, go }: { screen: Screen; go: (screen: Screen) => void }) {
  const items: [string, IconName, Screen][] = [["الرئيسية", "home", "home"], ["الخدمات", "garage", "workshops"], ["طلباتي", "package", "requests"], ["حسابي", "user", "profile"]];
  return <nav className="tabs">{items.map(([label, icon, target]) => <button className={screen === target ? "active" : ""} onClick={() => go(target)} key={label}><span><Icon name={icon} size={21} /></span><small>{label}</small></button>)}</nav>;
}

function Onboarding({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const items = [
    ["اطلب قطعة غيار بسهولة", "صوّر القطعة أو اكتب اسمها، واستقبل عروض موثوقة.", "package"],
    ["دوّر على ورشة موثوقة", "شوف الورش القريبة والتقييمات واحجز بسهولة.", "garage"],
    ["ونش في أي وقت", "مساعدة موثوقة على الطريق على مدار ٢٤ ساعة.", "tow"],
  ] as [string, string, IconName][];
  const [title, copy, icon] = items[step];
  return <div className="onboarding">
    <header><Brand /><button onClick={onDone}>تخطي</button></header>
    <div className="onboard-art"><i /><span><Icon name={icon} size={72} /></span><b>٠{step + 1}</b></div>
    <div className="onboard-copy"><span>خطوة {step + 1} من ٣</span><h1>{title}</h1><p>{copy}</p></div>
    <footer><div>{items.map((_, index) => <i className={index === step ? "active" : ""} key={index} />)}</div><button onClick={() => step === 2 ? onDone() : setStep(step + 1)}>{step === 2 ? "ابدأ دلوقتي" : "التالي"} <Icon name="arrow" size={20} /></button></footer>
  </div>;
}

function Home({ go }: { go: (screen: Screen) => void }) {
  const quick = ["زيت المحرك", "فلتر هواء", "بطارية", "تيل فرامل"];
  return <div className="scroll page"><header className="home-head"><Brand /><button><Icon name="bell" size={21} /></button></header>
    <button className="car-pill"><Icon name="car" size={19} /><span><small>عربيتك</small><strong>نيسان صني ٢٠٢٠</strong></span></button>
    <div className="welcome"><span>مساء الخير يا أحمد</span><h1>عربيتك محتاجة إيه؟</h1></div>
    <div className="search-box"><Icon name="search" /><input placeholder="اكتب اسم القطعة أو الخدمة" /><button><Icon name="camera" size={20} /></button><button><Icon name="mic" size={20} /></button></div>
    <div className="home-tiles"><button className="part" onClick={() => go("request1")}><Icon name="package" size={29} /><strong>اطلب قطعة</strong><small>في دقايق</small></button><button onClick={() => go("workshops")}><Icon name="garage" size={29} /><strong>ورشة قريبة</strong><small>موثوقة</small></button><button className="tow" onClick={() => go("sos")}><Icon name="tow" size={29} /><strong>ونش ٢٤ ساعة</strong><small>يوصلك بسرعة</small></button></div>
    <SectionTitle title="طلب سريع" meta="اختار وابدأ فوراً" />
    <div className="quick">{quick.map((item) => <button onClick={() => go("request1")} key={item}><Icon name={item.includes("زيت") ? "oil" : item.includes("فلتر") ? "filter" : "engine"} size={18} />{item}</button>)}</div>
    <SectionTitle title="آخر طلب" meta="كل الطلبات" />
    <article className="latest"><Icon name="filter" size={28} /><div><small>طلب قطع غيار</small><strong>فلتر هواء</strong><span>وصلك ٣ عروض</span></div><button onClick={() => go("offers")}>شوفها</button></article>
    <button className="sos-fab" onClick={() => go("sos")}><Icon name="tow" size={21} /><small>SOS</small></button>
  </div>;
}

function SectionTitle({ title, meta }: { title: string; meta?: string }) {
  return <div className="section-title"><h2>{title}</h2><span>{meta}</span></div>;
}

function Progress({ step }: { step: number }) {
  return <div className="progress">{[1, 2, 3].map((item) => <i className={item <= step ? "active" : ""} key={item} />)}<span>{step} من ٣</span></div>;
}

function FlowShell({ step, children, next, label }: { step: number; children: ReactNode; next: () => void; label?: string }) {
  return <div className="flow"><Top title="اطلب قطعة" subtitle="طلب جديد" /><Progress step={step} /><div className="flow-content">{children}</div><footer><button onClick={next}>{label || "كمّل"} <Icon name="arrow" size={20} /></button></footer></div>;
}

function RequestStep({ step, next }: { step: number; next: () => void }) {
  const [selected, setSelected] = useState("محرك");
  if (step === 1) return <FlowShell step={1} next={next}><div className="selected-car"><Icon name="car" /><div><small>العربية المختارة</small><strong>نيسان صني ٢٠٢٠</strong></div><Icon name="check" size={16} /></div><SectionTitle title="القطعة من أي قسم؟" /><div className="category-grid">{[["محرك","engine"],["كهرباء","car"],["تكييف","garage"],["فرامل","car"],["كاوتش","tire"],["زيوت","oil"]].map(([label, icon]) => <button className={selected === label ? "active" : ""} onClick={() => setSelected(label)} key={label}><Icon name={icon as IconName} size={28} />{label}</button>)}</div><SectionTitle title="أو من غير ما تكتب" /><div className="media-actions"><button><Icon name="camera" /> صوّرها</button><button><Icon name="mic" /> سجّل صوتك</button></div><div className="pills"><button className="active">جديد</button><button>مستعمل</button><button>مش فارقة</button></div></FlowShell>;
  if (step === 2) return <FlowShell step={2} next={next}><SectionTitle title="ساعدنا نجيبها صح" meta="التفاصيل اختيارية" /><label className="field">اسم القطعة<input defaultValue="فلتر هواء" /></label><label className="field">ملاحظات<textarea defaultValue="يفضل الأصلي أو بديل بجودة كويسة" /></label><label className="field">رقم الشاسيه (VIN)<input placeholder="اختياري" /></label><div className="photo"><Icon name="camera" /><div><strong>صورة القطعة.jpg</strong><small>صورة مرفقة</small></div><Icon name="check" /></div><SectionTitle title="المحافظة" /><div className="pills"><button className="active">القاهرة</button><button>الجيزة</button><button>القليوبية</button></div></FlowShell>;
  return <FlowShell step={3} next={next} label="ابعت الطلب"><SectionTitle title="راجع طلبك" meta="آخر خطوة" /><article className="review-card"><div><Icon name="filter" size={32} /><span><small>قطعة غيار · محرك</small><strong>فلتر هواء</strong><i>جديد</i></span></div><hr /><p><Icon name="car" size={19} /> نيسان صني ٢٠٢٠</p><p><Icon name="location" size={19} /> القاهرة</p><p><Icon name="chat" size={19} /> الأصلي أو بديل بجودة كويسة</p></article><div className="safe"><Icon name="shield" /><span><strong>بياناتك في أمان</strong><small>هنشارك الطلب مع التجار الموثوقين بس.</small></span></div></FlowShell>;
}

function Success({ go }: { go: (screen: Screen) => void }) {
  return <div className="center dark-screen"><span className="success-icon"><Icon name="check" size={48} /></span><small>تم إرسال طلبك</small><h1>هنوصلك عروض<br /><em>التجار</em></h1><p>أول ما العروض توصل هنبلغك فوراً.</p><div className="waiting"><i /><span><strong>جاري استقبال العروض</strong><small>عادةً خلال ٥–١٥ دقيقة</small></span></div><button onClick={() => go("offers")}>شوف طلباتي <Icon name="arrow" /></button></div>;
}

function Offers({ go }: { go: (screen: Screen) => void }) {
  return <div className="scroll page"><Top title="٣ عروض لفلتر هواء" subtitle="طلب #٢٤٨١" /><div className="sort-pills"><button className="active">الأنسب</button><button>الأرخص</button><button>الأسرع</button></div><article className="offer best"><i>الأنسب ليك</i><Seller name="المدينة لقطع الغيار" /><div className="price"><span><small>السعر شامل التوصيل</small><strong>٤٥٠ <i>ج.م</i></strong></span><span><Icon name="clock" /> خلال ساعتين</span></div><div className="offer-actions"><button onClick={() => go("requests")}>اطلب دلوقتي <Icon name="arrow" size={18} /></button><button><Icon name="chat" /></button></div></article>{["أوتو بارتس", "الصفوة موتورز"].map((name, index) => <article className="offer compact" key={name}><Seller name={name} /><div className="compact-price"><strong>{index ? "٥١٠" : "٤٢٠"} ج.م</strong><button onClick={() => go("requests")}>اطلب</button></div></article>)}</div>;
}

function Seller({ name }: { name: string }) {
  return <div className="seller"><span>{name[0]}</span><div><strong>{name}</strong><small><Icon name="shield" size={12} /> موثّق · ١٫٢ كم</small></div><b><Icon name="star" size={13} /> ٤٫٩</b></div>;
}

function Requests({ go }: { go: (screen: Screen) => void }) {
  return <div className="scroll page"><Top title="طلباتي" subtitle="تابع كل حاجة" /><div className="segmented"><button className="active">جارية</button><button>سابقة</button></div><article className="request-card"><div><Icon name="filter" size={28} /><span><small>طلب #٢٤٨١</small><strong>فلتر هواء لنيسان صني</strong><i>وصلك ٣ عروض جديدة</i></span><b>عروض جديدة</b></div><Timeline /><div className="request-actions"><button onClick={() => go("offers")}>شوف العروض</button><button><Icon name="chat" size={19} /></button></div></article><div className="empty"><Icon name="package" size={29} /><h3>مفيش طلبات تانية</h3><button onClick={() => go("request1")}>اطلب قطعة</button></div></div>;
}

function Timeline() {
  return <div className="timeline">{["اتبعت","عروض","اخترت","اتسلّم"].map((item,index) => <span className={index < 2 ? "done" : ""} key={item}><i>{index < 2 ? <Icon name="check" size={10} /> : index + 1}</i><small>{item}</small></span>)}</div>;
}

function MapArt({ route = false }: { route?: boolean }) {
  return <div className={`map-art ${route ? "route" : ""}`}><i className="road r1" /><i className="road r2" />{route && <svg viewBox="0 0 390 500"><path d="M70 80 C180 100 120 260 250 300 S270 410 190 450" /></svg>}<span className="map-pin"><Icon name={route ? "tow" : "garage"} size={21} /></span><span className="user-pin"><Icon name="car" size={18} /></span></div>;
}

function Workshops({ go }: { go: (screen: Screen) => void }) {
  return <div className="scroll page"><Top title="ورش قريبة" subtitle="حواليك دلوقتي" /><div className="service-pills"><button className="active">ميكانيكا</button><button>تكييف</button><button>كهرباء</button><button>سمكرة</button></div><MapArt /><SectionTitle title="أقرب الورش ليك" meta="٢٠ ورشة" />{["مركز أوتو كير","ورشة المتحدة"].map((name,index) => <article className="workshop-card" key={name}><button onClick={() => go("workshop")}><span><Icon name="garage" size={29} /></span><div><strong>{name}</strong><small><Icon name="star" size={13} /> ٤٫{index ? "٦" : "٨"} · مفتوح · ١٫٢ كم</small><i><Icon name="shield" size={12} /> موثّق</i></div><Icon name="arrow" size={18} /></button><div><button><Icon name="phone" size={17} /> اتصل</button><button><Icon name="chat" size={18} /></button></div></article>)}</div>;
}

function Workshop({ go }: { go: (screen: Screen) => void }) {
  return <div className="scroll profile-workshop"><header><button onClick={() => go("workshops")}><Icon name="back" /></button><span><Icon name="garage" size={40} /></span><small>مفتوح دلوقتي</small><h1>مركز أوتو كير</h1><p><Icon name="location" size={14} /> مدينة نصر · ١٫٢ كم</p></header><div className="stats"><div><strong>٤٫٨</strong><small>تقييم</small></div><div><strong>١٢</strong><small>سنة خبرة</small></div><div><strong>٥ د</strong><small>متوسط الرد</small></div></div><div className="profile-body"><SectionTitle title="الخدمات" /><div className="service-pills"><button>ميكانيكا</button><button>كهرباء</button><button>تكييف</button><button>فرامل</button></div><SectionTitle title="آراء العملاء" /><article className="customer-review"><strong>محمد أحمد · ٥٫٠</strong><p>ناس محترمة وشغل نضيف جداً والسعر واضح.</p></article></div><footer className="dual-footer"><button onClick={() => go("booking")}>احجز</button><button><Icon name="phone" size={18} /> اتصل</button></footer></div>;
}

function Booking({ go }: { go: (screen: Screen) => void }) {
  const [done, setDone] = useState(false);
  if (done) return <div className="center dark-screen"><span className="success-icon"><Icon name="check" size={45} /></span><h1>ميعادك اتأكد</h1><p>السبت ١٨ مايو · ١:٠٠ م</p><button onClick={() => go("home")}>ارجع للرئيسية</button></div>;
  return <div className="scroll page"><Top title="احجز ميعاد" subtitle="مركز أوتو كير" back={() => go("workshop")} /><SectionTitle title="اختار الخدمة" /><div className="choice-grid"><button className="active">كشف وصيانة</button><button>تغيير زيت</button><button>فرامل</button><button>تكييف</button></div><SectionTitle title="اختار اليوم" /><div className="dates"><button>الخميس<strong>١٦</strong></button><button className="active">السبت<strong>١٨</strong></button><button>الأحد<strong>١٩</strong></button></div><SectionTitle title="اختار الوقت" /><div className="choice-grid"><button>١٠:٠٠ ص</button><button>١١:٣٠ ص</button><button className="active">١:٠٠ م</button><button>٣:٣٠ م</button></div><label className="field">ملاحظات<textarea placeholder="احكيلنا المشكلة باختصار..." /></label><button className="page-cta" onClick={() => setDone(true)}>تأكيد الحجز <Icon name="arrow" size={19} /></button></div>;
}

function Sos({ go }: { go: (screen: Screen) => void }) {
  return <div className="sos-screen"><MapArt /><span className="sos-label"><Icon name="tow" size={18} /> ونش إنقاذ</span><div className="sos-sheet"><i /><small>موقعك الحالي</small><h1>عربيتك فين؟</h1><div className="location-row"><Icon name="location" /><span><small>الموقع الحالي</small><strong>شارع الطيران، مدينة نصر</strong></span></div><SectionTitle title="إيه المشكلة؟" /><div className="sos-pills"><button className="active">مش بتدور</button><button>كاوتش</button><button>حادثة</button><button>بنزين خلص</button></div><div className="injury">في إصابات؟ اتصل ١٢٣ الأول</div><button className="red-cta" onClick={() => go("searching")}>اطلب ونش دلوقتي</button></div></div>;
}

function Searching({ go }: { go: (screen: Screen) => void }) {
  useEffect(() => { const timer = window.setTimeout(() => go("tracking"), 2500); return () => clearTimeout(timer); }, [go]);
  return <div className="center search-state"><div className="radar"><i /><i /><span><Icon name="tow" size={37} /></span></div><small>طلبك شغال</small><h1>بندوّرلك على<br />أقرب ونش</h1><p>بنتواصل مع السائقين الموثّقين حواليك.</p><div className="search-status"><Icon name="check" size={16} /> تم تحديد موقعك<br /><b /> جاري التواصل مع السائقين</div></div>;
}

function Tracking({ go }: { go: (screen: Screen) => void }) {
  return <div className="tracking"><MapArt route /><div className="eta">الوصول المتوقع <strong>٨ دقايق</strong></div><div className="driver-sheet"><i /><div className="driver"><span>م</span><div><strong>محمد السيد</strong><small><Icon name="star" size={12} /> ٤٫٩ · سائق موثّق</small></div><button><Icon name="phone" /></button></div><div className="plate"><Icon name="tow" /><span>شيفروليه أبيض<strong>ط ن ر · ٤٥٨٢</strong></span></div><button className="red-cta" onClick={() => go("completed")}>وصلت بالسلامة</button><button className="cancel" onClick={() => go("home")}>إلغاء الطلب</button></div></div>;
}

function Completed({ go }: { go: (screen: Screen) => void }) {
  const [rating, setRating] = useState(0);
  return <div className="center completed"><span className="complete-icon"><Icon name="check" size={44} /></span><small>وصلت بالسلامة</small><h1>الرحلة خلصت</h1><div className="receipt"><span>إجمالي الرحلة</span><strong>٤٥٠ <i>ج.م</i></strong><p>٦٫٤ كم · ٣٢ دقيقة</p></div><h2>قيّم الكابتن محمد</h2><div className="stars">{[1,2,3,4,5].map(star => <button className={star <= rating ? "active" : ""} onClick={() => setRating(star)} key={star}><Icon name="star" size={28} /></button>)}</div><button className="red-cta" onClick={() => go("home")}>إرسال التقييم</button></div>;
}

function Profile({ go, dark, setDark }: { go: (screen: Screen) => void; dark: boolean; setDark: (value: boolean) => void }) {
  return <div className="scroll page"><Top title="حسابي" subtitle="إعداداتك وبياناتك" /><article className="user-card"><span>أ</span><div><strong>أحمد محمود</strong><small>٠١٠ ١٢٣٤ ٥٦٧٨</small><i><Icon name="shield" size={12} /> حساب موثّق</i></div><button>تعديل</button></article><div className="settings"><button onClick={() => go("cars")}><Icon name="car" /><span>عربياتي<small>نيسان صني + ١</small></span><Icon name="arrow" size={18} /></button><button onClick={() => go("maintenance")}><Icon name="engine" /><span>الصيانة<small>عنصر واحد قريب</small></span><Icon name="arrow" size={18} /></button><button onClick={() => setDark(!dark)}><Icon name={dark ? "moon" : "sun"} /><span>الوضع الداكن<small>نسخة داكنة لكل الشاشات الأساسية</small></span><i className={`switch ${dark ? "on" : ""}`}><b /></i></button><button><Icon name="bell" /><span>الإشعارات</span><Icon name="arrow" size={18} /></button><button><Icon name="shield" /><span>الخصوصية والأمان</span><Icon name="arrow" size={18} /></button></div><div className="theme-previews"><SectionTitle title="نسخ الوضع الداكن" meta="Home · Requests · Profile" /><div><span className="mini light"><i /><b /></span><span className="mini dark-mini"><i /><b /></span></div></div></div>;
}

function Cars({ go }: { go: (screen: Screen) => void }) {
  const [form, setForm] = useState(false);
  return <div className="scroll page"><Top title="عربياتي" subtitle="الجراج بتاعك" back={() => go("profile")} />{["نيسان صني ٢٠٢٠","كيا سبورتاج ٢٠٢٢"].map((car,index) => <article className="my-car" key={car}><Icon name="car" size={36} /><div><small>{index ? "عربية تانية" : "العربية الأساسية"}</small><strong>{car}</strong><span>أوتوماتيك · بنزين</span></div>{!index && <i><Icon name="check" size={12} /></i>}</article>)}<button className="add-car" onClick={() => setForm(true)}><Icon name="plus" /> ضيف عربية جديدة</button>{form && <div className="modal"><div><button className="modal-close" onClick={() => setForm(false)}><Icon name="close" /></button><h2>ضيف عربيتك</h2>{["الماركة","الموديل","السنة","رقم اللوحة"].map(item => <label className="field" key={item}>{item}<input /></label>)}<div className="choice-grid"><button className="active">أوتوماتيك</button><button>مانيوال</button><button className="active">بنزين</button><button>كهرباء</button></div><button className="page-cta" onClick={() => setForm(false)}>حفظ العربية</button></div></div>}</div>;
}

function Maintenance({ go }: { go: (screen: Screen) => void }) {
  return <div className="scroll page"><Top title="الصيانة" subtitle="خلي عربيتك في أحسن حال" back={() => go("profile")} /><article className="mileage"><Icon name="car" /><span><small>نيسان صني ٢٠٢٠</small><strong>٨٤٬٥٠٠ كم</strong></span><button>حدّث العداد</button></article><SectionTitle title="الصيانات الجاية" meta="٤ عناصر" />{[["زيت المحرك","oil",70],["فلتر هواء","filter",92],["فلتر وقود","engine",48],["كاوتش","tire",28]].map(([label,icon,value],index) => <article className="maintenance" key={label as string}><span><Icon name={icon as IconName} /></span><div><strong>{label}{index === 1 && <i>قريب</i>}</strong><small>متبقي {index === 1 ? "٣٠٠" : "١٬٢٠٠"} كم</small><b><i style={{width:`${value}%`}} /></b></div></article>)}<div className="reminder"><Icon name="bell" /><span><strong>فكّرني قبل المعاد</strong><small>هنبعتلك تنبيه قبل الصيانة</small></span><i className="switch on"><b /></i></div><button className="dark-cta"><Icon name="plus" size={19} /> سجّل صيانة جديدة</button></div>;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [dark, setDark] = useState(false);
  const go = (next: Screen) => setScreen(next);
  const content = screen === "onboarding" ? <Onboarding onDone={() => go("home")} /> :
    screen === "home" ? <Home go={go} /> :
    screen === "request1" ? <RequestStep step={1} next={() => go("request2")} /> :
    screen === "request2" ? <RequestStep step={2} next={() => go("request3")} /> :
    screen === "request3" ? <RequestStep step={3} next={() => go("success")} /> :
    screen === "success" ? <Success go={go} /> :
    screen === "offers" ? <Offers go={go} /> :
    screen === "requests" ? <Requests go={go} /> :
    screen === "workshops" ? <Workshops go={go} /> :
    screen === "workshop" ? <Workshop go={go} /> :
    screen === "booking" ? <Booking go={go} /> :
    screen === "sos" ? <Sos go={go} /> :
    screen === "searching" ? <Searching go={go} /> :
    screen === "tracking" ? <Tracking go={go} /> :
    screen === "completed" ? <Completed go={go} /> :
    screen === "profile" ? <Profile go={go} dark={dark} setDark={setDark} /> :
    screen === "cars" ? <Cars go={go} /> : <Maintenance go={go} />;
  const tabScreens: Screen[] = ["home","workshops","requests","profile"];
  return <main className="canvas" dir="rtl"><div className={`phone ${dark ? "dark" : ""}`}><div className="screen-stage" key={screen}>{content}</div>{tabScreens.includes(screen) && <Tabs screen={screen} go={go} />}</div></main>;
}
