const assets = {
  analysis: "/public/assets/hero-analysis.png",
  program: "/public/assets/hero-program.png",
  conditioning: "/public/assets/hero-conditioning.png",
  report: "/public/assets/hero-report.png",
  profile: "/public/assets/hero-profile.png",
};

const nav = [
  ["解析", "analysis"],
  ["プログラム", "program"],
  ["コンディショニング", "conditioning"],
  ["レポート", "report"],
  ["運営者", "profile"],
  ["料金・予約", "pricing"],
];

const supports = [
  ["歩行バランス", "左右差や荷重の偏りを見える化"],
  ["関節の使い方", "膝・股関節・足部の連動を分析"],
  ["荷重のかかり方", "登り下りの負担パターンを確認"],
  ["疲労サイン", "フォームの崩れを早めに検出"],
];

const programFeatures = [
  ["評価に基づく設計", "身体の状態を丁寧に確認し、無理なく続く内容を設計します"],
  ["登山動作に特化", "登り・下り・荷重姿勢に合わせた内容"],
  ["段階的にステップアップ", "今の状態に合わせて強度を調整"],
  ["セルフケアもサポート", "自宅でできるケアを併走"],
];

const conditionCards = [
  ["日帰り登山", "歩行効率や疲労対策を中心にコンディショニング"],
  ["小屋泊・縦走", "持久力・下りの安定性を高めるトレーニング"],
  ["テント泊・長期縦走", "総合的な体力と回復力をバランスよく強化"],
  ["シーズン前の準備", "ケガ予防とパフォーマンス向上のための土台づくり"],
];

const prices = [
  ["初回相談・評価", "7,000円", "60分", ["カウンセリング", "身体評価", "今後の提案"]],
  ["プログラム指導", "6,000円", "50分", ["エクササイズ指導", "セルフケア指導", "質疑応答"]],
  ["継続サポート", "22,000円", "月4回", ["週間ログのチェック", "運動内容の微調整", "チャット相談サポート"]],
];

function routeFromHash() {
  const route = window.location.hash.replace(/^#\/?/, "");
  return nav.some(([, key]) => key === route) ? route : "analysis";
}

function Logo() {
  return (
    <a href="#/analysis" className="flex items-center gap-3" aria-label="山歩き身体ラボ">
      <svg className="h-9 w-9 text-alpine" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M5 36 18.5 12l8.2 13.8L32 18l11 18H5Z" stroke="currentColor" strokeWidth="2.4" />
        <path d="m16 25 4.6-3.8 5.8 6.8 4.2-3.2 6.1 8.2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M8 38h32" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      <span>
        <span className="block text-[17px] font-bold leading-tight text-forest">山歩き身体ラボ</span>
        <span className="block text-[10px] font-semibold text-granite">理学療法士・登山愛好家の個人運営</span>
      </span>
    </a>
  );
}

function Icon({ type = "person" }) {
  const paths = {
    person: (
      <>
        <circle cx="24" cy="12" r="5" />
        <path d="M24 18v10m0-6-8 7m8-7 8 7m-8-1-6 12m6-12 6 12" />
      </>
    ),
    mountain: (
      <>
        <path d="M5 38 18 14l8 13 5-8 12 19H5Z" />
        <path d="M17 26 22 22l7 8 5-4 5 8" />
      </>
    ),
    chart: (
      <>
        <path d="M8 36h32" />
        <path d="M11 30c6-12 10 1 16-9 5-8 8-1 10-7" />
        <path d="M11 18h5m18 14h4" />
      </>
    ),
    care: (
      <>
        <path d="M15 28c-5-5-5-12 1-15 4-2 7 1 8 3 1-2 4-5 8-3 6 3 6 10 1 15L24 37l-9-9Z" />
        <path d="M20 25h8m-4-4v8" />
      </>
    ),
    bag: (
      <>
        <path d="M15 18c0-6 4-10 9-10s9 4 9 10" />
        <path d="M13 18h22l-2 22H15l-2-22Z" />
        <path d="M18 25h12" />
      </>
    ),
  };
  return (
    <svg className="h-9 w-9" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

function Header({ active }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-snow/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-8 lg:px-14">
        <Logo />
        <nav className="hidden items-center gap-6 text-[13px] font-bold text-forest md:flex">
          {nav.map(([label, key]) => (
            <a key={key} href={`#/${key}`} className={`nav-link ${active === key ? "active" : ""}`}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Button({ children, variant = "primary", to = "pricing" }) {
  return (
    <a href={`#/${to}`} className={`button ${variant === "primary" ? "button-primary" : "button-secondary"}`}>
      {children}
      <span aria-hidden="true">›</span>
    </a>
  );
}

function MotionDots() {
  const dots = [
    ["left-[57%] top-[31%]", "0s"],
    ["left-[52%] top-[48%]", ".25s"],
    ["left-[63%] top-[58%]", ".55s"],
    ["left-[48%] top-[70%]", ".8s"],
    ["left-[66%] top-[73%]", "1s"],
  ];
  return dots.map(([pos, delay]) => <span key={pos} className={`motion-dot ${pos}`} style={{ animationDelay: delay }} />);
}

function HeroImage({ src, children, overlay = true, className = "" }) {
  return (
    <div className={`image-stage group ${className}`}>
      <img src={src} alt="" className="h-full w-full object-cover animate-slowZoom" />
      {overlay && <div className="absolute inset-0 bg-gradient-to-r from-white/88 via-white/42 to-transparent" />}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_20%,rgba(123,201,164,0.18),transparent_26%)]" />
      {children}
    </div>
  );
}

function MiniMetric({ value, label }) {
  return (
    <div className="rounded-lg border border-line/80 bg-white/82 px-4 py-3 shadow-panel backdrop-blur">
      <strong className="block text-2xl font-bold text-alpine">{value}</strong>
      <span className="text-[11px] font-semibold text-granite">{label}</span>
    </div>
  );
}

function ChartCard() {
  return (
    <div className="floating-card right-8 top-20 w-[178px]">
      <div className="flex items-center justify-between text-[11px] font-bold text-granite">
        <span>歩行スコア</span>
        <span className="text-mint">LIVE</span>
      </div>
      <div className="relative my-3 h-20 overflow-hidden rounded bg-snow">
        <div className="chart-grid" />
        <svg className="absolute inset-3 animate-lineGrow text-alpine" viewBox="0 0 140 58" fill="none" aria-hidden="true">
          <path d="M2 44C23 18 46 19 66 28s35 20 70-17" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <MiniMetric value="72" label="負荷" />
        <MiniMetric value="18°" label="傾斜" />
      </div>
    </div>
  );
}

function PageFrame({ id, eyebrow, title, description, image, children, imageChildren, reverse = false }) {
  return (
    <section id={id} className="page-panel reveal">
      <div className={`grid min-h-[454px] grid-cols-1 overflow-hidden rounded-lg border border-line bg-white shadow-soft lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="flex flex-col justify-center px-7 py-8 lg:px-10">
          <p className="mb-5 text-[13px] font-bold text-alpine">{eyebrow}</p>
          <h1 className="max-w-[520px] text-[36px] font-bold leading-[1.35] text-forest lg:text-[42px]">{title}</h1>
          <p className="mt-5 max-w-[450px] text-[14px] font-medium leading-8 text-granite">{description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div>
        </div>
        <HeroImage src={image} className="min-h-[320px] lg:min-h-full">
          {imageChildren}
        </HeroImage>
      </div>
    </section>
  );
}

function SupportGrid() {
  return (
    <section className="page-panel pt-0">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.25fr_.75fr]">
        <div className="rounded-lg border border-line bg-white p-6 shadow-panel">
          <h2 className="mb-5 text-lg font-bold text-forest">AIでわかること</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {supports.map(([title, text], i) => (
              <div key={title} className="mini-card">
                <div className="mb-4 text-alpine"><Icon type={i === 0 ? "person" : i === 1 ? "care" : i === 2 ? "bag" : "chart"} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <ReportPreview />
      </div>
    </section>
  );
}

function ReportPreview() {
  return (
    <div className="rounded-lg border border-line bg-white p-6 shadow-panel">
      <h2 className="mb-5 text-lg font-bold text-forest">解析レポート例</h2>
      <div className="mb-4 flex h-24 items-end gap-2 rounded bg-snow p-4">
        {[34, 48, 43, 62, 54, 72, 58, 82].map((h, i) => (
          <span key={i} className="w-full rounded-t bg-mint/70" style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <MiniMetric value="14.2km" label="歩行距離" />
        <MiniMetric value="1,250m" label="上昇量" />
        <MiniMetric value="6:35" label="行動時間" />
      </div>
    </div>
  );
}

function AnalysisPage() {
  return (
    <>
      <PageFrame
        id="analysis"
        eyebrow="AI歩行解析"
        title={<>山での歩き方を、<br />やさしく見える化</>}
        description="歩き方のクセや疲労のサインをAIが解析。山での動きを読み、ちょっと頼りになる身体へ、一人ひとりに合わせてサポートします。"
        image={assets.analysis}
        imageChildren={<><MotionDots /><ChartCard /></>}
      >
        <span className="pill"><Icon type="person" />個人運営</span>
        <span className="pill"><Icon type="chart" />オンライン相談対応</span>
        <span className="pill"><Icon type="care" />一人ひとりに合わせた提案</span>
        <Button to="pricing">AI歩行解析を申し込む</Button>
      </PageFrame>
      <SupportGrid />
    </>
  );
}

function ProgramPage() {
  return (
    <section id="program" className="page-panel reveal">
      <div className="rounded-lg border border-line bg-white shadow-soft">
        <div className="grid min-h-[440px] grid-cols-1 lg:grid-cols-[.92fr_1.08fr]">
          <div className="px-7 py-8 lg:px-10">
            <p className="mb-5 text-[13px] font-bold text-alpine">理学療法プログラム</p>
            <h1 className="text-[36px] font-bold leading-[1.35] text-forest lg:text-[42px]">登山に必要な<br />身体機能を整える</h1>
            <p className="mt-5 max-w-[430px] text-[14px] font-medium leading-8 text-granite">登山での動きを支える関節・筋力・姿勢を評価し、あなたの身体に合わせたプログラムをご提案。無理なく続けられることを大切にしています。</p>
            <div className="mt-7"><Button to="pricing">プログラムを相談する</Button></div>
          </div>
          <HeroImage src={assets.program} overlay={false} className="min-h-[360px]">
            <div className="absolute right-8 top-10 hidden rotate-[-8deg] rounded border border-line bg-white/80 px-4 py-3 text-sm font-semibold leading-7 text-forest shadow-panel backdrop-blur md:block">
              動きのつながりを<br />整えて、山での力に。
            </div>
            <MotionDots />
          </HeroImage>
        </div>
        <div className="grid gap-3 border-t border-line bg-snow/70 p-5 md:grid-cols-4">
          {programFeatures.map(([title, text], i) => (
            <div key={title} className="flex gap-3 rounded-lg bg-white/80 p-4">
              <div className="text-alpine"><Icon type={i === 0 ? "person" : i === 1 ? "mountain" : i === 2 ? "chart" : "care"} /></div>
              <div>
                <h3 className="text-sm font-bold text-forest">{title}</h3>
                <p className="mt-1 text-[11px] leading-5 text-granite">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConditioningPage() {
  return (
    <section id="conditioning" className="page-panel reveal">
      <div className="rounded-lg border border-line bg-white shadow-soft">
        <div className="relative min-h-[440px] overflow-hidden rounded-t-lg">
          <img src={assets.conditioning} alt="" className="absolute inset-0 h-full w-full object-cover animate-slowZoom" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/0" />
          <div className="relative z-10 max-w-[520px] px-8 py-10 lg:px-10">
            <p className="mb-5 text-[13px] font-bold text-alpine">登山者向けコンディショニング</p>
            <h1 className="text-[36px] font-bold leading-[1.35] text-forest lg:text-[42px]">目標の山に合わせて<br />準備する</h1>
            <p className="mt-5 text-[14px] font-medium leading-8 text-granite">山の難易度や日程、季節に合わせて、必要な体力や動きの準備を一緒に考えます。安心して楽しむための身体づくりをサポートします。</p>
            <div className="mt-7 flex gap-3"><Button to="pricing">相談する</Button><Button variant="secondary" to="program">準備の考え方を見る</Button></div>
          </div>
          <div className="absolute right-10 top-28 hidden rotate-[-3deg] rounded-lg border border-line bg-white/90 p-5 text-sm font-semibold leading-8 text-forest shadow-panel md:block">
            今日の一歩が、<br />未来の山を<br />もっと楽しくする。
          </div>
        </div>
        <div className="grid gap-4 p-6 md:grid-cols-4">
          {conditionCards.map(([title, text], i) => (
            <div key={title} className="mini-card">
              <div className="mb-4 text-alpine"><Icon type={i === 0 ? "mountain" : i === 1 ? "bag" : i === 2 ? "chart" : "care"} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReportPage() {
  return (
    <PageFrame
      id="report"
      eyebrow="山行ログレポート"
      title="次の山行につながる個別レポート"
      description="山行データやAI解析の結果をもとに、あなたの課題や強みを整理。次の目標に向けた改善ポイントをお伝えします。"
      image={assets.report}
      imageChildren={
        <div className="floating-card right-9 top-16 w-[255px]">
          <p className="text-[10px] font-bold text-granite">AI MOTION REPORT</p>
          <div className="mt-3 flex items-end gap-2"><strong className="text-4xl text-alpine">78</strong><span className="pb-1 text-sm font-semibold text-granite">/100</span></div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[11px] text-granite">
            {["安定性", "耐久力", "持久力", "回復"].map((x) => <span key={x} className="rounded bg-moss/70 px-2 py-1">{x}</span>)}
          </div>
        </div>
      }
    >
      {["歩行・姿勢の評価", "区間ごとの動きの分析", "疲労の傾向と課題", "改善ポイントと提案"].map((text) => (
        <span key={text} className="check-item">{text}</span>
      ))}
      <Button to="pricing">レポートを依頼する</Button>
    </PageFrame>
  );
}

function ProfilePage() {
  return (
    <section id="profile" className="page-panel reveal">
      <div className="grid overflow-hidden rounded-lg border border-line bg-white shadow-soft lg:grid-cols-2">
        <div className="px-8 py-10 lg:px-10">
          <p className="mb-5 text-[13px] font-bold text-alpine">運営者紹介</p>
          <h1 className="text-[36px] font-bold leading-[1.35] text-forest lg:text-[42px]">理学療法士として、<br />登山者として</h1>
          <p className="mt-5 text-[14px] font-medium leading-8 text-granite">身体の専門家として、そして一人の登山者として。あなたの「山を楽しみたい」という気持ちに寄り添います。</p>
          <div className="mt-8 rounded-lg border border-line bg-white p-6 shadow-panel">
            <p className="text-xs font-bold text-granite">理学療法士・登山愛好家</p>
            <h3 className="mt-2 text-2xl font-bold text-forest">高橋 健太</h3>
            <p className="mt-4 text-sm leading-7 text-granite">登山中の膝痛や不安、長く歩ける身体づくりを中心に、オンラインで相談を受けています。</p>
          </div>
        </div>
        <HeroImage src={assets.profile} overlay={false} className="min-h-[420px]">
          <div className="absolute bottom-8 left-8 max-w-[340px] rounded-lg border border-line bg-white/86 p-5 text-sm leading-7 text-granite shadow-panel backdrop-blur">
            整形外科・リハビリテーション領域での臨床経験をもとに、登山者の不安に合わせて、無理なく続けられるサポートを大切にしています。
          </div>
        </HeroImage>
      </div>
    </section>
  );
}

function PricingPage() {
  return (
    <section id="pricing" className="page-panel reveal">
      <div className="rounded-lg border border-line bg-white p-7 shadow-soft lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <p className="mb-5 text-[13px] font-bold text-alpine">料金・予約</p>
            <h1 className="text-[36px] font-bold leading-[1.35] text-forest lg:text-[42px]">初回相談と<br />継続サポート</h1>
            <p className="mt-5 text-[14px] font-medium leading-8 text-granite">初めての方も安心してご利用いただけるよう、わかりやすい料金体系でサポートします。オンライン相談・事前ヒアリングに対応しています。</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {prices.map(([title, price, time, items], i) => (
              <div key={title} className={`price-card ${i === 2 ? "relative" : ""}`}>
                {i === 2 && <span className="absolute right-4 top-4 rounded-full bg-sand/70 px-3 py-1 text-[10px] font-bold text-forest">おすすめ</span>}
                <h3>{title}</h3>
                <strong>{price}</strong>
                <p>{time}</p>
                <ul>{items.map((item) => <li key={item}>・{item}</li>)}</ul>
                <Button variant="secondary" to="pricing">このプランを選ぶ</Button>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[.95fr_1.05fr]">
          <div className="flow-panel rounded-lg border border-line bg-snow/70 p-6">
            <h3 className="mb-5 text-lg font-bold text-forest">ご予約の流れ</h3>
            <div className="flow-list">
              {["予約フォームから希望日時を送信", "日程を調整して連絡", "オンラインで相談・指導"].map((text, i) => (
                <div key={text} className="flow-step">
                  <span>{i + 1}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>
          <form className="rounded-lg border border-line bg-white p-6 shadow-panel">
            <h3 className="mb-5 text-lg font-bold text-forest">予約フォーム</h3>
            <div className="grid gap-3">
              <input placeholder="お名前" />
              <input placeholder="メールアドレス" />
              <select defaultValue=""><option value="" disabled>ご希望メニュー</option><option>初回相談・評価</option><option>継続サポート</option></select>
              <textarea placeholder="ご相談内容" rows="4" />
              <button type="button" className="button button-primary w-full">内容を確認する</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const pages = {
  analysis: <AnalysisPage />,
  program: <ProgramPage />,
  conditioning: <ConditioningPage />,
  report: <ReportPage />,
  profile: <ProfilePage />,
  pricing: <PricingPage />,
};

function Footer() {
  return (
    <footer className="site-footer mt-8 px-8 py-12">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <div className="footer-logo">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M5 36 18.5 12l8.2 13.8L32 18l11 18H5Z" stroke="currentColor" strokeWidth="2.4" />
              <path d="m16 25 4.6-3.8 5.8 6.8 4.2-3.2 6.1 8.2" stroke="currentColor" strokeWidth="2.2" />
              <path d="M8 38h32" stroke="currentColor" strokeWidth="2.2" />
            </svg>
            <span>
              <strong>山歩き身体ラボ</strong>
              <small>理学療法士・登山愛好家の個人運営</small>
            </span>
          </div>
          <p>山の経験と身体の専門性、そしてAIの観察力を重ねて、より長く安全に歩き続けるための個人運営サービスです。</p>
        </div>
        <a href="#/pricing" className="footer-cta">相談を予約する</a>
      </div>
    </footer>
  );
}

function App() {
  const [route, setRoute] = React.useState(routeFromHash);

  React.useEffect(() => {
    const onHashChange = () => {
      setRoute(routeFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    if (!window.location.hash) window.location.hash = "/analysis";
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <>
      <Header active={route} />
      <main className="mx-auto min-h-[calc(100vh-250px)] max-w-[1440px] px-4 py-5 sm:px-6 lg:px-7">
        {pages[route] || pages.analysis}
      </main>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
