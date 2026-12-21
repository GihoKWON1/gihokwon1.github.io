import { createSignal, For, Show } from "solid-js";
import { render } from "@solidjs/web";
import "./style.css";

const projects = [
  {
    number: "01",
    type: "AWS · ARCHITECTURE",
    title: "AWS 웹 서비스 참조 아키텍처",
    description: "Route 53, CloudFront, ALB, EC2, RDS를 연결한 웹 서비스 구조를 설계하고 가용영역 확장, 장애 지점, 비용과 운영상의 트레이드오프를 정리합니다.",
    tags: ["AWS", "VPC", "Multi-AZ", "Architecture"],
    href: "https://github.com/GihoKWON1/261207_arch"
  },
  {
    number: "02",
    type: "FRONTEND · PORTFOLIO",
    title: "Solid 기반 엔지니어 포트폴리오",
    description: "Solid의 세밀한 반응성과 Vite 빌드를 활용하고 GitHub Actions로 정적 산출물을 자동 배포하는 포트폴리오입니다.",
    tags: ["SolidJS", "Vite", "GitHub Actions", "Pages"],
    href: "https://github.com/GihoKWON1/gihokwon1.github.io"
  }
];

const skillGroups = [
  { number: "01", label: "CLOUD", title: "AWS", description: "클라우드 네트워크와 컴퓨팅, 스토리지, 데이터베이스를 조합해 서비스 기반을 설계합니다.", tags: ["EC2", "S3", "VPC", "IAM", "RDS", "ALB"] },
  { number: "02", label: "DELIVERY", title: "DevOps & CI/CD", description: "코드 변경부터 빌드, 검증, 배포까지 이어지는 자동화 흐름을 구현합니다.", tags: ["Git", "GitHub", "Actions", "Linux", "Shell"] },
  { number: "03", label: "PLATFORM", title: "Containers", description: "일관된 실행 환경과 컨테이너 오케스트레이션을 학습하고 있습니다.", tags: ["Docker", "Kubernetes", "EKS"] },
  { number: "04", label: "ENGINEERING", title: "Programming", description: "인프라를 코드로 다루고 반복 작업을 자동화하기 위한 개발 역량을 쌓습니다.", tags: ["Python", "Bash", "JavaScript", "YAML"] }
];

function Arrow() {
  return <span aria-hidden="true" class="arrow">↗</span>;
}

function Header() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  const links = [["소개", "#about"], ["기술", "#skills"], ["프로젝트", "#projects"], ["로드맵", "#roadmap"]];
  return (
    <header class="site-header">
      <nav class="nav shell" aria-label="주요 메뉴">
        <a class="brand" href="#top" aria-label="Cloud.log 홈">CLOUD<span>.</span>LOG</a>
        <button class="menu-toggle" type="button" aria-label="메뉴 열기" aria-expanded={menuOpen()} onClick={() => setMenuOpen(!menuOpen())}>
          <span></span><span></span>
        </button>
        <div classList={{ "nav-links": true, open: menuOpen() }}>
          <For each={links}>{([label, href]) => <a href={href} onClick={() => setMenuOpen(false)}>{label}</a>}</For>
          <a class="nav-github" href="https://github.com/GihoKWON1" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section class="hero shell" id="top">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> ASPIRING CLOUD & DEVOPS ENGINEER</p>
        <h1>배우고, 자동화하고,<br /><em>안정적으로 운영합니다.</em></h1>
        <p class="hero-lead">AWS 클라우드 엔지니어와 DevOps 엔지니어를 목표로 성장하고 있습니다. 직접 구성하고, 실패 원인을 찾고, 다시 재현할 수 있는 인프라와 배포 흐름을 만들어 갑니다.</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#projects">프로젝트 살펴보기 <Arrow /></a>
          <a class="button button-ghost" href="https://github.com/GihoKWON1" target="_blank" rel="noreferrer">GitHub 방문 <Arrow /></a>
        </div>
        <div class="hero-meta"><span>BASED IN SOUTH KOREA</span><span>ALWAYS LEARNING <b>●</b></span></div>
      </div>
      <div class="code-window" aria-label="엔지니어 프로필 설정 예시">
        <div class="window-bar"><div class="window-dots"><i></i><i></i><i></i></div><span>profile.yaml</span><span class="window-lock">● PRIVATE NOTES</span></div>
        <div class="code-content">
          <div class="code-line"><span class="line-no">01</span><span class="code-comment"># What I'm working toward</span></div>
          <div class="code-line"><span class="line-no">02</span><span><b>role:</b> <strong>"cloud-engineer"</strong></span></div>
          <div class="code-line"><span class="line-no">03</span><span><b>focus:</b></span></div>
          <div class="code-line indent"><span class="line-no">04</span><span>- AWS infrastructure</span></div>
          <div class="code-line indent"><span class="line-no">05</span><span>- DevOps &amp; automation</span></div>
          <div class="code-line indent"><span class="line-no">06</span><span>- containers / Kubernetes</span></div>
          <div class="code-line"><span class="line-no">07</span><span><b>principles:</b></span></div>
          <div class="code-line indent"><span class="line-no">08</span><span>- learn by building</span></div>
          <div class="code-line indent"><span class="line-no">09</span><span>- document everything</span></div>
          <div class="code-line indent"><span class="line-no">10</span><span>- improve continuously<span class="cursor"></span></span></div>
        </div>
        <div class="window-footer"><span>ENVIRONMENT: LEARNING</span><span>v1.0.0</span></div>
      </div>
      <div class="hero-index">01 <span>/</span> 04</div>
    </section>
  );
}

function SectionHeading(props) {
  return <div class="section-heading"><div><p class="section-index">{props.index} / {props.label}</p><h2>{props.title}</h2></div><p class="section-intro">{props.description}</p></div>;
}

function About() {
  return (
    <section class="section shell" id="about">
      <SectionHeading index="01" label="ABOUT" title="기술을 익히는 방식" description="아는 것에 머무르지 않고, 직접 구성하고 기록하며 다시 개선하는 과정을 중요하게 생각합니다." />
      <div class="about-grid">
        <article class="about-card"><span class="card-symbol">↳ 01</span><h3>클라우드 인프라의 기본기</h3><p>네트워크, 컴퓨팅, 스토리지, 데이터베이스가 어떻게 연결되는지 이해하고 AWS 환경에서 서비스의 흐름을 설계합니다.</p></article>
        <article class="about-card"><span class="card-symbol">↳ 02</span><h3>운영 관점의 자동화</h3><p>반복 작업을 줄이고 변경 사항을 추적할 수 있도록 스크립트와 코드 중심의 작업 방식을 익히고 있습니다.</p></article>
      </div>
      <div class="principles">
        <div><span>01</span><h3>BUILD</h3><p>작은 환경이라도 직접 구성합니다.</p></div>
        <div><span>02</span><h3>MEASURE</h3><p>병목과 장애 지점을 확인합니다.</p></div>
        <div><span>03</span><h3>IMPROVE</h3><p>기록을 남기고 구조를 개선합니다.</p></div>
      </div>
    </section>
  );
}

function Skills() {
  const [filter, setFilter] = createSignal("ALL");
  const filters = ["ALL", "CLOUD", "DELIVERY", "PLATFORM", "ENGINEERING"];
  const visibleSkills = () => filter() === "ALL" ? skillGroups : skillGroups.filter((skill) => skill.label === filter());
  return (
    <section class="section section-muted" id="skills">
      <div class="shell">
        <SectionHeading index="02" label="SKILLS" title="기술 스택 & 학습 영역" description="현재 학습하고 실습하는 영역입니다. 숙련도를 과장하지 않고 프로젝트와 함께 업데이트합니다." />
        <div class="filter-row" aria-label="기술 분야 필터">
          <For each={filters}>{(item) => <button type="button" classList={{ filter: true, active: filter() === item }} aria-pressed={filter() === item} onClick={() => setFilter(item)}>{item}</button>}</For>
        </div>
        <div class="skill-grid">
          <For each={visibleSkills()}>{(skill) =>
            <article class="skill-card">
              <div class="skill-top"><span>{skill.number} — {skill.label}</span><span class="skill-cross">↗</span></div>
              <h3>{skill.title}</h3><p>{skill.description}</p>
              <div class="tag-list"><For each={skill.tags}>{(tag) => <span>{tag}</span>}</For></div>
            </article>
          }</For>
        </div>
        <p class="filter-note"><span></span> 관심 분야를 선택하면 관련 학습 항목만 표시됩니다.</p>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section class="section shell" id="projects">
      <SectionHeading index="03" label="SELECTED WORK" title="만들면서 배우는 프로젝트" description="결과물뿐 아니라 설계 의도와 학습 과정도 함께 기록합니다." />
      <div class="project-grid">
        <For each={projects}>{(project) =>
          <a class="project-card" href={project.href} target="_blank" rel="noreferrer">
            <div class="project-top"><span>{project.type}</span><span class="project-number">{project.number}</span></div>
            <h3>{project.title}</h3><p>{project.description}</p>
            <div class="tag-list"><For each={project.tags}>{(tag) => <span>{tag}</span>}</For></div>
            <div class="project-link">저장소에서 자세히 보기 <Arrow /></div>
          </a>
        }</For>
      </div>
    </section>
  );
}

function Roadmap() {
  const steps = [
    ["01", "FOUNDATION", "기초 다지기", "Linux, 네트워크, Git, AWS 핵심 서비스의 동작 원리와 보안 기초를 탄탄히 익힙니다."],
    ["02", "AUTOMATION", "배포 자동화", "Docker 이미지 빌드와 GitHub Actions 기반 CI/CD 파이프라인을 직접 구성합니다."],
    ["03", "OPERATIONS", "운영 가능한 인프라", "Terraform 등 IaC와 Kubernetes, 모니터링·로그 기반 운영을 프로젝트에 적용합니다."]
  ];
  return (
    <section class="section section-muted" id="roadmap">
      <div class="shell">
        <SectionHeading index="04" label="ROADMAP" title="다음 학습 목표" description="기초에서 자동화로, 자동화에서 실제 운영 역량으로 학습 범위를 넓혀 갑니다." />
        <div class="roadmap">
          <For each={steps}>{(step) => <article class="roadmap-item"><span class="roadmap-number">{step[0]}</span><div><p>{step[1]}</p><h3>{step[2]}</h3><span>{step[3]}</span></div><span class="roadmap-arrow">↗</span></article>}</For>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return <section class="contact-section shell" id="contact"><div><p class="section-index">05 / CONTACT</p><h2>계속 배우고,<br />함께 성장하겠습니다.</h2><p>실습 기록과 새로운 프로젝트는 GitHub에 업데이트합니다.</p></div><a class="button button-light" href="https://github.com/GihoKWON1" target="_blank" rel="noreferrer">GitHub 프로필 보기 <Arrow /></a></section>;
}

function App() {
  return <>
    <a class="skip-link" href="#main">본문 바로가기</a>
    <Header />
    <main id="main"><Hero /><About /><Skills /><Projects /><Roadmap /><Contact /></main>
    <footer class="footer shell"><a class="brand" href="#top">CLOUD<span>.</span>LOG</a><span>© {new Date().getFullYear()} · Built with SolidJS & Vite</span><a href="https://github.com/GihoKWON1" target="_blank" rel="noreferrer">GITHUB <Arrow /></a></footer>
  </>;
}

render(() => <App />, document.getElementById("root"));
