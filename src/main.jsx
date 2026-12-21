import { createSignal, For, Show, createEffect, onCleanup } from "solid-js";
import { render } from "@solidjs/web";
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Boxes, Cloud, Code2, Command, Database, Globe2, Layers3, Menu, Network, Orbit, Rocket, Server, Sparkles, Workflow, X, Zap, Gauge, MousePointer2 } from "@lucide/solid";
import * as THREE from "three";
import "./style.css";

const projects = [
 {id:"01",category:"CLOUD ARCHITECTURE",title:"AWS Reference Architecture",subtitle:"가용성과 확장성을 고려한 클라우드 설계",description:"Route 53, CloudFront, ALB, EC2, RDS를 연결한 서비스 아키텍처. Multi-AZ 확장과 트래픽 흐름, 운영 비용의 트레이드오프를 설계 문서와 다이어그램으로 정리합니다.",stack:["AWS","VPC","ALB","EC2","RDS","Multi-AZ"],href:"https://github.com/GihoKWON1/261207_arch",image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",icon:Cloud,metric:"02 AZ",metricLabel:"HIGH AVAILABILITY"},
 {id:"02",category:"DEVOPS / CI-CD",title:"Automated Delivery Pipeline",subtitle:"코드에서 배포까지, 반복 가능한 자동화",description:"SolidJS와 Vite 기반 웹 애플리케이션을 GitHub Actions로 빌드하고 GitHub Pages에 배포합니다. 변경 이력과 빌드 오류를 추적하며 파이프라인을 개선합니다.",stack:["GitHub Actions","Node.js","Vite","SolidJS","Pages"],href:"https://github.com/GihoKWON1/gihokwon1.github.io",image:"https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1200&q=85",icon:Workflow,metric:"CI / CD",metricLabel:"AUTOMATED DEPLOYMENT"},
 {id:"03",category:"CONTAINER PLATFORM",title:"Kubernetes Learning Lab",subtitle:"컨테이너 오케스트레이션으로 확장",description:"컨테이너 이미지, 배포 단위, 서비스 디스커버리, 오토스케일링을 실습하며 운영 가능한 플랫폼의 기본 구조를 학습합니다.",stack:["Docker","Kubernetes","EKS","YAML"],href:"https://github.com/GihoKWON1",image:"https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=85",icon:Boxes,metric:"CLOUD NATIVE",metricLabel:"NEXT LEARNING TRACK"}
];
const skills=[
 {id:"cloud",group:"CLOUD",name:"Amazon Web Services",detail:"클라우드 기반 인프라 설계와 핵심 서비스",items:["EC2","S3","VPC","IAM","RDS","ALB"],icon:Cloud,level:76},
 {id:"delivery",group:"DEVOPS",name:"CI / CD & Automation",detail:"코드 변경부터 빌드·검증·배포까지 자동화",items:["Git","GitHub Actions","Linux","Shell","Node.js"],icon:Workflow,level:70},
 {id:"platform",group:"PLATFORM",name:"Containers & Kubernetes",detail:"컨테이너 실행 환경과 오케스트레이션",items:["Docker","Kubernetes","EKS","Helm"],icon:Boxes,level:48},
 {id:"code",group:"ENGINEERING",name:"Programming & IaC",detail:"반복 작업을 코드로 전환하고 인프라를 관리",items:["Python","Bash","JavaScript","YAML","Terraform"],icon:Code2,level:55}
];
const navItems=[["ABOUT","about"],["STACK","stack"],["WORK","work"],["JOURNEY","journey"]];

function ThreeScene(){
 let host;
 createEffect(()=>{
  if(!host)return;
  let renderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});}
  catch(e){host.classList.add("webgl-fallback");return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));renderer.setSize(host.clientWidth,host.clientHeight);renderer.setClearColor(0,0);host.appendChild(renderer.domElement);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,host.clientWidth/host.clientHeight,.1,100);camera.position.set(0,0,10);
  const core=new THREE.Group();scene.add(core);
  const geometry=new THREE.IcosahedronGeometry(2.05,2);
  const material=new THREE.MeshPhysicalMaterial({color:0x102e4b,metalness:.82,roughness:.2,wireframe:true,transparent:true,opacity:.58,emissive:0x0a6c88,emissiveIntensity:.48});
  const mesh=new THREE.Mesh(geometry,material);core.add(mesh);
  const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(2.22,1),new THREE.MeshBasicMaterial({color:0x75e6ef,wireframe:true,transparent:true,opacity:.14}));core.add(shell);
  const ringMat=new THREE.MeshBasicMaterial({color:0x5bd8e9,transparent:true,opacity:.56});
  const ringA=new THREE.Mesh(new THREE.TorusGeometry(3.05,.009,8,180),ringMat);ringA.rotation.set(.8,.2,.3);core.add(ringA);
  const ringB=new THREE.Mesh(new THREE.TorusGeometry(3.45,.006,8,180),new THREE.MeshBasicMaterial({color:0x9c79ff,transparent:true,opacity:.5}));ringB.rotation.set(1.15,.7,.8);core.add(ringB);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const node=new THREE.Mesh(new THREE.SphereGeometry(.045,12,12),new THREE.MeshBasicMaterial({color:i%3===0?0xb99aff:0x7cecf2}));node.position.set(Math.cos(a)*3.05,Math.sin(a)*1.25,Math.sin(a*2)*.8);core.add(node);const line=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),node.position.clone()]);core.add(new THREE.Line(line,new THREE.LineBasicMaterial({color:0x54b8cf,transparent:true,opacity:.22})));}
  const count=1250,positions=new Float32Array(count*3),colors=new Float32Array(count*3);
  for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*17;positions[i*3+1]=(Math.random()-.5)*12;positions[i*3+2]=(Math.random()-.5)*8;const c=new THREE.Color().setHSL(.48+Math.random()*.18,.75,.52+Math.random()*.22);colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b;}
  const starGeo=new THREE.BufferGeometry();starGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));starGeo.setAttribute("color",new THREE.BufferAttribute(colors,3));
  const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({size:.018,vertexColors:true,transparent:true,opacity:.82}));scene.add(stars);
  scene.add(new THREE.AmbientLight(0x78dff0,1.2));const point=new THREE.PointLight(0x6cddff,35,18);point.position.set(3,3,5);scene.add(point);const purple=new THREE.PointLight(0x8060ff,24,14);purple.position.set(-4,-2,1);scene.add(purple);
  let mx=0,my=0,frame=0,raf=0;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer=e=>{const r=host.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*.7;my=((e.clientY-r.top)/r.height-.5)*.5;};
  const resize=()=>{if(!host.clientWidth)return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);};
  window.addEventListener("pointermove",pointer,{passive:true});window.addEventListener("resize",resize);
  const animate=()=>{raf=requestAnimationFrame(animate);frame+=.003;if(!reduced){core.rotation.y+=.0019;core.rotation.x+=.0008;core.rotation.y+=(mx-core.rotation.y)*.002;core.rotation.x+=(my-core.rotation.x)*.002;ringA.rotation.z+=.0015;ringB.rotation.x-=.001;stars.rotation.y=frame*.08;mesh.rotation.y=-frame*.1;}renderer.render(scene,camera);};animate();
  onCleanup(()=>{cancelAnimationFrame(raf);window.removeEventListener("pointermove",pointer);window.removeEventListener("resize",resize);geometry.dispose();material.dispose();shell.geometry.dispose();shell.material.dispose();ringA.geometry.dispose();ringMat.dispose();ringB.geometry.dispose();ringB.material.dispose();starGeo.dispose();stars.material.dispose();renderer.dispose();renderer.domElement.remove();});
 });
 return <div class="three-host" ref={host} aria-label="회전하는 3D 클라우드 네트워크 그래픽"/>;
}
function IconBadge(p){return <span class="icon-badge"><p.icon size={18} strokeWidth={1.7}/></span>;}
function Header(){
 const [open,setOpen]=createSignal(false),[scrolled,setScrolled]=createSignal(false);
 createEffect(()=>{const fn=()=>setScrolled(window.scrollY>24);window.addEventListener("scroll",fn,{passive:true});fn();onCleanup(()=>window.removeEventListener("scroll",fn));});
 return <header class={{"site-header":true,"is-scrolled":scrolled()}}><nav class="nav shell"><a class="brand" href="#top"><span class="brand-mark"><Orbit size={19}/></span><span>GIHO<span class="brand-accent">.KWON</span></span></a><div class={{"nav-links":true,open:open()}}><For each={navItems}>{n=><a href={"#"+n[1]} onClick={()=>setOpen(false)}>{n[0]}</a>}</For><a class="nav-cta" href="https://github.com/GihoKWON1" target="_blank" rel="noreferrer"><Code2 size={15}/> GITHUB <ArrowUpRight size={14}/></a></div><button class="menu-toggle" aria-label="메뉴 열기" onClick={()=>setOpen(!open())}>{open()?<X/>:<Menu/>}</button></nav></header>;
}
function Hero(){
 const [typed,setTyped]=createSignal("");const words=["CLOUD ENGINEER","DEVOPS BUILDER","INFRASTRUCTURE EXPLORER"];
 createEffect(()=>{let timer,char=0,deleting=false,index=0;const tick=()=>{const word=words[index];char+=deleting?-1:1;setTyped(word.slice(0,char));let delay=deleting?42:82;if(!deleting&&char===word.length){deleting=true;delay=1500;}else if(deleting&&char===0){deleting=false;index=(index+1)%words.length;delay=350;}timer=window.setTimeout(tick,delay);};timer=window.setTimeout(tick,450);onCleanup(()=>clearTimeout(timer));});
 return <section class="hero" id="top"><div class="hero-grid-bg"></div><div class="hero-glow"></div><div class="hero-content shell"><div class="hero-copy"><div class="availability"><span class="pulse-dot"></span> OPEN TO LEARN · BUILD · COLLABORATE</div><p class="hero-kicker"><span>HELLO, WORLD.</span> I'M GIHO KWON</p><h1>BUILDING<br/><span class="gradient-text">CLOUD</span> THAT<br/><span class="outline-text">SCALES.</span></h1><div class="typed-line"><span>/</span> {typed()}<i>_</i></div><p class="hero-description">클라우드 인프라를 설계하고, 반복 가능한 자동화를 만들며,<br class="desktop-break"/> 더 안정적인 서비스를 운영하는 엔지니어를 향해 나아갑니다.</p><div class="hero-actions"><a class="btn btn-primary" href="#work">EXPLORE MY WORK <ArrowUpRight size={17}/></a><a class="btn btn-outline" href="https://github.com/GihoKWON1" target="_blank" rel="noreferrer"><Code2 size={17}/> GITHUB PROFILE</a></div><div class="hero-footnote"><span><MousePointer2 size={13}/> SCROLL TO EXPLORE</span><span>INCHEON, SOUTH KOREA <Globe2 size={13}/></span></div></div><div class="hero-visual"><div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div><ThreeScene/><div class="floating-card card-top"><span class="live-indicator"></span><div><b>INFRA STATUS</b><small>ALL SYSTEMS THINKING</small></div><Activity size={17}/></div><div class="floating-card card-bottom"><span class="mini-icon"><Cloud size={17}/></span><div><b>Cloud native mindset</b><small>DESIGN · AUTOMATE · IMPROVE</small></div></div><div class="visual-coordinates">37°27' N<br/>126°42' E</div><div class="visual-label">FIG. 001 — DIGITAL ECOSYSTEM</div></div></div><div class="hero-bottom-line shell"><span>01 / 05</span><div><span></span></div><span>SCROLL DOWN <ArrowDown size={13}/></span></div></section>;
}
function SectionTitle(p){return <div class="section-title reveal"><div><span class="eyebrow"><span class="eyebrow-line"></span>{p.kicker}</span><h2>{p.title}<span class="title-period">.</span></h2></div><p>{p.description}</p></div>;}
function About(){
 const values=[["01","BUILD","작동하는 결과물을 직접 만듭니다.",Code2],["02","OBSERVE","로그와 지표로 시스템을 이해합니다.",Activity],["03","AUTOMATE","반복 가능한 흐름으로 바꿉니다.",Workflow],["04","IMPROVE","기록하고 검증하며 개선합니다.",Zap]];
 return <section class="section about-section" id="about"><div class="shell"><SectionTitle kicker="01 — ABOUT ME" title="Beyond the console" description="기술을 아는 데서 멈추지 않고, 실제로 구성하고 운영하며 배운 것을 더 나은 구조로 바꾸는 과정을 중요하게 생각합니다."/><div class="about-layout"><div class="about-main reveal"><div class="about-photo"><img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85" alt="회로 기판과 전자 부품의 매크로 이미지" loading="lazy"/><div class="photo-overlay"></div><div class="photo-caption"><span>THE ENGINEERING MINDSET</span><b>Curiosity → Practice → Progress</b></div></div><div class="about-quote"><span>“</span><p>좋은 인프라는 보이지 않을 만큼 자연스럽게 작동해야 합니다. 그 뒤에는 명확한 설계와 꾸준한 개선이 있습니다.</p></div></div><div class="about-side reveal"><div class="about-intro"><span class="micro-label">A LITTLE ABOUT MYSELF</span><h3>배움의 과정을<br/><em>실행 가능한 기술</em>로.</h3><p>현재 AWS 클라우드와 DevOps 엔지니어링을 중심으로 학습하고 있습니다. 네트워크부터 배포 파이프라인까지 전체 흐름을 이해하고, 작은 실습도 문서화해 다음 개선의 출발점으로 삼습니다.</p></div><div class="value-list"><For each={values}>{v=><div class="value-item"><span class="value-num">{v[0]}</span><IconBadge icon={v[3]}/><div><b>{v[1]}</b><small>{v[2]}</small></div><ArrowUpRight size={16}/></div>}</For></div><div class="about-status"><span class="status-ring"></span><div><b>ALWAYS IN PROGRESS</b><small>Learning never ships a final version.</small></div></div></div></div></div></section>;
}
function Stack(){
 const [active,setActive]=createSignal("ALL"),filters=["ALL","CLOUD","DEVOPS","PLATFORM","ENGINEERING"],list=()=>active()==="ALL"?skills:skills.filter(s=>s.group===active());
 return <section class="section stack-section" id="stack"><div class="shell"><SectionTitle kicker="02 — TECHNOLOGY STACK" title="Tools of the trade" description="현재 실습하고 있는 기술 영역입니다. 아래 항목은 학습과 프로젝트에서 다루는 범위를 보여줍니다."/><div class="stack-toolbar reveal"><div class="filter-tabs"><For each={filters}>{f=><button class={{"filter-tab":true,selected:active()===f}} onClick={()=>setActive(f)}>{f}</button>}</For></div><span><span class="pulse-dot"></span> {list().length} DOMAINS SELECTED</span></div><div class="stack-grid"><For each={list()}>{(s,i)=><article class="stack-card reveal" style={{"animation-delay":(i()*.08)+"s"}}><div class="stack-card-head"><IconBadge icon={s.icon}/><span>{s.group} / 0{s.id==="cloud"?1:s.id==="delivery"?2:s.id==="platform"?3:4}</span><ArrowUpRight size={16}/></div><h3>{s.name}</h3><p>{s.detail}</p><div class="skill-meter"><div><span>LEARNING PROGRESS</span><b>{s.level}%</b></div><div class="meter-track"><span style={{width:s.level+"%"}}></span></div></div><div class="stack-tags"><For each={s.items}>{t=><span>{t}</span>}</For></div></article>}</For></div><div class="stack-note reveal"><Sparkles size={16}/><span>숙련도를 과장하지 않고, 직접 다룬 기술과 학습 진행 상황을 기준으로 업데이트합니다.</span></div></div></section>;
}
function ArchitectureVisual(){
 const nodes=[["USER",Globe2,"Route 53"],["EDGE",Network,"CloudFront · ALB"],["COMPUTE",Server,"EC2 · Auto Scaling"],["DATA",Database,"RDS · Multi-AZ"]];
 return <div class="architecture-visual"><div class="arch-grid"></div><div class="arch-flow"><For each={nodes}>{(n,i)=>{const Icon=n[1];return <><div class="arch-node"><span>{n[0]}</span><b><Icon/></b><small>{n[2]}</small></div>{i()<3&&<div class="arch-connector"><span></span><ArrowRight size={14}/></div>}</>;}}</For></div><div class="arch-bottom"><span><span class="pulse-dot"></span> REQUEST FLOW</span><span>AP-NORTHEAST-2 / SEOUL</span></div></div>;
}
function Work(){
 return <section class="section work-section" id="work"><div class="shell"><SectionTitle kicker="03 — SELECTED PROJECTS" title="Proof, not promises" description="직접 설계하고 구현한 작업을 기록합니다. 각 저장소에서 코드와 설계 과정을 확인할 수 있습니다."/><div class="featured-project reveal"><div class="featured-copy"><span class="project-label"><span class="pulse-dot"></span> FEATURED / 001</span><h3>Designing for<br/><em>resilience.</em></h3><p>AWS 기반 웹 서비스 참조 아키텍처를 설계합니다. 사용자의 요청이 DNS, CDN, 로드밸런서, 애플리케이션, 데이터베이스로 이어지는 경로를 시각화하고 가용영역 장애에 대응하는 구조를 고민합니다.</p><div class="project-tags"><span>AWS</span><span>VPC</span><span>Multi-AZ</span><span>Architecture</span></div><a class="text-link" href="https://github.com/GihoKWON1/261207_arch" target="_blank" rel="noreferrer">EXPLORE REPOSITORY <ArrowUpRight size={16}/></a></div><div class="featured-art"><ArchitectureVisual/><div class="featured-stamp"><span>01</span><small>INFRA<br/>BLUEPRINT</small></div></div></div><div class="project-grid"><For each={projects.slice(1)}>{p=><a class="project-card reveal" href={p.href} target="_blank" rel="noreferrer"><div class="project-image"><img src={p.image} alt="" loading="lazy"/><div class="image-shade"></div><div class="project-image-icon"><p.icon size={25}/></div><span class="image-index">{p.id} / 03</span></div><div class="project-card-content"><div class="project-label">{p.category}</div><h3>{p.title}</h3><p>{p.description}</p><div class="project-card-bottom"><span>{p.metricLabel}</span><b>{p.metric}</b><ArrowUpRight size={17}/></div></div></a>}</For></div></div></section>;
}
function Journey(){
 const phases=[["01","PHASE 01 / FOUNDATION","Understand the fundamentals","Linux, 네트워크, Git, AWS 핵심 서비스의 동작 원리와 보안 기초를 체계적으로 익힙니다.",["Linux","TCP/IP","Git","AWS Core"],Layers3],["02","PHASE 02 / AUTOMATION","Make delivery repeatable","Docker 이미지 빌드, CI 파이프라인, 테스트와 배포 자동화를 프로젝트에 적용합니다.",["Docker","GitHub Actions","CI/CD"],Workflow],["03","PHASE 03 / PLATFORM","Operate at scale","Terraform 기반 IaC, Kubernetes, 모니터링과 로그를 연결해 운영 관점의 역량을 넓힙니다.",["Terraform","Kubernetes","Observability"],Gauge]];
 return <section class="section journey-section" id="journey"><div class="shell"><SectionTitle kicker="04 — THE ROAD AHEAD" title="The next deployment" description="기초를 단단히 다지고, 자동화를 통해 반복 가능하게 만들고, 운영 가능한 플랫폼으로 확장하는 단계적 목표입니다."/><div class="journey-track"><div class="journey-line"><span></span></div><For each={phases}>{p=>{const Icon=p[5];return <article class="journey-item reveal"><div class="journey-marker">{p[0]}</div><div class="journey-card"><div class="journey-card-top"><span>{p[1]}</span><Icon size={21}/></div><h3>{p[2]}</h3><p>{p[3]}</p><div class="journey-tags"><For each={p[4]}>{t=><span>{t}</span>}</For></div></div></article>;}}</For></div></div></section>;
}
function Contact(){
 return <section class="contact-section"><div class="contact-grid"></div><div class="shell contact-inner reveal"><div><span class="eyebrow"><span class="eyebrow-line"></span>05 — LET'S CONNECT</span><h2>Curiosity starts<br/><em>the next build.</em></h2><p>배우고 만든 것을 공유하고, 더 나은 시스템을 함께 고민합니다.</p></div><div class="contact-actions"><a class="btn btn-light" href="https://github.com/GihoKWON1" target="_blank" rel="noreferrer"><Code2 size={18}/> FOLLOW ON GITHUB <ArrowUpRight size={17}/></a><span><span class="pulse-dot"></span> OPEN TO COLLABORATION & LEARNING</span></div></div></section>;
}
function Footer(){return <footer class="footer"><div class="shell footer-inner"><a class="brand" href="#top"><span class="brand-mark"><Orbit size={18}/></span><span>GIHO<span class="brand-accent">.KWON</span></span></a><span>DESIGNED TO LEARN. BUILT TO IMPROVE.</span><a href="#top">BACK TO TOP <ArrowUpRight size={14}/></a><small>© {new Date().getFullYear()} GIHO KWON · SOLIDJS / THREE.JS</small></div></footer>;}
function App(){
 const [progress,setProgress]=createSignal(0),[palette,setPalette]=createSignal(false);
 const commands=[["ABOUT","소개 섹션으로 이동","#about"],["STACK","기술 스택 보기","#stack"],["WORK","프로젝트 보기","#work"],["JOURNEY","학습 로드맵","#journey"],["GITHUB","GitHub 프로필 열기","https://github.com/GihoKWON1"]];
 createEffect(()=>{
  const scroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?window.scrollY/max*100:0);};
  window.addEventListener("scroll",scroll,{passive:true});scroll();
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("is-visible");observer.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
  const key=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setPalette(v=>!v);}if(e.key==="Escape")setPalette(false);};
  window.addEventListener("keydown",key);onCleanup(()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("keydown",key);observer.disconnect();});
 });
 return <><div class="scroll-progress"><span style={{width:progress()+"%"}}/></div><a class="skip-link" href="#main">본문 바로가기</a><Header/><main id="main"><Hero/><About/><Stack/><Work/><Journey/><Contact/></main><Footer/><button class="command-trigger" onClick={()=>setPalette(true)} aria-label="빠른 이동"><Command size={17}/><span>QUICK NAV</span><kbd>⌘ K</kbd></button><Show when={palette()}><div class="palette-backdrop" onClick={()=>setPalette(false)}><div class="command-palette" onClick={e=>e.stopPropagation()}><div class="palette-head"><Command size={17}/><span>WHERE TO NEXT?</span><button onClick={()=>setPalette(false)}><X size={17}/></button></div><For each={commands}>{c=><a href={c[2]} onClick={()=>setPalette(false)}><span>{c[0]}</span><small>{c[1]}</small><ArrowUpRight size={15}/></a>}</For><div class="palette-foot">ESC TO CLOSE <span>GIHO.KWON / PORTFOLIO</span></div></div></div></Show></>;
}
render(()=><App/>,document.getElementById("root"));
