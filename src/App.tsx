import { useState, type ReactNode } from "react";

type IconName =
  | "ac"
  | "arrow-left"
  | "battery"
  | "brake"
  | "camera"
  | "car"
  | "chat"
  | "check"
  | "chevron-left"
  | "clock"
  | "close"
  | "engine"
  | "location"
  | "mic"
  | "oil"
  | "package"
  | "shield"
  | "sort"
  | "sparkles"
  | "tire";

const paths: Record<IconName, ReactNode> = {
  ac: <><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /><path d="m9 5 3 2 3-2M9 19l3-2 3 2M4 11l3-1v-3M20 13l-3 1v3M4 13l3 1v3M20 11l-3-1V7" /></>,
  "arrow-left": <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  battery: <><rect x="3" y="6" width="16" height="12" rx="2" /><path d="M21 10v4M8 12h6M11 9v6" /></>,
  brake: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 4v5M20 12h-5M12 20v-5M4 12h5" /></>,
  camera: <><path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3z" /><circle cx="12" cy="13" r="3" /></>,
  car: <><path d="m5 17-1 2M19 17l1 2M5 9l2-4h10l2 4" /><path d="M3 11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>,
  chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <path d="M18 6 6 18M6 6l12 12" />,
  engine: <><path d="M7 8h9l3 3v6H7l-3-3V9h3z" /><path d="M10 8V5h4v3M19 12h2M4 11H2M9 12h5" /></>,
  location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>,
  oil: <><path d="m5 8 9 1 4 4-3 4H6a3 3 0 0 1-3-3v-3z" /><path d="m8 8 2-3h4M19 7v.01" /></>,
  package: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  sort: <><path d="M3 6h18M6 12h12M10 18h4" /></>,
  sparkles: <><path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2z" /><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z" /></>,
  tire: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m8 4 2 4M16 4l-2 4M20 8l-4 2M20 16l-4-2M16 20l-2-4M8 20l2-4M4 16l4-2M4 8l4 2" /></>,
};

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Progress({ step }: { step: number }) {
  return (
    <div className="step-progress" aria-label={`الخطوة ${step} من 3`}>
      {[1, 2, 3].map((item) => <span className={item <= step ? "active" : ""} key={item} />)}
    </div>
  );
}

function FlowHeader({ step, onClose }: { step: number; onClose: () => void }) {
  return (
    <header className="flow-header">
      <div className="header-row">
        <div><span>طلب جديد</span><h1>اطلب قطعة</h1></div>
        <button className="icon-button" onClick={onClose} aria-label="إغلاق"><Icon name="close" size={22} /></button>
      </div>
      <div className="progress-row"><Progress step={step} /><span>{step} من ٣</span></div>
    </header>
  );
}

function CarCard() {
  return (
    <div className="car-card">
      <span className="car-icon"><Icon name="car" size={26} /></span>
      <div><small>العربية المختارة</small><strong>نيسان صني ٢٠٢٠</strong><span>١٥٠٠ سي سي · أوتوماتيك</span></div>
      <i><Icon name="check" size={14} /></i>
    </div>
  );
}

const categories = [
  ["محرك", "engine"],
  ["كهرباء", "battery"],
  ["تكييف", "ac"],
  ["فرامل", "brake"],
  ["كاوتش", "tire"],
  ["زيوت", "oil"],
] as [string, IconName][];

function StickyAction({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <footer className="sticky-action"><button onClick={onClick}>{children}<Icon name="arrow-left" size={21} /></button></footer>;
}

function StepOne({ onNext, onClose }: { onNext: () => void; onClose: () => void }) {
  const [category, setCategory] = useState("محرك");
  const [condition, setCondition] = useState("جديد");

  return (
    <section className="screen">
      <FlowHeader step={1} onClose={onClose} />
      <div className="scroll-content">
        <CarCard />
        <div className="section-heading"><span>اختيار القسم</span><h2>القطعة من أي قسم؟</h2><p>اختار أقرب قسم للقطعة اللي محتاجها.</p></div>
        <div className="category-grid">
          {categories.map(([label, icon]) => (
            <button className={category === label ? "selected" : ""} onClick={() => setCategory(label)} key={label}>
              <span><Icon name={icon} size={31} /></span><strong>{label}</strong>{category === label && <i><Icon name="check" size={11} /></i>}
            </button>
          ))}
        </div>
        <div className="section-heading compact"><span>طريقة أسرع</span><h2>أو من غير ما تكتب</h2></div>
        <div className="capture-actions">
          <button><span className="lime"><Icon name="camera" size={25} /></span><div><strong>صوّرها</strong><small>صورة واضحة للقطعة</small></div><Icon name="chevron-left" size={18} /></button>
          <button><span className="ink"><Icon name="mic" size={25} /></span><div><strong>سجّل صوتك</strong><small>قول اسمها أو وصفها</small></div><Icon name="chevron-left" size={18} /></button>
        </div>
        <div className="condition-block"><h3>حالة القطعة</h3><div className="pills">{["جديد", "مستعمل", "مش فارقة"].map((item) => <button className={condition === item ? "active" : ""} onClick={() => setCondition(item)} key={item}>{item}</button>)}</div></div>
      </div>
      <StickyAction onClick={onNext}>كمّل</StickyAction>
    </section>
  );
}

function Field({ label, optional, children }: { label: string; optional?: boolean; children: ReactNode }) {
  return <label className="field"><span>{label}{optional && <small>اختياري</small>}</span>{children}</label>;
}

function StepTwo({ onNext, onClose }: { onNext: () => void; onClose: () => void }) {
  const [governorate, setGovernorate] = useState("القاهرة");
  const [photo, setPhoto] = useState(true);

  return (
    <section className="screen">
      <FlowHeader step={2} onClose={onClose} />
      <div className="scroll-content details-content">
        <div className="section-heading"><span>تفاصيل أكتر</span><h2>ساعدنا نجيبها صح</h2><p>كل التفاصيل دي اختيارية، بس بتساعد التجار يردوا بدقة.</p></div>
        <div className="form-stack">
          <Field label="اسم القطعة"><input defaultValue="فلتر هواء" placeholder="مثال: فلتر هواء" /></Field>
          <Field label="ملاحظات" optional><textarea defaultValue="يفضل الأصلي أو بديل بجودة كويسة" placeholder="اكتب أي تفاصيل مهمة..." /></Field>
          <Field label="رقم الشاسيه (VIN)" optional><div className="vin-input"><input placeholder="17 رقم أو حرف" /><span>VIN</span></div></Field>
        </div>
        <div className="photo-section">
          <div className="field-title"><span>صورة القطعة</span><small>اختياري</small></div>
          {photo ? (
            <div className="photo-preview">
              <div className="photo-visual"><span /><Icon name="engine" size={54} /></div>
              <div><strong>صورة القطعة.jpg</strong><small>١٫٢ ميجابايت</small></div>
              <button onClick={() => setPhoto(false)} aria-label="حذف الصورة"><Icon name="close" size={18} /></button>
            </div>
          ) : <button className="add-photo" onClick={() => setPhoto(true)}><Icon name="camera" /><span>ضيف صورة</span></button>}
        </div>
        <div className="governorate-section">
          <div className="field-title"><span>المحافظة</span></div>
          <div className="governorate-pills">{["القاهرة", "الجيزة", "القليوبية", "الإسكندرية"].map((item) => <button className={governorate === item ? "active" : ""} onClick={() => setGovernorate(item)} key={item}>{item}</button>)}</div>
        </div>
      </div>
      <StickyAction onClick={onNext}>كمّل</StickyAction>
    </section>
  );
}

function SummaryRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return <div className="summary-row"><span><Icon name={icon} size={20} /></span><div><small>{label}</small><strong>{value}</strong></div></div>;
}

function StepThree({ onNext, onClose }: { onNext: () => void; onClose: () => void }) {
  return (
    <section className="screen">
      <FlowHeader step={3} onClose={onClose} />
      <div className="scroll-content review-content">
        <div className="section-heading"><span>آخر خطوة</span><h2>راجع طلبك</h2><p>اتأكد إن كل حاجة مظبوطة قبل ما نبعت للتجار.</p></div>
        <article className="summary-card">
          <div className="summary-top"><div className="summary-part-icon"><Icon name="engine" size={34} /></div><div><small>قطعة غيار · محرك</small><h3>فلتر هواء</h3><span>جديد</span></div><button>تعديل</button></div>
          <div className="summary-divider" />
          <SummaryRow icon="car" label="العربية" value="نيسان صني ٢٠٢٠ · ١٥٠٠ سي سي" />
          <SummaryRow icon="location" label="مكان الاستلام" value="القاهرة" />
          <SummaryRow icon="chat" label="ملاحظات" value="الأصلي أو بديل بجودة كويسة" />
          <div className="summary-photo"><div><Icon name="engine" size={28} /></div><span>صورة مرفقة بالطلب</span><Icon name="check" size={18} /></div>
        </article>
        <div className="privacy-note"><Icon name="shield" size={19} /><div><strong>بياناتك في أمان</strong><span>هنشارك تفاصيل الطلب بس مع التجار الموثوقين.</span></div></div>
      </div>
      <StickyAction onClick={onNext}>ابعت الطلب</StickyAction>
    </section>
  );
}

function Success({ onOffers }: { onOffers: () => void }) {
  return (
    <section className="screen success-screen">
      <div className="success-pattern" />
      <div className="success-icon"><span><Icon name="check" size={48} /></span><i><Icon name="sparkles" size={22} /></i></div>
      <span className="success-kicker">تم إرسال طلبك</span>
      <h1>هنوصلك عروض<br /><em>التجار</em></h1>
      <p>بعتنا طلبك لتجار موثوقين قريبين منك. أول ما العروض توصل هنبلغك.</p>
      <div className="success-status">
        <div className="pulse"><i /></div>
        <div><strong>جاري استقبال العروض</strong><span>عادةً بتوصل خلال ٥–١٥ دقيقة</span></div>
      </div>
      <button className="success-button" onClick={onOffers}>شوف طلباتي <Icon name="arrow-left" /></button>
      <button className="home-link">ارجع للرئيسية</button>
    </section>
  );
}

type Offer = { seller: string; area: string; distance: string; price: string; time: string; best?: boolean };

function OfferCard({ offer, compact = false }: { offer: Offer; compact?: boolean }) {
  return (
    <article className={`offer-card ${offer.best ? "best" : ""} ${compact ? "compact" : ""}`}>
      {offer.best && <span className="best-badge"><Icon name="sparkles" size={14} /> الأنسب ليك</span>}
      <div className="seller-row">
        <div className="seller-avatar">{offer.seller[0]}</div>
        <div className="seller-copy"><div><h3>{offer.seller}</h3><span className="verified"><Icon name="shield" size={13} /> موثّق</span></div><p><Icon name="location" size={14} /> {offer.area} · {offer.distance}</p></div>
        {!compact && <span className="rating">٤٫٩</span>}
      </div>
      {compact ? (
        <div className="compact-offer-bottom"><div><strong>{offer.price} <small>ج.م</small></strong><span><Icon name="clock" size={14} /> {offer.time}</span></div><button>اطلب</button></div>
      ) : (
        <>
          <div className="offer-details"><div><small>السعر شامل التوصيل</small><strong>{offer.price} <span>ج.م</span></strong></div><div className="delivery"><Icon name="clock" size={18} /><div><small>ميعاد التوصيل</small><b>{offer.time}</b></div></div></div>
          <div className="offer-actions"><button className="order-now">اطلب دلوقتي <Icon name="arrow-left" size={19} /></button><button className="chat-button" aria-label="محادثة"><Icon name="chat" size={21} /></button></div>
        </>
      )}
    </article>
  );
}

function Offers({ onClose }: { onClose: () => void }) {
  const [sort, setSort] = useState("الأنسب");
  const offers: Offer[] = [
    { seller: "المدينة لقطع الغيار", area: "مدينة نصر", distance: "١٫٢ كم", price: "٤٥٠", time: "خلال ساعتين", best: true },
    { seller: "أوتو بارتس", area: "مصر الجديدة", distance: "٣٫٥ كم", price: "٤٢٠", time: "بكرة قبل ٢ م" },
    { seller: "الصفوة موتورز", area: "العباسية", distance: "٤٫١ كم", price: "٥١٠", time: "خلال ٤٥ دقيقة" },
  ];

  return (
    <section className="screen offers-screen">
      <header className="offers-header"><button className="icon-button" onClick={onClose}><Icon name="close" size={21} /></button><div><span>طلب #٢٤٨١</span><h1>٣ عروض لفلتر هواء</h1></div></header>
      <div className="offers-content">
        <div className="sort-row"><Icon name="sort" size={18} />{["الأنسب", "الأرخص", "الأسرع"].map((item) => <button className={sort === item ? "active" : ""} onClick={() => setSort(item)} key={item}>{item}</button>)}</div>
        <div className="offers-list">
          <OfferCard offer={offers[0]} />
          <OfferCard offer={offers[1]} compact />
          <OfferCard offer={offers[2]} compact />
        </div>
        <div className="offers-note"><Icon name="shield" size={17} /> كل التجار الظاهرين موثّقين من صلحهالي</div>
      </div>
    </section>
  );
}

export default function App() {
  const [screen, setScreen] = useState(1);
  const reset = () => setScreen(1);
  return (
    <main className="canvas" dir="rtl">
      <div className="phone">
        {screen === 1 && <StepOne onNext={() => setScreen(2)} onClose={reset} />}
        {screen === 2 && <StepTwo onNext={() => setScreen(3)} onClose={reset} />}
        {screen === 3 && <StepThree onNext={() => setScreen(4)} onClose={reset} />}
        {screen === 4 && <Success onOffers={() => setScreen(5)} />}
        {screen === 5 && <Offers onClose={reset} />}
      </div>
    </main>
  );
}
