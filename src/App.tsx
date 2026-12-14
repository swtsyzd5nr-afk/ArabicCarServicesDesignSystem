import { useEffect, useState, type ReactNode } from "react";

type IconName =
  | "arrow-left"
  | "car"
  | "check"
  | "chevron-down"
  | "clock"
  | "close"
  | "fuel"
  | "injury"
  | "location"
  | "phone"
  | "route"
  | "shield"
  | "star"
  | "tire"
  | "tow"
  | "warning";

const paths: Record<IconName, ReactNode> = {
  "arrow-left": <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  car: <><path d="m5 17-1 2M19 17l1 2M5 9l2-4h10l2 4" /><path d="M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  fuel: <><path d="M5 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M3 20h14M15 7h2l3 3v7a2 2 0 0 1-4 0v-4" /><path d="M8 7h4" /></>,
  injury: <><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" /><path d="M9 12h6M12 9v6" /></>,
  location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  phone: <path d="M8 3 5 4.5C3.5 12 12 20.5 19.5 19l1.5-3-5-2-1.5 2c-3-1.3-5.2-3.5-6.5-6.5L10 8z" />,
  route: <><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h3a4 4 0 0 0 4-4V9a4 4 0 0 1 3-4" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.3 6.1-.9z" />,
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m8 4 2 4M16 4l-2 4M20 8l-4 2M20 16l-4-2M16 20l-2-4M8 20l2-4M4 16l4-2M4 8l4 2" /></>,
  tow: <><path d="M3 15h12l3-4h3v6H3zM6 15l2-5h5l2 5" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  warning: <><path d="M12 3 2.5 20h19z" /><path d="M12 9v4M12 17h.01" /></>,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const problemOptions = [
  ["مش بتدور", "car"],
  ["كاوتش", "tire"],
  ["حادثة", "warning"],
  ["بنزين خلص", "fuel"],
] as [string, IconName][];

function Map({ tracking = false }: { tracking?: boolean }) {
  return (
    <div className={`map ${tracking ? "tracking-map" : ""}`}>
      <span className="map-block b1" /><span className="map-block b2" /><span className="map-block b3" /><span className="map-block b4" /><span className="map-block b5" />
      <span className="road r1" /><span className="road r2" /><span className="road r3" /><span className="road r4" />
      {tracking && <svg className="route-line" viewBox="0 0 390 500" preserveAspectRatio="none"><path d="M80 70 C 170 85, 135 205, 235 235 S 280 370, 195 420" /></svg>}
      <div className="place-label l1">شارع الطيران</div><div className="place-label l2">طريق النصر</div>
      {tracking && <div className="tow-marker"><Icon name="tow" size={22} /></div>}
      <div className={`user-marker ${tracking ? "at-bottom" : ""}`}><span><Icon name="car" size={21} /></span><i /></div>
      {!tracking && <button className="locate-button" aria-label="حدد موقعي"><Icon name="location" size={22} /></button>}
    </div>
  );
}

function Request({ onRequest }: { onRequest: () => void }) {
  const [problem, setProblem] = useState("مش بتدور");
  return (
    <section className="screen request-screen">
      <Map />
      <header className="map-header">
        <button className="close-button" aria-label="إغلاق"><Icon name="close" size={21} /></button>
        <span className="sos-chip"><Icon name="tow" size={18} /> ونش إنقاذ</span>
      </header>
      <div className="request-sheet">
        <span className="sheet-handle" />
        <div className="sheet-heading"><span>موقعك الحالي</span><h1>عربيتك فين؟</h1><p>اتأكد من مكانك عشان الونش يوصلك بسرعة.</p></div>
        <button className="location-row">
          <span><Icon name="location" size={22} /></span>
          <div><small>الموقع الحالي</small><strong>شارع الطيران، مدينة نصر</strong><i>القاهرة</i></div>
          <Icon name="chevron-down" size={19} />
        </button>
        <div className="problem-block"><h2>إيه المشكلة؟</h2><div className="problem-pills">{problemOptions.map(([label, icon]) => <button className={problem === label ? "active" : ""} onClick={() => setProblem(label)} key={label}><Icon name={icon} size={18} />{label}</button>)}</div></div>
        <div className="injury-hint"><Icon name="injury" size={21} /><div><strong>في إصابات؟</strong><span>اتصل ١٢٣ الأول قبل ما تطلب ونش</span></div><a href="tel:123">اتصل</a></div>
        <button className="emergency-cta" onClick={onRequest}>اطلب ونش دلوقتي <Icon name="arrow-left" size={21} /></button>
        <div className="safety-note"><Icon name="shield" size={14} /> كل السائقين موثّقين وبيانات رحلتك محفوظة</div>
      </div>
    </section>
  );
}

function Searching({ onFound }: { onFound: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onFound, 3200);
    return () => window.clearTimeout(timer);
  }, [onFound]);

  return (
    <section className="screen searching-screen">
      <div className="searching-map"><Map /></div>
      <div className="search-overlay" />
      <div className="radar">
        <span className="radar-ring ring-one" /><span className="radar-ring ring-two" /><span className="radar-ring ring-three" />
        <div className="radar-center"><Icon name="tow" size={38} /></div>
        <i className="radar-dot d1" /><i className="radar-dot d2" /><i className="radar-dot d3" />
      </div>
      <div className="searching-copy">
        <span className="live-label"><i /> طلبك شغال</span>
        <h1>بندوّرلك على<br />أقرب ونش</h1>
        <p>بنبعت طلبك للسائقين الموثّقين حواليك، مش هنتأخر.</p>
        <div className="search-steps"><span className="done"><Icon name="check" size={14} /> تم تحديد موقعك</span><i /><span><b /> جاري التواصل مع السائقين</span></div>
      </div>
      <button className="cancel-search">إلغاء الطلب</button>
    </section>
  );
}

function Tracking({ onComplete, onCancel }: { onComplete: () => void; onCancel: () => void }) {
  return (
    <section className="screen tracking-screen">
      <Map tracking />
      <header className="tracking-header">
        <div><span>الونش في الطريق</span><strong>متابعة الرحلة</strong></div>
        <button onClick={onCancel} aria-label="إغلاق"><Icon name="close" size={21} /></button>
      </header>
      <div className="eta-card"><span><Icon name="clock" size={20} /></span><div><small>الوصول المتوقع</small><strong>٨ دقايق</strong></div><i>١٫٨ كم</i></div>
      <div className="tracking-sheet">
        <span className="sheet-handle" />
        <div className="driver-card">
          <div className="driver-avatar"><span>م</span><i><Icon name="check" size={11} /></i></div>
          <div className="driver-copy"><div><h2>محمد السيد</h2><span><Icon name="shield" size={13} /> موثّق</span></div><p><Icon name="star" size={13} /> <b>٤٫٩</b> (٢١٨ رحلة)</p></div>
          <button className="call-driver" aria-label="اتصل بالسائق"><Icon name="phone" size={21} /></button>
        </div>
        <div className="truck-row"><span><Icon name="tow" size={25} /></span><div><small>شيفروليه أبيض</small><strong>ط ن ر · ٤٥٨٢</strong></div><i>ونش مسطّح</i></div>
        <div className="tracking-status"><span className="status-icon"><Icon name="route" size={21} /></span><div><strong>محمد اتحرك ناحيتك</strong><p>خليك جنب العربية وفي مكان آمن</p></div><span className="status-pulse" /></div>
        <button className="arrived-button" onClick={onComplete}>وصلت بالسلامة <Icon name="check" size={19} /></button>
        <button className="cancel-trip" onClick={onCancel}>إلغاء الطلب</button>
      </div>
    </section>
  );
}

function Completed({ onRestart }: { onRestart: () => void }) {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="screen completed-screen">
      <div className="complete-pattern" />
      <div className="complete-top">
        <div className="complete-icon"><Icon name="check" size={47} /></div>
        <span>وصلت بالسلامة</span>
        <h1>الرحلة خلصت</h1>
        <p>نتمنى تكون التجربة سهلة وآمنة.</p>
      </div>
      <div className="receipt-card">
        <div className="receipt-head"><span><Icon name="tow" size={26} /></span><div><small>رحلة ونش إنقاذ</small><strong>شارع الطيران ← مركز الصيانة</strong></div></div>
        <div className="receipt-row"><span>المسافة</span><strong>٦٫٤ كم</strong></div>
        <div className="receipt-row"><span>مدة الرحلة</span><strong>٣٢ دقيقة</strong></div>
        <div className="receipt-total"><span>إجمالي الرحلة</span><strong>٤٥٠ <small>ج.م</small></strong></div>
      </div>
      <div className="rating-block">
        {submitted ? <div className="thanks"><Icon name="check" size={20} /><div><strong>شكراً لتقييمك</strong><span>رأيك بيساعدنا نحسّن الخدمة</span></div></div> : <>
          <h2>قيّم الكابتن محمد</h2><p>تجربتك كانت عاملة إيه؟</p>
          <div className="stars" dir="ltr">{[1, 2, 3, 4, 5].map((star) => <button className={star <= rating ? "active" : ""} onClick={() => setRating(star)} key={star} aria-label={`${star} نجوم`}><Icon name="star" size={31} /></button>)}</div>
          <button className="submit-rating" disabled={!rating} onClick={() => setSubmitted(true)}>إرسال التقييم</button>
        </>}
      </div>
      <button className="back-home" onClick={onRestart}>ارجع للرئيسية</button>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState<"request" | "searching" | "tracking" | "completed">("request");
  return (
    <main className="canvas" dir="rtl">
      <div className="phone">
        {screen === "request" && <Request onRequest={() => setScreen("searching")} />}
        {screen === "searching" && <Searching onFound={() => setScreen("tracking")} />}
        {screen === "tracking" && <Tracking onComplete={() => setScreen("completed")} onCancel={() => setScreen("request")} />}
        {screen === "completed" && <Completed onRestart={() => setScreen("request")} />}
      </div>
    </main>
  );
}
