import { useState, type ReactNode } from "react";

type IconName =
  | "arrow-left"
  | "back"
  | "bell"
  | "car"
  | "chat"
  | "check"
  | "chevron-left"
  | "clock"
  | "close"
  | "engine"
  | "filter"
  | "fuel"
  | "garage"
  | "globe"
  | "help"
  | "home"
  | "lock"
  | "logout"
  | "moon"
  | "oil"
  | "package"
  | "plus"
  | "send"
  | "settings"
  | "shield"
  | "sparkles"
  | "star"
  | "sun"
  | "tire"
  | "user";

const paths: Record<IconName, ReactNode> = {
  "arrow-left": <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  back: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  car: <><path d="m5 17-1 2M19 17l1 2M5 9l2-4h10l2 4" /><path d="M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>,
  chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  engine: <><path d="M7 8h9l3 3v6H7l-3-3V9h3z" /><path d="M10 8V5h4v3M19 12h2M4 11H2" /></>,
  filter: <><path d="m5 8 9 1 4 4-3 4H6a3 3 0 0 1-3-3v-3z" /><path d="m8 8 2-3h4M19 7v.01" /></>,
  fuel: <><path d="M5 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M3 20h14M15 7h2l3 3v7a2 2 0 0 1-4 0v-4" /></>,
  garage: <><path d="m3 10 9-7 9 7v10H3z" /><path d="M7 20v-7h10v7M7 16h10" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-1 .7-1.7 1.2-1.7 2.5M12 17h.01" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3M15 3h5a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-5" /></>,
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />,
  oil: <><path d="m5 8 9 1 4 4-3 4H6a3 3 0 0 1-3-3v-3z" /><path d="m8 8 2-3h4M19 7v.01" /></>,
  package: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  send: <><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  sparkles: <><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2z" /><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z" /></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2" /></>,
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m8 4 2 4M16 4l-2 4M20 8l-4 2M20 16l-4-2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

type Screen = "requests" | "details" | "cars" | "maintenance" | "profile";

function Header({ eyebrow, title, action }: { eyebrow: string; title: string; action?: ReactNode }) {
  return <header className="page-header"><div><span>{eyebrow}</span><h1>{title}</h1></div>{action}</header>;
}

function BottomNav({ screen, onNavigate }: { screen: Screen; onNavigate: (screen: Screen) => void }) {
  const tabs: [string, IconName, Screen][] = [["طلباتي", "package", "requests"], ["عربياتي", "car", "cars"], ["الصيانة", "settings", "maintenance"], ["حسابي", "user", "profile"]];
  return <nav className="bottom-nav">{tabs.map(([label, icon, target]) => <button className={screen === target ? "active" : ""} onClick={() => onNavigate(target)} key={label}><span><Icon name={icon} size={21} /></span><small>{label}</small></button>)}</nav>;
}

const timelineLabels = ["اتبعت", "عروض", "اخترت", "اتسلّم"];

function Timeline({ step = 2 }: { step?: number }) {
  return <div className="timeline">{timelineLabels.map((label, index) => <div className={index < step ? "done" : index === step ? "current" : ""} key={label}><span>{index < step ? <Icon name="check" size={11} /> : index + 1}</span><small>{label}</small>{index < 3 && <i />}</div>)}</div>;
}

function RequestCard({ past, onOpen }: { past?: boolean; onOpen: () => void }) {
  return (
    <article className={`request-card ${past ? "past" : ""}`}>
      <button className="request-main" onClick={onOpen}>
        <span className="part-icon"><Icon name="filter" size={28} /></span>
        <span className="request-copy"><small>طلب #٢٤٨١ · من ساعتين</small><strong>فلتر هواء لنيسان صني</strong><span>{past ? "تم الاستلام ١٢ مايو" : "وصلك ٣ عروض جديدة"}</span></span>
        <span className={`status-pill ${past ? "complete" : ""}`}>{past ? "مكتمل" : "عروض جديدة"}</span>
      </button>
      <Timeline step={past ? 4 : 1} />
      {past ? <div className="past-actions"><div><Icon name="star" size={14} /> ٤٫٨ · المدينة لقطع الغيار</div><button><Icon name="plus" size={15} /> اطلب تاني</button></div> :
        <div className="request-actions"><button className="offers-button" onClick={onOpen}>شوف العروض <Icon name="arrow-left" size={18} /></button><button aria-label="محادثة"><Icon name="chat" size={20} /></button></div>}
    </article>
  );
}

function EmptyState() {
  return <div className="empty-state"><span><Icon name="package" size={31} /></span><h3>مفيش طلبات تانية</h3><p>اطلب أي قطعة لعربيتك وهتظهر هنا.</p><button><Icon name="plus" size={17} /> اطلب قطعة</button></div>;
}

function Requests({ onDetails }: { onDetails: () => void }) {
  const [tab, setTab] = useState("جارية");
  return <div className="page-scroll"><Header eyebrow="تابع كل حاجة" title="طلباتي" action={<button className="header-action"><Icon name="plus" size={21} /></button>} />
    <div className="tab-pills"><button className={tab === "جارية" ? "active" : ""} onClick={() => setTab("جارية")}>جارية <i>١</i></button><button className={tab === "سابقة" ? "active" : ""} onClick={() => setTab("سابقة")}>سابقة</button></div>
    <div className="requests-list">{tab === "جارية" ? <RequestCard onOpen={onDetails} /> : <><RequestCard past onOpen={onDetails} /><EmptyState /></>}</div>
  </div>;
}

function RequestDetails({ onBack }: { onBack: () => void }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(["أهلاً يا أستاذ أحمد، القطعة أصلية وعليها ضمان ٦ شهور."]);
  const send = () => { if (message.trim()) { setMessages([...messages, message]); setMessage(""); } };
  return <div className="detail-scroll"><header className="detail-header"><button onClick={onBack}><Icon name="back" size={21} /></button><div><span>طلب #٢٤٨١</span><h1>تفاصيل الطلب</h1></div></header>
    <div className="detail-content">
      <article className="detail-summary"><div><span><Icon name="filter" size={29} /></span><div><small>قطعة غيار · محرك</small><h2>فلتر هواء</h2><p>نيسان صني ٢٠٢٠</p></div><i>جديد</i></div><Timeline step={2} /></article>
      <div className="section-title"><div><span>المرحلة الحالية</span><h2>اختار أنسب عرض</h2></div><b>٣ عروض</b></div>
      <article className="inline-offer"><span className="best"><Icon name="sparkles" size={13} /> الأنسب ليك</span><div className="seller"><div className="seller-logo">م</div><div><strong>المدينة لقطع الغيار</strong><span><Icon name="shield" size={12} /> موثّق · ١٫٢ كم</span></div><b>٤٥٠ <small>ج.م</small></b></div><div className="offer-meta"><span><Icon name="clock" size={15} /> يوصل خلال ساعتين</span><button>اختار العرض</button></div></article>
      <article className="inline-offer compact"><div className="seller"><div className="seller-logo gray">أ</div><div><strong>أوتو بارتس</strong><span><Icon name="shield" size={12} /> موثّق · ٣٫٥ كم</span></div><b>٤٢٠ <small>ج.م</small></b></div></article>
      <div className="section-title chat-title"><div><span>استفسر قبل ما تختار</span><h2>محادثة مع التاجر</h2></div><i className="online">متاح</i></div>
      <div className="inline-chat"><div className="seller-message">{messages[0]}<small>١:٤٢ م</small></div>{messages.slice(1).map((item, index) => <div className="my-message" key={index}>{item}<small>دلوقتي</small></div>)}<div className="chat-input"><input value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => event.key === "Enter" && send()} placeholder="اكتب رسالتك..." /><button onClick={send}><Icon name="send" size={18} /></button></div></div>
    </div>
  </div>;
}

function CarCard({ primary = false }: { primary?: boolean }) {
  return <article className={`car-card ${primary ? "primary" : ""}`}><div className="car-art"><Icon name="car" size={39} /></div><div className="car-info"><span>{primary ? "العربية الأساسية" : "عربية تانية"}</span><h2>{primary ? "نيسان صني" : "كيا سبورتاج"}</h2><p>{primary ? "٢٠٢٠ · أوتوماتيك" : "٢٠٢٢ · أوتوماتيك"}</p><strong>{primary ? "ط س ن · ٢٤٦٨" : "م ر أ · ٧١٥٤"}</strong></div><button><Icon name="settings" size={18} /></button>{primary && <i><Icon name="check" size={12} /></i>}</article>;
}

function AddCarForm({ onClose }: { onClose: () => void }) {
  const [transmission, setTransmission] = useState("أوتوماتيك");
  const [drive, setDrive] = useState("بنزين");
  return <div className="form-overlay"><div className="add-car-sheet"><span className="sheet-handle" /><div className="form-heading"><div><span>عربية جديدة</span><h2>ضيف عربيتك</h2></div><button onClick={onClose}><Icon name="close" size={20} /></button></div><div className="form-grid"><label><span>الماركة</span><select defaultValue="نيسان"><option>نيسان</option><option>كيا</option><option>هيونداي</option></select></label><label><span>الموديل</span><input defaultValue="صني" /></label><label><span>السنة</span><select defaultValue="2020"><option>2020</option><option>2021</option><option>2022</option></select></label><label><span>رقم اللوحة</span><input placeholder="أ ب ج · ١٢٣٤" /></label></div><div className="form-choice"><span>ناقل الحركة</span><div>{["أوتوماتيك", "مانيوال"].map((item) => <button className={transmission === item ? "active" : ""} onClick={() => setTransmission(item)} key={item}>{item}</button>)}</div></div><div className="form-choice"><span>نوع التشغيل</span><div>{["بنزين", "ديزل", "كهرباء"].map((item) => <button className={drive === item ? "active" : ""} onClick={() => setDrive(item)} key={item}>{item}</button>)}</div></div><button className="save-car" onClick={onClose}>حفظ العربية <Icon name="check" size={19} /></button></div></div>;
}

function Cars() {
  const [adding, setAdding] = useState(false);
  return <><div className="page-scroll"><Header eyebrow="الجراج بتاعك" title="عربياتي" action={<button className="header-action" onClick={() => setAdding(true)}><Icon name="plus" size={21} /></button>} /><div className="cars-intro"><span><Icon name="sparkles" size={16} /> ليه تضيف عربيتك؟</span><p>عشان نجيبلك قطع وخدمات مناسبة للموديل بالظبط.</p></div><div className="cars-list"><CarCard primary /><CarCard /></div><button className="add-car-button" onClick={() => setAdding(true)}><span><Icon name="plus" size={21} /></span><div><strong>ضيف عربية جديدة</strong><small>هنحتاج الماركة والموديل بس</small></div><Icon name="chevron-left" size={20} /></button></div>{adding && <AddCarForm onClose={() => setAdding(false)} />}</>;
}

const maintenanceItems = [
  ["زيت المحرك", "oil", "متبقي ١٬٢٠٠ كم", 78, false],
  ["فلتر هواء", "filter", "متبقي ٣٠٠ كم", 91, true],
  ["فلتر وقود", "fuel", "متبقي ٤٬٥٠٠ كم", 42, false],
  ["كاوتش", "tire", "متبقي ٨٬٠٠٠ كم", 25, false],
] as [string, IconName, string, number, boolean][];

function Switch({ value, onChange }: { value: boolean; onChange: () => void }) {
  return <button className={`switch ${value ? "on" : ""}`} onClick={onChange} role="switch" aria-checked={value}><span /></button>;
}

function Maintenance() {
  const [reminders, setReminders] = useState(true);
  return <div className="page-scroll"><Header eyebrow="خلي عربيتك في أحسن حال" title="الصيانة" /><article className="mileage-card"><div className="mileage-top"><span><Icon name="car" size={29} /></span><div><small>نيسان صني ٢٠٢٠</small><strong>٨٤٬٥٠٠ <i>كم</i></strong></div><button>حدّث العداد</button></div><div className="mileage-track"><span /></div><p>آخر تحديث من ١٢ يوم</p></article><div className="maintenance-head"><div><span>حسب عداد عربيتك</span><h2>الصيانات الجاية</h2></div><b>٤ عناصر</b></div><div className="maintenance-list">{maintenanceItems.map(([label, icon, meta, progress, soon]) => <article className="maintenance-item" key={label}><span className="maintenance-icon"><Icon name={icon} size={23} /></span><div><div className="item-title"><strong>{label}</strong>{soon && <i>قريب</i>}</div><p>{meta}</p><div className={`item-progress ${soon ? "soon" : ""}`}><span style={{ width: `${progress}%` }} /></div></div><button><Icon name="chevron-left" size={18} /></button></article>)}</div><div className="reminder-row"><span><Icon name="bell" size={21} /></span><div><strong>فكّرني قبل المعاد</strong><small>هنبعتلك تنبيه قبل الصيانة</small></div><Switch value={reminders} onChange={() => setReminders(!reminders)} /></div><button className="log-service"><Icon name="plus" size={19} /> سجّل صيانة جديدة</button></div>;
}

function SettingRow({ icon, label, value, danger }: { icon: IconName; label: string; value?: ReactNode; danger?: boolean }) {
  return <button className={`setting-row ${danger ? "danger" : ""}`}><span><Icon name={icon} size={20} /></span><strong>{label}</strong>{value || <Icon name="chevron-left" size={18} />}</button>;
}

function Profile() {
  const [dark, setDark] = useState(false);
  const [notifications, setNotifications] = useState(true);
  return <div className="page-scroll"><Header eyebrow="إعداداتك وبياناتك" title="حسابي" /><article className="user-card"><div className="user-avatar">أ<span><Icon name="check" size={11} /></span></div><div><h2>أحمد محمود</h2><p>٠١٠ ١٢٣٤ ٥٦٧٨</p><span><Icon name="shield" size={13} /> حساب موثّق</span></div><button>تعديل</button></article><div className="profile-car-link"><span><Icon name="car" size={24} /></span><div><small>عربياتي</small><strong>نيسان صني + ١</strong></div><Icon name="chevron-left" size={19} /></div><section className="settings-group"><h3>التفضيلات</h3><div><SettingRow icon={dark ? "moon" : "sun"} label="الوضع الداكن" value={<Switch value={dark} onChange={() => setDark(!dark)} />} /><SettingRow icon="globe" label="اللغة" value={<span className="setting-value">العربية <Icon name="chevron-left" size={17} /></span>} /><SettingRow icon="bell" label="الإشعارات" value={<Switch value={notifications} onChange={() => setNotifications(!notifications)} />} /></div></section><section className="settings-group"><h3>الدعم والخصوصية</h3><div><SettingRow icon="help" label="المساعدة والدعم" /><SettingRow icon="lock" label="الخصوصية والأمان" /></div></section><section className="settings-group logout-group"><div><SettingRow icon="logout" label="تسجيل الخروج" danger /></div></section><p className="app-version">صلحهالي · إصدار ١٫٠٫٠</p></div>;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("requests");
  const navigate = (next: Screen) => setScreen(next);
  return <main className="canvas" dir="rtl"><div className="phone"><section className="screen">{screen === "requests" && <Requests onDetails={() => setScreen("details")} />}{screen === "details" && <RequestDetails onBack={() => setScreen("requests")} />}{screen === "cars" && <Cars />}{screen === "maintenance" && <Maintenance />}{screen === "profile" && <Profile />}{screen !== "details" && <BottomNav screen={screen} onNavigate={navigate} />}</section></div></main>;
}
