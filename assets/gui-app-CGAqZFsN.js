import{d as g,a as $,e as a,p as l,b as x,f as L,c as j,s as C}from"./portfolio-wkLKWAT-.js";function k(e){const n=a(e.title),t=e.demo?`<a href="${a(e.demo)}" target="_blank" rel="noopener noreferrer" class="explorer-link explorer-link-demo" aria-label="Live demo for ${n}${e.loginRequired?" (login required)":""}">Demo${e.loginRequired?" (login required)":""} <span aria-hidden="true">↗</span></a>`:"",o=(e.tags||[]).map(c=>`<li class="explorer-tag">${a(c)}</li>`).join("");return`
    <div class="explorer-panel-inner">
      <div class="explorer-project-head">
        <div>
          <h2 class="explorer-project-title">${n}</h2>
        </div>
      </div>
      <p class="explorer-project-desc">${a(e.description)}</p>
      <ul class="explorer-tags" aria-label="Technologies used in ${n}">
        ${o}
      </ul>
      <div class="explorer-panel-actions">
        <a href="${a(e.github)}" target="_blank" rel="noopener noreferrer" class="explorer-link" aria-label="Source code for ${n}">
          Source <span aria-hidden="true">↗</span>
        </a>
        ${t}
        <a href="#project-${a(e.repo.toLowerCase())}" class="explorer-jump-link" aria-label="View project details for ${n}">View project <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  `}function H(e){const n=g.graduation.match(/\d{4}/)?.[0]||g.graduation,t=$.filter(i=>i.featured),o=t.map((i,s)=>{const r=s===0,d=i.tags?.[1]||i.tags?.[0]||"Featured";return`
      <button
        type="button"
        role="tab"
        class="explorer-tab${r?" is-active":""}"
        id="explorer-tab-${s}"
        aria-selected="${r?"true":"false"}"
        aria-controls="explorer-panel"
        tabindex="${r?"0":"-1"}"
        data-project-index="${s}"
      >
        <span class="explorer-tab-text">
          <span class="explorer-tab-title">${a(i.title)}</span>
          <span class="explorer-tab-stack">${a(d)}</span>
        </span>
      </button>
    `}).join(""),c=t.length>0?`
      <aside class="glass-panel hero-explorer" aria-label="Featured project explorer">
        <div class="explorer-chrome">
          <div class="explorer-chrome-left">
            <span class="chrome-dots" aria-hidden="true">
              <span class="chrome-dot"></span>
              <span class="chrome-dot"></span>
              <span class="chrome-dot"></span>
            </span>
            <span class="explorer-path">Project explorer</span>
          </div>
        </div>
        <div class="explorer-body">
          <div class="explorer-tabs" role="tablist" aria-label="Featured projects">
            ${o}
          </div>
          <div
            class="explorer-panel"
            role="tabpanel"
            id="explorer-panel"
            aria-labelledby="explorer-tab-0"
            tabindex="0"
          >
            ${k(t[0])}
          </div>
        </div>
      </aside>
    `:"";if(e.innerHTML=`
    <div class="container hero-container">
      <div class="hero-grid${t.length===0?" hero-grid-single":""}">
        <div class="hero-content">
          <div class="hero-status-pill">
            <span class="status-dot" aria-hidden="true"></span>
            <span class="mono-subtitle">&gt; ${a(l.availability)} · ${a(l.location)}</span>
          </div>
          <h1 class="hero-title">
            ${a(l.name)}
          </h1>
          <p class="hero-headline">${a(l.headline)}</p>
          <p class="hero-subtitle">${a(l.summary)}</p>
          <div class="hero-meta">
            <div class="hero-meta-item">
              <span class="hero-meta-label">EDU</span>
              <span>${a(g.degree)}, Class of ${a(n)} · ${a(g.cgpa)} CGPA</span>
            </div>
            <div class="hero-meta-item">
              <span class="hero-meta-label">SIH</span>
              <span>${a(x)}</span>
            </div>
          </div>
          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">View Projects</a>
            <a href="${a(l.resume)}" target="_blank" rel="noopener noreferrer" class="btn btn-resume">View résumé</a>
            <a href="?mode=shell" class="btn btn-shell" aria-label="Open interactive terminal mode">
              <span class="shell-prompt-glyph" aria-hidden="true">&gt;_</span>
              <span>Terminal</span>
            </a>
          </div>
        </div>
        ${c}
      </div>
    </div>
  `,t.length===0)return;const p=e.querySelector(".explorer-tabs"),v=[...e.querySelectorAll(".explorer-tab")],f=e.querySelector("#explorer-panel");let h=0;function m(i,s=!1){if(!(i<0||i>=t.length)){if(i===h){s&&v[i].focus();return}h=i,v.forEach((r,d)=>{const b=d===h;r.classList.toggle("is-active",b),r.setAttribute("aria-selected",String(b)),r.setAttribute("tabindex",b?"0":"-1")}),f.setAttribute("aria-labelledby",`explorer-tab-${h}`),f.innerHTML=k(t[h]),s&&v[h].focus()}}p.addEventListener("click",i=>{const s=i.target.closest(".explorer-tab");if(!s)return;const r=Number(s.dataset.projectIndex);Number.isNaN(r)||m(r,!1)}),p.addEventListener("keydown",i=>{const s=i.key;let r;if(s==="ArrowRight"||s==="ArrowDown")r=(h+1)%t.length;else if(s==="ArrowLeft"||s==="ArrowUp")r=(h-1+t.length)%t.length;else if(s==="Home")r=0;else if(s==="End")r=t.length-1;else return;i.preventDefault(),m(r,!0)});function u(){const i=location.hash.toLowerCase(),s=t.findIndex(r=>`#project-${r.repo.toLowerCase()}`===i);s!==-1&&m(s,!1)}u()}const S='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>';function w(e){const n=a(e.title),t=[];if(e.github&&t.push(`
      <a href="${a(e.github)}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Source code for ${n}">
        ${S}
        <span>Source</span>
      </a>
    `),e.demo){const o=e.loginRequired?`Live demo for ${n} (login required)`:`Live demo for ${n}`;t.push(`
      <a href="${a(e.demo)}" target="_blank" rel="noopener noreferrer" class="project-link project-link-demo" aria-label="${o}">
        <span>Live Demo <span aria-hidden="true">↗</span></span>
      </a>
    `)}return e.loginRequired&&t.push('<span class="project-login-note">Login required</span>'),`<div class="project-links">${t.join("")}</div>`}function y(e=[]){return`
    <div class="tags">
      ${e.map(n=>`<span class="tag">${a(n)}</span>`).join("")}
    </div>
  `}function q(e){return e.image?`<a class="preview-link" href="${a(e.image)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size screenshot: ${a(e.label)}">
    <img class="project-screenshot" src="${a(e.image)}" alt="${a(e.label)}" width="1100" height="650" loading="lazy" decoding="async">
  </a>`:e.finding?`<figure class="project-workflow finding-preview">
    <figcaption>${a(e.label)}</figcaption>
    <div><code>${a(e.resource)}</code><strong>${a(e.finding)}</strong>
    <p>${a(e.remediation)}</p></div></figure>`:`<figure class="project-workflow"><figcaption>${a(e.label)}</figcaption>
        <ol>${e.stages.map(n=>`<li>${a(n)}</li>`).join("")}</ol></figure>`}function E(e){const{preview:n,study:t}=e;return`
    <article id="project-${a(e.repo.toLowerCase())}" class="glass-panel project-card showcase-card" tabindex="-1">
      ${q(n)}
      <div class="card-content">
        <h3>${a(e.title)}</h3>
        <p>${a(e.description)}</p>
        ${y(e.tags)}
        ${w(e)}
        <details class="project-study">
          <summary>Case study<span class="sr-project-title"> for ${a(e.title)}</span></summary>
          <dl>${[["Problem",t.problem],["Design decision",t.decision],["Result",t.result]].map(([o,c])=>`<dt>${o}</dt><dd>${a(c)}</dd>`).join("")}</dl>
          ${t.example?`<p class="sample-note"><strong>Illustrative finding</strong> ${a(t.example)}</p>`:""}
          <a href="${a(e.github+"/"+t.evidence)}" target="_blank" rel="noopener noreferrer">Project documentation<span class="sr-project-title"> for ${a(e.title)}</span> <span aria-hidden="true">↗</span></a>
        </details>
      </div>
    </article>
  `}function M(e){return`
    <article id="project-${a(e.repo.toLowerCase())}" class="glass-panel compact-project-card" tabindex="-1">
      <div class="card-content">
        <h4>${a(e.title)}</h4>
        <p>${a(e.description)}</p>
        ${y(e.tags)}
        ${w(e)}
      </div>
    </article>
  `}function A(e){const n=$.filter(o=>o.featured),t=$.filter(o=>!o.featured);e.innerHTML=`
    <div class="section-header">
      <h2>Featured Projects</h2>
    </div>
    <div class="projects-grid">
      ${n.map(E).join("")}
    </div>
    <div class="additional-projects">
      <h3 class="subsection-title">Additional Projects</h3>
      <div class="additional-projects-grid">
        ${t.map(M).join("")}
      </div>
    </div>
  `}const _='<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',P='<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',T='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>';function I(e){const n=e.highlights.map(t=>`<li>${a(t)}</li>`).join("");return`
    <div class="timeline-item">
      <div class="timeline-marker"></div>
      <div class="timeline-content glass-panel">
        <span class="date">${a(e.dates)}</span>
        <h3>${a(e.role)}</h3>
        <span class="institution">${a(e.company)} (${a(e.location)})</span>
        <ul class="job-details">${n}</ul>
      </div>
    </div>
  `}function O(e){const n=e.url?_:P,t=e.url?`<a href="${a(e.url)}" target="_blank" rel="noopener noreferrer" class="cert-link">View credential<span class="sr-project-title"> for ${a(e.name)}</span> <span aria-hidden="true">↗</span></a>`:"";return`
    <article class="glass-panel cert-card">
      <div class="cert-icon">${n}</div>
      <div class="cert-info">
        <h3>${a(e.name)}</h3>
        <span class="issuer">${a(e.issuer)}</span>
        <span class="cert-date">Issued: ${a(e.date)}</span>
        ${t}
      </div>
    </article>
  `}function V(e){e.innerHTML=`
    <div class="section-container">
      <div id="experience" class="section-header" tabindex="-1">
        <h2>Experience</h2>
      </div>
      <div class="timeline-container">
        ${L.map(I).join("")}
      </div>

      <div id="achievements" class="section-header mt-large" tabindex="-1">
        <h2>Achievements</h2>
      </div>
      <div class="glass-panel achievement-card">
        <div class="cert-icon">${T}</div>
        <p class="achievement-text">${a(x)}</p>
      </div>

      <div id="education" class="section-header mt-large" tabindex="-1">
        <h2>Education</h2>
      </div>
      <div class="education-grid">
        <div class="glass-panel education-card">
          <div class="edu-header">
            <h3>${a(g.degree)}</h3>
            <span class="edu-grade">CGPA: ${a(g.cgpa)}</span>
          </div>
          <span class="institution">${a(g.college)}</span>
          <span class="date">Expected ${a(g.graduation)}</span>
        </div>
      </div>

      <div id="credentials" class="section-header mt-large" tabindex="-1">
        <h2>Credentials</h2>
      </div>
      <div class="cert-grid">
        ${j.map(O).join("")}
      </div>
    </div>
  `}function B(e){const n=Object.entries(C).map(([t,o])=>`
    <article class="glass-panel skill-category">
      <h3>${a(t)}</h3>
      <ul class="skill-tags">
        ${o.map(c=>`<li class="skill-tag">${a(c)}</li>`).join("")}
      </ul>
    </article>
  `).join("");e.innerHTML=`
    <div class="section-header">
      <h2>Skills</h2>
    </div>
    <div class="skills-container">
      ${n}
    </div>
  `}function N(e){e.innerHTML=`
    <div class="glass-panel contact-box">
      <h2>Contact</h2>
      <p>${a(l.availability)} · ${a(l.location)}</p>
      <p class="contact-headline">${a(l.headline)}</p>
      <a href="mailto:${a(l.email)}" class="btn btn-primary">${a(l.email)}</a>
      <div class="social-links-row">
        <a href="${a(l.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="${a(l.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${a(l.blog)}" target="_blank" rel="noopener noreferrer">Blog</a>
        <a href="${a(l.resume)}" target="_blank" rel="noopener noreferrer">View résumé</a>
      </div>
    </div>
  `}function D(e){e.innerHTML=`
    <div class="gui-layout">
      <a href="#hero" class="skip-to-content">Skip to content</a>
      <nav class="glass-panel nav-bar" aria-label="Main navigation">
        <div class="container nav-content">
          <div class="nav-header">
            <a class="logo" href="#hero">VM.cloud</a>
            <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open navigation menu">
              <span aria-hidden="true">[ MENU ]</span>
            </button>
          </div>
          <div class="nav-links" id="nav-links">
            <a href="#hero">Home</a>
            <a href="#projects">Projects</a>
            <a href="#qualifications">Profile</a>
            <a href="#skills">Skills</a>
            <a href="${a(l.blog)}" target="_blank" rel="noopener noreferrer">Blog <span aria-hidden="true">↗</span></a>
            <a href="#contact">Contact</a>
            <a href="?mode=shell" class="nav-shell-link" aria-label="Shell — open interactive terminal mode"><span class="shell-prompt-glyph" aria-hidden="true">&gt;_</span> Shell</a>
          </div>
        </div>
      </nav>

      <main id="main-content" tabindex="-1">
        <section id="hero" tabindex="-1"></section>
        <section id="projects" class="container section-pad" tabindex="-1"></section>
        <section id="qualifications" class="container section-pad" tabindex="-1"></section>
        <section id="skills" class="container section-pad" tabindex="-1"></section>
        <section id="contact" class="container section-pad" tabindex="-1"></section>
      </main>

      <footer class="container footer-text">
        <div class="footer-inner">
          <p>© ${new Date().getFullYear()} ${a(l.name)} · ${a(l.location)}</p>
          <div class="footer-links">
            <a href="?mode=shell" class="footer-shell-link"><span aria-hidden="true">&gt;_</span> Terminal mode</a>
            <a href="#hero" class="footer-top-link">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </footer>
    </div>
  `,H(e.querySelector("#hero")),A(e.querySelector("#projects")),V(e.querySelector("#qualifications")),B(e.querySelector("#skills")),N(e.querySelector("#contact"));const n=e.querySelector("nav"),t=e.querySelector(".menu-toggle"),o=t.querySelector("span"),c=e.querySelector(".nav-links");function p(s){t.setAttribute("aria-expanded",String(s)),t.setAttribute("aria-label",s?"Close navigation menu":"Open navigation menu"),o&&(o.textContent=s?"[ CLOSE ]":"[ MENU ]"),c.classList.toggle("active",s),c.scrollTop=0}t.addEventListener("click",()=>p(!c.classList.contains("active"))),n.addEventListener("click",s=>{s.target.closest("a")&&p(!1)}),n.addEventListener("focusout",s=>{c.classList.contains("active")&&!n.contains(s.relatedTarget)&&p(!1)}),document.addEventListener("click",s=>{c.classList.contains("active")&&!n.contains(s.target)&&p(!1)}),document.addEventListener("keydown",s=>{s.key==="Escape"&&c.classList.contains("active")&&(p(!1),t.focus())}),matchMedia("(max-width: 960px)").addEventListener("change",()=>p(!1));function v(s=location.hash){if(!s||s.length<2)return null;try{return document.getElementById(decodeURIComponent(s.slice(1)))}catch{return null}}e.addEventListener("click",s=>{const r=s.target.closest('a[href^="#"]');if(!r)return;const d=v(r.getAttribute("href"));d&&(d.hasAttribute("tabindex")||d.setAttribute("tabindex","-1"),requestAnimationFrame(()=>d.focus({preventScroll:!0})))});const f=[...e.querySelectorAll("main section")],h=c.querySelectorAll('a[href^="#"]');let m;function u(){const r=scrollY+innerHeight>=document.documentElement.scrollHeight-48?f.at(-1):f.findLast(d=>d.getBoundingClientRect().top<=90)||f[0];if(m!==r){m=r;for(const d of h)d.hash==="#"+r.id?d.setAttribute("aria-current","location"):d.removeAttribute("aria-current")}}window.addEventListener("scroll",u,{passive:!0}),window.addEventListener("resize",u),window.addEventListener("hashchange",()=>{p(!1),u()}),new ResizeObserver(u).observe(e),document.fonts?.ready?.then(u),v()?.scrollIntoView({behavior:"instant"}),u()}export{D as mount};
