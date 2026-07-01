// ===== 프로젝트 데이터 =====
const PROJECTS = [
  {
    id: "devsmile",
    icon: "🛍️",
    title: "DEVSMILE — Laravel 쇼핑몰",
    period: "2026.05",
    role: "개인 · 1인 단독",
    featured: true,
    thumbnail: "assets/img/devsmile-1-list.jpg",
    tech: ["PHP 8.4", "Laravel 12", "MySQL 8.0", "Redis", "Docker", "Nginx", "AWS Lightsail", "GitHub Actions", "Tailwind", "Vite"],
    summary: "기획부터 개발·AWS 배포까지 전 과정을 1인 단독 수행한 커머스 서비스. 결제 멱등성·비동기 Queue·CI/CD를 직접 구현했습니다.",
    screenshots: [
      { src: "assets/img/devsmile-1-list.jpg", caption: "상품 목록 · 카테고리 필터 · 반응형 그리드" },
      { src: "assets/img/devsmile-2-detail.jpg", caption: "상품 상세 · 재고 표시 · 수량 선택 · 장바구니" },
      { src: "assets/img/devsmile-3-cart.jpg", caption: "장바구니 · 비회원 세션 기반 담기" },
      { src: "assets/img/devsmile-4-checkout.jpg", caption: "주문서 · 회원/비회원 주문 동시 지원" },
      { src: "assets/img/devsmile-5-order.jpg", caption: "주문·결제 · 토스페이먼츠 위젯 SDK v2 연동" },
    ],
    description:
      "Laravel 12 기반 커머스 서비스를 기획·설계부터 인프라 구성, AWS 배포까지 혼자 완성했습니다. 실무에서 미처 다루지 못했던 결제 멱등성, 비동기 Queue 처리, Docker 컨테이너 오케스트레이션, CI/CD 자동화를 직접 구현하며 서비스 전반에 대한 이해를 넓혔습니다.",
    highlights: [
      "토스페이먼츠 위젯 SDK v2 연동 · DB::transaction + lockForUpdate로 동시 결제 직렬화(멱등성 보장), 재고 부족 시 자동 롤백·결제 취소",
      "Laravel Queue + Redis 비동기 이메일 발송, Queue Worker를 별도 컨테이너로 분리",
      "Dockerfile 멀티스테이지 빌드 · Docker Compose 7개 컨테이너 운영(nginx/PHP-FPM/MySQL/Redis/Worker/Scheduler/certbot)",
      "GitHub Actions CI/CD — main push 시 자동 빌드·마이그레이션·캐시 갱신, AWS Lightsail 무중단 배포",
      "회원/비회원 단일 테이블 처리, 주문 시점 상품 스냅샷 저장으로 이력 보존",
    ],
    links: [
      { label: "GitHub ↗", url: "https://github.com/kojihun123/devsmile" },
      { label: "라이브 데모 ↗", url: "https://devsmile.org" },
    ],
  },
  {
    id: "crawling",
    icon: "🕷️",
    title: "경쟁사 가격 비교 크롤링 시스템",
    period: "대원씨티에스",
    role: "백엔드 개발",
    featured: true,
    thumbnail: "assets/img/crawl-1-main.png",
    tech: ["Java 8", "Spring MVC", "Selenium", "JSoup", "Proxy Pool", "Tomcat"],
    summary: "경쟁사 상품 가격·쿠폰을 자동 수집·비교하고 자사 가격을 자동 갱신하는 3계층(프론트·API·크롤러) 시스템.",
    screenshots: [
      { src: "assets/img/crawl-1-main.png", caption: "관리자 메인 · 검색·필터 · 상품 가격·마진 비교 그리드 (데이터 마스킹)" },
      { src: "assets/img/crawl-2-log.png", caption: "가격 로그 · 조건별 필터링 및 수집 로그 조회 (데이터 마스킹)" },
    ],
    description:
      "담당자가 경쟁사 사이트를 직접 방문해 수작업으로 가격을 비교하던 업무를 자동화하기 위해 신규 개발했습니다. 프론트·API·크롤러 3계층 구조로 설계하고, 차단 리스크를 분산하는 안정적인 병렬 수집 파이프라인을 구축했습니다.",
    highlights: [
      "Selenium + JSoup 하이브리드 크롤링, 계정·프록시 풀 라운드로빈 병렬 수집으로 차단 리스크 분산",
      "전체/중요상품 스케줄 크롤링 + 15분 주기 헬스체크 알림톡·리포트 메일 모니터링",
      "수집 성공 시 자사 가격 자동 갱신, DB 조회·갱신 3회 재시도 패턴 적용",
      "멀티스레드 + 우선순위 큐 병렬 처리, cron으로 일 약 2만 건 자동 수집",
    ],
  },
  {
    id: "rep-product",
    icon: "🧩",
    title: "대표상품(옵션 통합) 관리 시스템",
    period: "대원씨티에스",
    role: "백엔드 개발",
    thumbnail: "assets/img/rep-4-front.png",
    tech: ["PHP", "MySQL Procedure", "MySQL Event", "KONAN Search"],
    summary: "옵션만 다른 동일 상품군을 하나의 대표상품으로 묶어 검색 결과 중복 노출을 제거한 상품 관리 시스템.",
    screenshots: [
      { src: "assets/img/rep-1-setting.png", caption: "대표상품 설정 · 상품 검색 후 대표상품 지정 (데이터 마스킹)" },
      { src: "assets/img/rep-2-mapping.png", caption: "하위상품 매핑 · 대표상품에 하위 옵션 상품 연결 (데이터 마스킹)" },
      { src: "assets/img/rep-3-options.png", caption: "대표상품 옵션 리스트 · 통합 관리 (데이터 마스킹)" },
      { src: "assets/img/rep-4-front.png", caption: "프론트 적용 · 하위상품 검색 시 대표상품으로 노출" },
    ],
    description:
      "SSD 용량처럼 옵션만 다른 상품이 검색 결과에 모두 노출되어 목록이 지저분해지는 문제를 해결하기 위해, 대표상품 개념을 도입하고 단독으로 개발했습니다.",
    highlights: [
      "대표상품 마스터 · 하위상품 매핑 2테이블 구조 설계, 복잡한 정리 로직은 DB 프로시저로 분리",
      "5분 주기 DB 이벤트 프로시저로 품절/무의미 그룹 정리 및 대표상품 정합성 자동 관리",
      "임시-기존 테이블 비교 DELTA 증분 색인으로 검색엔진 연동, GROUP_CONCAT 키워드 색인",
    ],
  },
  {
    id: "ai-compat",
    icon: "🤖",
    title: "AI 부품 호환성 체크 API",
    period: "대원씨티에스",
    role: "백엔드 개발",
    thumbnail: "assets/img/ai-2-result.png",
    tech: ["Python", "FastAPI", "OpenAI", "SQLAlchemy", "Docker"],
    summary: "PC 부품 리스트를 입력받아 LLM으로 부품 간 호환성을 자동 판단하고 결과를 HTML로 반환하는 API.",
    screenshots: [
      { src: "assets/img/ai-1-estimate.png", caption: "견적 화면 · 부품 선택 후 'AI 호환성 체크' 실행" },
      { src: "assets/img/ai-2-result.png", caption: "AI 호환성 체크 결과 · 부품별 ✅/❌ 판정 및 평가 요약" },
    ],
    description:
      "CPU·메모리·메인보드 등 PC 부품 조합의 호환 여부를 수작업으로 판단하기 어려운 문제를 LLM으로 자동화했습니다. 비용과 응답 지연을 줄이기 위한 캐시 전략을 함께 설계했습니다.",
    highlights: [
      "캐시-우선 전략 : DB 스펙 캐시 우선 조회, 없으면 OpenAI로 스펙 추출 후 저장해 중복 호출·비용 절감",
      "카테고리별 SPEC_GUIDE 프롬프트 + 구조화 스키마 파싱(status/reason/요약)으로 응답 품질 확보",
      "결과 테이블·요약 문구를 HTML로 자동 렌더링해 수작업 검토 부담 제거",
    ],
  },
  {
    id: "okr",
    icon: "🎯",
    title: "OKR 성과관리 시스템",
    period: "대원씨티에스",
    role: "백엔드 개발",
    tech: ["PHP", "CodeIgniter 4", "MS SQL Server", "MS Graph API"],
    summary: "OKR 수립부터 성과관리, 협업 미팅까지 지원하는 사내 웹 플랫폼 (멀티 테넌트 운영).",
    screenshots: [],
    description:
      "조직의 목표 수립과 성과관리를 체계적으로 관리하기 위한 사내 통합 플랫폼을 개발했습니다. 여러 조직에 배포되는 멀티 테넌트 환경으로 운영했습니다.",
    highlights: [
      "CodeIgniter 4 MVC + MS SQL 다중 DB 그룹(default/okrdb/ctsdb) 구성",
      "OKR 맵·이니셔티브·사례 공유·CFR/스프린트 미팅 등 성과관리 전 과정 모듈 구현",
      "Microsoft Graph(캘린더·메일) 및 사내 암호화 API 기반 토큰 자동 로그인 연동",
    ],
  },
  {
    id: "ext-order",
    icon: "🛒",
    title: "외부 마켓 주문 자동화",
    period: "대원씨티에스",
    role: "백엔드 개발",
    tech: ["PHP", "CodeIgniter 2", "MySQL Procedure", "RPA"],
    summary: "외부 마켓(MMPI·아이마켓) 주문을 컴코 정식 주문으로 자동 생성·확정하는 관리자 자동화 기능.",
    screenshots: [],
    description:
      "서로 다른 외부 마켓 주문을 내부 주문 시스템에 수기로 옮기던 반복 업무를, 공통 주문 생성 로직으로 통합해 자동화했습니다.",
    highlights: [
      "사이트별 임시주문 등록 → 공통 로직으로 정식 주문 생성·확정 (유효성 검증·정규화 포함)",
      "품목코드 ↔ 상품코드 사전 매핑, 여신 한도 LOCK·확정은 DB 프로시저로 처리",
      "RPA API 연동으로 거래명세서·꼬리표 이미지 자동 수집",
    ],
  },
];

// ===== 유틸 =====
function esc(str) {
  if (str == null) return "";
  const d = document.createElement("div");
  d.appendChild(document.createTextNode(String(str)));
  return d.innerHTML;
}

// ===== 카드 렌더링 =====
function renderProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;

  container.innerHTML = PROJECTS.map((p, i) => {
    const tech = p.tech.slice(0, 5).map((t) => `<span>${esc(t)}</span>`).join("");
    const featured = p.featured ? `<span class="pcard__featured">Featured</span>` : "";
    const shotCount = p.screenshots && p.screenshots.length
      ? `<span class="pcard__shots">🖼 ${p.screenshots.length}</span>` : "";
    const top = p.thumbnail
      ? `<img src="${p.thumbnail}" alt="${esc(p.title)} 미리보기" loading="lazy" />`
      : `<div class="pcard__icon">${p.icon}</div>`;

    return `
      <button type="button" class="pcard" data-project="${p.id}" style="animation-delay:${i * 70}ms">
        <div class="pcard__top">
          ${top}
          ${featured}
          ${shotCount}
        </div>
        <div class="pcard__body">
          <div class="pcard__meta"><span>${esc(p.period)}</span><i>·</i><span>${esc(p.role)}</span></div>
          <h3 class="pcard__title">${p.icon} ${esc(p.title)}</h3>
          <p class="pcard__summary">${esc(p.summary)}</p>
          <div class="pcard__tags">${tech}</div>
          <span class="pcard__more">자세히 보기 →</span>
        </div>
      </button>`;
  }).join("");

  container.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.getAttribute("data-project")));
  });
}

// ===== 모달 + 캐러셀 =====
let galleryShots = [];
let galleryIdx = 0;
let lastFocused = null;

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  galleryShots = p.screenshots || [];
  galleryIdx = 0;
  lastFocused = document.activeElement;

  const tech = p.tech.map((t) => `<span>${esc(t)}</span>`).join("");
  const highlights = p.highlights.map((h) => `<li>${esc(h)}</li>`).join("");
  const links = (p.links || [])
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
    .join("");

  const gallery = galleryShots.length
    ? `
      <div class="pm__section">
        <h4>화면</h4>
        <div class="pm__gallery">
          <div class="pm__stage">
            <img id="galleryMain" src="${galleryShots[0].src}" alt="${esc(galleryShots[0].caption)}" />
            ${galleryShots.length > 1 ? `
              <button class="pm__nav pm__nav--prev" data-prev aria-label="이전">‹</button>
              <button class="pm__nav pm__nav--next" data-next aria-label="다음">›</button>` : ""}
          </div>
          <p class="pm__caption" id="galleryCaption">${esc(galleryShots[0].caption)}</p>
          ${galleryShots.length > 1 ? `
            <div class="pm__thumbs">
              ${galleryShots.map((s, i) =>
                `<button class="pm__thumb${i === 0 ? " is-active" : ""}" data-goto="${i}"><img src="${s.src}" alt="" loading="lazy" /></button>`
              ).join("")}
            </div>` : ""}
        </div>
      </div>` : "";

  document.getElementById("modal-content").innerHTML = `
    <div class="pm__head">
      <div>
        <div class="pm__meta"><span>${esc(p.period)}</span><i>·</i><span>${esc(p.role)}</span></div>
        <h3 class="pm__title">${p.icon} ${esc(p.title)}</h3>
      </div>
      <button class="pm__close" data-close aria-label="닫기">✕</button>
    </div>
    <div class="pm__tags">${tech}</div>
    ${gallery}
    <div class="pm__section">
      <h4>프로젝트 소개</h4>
      <p class="pm__desc">${esc(p.description)}</p>
    </div>
    <div class="pm__section">
      <h4>핵심 구현 · 성과</h4>
      <ul class="pm__points">${highlights}</ul>
    </div>
    ${links ? `<div class="pm__links">${links}</div>` : ""}
  `;

  // 이벤트 바인딩
  const modal = document.getElementById("projectModal");
  modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeProject));
  const prev = modal.querySelector("[data-prev]");
  const next = modal.querySelector("[data-next]");
  if (prev) prev.addEventListener("click", galleryPrev);
  if (next) next.addEventListener("click", galleryNext);
  modal.querySelectorAll("[data-goto]").forEach((el) =>
    el.addEventListener("click", () => galleryGoto(parseInt(el.getAttribute("data-goto"))))
  );

  history.replaceState(null, "", "#" + p.id);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = modal.querySelector(".pm__close");
  if (closeBtn) closeBtn.focus();
}

function closeProject() {
  const modal = document.getElementById("projectModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  history.replaceState(null, "", window.location.pathname);
  if (lastFocused) lastFocused.focus();
}

function galleryGoto(idx) {
  if (!galleryShots[idx]) return;
  galleryIdx = idx;
  const main = document.getElementById("galleryMain");
  const cap = document.getElementById("galleryCaption");
  if (main) { main.src = galleryShots[idx].src; main.alt = galleryShots[idx].caption; }
  if (cap) cap.textContent = galleryShots[idx].caption;
  document.querySelectorAll(".pm__thumb").forEach((t, i) => t.classList.toggle("is-active", i === idx));
}
function galleryPrev() { galleryGoto((galleryIdx - 1 + galleryShots.length) % galleryShots.length); }
function galleryNext() { galleryGoto((galleryIdx + 1) % galleryShots.length); }

// ===== 현재 연도 =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 테마 토글 (다크 기본) =====
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
applyTheme(localStorage.getItem("theme") === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  const isLight = root.getAttribute("data-theme") === "light";
  const nextTheme = isLight ? "dark" : "light";
  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});
function applyTheme(theme) {
  if (theme === "light") {
    root.setAttribute("data-theme", "light");
    themeToggle.textContent = "🌙";
  } else {
    root.removeAttribute("data-theme");
    themeToggle.textContent = "☀️";
  }
}

// ===== 헤더 스크롤 테두리 =====
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== 키보드 (Esc 닫기 / ←→ 캐러셀) =====
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("projectModal");
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeProject();
  if (e.key === "ArrowLeft" && galleryShots.length > 1) galleryPrev();
  if (e.key === "ArrowRight" && galleryShots.length > 1) galleryNext();
});

// ===== 스크롤 등장 애니메이션 =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".section, .hero__content").forEach((el) => revealObserver.observe(el));

// ===== 초기화 =====
renderProjects();
// 해시로 직접 진입 시 해당 프로젝트 열기
const hash = window.location.hash.slice(1);
if (hash && PROJECTS.find((p) => p.id === hash)) openProject(hash);
