
import React, { useState, useEffect } from "react";
import "./styles.css";

// 이미지 경로
const A = (name) => `${process.env.PUBLIC_URL}/assets/${name}`;

// Google Sheets 연동
const GOOGLE_SCRIPT_URL = process.env.REACT_APP_SCRIPT_URL || "";
// ========================================
// CHARACTERS
// ========================================
const characters = [
  {
    id: "01",
    name: "RUSHER",
    role: "BREACH RUNNER",
    tone: "lime",
    image: "RUSHER.png",
    ability: "OVERDRIVE",
    weapon: "COMPACT SMG",
    style: "ENTRY / SPEED",
    quote: "“8초면 충분해.”",
    bio: "누구보다 먼저 진입해 돌파구를 만드는 요원. 빠른 이동과 근거리 교전으로 기록 확보를 위한 길을 연다.",
    lore: "사건 발생 당시 폐쇄된 9호선 선로에 가장 먼저 진입했다. 그의 기록이 SHIFT의 시작을 알렸다.",
  },
  {
    id: "02",
    name: "HACKER",
    role: "SIGNAL READER",
    tone: "pink",
    image: "HACKER.png",
    ability: "FULL TRACE",
    weapon: "TACTICAL CARBINE",
    style: "INFO / SCAN",
    quote: "“누군가는 신호를 보냈어.”",
    bio: "도시에 흩어진 신호를 분석해 기록의 위치를 추적한다. 적의 이동 흔적을 탐지하고 팀원에게 정보를 제공한다.",
    lore: "02:17에 꺼진 전광판에서 유일하게 SHIFT_000이라는 신호를 복구했다.",
  },
  {
    id: "03",
    name: "CONTROLLER",
    role: "FIELD ARCHITECT",
    tone: "blue",
    image: "CONTROLLER.png",
    ability: "REBUILD",
    weapon: "LIGHT MACHINE GUN",
    style: "SPACE / CONTROL",
    quote: "“길은 만드는 거야.”",
    bio: "전술 장비로 적의 이동 경로를 차단한다. 기록을 확보하거나 전송하는 동안 팀이 구역을 유지할 수 있도록 돕는다.",
    lore: "도시 재개발 구역의 구조 데이터를 외운 현장 설계자. 팀의 안전한 길을 만든다.",
  },
  {
    id: "04",
    name: "DISRUPTOR",
    role: "NOISE MAKER",
    tone: "violet",
    image: "DISRUPTOR.png",
    ability: "DROP",
    weapon: "TACTICAL SHOTGUN",
    style: "DENY / DISRUPT",
    quote: "“들리는 게 전부는 아니야.”",
    bio: "신호와 소음을 교란해 상대 팀의 탐지와 정보 공유를 방해한다. 혼란을 만들어 기록 확보의 기회를 제공한다.",
    lore: "불법 라디오 DJ로 활동하던 중 SHIFT 신호와 같은 주파수를 발견했다.",
  },
  {
    id: "05",
    name: "MARKSMAN",
    role: "FRAME KEEPER",
    tone: "purple",
    image: "MARKSMAN.png",
    ability: "PERFECT FRAME",
    weapon: "SNIPER RIFLE",
    style: "PICK / PRECISION",
    quote: "“한 프레임이면 돼.”",
    bio: "긴 시야와 정확한 사격으로 주요 이동 경로를 감시한다. 기록을 운반하는 팀원이 안전하게 이동할 수 있도록 지원한다.",
    lore: "CCTV 프레임 속에서 현재의 다섯 사람과 같은 얼굴을 발견한 첫 번째 목격자.",
  },
  {
    id: "06",
    name: "LUMEN",
    role: "FIELD MEDIC",
    tone: "yellow",
    image: "LUMEN.png",
    ability: "AFTERGLOW",
    weapon: "LIGHT CARBINE",
    style: "SUSTAIN / BOOST",
    quote: "“아직 끝난 거 아니야.”",
    bio: "회복 장비와 지원 능력으로 팀의 전투 지속력을 높인다. 기록 확보와 전송 작전이 끊기지 않도록 팀원을 보호한다.",
    lore: "정전 직전 시민 대피소를 운영했다. 누구보다 많은 사람을 구했고, 그래서 다시 현장으로 돌아왔다.",
  },
  {
    id: "07",
    name: "VANGUARD",
    role: "ANCHOR GUARD",
    tone: "orange",
    image: "VANGUARD.png",
    ability: "HARD RESET",
    weapon: "LIGHT MACHINE GUN",
    style: "HOLD / FRONTLINE",
    quote: "“여기서 내가 막을게.”",
    bio: "강력한 방어 장비로 팀의 전선을 유지한다. 적의 공격을 받아내며 기록을 확보한 팀원이 후퇴할 시간을 벌어준다.",
    lore: "GRID 보안팀 출신. 사건을 쫓는 대신 사람들이 빠져나갈 시간을 만드는 것을 선택했다.",
  },
];

// ========================================
// WORLD STORY
// ========================================

const weaponKo = {
  "COMPACT SMG": "소형 기관단총",
  "TACTICAL CARBINE": "전술 카빈 소총",
  "LIGHT MACHINE GUN": "경기관총",
  "TACTICAL SHOTGUN": "전술 산탄총",
  "SNIPER RIFLE": "저격소총",
  "LIGHT CARBINE": "경량 카빈 소총",
};

const skillKo = {
  OVERDRIVE: "오버드라이브",
  "FULL TRACE": "신호 추적",
  REBUILD: "경로 재구축",
  DROP: "신호 교란",
  "PERFECT FRAME": "정밀 조준",
  AFTERGLOW: "회복 지원",
  "HARD RESET": "강제 초기화",
};


const chapters = [
  {
    no: "01",
    title: "02:17 / THE BLACKOUT",
    image: "story-blackout.png",
    lead: "도시 전체가 1.7초 동안 멈췄다.",
    text:
      "2041년 서울. 도시의 교통·통신·보안 시스템을 연결하던 " +
      "GRID가 새벽 02:17에 동시에 정지했다. " +
      "모든 시스템이 꺼진 가운데, 단 한 대의 단말기에서만 " +
      "정체불명의 신호가 포착됐다.",
    clue: "UNKNOWN SIGNAL / SHIFT_000",
    cast: ["HACKER", "MARKSMAN"],
  },
  {
    no: "02",
    title: "02:18 / THE RUN",
    image: "story-run.png",
    lead: "누군가가 GRID 안에서 우리를 부르고 있다.",
    text:
      "HACKER가 복구한 신호는 폐쇄된 9호선으로 향한다. " +
      "RUSHER와 CONTROLLER가 선로로 내려가고, " +
      "도시의 봉쇄 시스템이 그들을 적으로 인식하기 시작한다.",
    clue: "TARGET: LINE 9 / ACCESS DENIED",
    cast: ["RUSHER", "CONTROLLER"],
  },
  {
    no: "03",
    title: "02:20 / THE SHIFT",
    image: "story-shift.png",
    lead: "우리가 찾은 것은 바이러스가 아니었다.",
    text:
      "DISRUPTOR가 신호의 주파수를 뒤집는 순간, " +
      "MARKSMAN이 과거의 CCTV 프레임 속에서 현재의 다섯 사람을 발견한다. " +
      "문제는 그 영상의 날짜가 2041년이 아니라는 것.",
    clue: "ARCHIVE DATE / 2037.11.04",
    cast: ["DISRUPTOR", "MARKSMAN", "HACKER"],
  },
];


// ========================================
// BATTLEFIELDS
// ========================================


const maps = [
  {
    name: "EULJIRO BLOCK",
    loc: "SEOUL / INDUSTRIAL DISTRICT",
    image: "map-euljiro.png",
    feature:
      "복잡하게 연결된 골목과 산업 시설. " +
      "엄폐물을 활용한 근거리 교전과 빠른 우회가 핵심인 전장.",
  },
  {
    name: "LINE 9",
    loc: "SEOUL / SUBWAY NETWORK",
    image: "map-line9.png",
    feature:
      "폐쇄된 지하철 승강장과 선로. " +
      "제한된 시야와 좁은 통로를 활용한 전술적 전장.",
  },
  {
    name: "ROOFTOP 404",
    loc: "SEOUL / HAN RIVER",
    image: "map-rooftop.png",
    feature:
      "고층 건물의 옥상과 연결 통로. " +
      "고저차와 장거리 시야 확보가 중요한 전장.",
  },
];


// ========================================
// HERO SLIDES
// 이미지 경로 수정 완료
// public/assets/ 폴더에 이미지 넣기
// ========================================

const heroSlides = [
  {
    id: "01",
    name: "RUSHER",
    label: "BREACH / SPEED",
    image: "hero-rusher.webp",
    position: "center",
    summary: "빠른 진입, 짧은 교전.",
  },
  {
    id: "02",
    name: "HACKER",
    label: "SCAN / INTELLIGENCE",
    image: "hero-hacker.webp",
    position: "center",
    summary: "신호를 읽고, 적의 움직임을 파악한다.",
  },
  {
    id: "03",
    name: "CONTROLLER",
    label: "SPACE / CONTROL",
    image: "hero-controller.webp",
    position: "center",
    summary: "전장의 흐름을 다시 설계한다.",
  },
];

// ========================================
// HOW TO PLAY
// ========================================



const howSteps = [
  {
    num: "01",
    title: "PREPARE",
    ko: "장비 준비",
    image: "gameplay.png",
    desc:
      "라운드 시작 전 요원을 선택하고, " +
      "크레딧으로 무기와 장비를 준비합니다. " +
      "팀원과 전략을 세워 기록 탐색에 대비하세요.",
  },
  {
    num: "02",
    title: "ENGAGE",
    ko: "기록 추적 및 확보",
    image: "ENGAGE.png",
    desc:
      "맵 곳곳에 나타나는 신호를 추적해 " +
      "기록의 위치를 찾아내세요. " +
      "상대 팀과 경쟁하며 기록 조각을 확보하고, " +
      "요원의 고유 능력으로 전장을 장악하세요.",
  },
  {
    num: "03",
    title: "SECURE",
    ko: "기록 전송",
    image: "how-secure-final.png",
    desc:
      "확보한 기록을 전송 지점으로 운반하세요. " +
      "상대 팀의 방해를 막고 먼저 전송을 완료하면 " +
      "라운드에서 승리합니다.",
  },
];

// ========================================
// APP
// ========================================
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
   const [heroSlide, setHeroSlide] = useState(0);
   const [howStep, setHowStep] = useState(0);

  // 화면 상태
  const [chapter, setChapter] = useState(0);
  const [character, setCharacter] = useState(0);
  const [modal, setModal] = useState(false);



  // 히어로 자동 슬라이드
  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setHeroSlide((i) => (i + 1) % heroSlides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  // 베타 신청 상태
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});

  // 모달 열기 / 닫기
  const open = () => {
    setModal(true);
    setDone(false);
    setErrors({});
  };

  const close = () => {
    setModal(false);
  };

  // 입력값 변경
  const change = (e) => {
    const { name, type, checked, value } = e.target;

    let v = type === "checkbox" ? checked : value;

    if (name === "phone") {
      const d = value.replace(/\D/g, "").slice(0, 11);

      v =
        d.length > 7
          ? d.replace(/(\d{3})(\d{4})(\d{1,4})/, "$1-$2-$3")
          : d.length > 3
          ? d.replace(/(\d{3})(\d{1,4})/, "$1-$2")
          : d;
    }

    setForm({
      ...form,
      [name]: v,
    });
  };

  // ========================================
  // GOOGLE SHEETS DATA SUBMIT
  // 기존 전송 코드 유지
  // ========================================

  const submit = async (e) => {
    e.preventDefault();

    let er = {};

    if (!form.name.trim()) {
      er.name = "이름을 입력해주세요.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      er.email = "이메일 주소를 확인해주세요.";
    }

    if (!/^01[016789]-?\d{3,4}-?\d{4}$/.test(form.phone)) {
      er.phone = "전화번호를 확인해주세요.";
    }

    if (!form.agree) {
      er.agree = "개인정보 수집 및 이용에 동의해주세요.";
    }

    setErrors(er);

    if (Object.keys(er).length) {
      return;
    }

    if (!GOOGLE_SCRIPT_URL) {
      setErrors({
        submit:
          "Google Apps Script 주소가 설정되지 않았습니다. .env 파일에 REACT_APP_SCRIPT_URL을 입력해주세요.",
      });
      return;
    }

    setSending(true);

    const payload = new URLSearchParams();

    payload.append("name", form.name.trim());
    payload.append("email", form.email.trim());
    payload.append("phone", form.phone.trim());
    payload.append("source", "SHIFT LANDING");
    payload.append("submittedAt", new Date().toISOString());

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });

      setDone(true);
    } catch (x) {
      setErrors({
        submit:
          "전송에 실패했습니다. Google Apps Script 배포 주소와 배포 권한을 확인해주세요.",
      });
    } finally {
      setSending(false);
    }
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="site">
      {/* ====================================
          HEADER
      ==================================== */}

      <header className="nav">
        <a
          className="logo"
          href="#top"
          onClick={() => setMobileMenuOpen(false)}
        >
          SHIFT<span>/</span>
        </a>

        <nav
          id="site-navigation"
          aria-label="주요 메뉴"
          className={mobileMenuOpen ? "is-open" : ""}
        >
          <a href="#game" onClick={() => setMobileMenuOpen(false)}>
            GAME
          </a>

          <a href="#agents" onClick={() => setMobileMenuOpen(false)}>
            AGENTS
          </a>

          <a href="#maps" onClick={() => setMobileMenuOpen(false)}>
            MAPS
          </a>

          <a href="#world" onClick={() => setMobileMenuOpen(false)}>
            WORLD
          </a>

          <button
            type="button"
            className="mobile-beta"
            onClick={() => {
              setMobileMenuOpen(false);
              open();
            }}
          >
            BETA ACCESS
          </button>
        </nav>

        <button
          type="button"
          className="desktop-beta"
          onClick={open}
        >
          BETA ACCESS
        </button>

        <button
          type="button"
          className="nav-toggle"
          aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={mobileMenuOpen}
          aria-controls="site-navigation"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>


      {/* ====================================
          HERO
      ==================================== */}

      <section className="hero hero--slides" id="top">
        <div className="hero-slides" aria-hidden="true">
          {heroSlides.map((slide, i) => (
            <div
              key={slide.id}
              className={`hero-slide ${
                i === heroSlide ? "is-active" : ""
              }`}
              style={{
                backgroundImage: `url(${A(slide.image)})`,
                backgroundPosition: slide.position,
              }}
            />
          ))}
        </div>

        <div className="hero-shade" />

        <div className="hero-meta">
          <span>5V5 TACTICAL FPS</span>
          <span>SEOUL / 2041</span>
        </div>

        <div className="hero-copy">

          <h1>
            SHIFT<span>/</span>
          </h1>

          <h2>THE CITY REMEMBERS</h2>

          <p>
            기록을 확보하고, 전장을 장악하라!
            <br />
            전술과 선택이 승부를 결정하는 5V5 FPS
          </p>

          <div>
            <button className="primary" onClick={open}>
              JOIN THE BETA
            </button>

            <a className="ghost" href="#game">
              EXPLORE GAME →
            </a>
          </div>
        </div>


        <div className="hero-bottom hero-bottom--new">
          <span>GAMEPLAY VISUAL CONCEPT</span>
        </div>

      </section>

      {/* ====================================
          HOW TO PLAY
      ==================================== */}

      <section className="section how-section" id="game">
      <div className="how-heading">
        <div>
          <div className="kicker blue">
            5V5 TACTICAL FPS
          </div>
          <h2>
            승리의 <em>조건</em>
          </h2>
        </div>

        <p>
          흩어진 기록을 추적하고 확보하세요.
          <br />
          상대 팀보다 먼저 기록을 전송하면 승리합니다.
        </p>
      </div>
        <div className="how-stage">
          <div
            className="how-image"
            key={howStep}
            style={{
              backgroundImage: `linear-gradient(
                90deg,
                #07101b22,
                #07101b40
              ), url(${A(howSteps[howStep].image)})`,
            }}
          >
            <span>
              STEP {howSteps[howStep].num} /{" "}
              {howSteps[howStep].title}
            </span>

            <small>GAMEPLAY CONCEPT</small>
          </div>

          <div className="how-caption">
            <span>0{howStep + 1} / 03</span>

            <div>
              <h3>{howSteps[howStep].title}</h3>
              <p>{howSteps[howStep].desc}</p>
            </div>
          </div>
        </div>

        <div className="how-tabs">
          {howSteps.map((step, i) => (
            <button
              type="button"
              key={step.num}
              onClick={() => setHowStep(i)}
              aria-pressed={i === howStep}
              className={i === howStep ? "is-active" : ""}
            >
              <span>{step.num}</span>
              <strong>{step.title}</strong>
              <small>{step.ko}</small>
            </button>
          ))}
        </div>
      </section>

   

      {/* ====================================
          AGENTS
      ==================================== */}

      <section
        className="agents section dark"
        id="agents"
      >
      <div className="agents-top">
        <div>
          <div className="kicker">
            7 OPERATORS / 5V5 COMBAT
          </div>

        <h2>
          SHIFT <em>요원</em>
        </h2>
        </div>

        <p>
          서로 다른 능력을 지닌 7명의 요원.
          <br />
          전략에 맞는 요원을 선택해 5인 팀을 구성하세요.
        </p>
      </div>
        <div className="balance">
          <span>7 AGENTS</span>
          <i />
          <span>5 PICK</span>
          <i />
          <span>1 TEAM</span>
        </div>

        <div
          className="agent-tabs"
          role="tablist"
          aria-label="캐릭터 선택"
        >
          {characters.map((c, i) => (
            <button
              role="tab"
              type="button"
              aria-selected={i === character}
              className={
                i === character ? "active" : ""
              }
              onClick={() => setCharacter(i)}
              key={c.name}
            >
              <small>{c.id}</small>

              {c.name}

              <span>{c.role}</span>
            </button>
          ))}
        </div>

        <div
          className="agent-detail"
          role="tabpanel"
        >
          <div
            className="agent-photo"
            style={{
              backgroundImage: `url(${A(
                characters[character].image
              )})`,
            }}
          >
            <span className="photo-role">
              {characters[character].style}
            </span>
          </div>

          <div className="agent-copy">
            <small>
              AGENT FILE / {characters[character].id}
            </small>

            <h3>{characters[character].name}</h3>

            <div
              className={`role ${
                characters[character].tone
              }`}
            >
              {characters[character].role}
            </div>

            <blockquote>
              {characters[character].quote}
            </blockquote>

            <p>{characters[character].bio}</p>

            <div className="agent-loadout">
              <div>
                <span>주무기</span>
                <strong>
                  {weaponKo[characters[character].weapon] ||
                    characters[character].weapon}
                </strong>
              </div>

              <div>
                <span>고유 스킬</span>
                <strong>
                  {skillKo[characters[character].ability] ||
                    characters[character].ability}
                </strong>
              </div>
            </div>

            <button
              className="text-btn"
              onClick={open}
            >
              JOIN THE BETA ↗
            </button>
          </div>
        </div>
      </section>

      {/* ====================================
          BATTLEFIELDS
      ==================================== */}

<section className="maps section" id="maps">
<h2 className="maps-title">
  전장을
  <br />
  <span>장악하라</span>
</h2>
  <p>
    봉쇄된 산업 골목부터 폐쇄된 지하철과 도심 옥상까지.
    <br />
    서로 다른 환경에서 기록을 추적하고 확보하세요.
  </p>

  <div className="map-grid">
    {maps.map((m) => (
      <article key={m.name}>
        <div
          className="map-img"
          style={{
            backgroundImage: `url(${A(m.image)})`,
          }}
        />

        <small>{m.loc}</small>
        <h3>{m.name}</h3>
        <p>{m.feature}</p>
      </article>
    ))}
  </div>
</section>

      {/* ====================================
          WORLD
      ==================================== */}

      <section className="world section" id="world">

        <div className="world-log">
          <div className="story-intro">
            <div>
              <h2>
                THE FIRST
                <br />
                <em>SHIFT</em>
              </h2>
            </div>

            <p>
              사건의 흐름을 따라 세 개의 기록을
              탐색하세요.
            </p>
          </div>

          <div className="chapter-wrap">
            <div
              className="chapter-image"
              style={{
                backgroundImage: `url(${A(
                  chapters[chapter].image
                )})`,
              }}
            >
              <div className="chapter-overlay" />

              <span>
                {chapters[chapter].clue}
              </span>

              <b>{chapters[chapter].no}</b>
            </div>

            <div className="chapter-content">
              <small>
                {chapters[chapter].title}
              </small>

              <h3>
                {chapters[chapter].lead}
              </h3>

              <p>
                {chapters[chapter].text}
              </p>

              <div className="chapter-nav">
                {chapters.map((c, i) => (
                  <button
                    type="button"
                    className={
                      i === chapter ? "active" : ""
                    }
                    onClick={() => setChapter(i)}
                    key={c.no}
                  >
                    <b>{c.no}</b>

                    <span>
                      {c.title.split("/")[1]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================
          JOIN THE BETA
      ==================================== */}

      <section className="end" id="beta">
        <div className="end-grid" />

        <div className="kicker">
          THE CITY REMEMBERS.
        </div>

        <h2 className="end-headline">
          도시는 기억한다.
          <br />
          <em>이제, 당신이 되찾을 차례.</em>
        </h2>

        <p>
          사라진 기록의 진실을 향해,
          <br />
          SHIFT의 작전에 합류하세요.
        </p>

        <button
          className="primary"
          onClick={open}
        >
          JOIN THE BETA
        </button>
      </section>

      {/* ====================================
          FOOTER
      ==================================== */}

      <footer>
        <div className="logo">
          SHIFT<span>/</span>
        </div>

        <span>THE CITY REMEMBERS.</span>

        <small>
          © 2026 SHIFT / CONCEPT PROJECT
        </small>
      </footer>

      {/* ====================================
          BETA ACCESS MODAL
      ==================================== */}

      {modal && (
        <div className="modal">
          <button
            className="backdrop"
            onClick={close}
          />

          <div className="modal-box">
            <button
              className="close"
              onClick={close}
            >
              ×
            </button>

            {!done ? (
              <>
                <small>
                  BETA ACCESS / SHIFT-000
                </small>

                <h2>ENTER THE CASE.</h2>

                <p>
                  베타 테스트 및 세계관 콘텐츠 소식을
                  받아보세요.
                </p>

                <form onSubmit={submit}>
                  <label>
                    이름
                    <input
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="이름"
                    />
                  </label>

                  {errors.name && (
                    <em>{errors.name}</em>
                  )}

                  <label>
                    이메일 주소
                    <input
                      name="email"
                      value={form.email}
                      onChange={change}
                      placeholder="email@example.com"
                    />
                  </label>

                  {errors.email && (
                    <em>{errors.email}</em>
                  )}

                  <label>
                    전화번호
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={change}
                      placeholder="010-0000-0000"
                    />
                  </label>

                  {errors.phone && (
                    <em>{errors.phone}</em>
                  )}

                  <label className="check">
                    <input
                      type="checkbox"
                      name="agree"
                      checked={form.agree}
                      onChange={change}
                    />

                    <span>
                      [필수] 개인정보 수집 및 이용에 동의합니다.
                    </span>
                  </label>

                  {errors.agree && (
                    <em>{errors.agree}</em>
                  )}

                  <small className="privacy">
                    수집 항목: 이름, 이메일 주소, 전화번호
                    / 목적: 베타 테스트 및 콘텐츠 안내
                  </small>

                  {errors.submit && (
                    <em>{errors.submit}</em>
                  )}

                  <button
                    className="primary wide"
                    disabled={sending}
                  >
                    {sending
                      ? "SENDING..."
                      : "JOIN THE BETA"}
                  </button>
                </form>
              </>
            ) : (
              <div className="complete">
                <b>✓</b>

                <small>ACCESS CONFIRMED</small>

                <h2>WELCOME TO SHIFT.</h2>

                <p>신청이 완료되었습니다.</p>

                <button
                  className="primary wide"
                  onClick={close}
                >
                  BACK TO WORLD
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
