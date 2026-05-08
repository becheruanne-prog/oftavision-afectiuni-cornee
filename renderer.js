// === Page renderer — matches the actual content schemas ===

function el(tag, attrs, ...children) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    if (k === "class") e.className = attrs[k];
    else if (k === "html") e.innerHTML = attrs[k];
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  for (const c of children.flat()) {
    if (c == null) continue;
    if (typeof c === "string") e.appendChild(document.createTextNode(c));
    else e.appendChild(c);
  }
  return e;
}

function svg(name) {
  if (!name || !window.OV_ILLU || !window.OV_ILLU[name]) return null;
  const w = el("div", {class: "anatomy-figure"});
  w.innerHTML = window.OV_ILLU[name]();
  return w;
}

// ===== shared chrome =====
function renderNav(activeSlug) {
  const nav = el("nav", {class: "site-nav"});
  nav.innerHTML = `
    <div class="container nav-row">
      <div class="logo">Oftavision<span class="dot">.</span></div>
      <div class="nav-links">
        <a href="#">Servicii</a>
        <a class="active" href="#hub" data-go="hub">Afecțiuni</a>
        <a href="#">Echipa</a>
        <a href="#">Clinici</a>
        <a href="#">Contact</a>
      </div>
      <a class="btn sm" href="#">Programează-te</a>
    </div>`;
  return nav;
}

function renderFooter() {
  const f = el("div", {class: "footer"});
  f.innerHTML = `
    <div class="container">
      <div class="foot-grid">
        <div>
          <div class="logo">Oftavision<span class="dot">.</span></div>
          <div class="foot-tag">Centru de excelență în oftalmologie<br>și chirurgia corneei</div>
          <div class="foot-tag" style="margin-top:14px;">București · Călărași · Urziceni · Caracal</div>
        </div>
        <div class="foot-col"><h5>Afecțiuni</h5><ul><li><a href="#hub" data-go="hub">Toate</a></li><li><a href="#cornee" data-go="cornee">Cornee</a></li><li>Cristalin</li><li>Retină</li><li>Glaucom</li></ul></div>
        <div class="foot-col"><h5>Servicii</h5><ul><li>Consultații</li><li>Transplant de cornee</li><li>Crosslinking</li><li>Chirurgia cataractei</li></ul></div>
        <div class="foot-col"><h5>Contact</h5><ul><li>021 · xxx · xxx</li><li>contact@oftavision.ro</li><li>Programare online</li></ul></div>
      </div>
      <div class="foot-bottom"><span>© 2026 Oftavision by Oftalmologica</span><span>Politica de confidențialitate · Termeni</span></div>
    </div>`;
  return f;
}

function renderBreadcrumb(crumbs) {
  const wrap = el("div", {class: "container"});
  const c = el("nav", {class: "crumbs"});
  crumbs.forEach((cr, i) => {
    if (i > 0) c.appendChild(el("span", {class: "sep"}, "/"));
    if (cr.href) {
      const a = el("a", {href: cr.href}, cr.label);
      c.appendChild(a);
    } else c.appendChild(el("b", {}, cr.label));
  });
  wrap.appendChild(c);
  return wrap;
}

function renderHero(p) {
  const left = el("div", {});
  if (p.kicker) left.appendChild(el("div", {class: "eyebrow"}, p.kicker));
  const h1 = el("h1", {});
  h1.textContent = p.h1;
  left.appendChild(h1);
  if (p.lede) left.appendChild(el("p", {class: "lede"}, p.lede));

  if (p.heroStats && p.heroStats.length) {
    const band = el("div", {class: "hero-stat-band"});
    p.heroStats.forEach(s => {
      band.appendChild(el("div", {class: "stat-cell"},
        el("div", {class: "n"}, s.n),
        el("div", {class: "l"}, s.l)
      ));
    });
    left.appendChild(band);
  }

  const grid = el("div", {class: "container hero-grid"});
  grid.appendChild(left);
  const illu = svg(p.heroIllustration);
  if (illu) grid.appendChild(illu);

  const hero = el("section", {class: "prod-hero"});
  hero.appendChild(grid);
  return hero;
}

function renderTOCSidebar(toc) {
  const aside = el("aside", {});
  aside.appendChild(el("div", {style: "font-size:11px; font-weight:700; color:var(--ink-3); letter-spacing:0.08em; text-transform:uppercase; margin-bottom:8px;"}, "Pe pagină"));
  const nav = el("nav", {class: "prod-toc"});
  toc.forEach((t, i) => {
    const a = el("a", {href: "#" + t.id});
    if (i === 0) a.classList.add("current");
    a.textContent = t.label;
    nav.appendChild(a);
  });
  aside.appendChild(nav);
  return aside;
}

function renderDocMini() {
  const aside = el("aside", {class: "doc-mini-col"});
  const c = el("div", {class: "doc-mini"});
  c.innerHTML = `
    <div class="head">
      <div class="avatar"></div>
      <div>
        <h5>Dr. Alina Gheorghe</h5>
        <div class="role">FEBO · Doctorat chirurgia corneei</div>
      </div>
    </div>
    <p>Formare la Harvard Medical School și Ospedale San Raffaele. Coordonează cele 4 clinici Oftavision.</p>
    <a class="btn sm wide" href="#">Programează-te</a>`;
  aside.appendChild(c);
  return aside;
}

function renderFAQ(faq) {
  const wrap = el("div", {class: "faq-list"});
  faq.forEach((f, i) => {
    const item = el("div", {class: "faq-item" + (i === 0 ? " open" : "")});
    const q = el("div", {class: "q", onclick: () => item.classList.toggle("open")});
    q.appendChild(el("span", {}, f.q));
    q.appendChild(el("span", {class: "plus"}, "+"));
    item.appendChild(q);
    item.appendChild(el("div", {class: "a"}, f.a));
    wrap.appendChild(item);
  });
  return wrap;
}

function renderCTABand() {
  const sec = el("section", {class: "cond-section"});
  sec.innerHTML = `
    <div class="container">
      <div class="cta-band">
        <div>
          <h3>Fă primul pas pentru o vedere mai bună.</h3>
          <p>Programează-te acum și beneficiază de o evaluare atentă și recomandări personalizate.</p>
        </div>
        <a class="btn on-dark" href="#">Contactează-ne →</a>
      </div>
    </div>`;
  return sec;
}

function renderRelated(related) {
  if (!related || !related.length) return null;
  const sec = el("section", {class: "cond-section alt"});
  const c = el("div", {class: "container"});
  c.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "Continuă să citești"));
  c.appendChild(el("h2", {class: "section-title-left ink"}, "Pagini conexe"));
  const grid = el("div", {class: "related-grid", style: "margin-top: 24px"});
  related.forEach(r => {
    const a = el("a", {href: r.href || "#"}, r.label);
    grid.appendChild(a);
  });
  c.appendChild(grid);
  sec.appendChild(c);
  return sec;
}

// ============== HUB PAGE ==============
function renderHubPage(p) {
  const root = el("div", {class: "prod-page-content"});
  root.appendChild(renderNav());
  root.appendChild(renderBreadcrumb(p.breadcrumb));

  // Hero
  const hero = el("section", {class: "prod-hero"});
  const heroGrid = el("div", {class: "container hero-grid"});
  const left = el("div", {});
  left.innerHTML = `
    <div class="eyebrow">${p.kicker}</div>
    <h1>${p.h1}</h1>
    <p class="lede">${p.lede}</p>
    <div style="display:flex; gap:12px; margin-top:24px;">
      <a class="btn" href="#">Programează-te</a>
      <a class="btn ghost" href="#categorii">Vezi categoriile ↓</a>
    </div>`;
  if (p.heroStats) {
    const band = el("div", {class: "hero-stat-band"});
    p.heroStats.forEach(s => {
      band.appendChild(el("div", {class: "stat-cell"},
        el("div", {class: "n"}, s.n),
        el("div", {class: "l"}, s.l)));
    });
    left.appendChild(band);
  }
  heroGrid.appendChild(left);
  const illu = svg(p.heroIllustration) || svg("eye-anatomy");
  if (illu) heroGrid.appendChild(illu);
  hero.appendChild(heroGrid);
  root.appendChild(hero);

  // Intro
  if (p.intro) {
    const sec = el("section", {class: "cond-section", id: "intro"});
    const c = el("div", {class: "container", style: "max-width: 880px;"});
    p.intro.forEach((par, i) => {
      const e = el("p", {style: i === 0 ? "font-size: 19px; color: var(--ink); line-height: 1.7; font-weight: 500;" : "font-size: 16px; color: var(--ink-2); line-height: 1.75; margin-bottom: 16px;"}, par);
      c.appendChild(e);
    });
    sec.appendChild(c);
    root.appendChild(sec);
  }

  // Categories
  if (p.categories) {
    const sec = el("section", {class: "cond-section alt", id: "categorii"});
    const c = el("div", {class: "container"});
    c.appendChild(el("div", {class: "kicker"}, "Cum sunt organizate"));
    c.appendChild(el("h2", {class: "section-h"}, "8 categorii anatomice · 25+ afecțiuni"));
    c.appendChild(el("p", {class: "section-lede"}, "Fiecare structură a ochiului are propria patologie, propriile investigații și propriile opțiuni de tratament. Alege categoria de interes."));

    const grid = el("div", {class: "grid g4", style: "gap: 16px; margin-top: 32px;"});
    p.categories.forEach(cat => {
      const card = el("a", {class: "hub-cat", href: cat.id === "cornee" ? "#cornee" : "#"});
      if (cat.id === "cornee") card.setAttribute("data-go", "cornee");
      card.innerHTML = `
        <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg></div>
        <div class="count">${cat.count} afecțiuni</div>
        <h3>${cat.label}</h3>
        <p>${cat.desc}</p>
        <div class="conds">${(cat.conditions || []).slice(0,3).map(x => `<span class="mini">${x}</span>`).join('')}</div>
        <span class="arrow">${cat.id === "cornee" ? "Vezi categoria →" : "În curând →"}</span>`;
      grid.appendChild(card);
    });
    c.appendChild(grid);
    sec.appendChild(c);
    root.appendChild(sec);
  }

  // Diagnostic section
  if (p.diagnosticSection) {
    const sec = el("section", {class: "cond-section", id: "diagnostic"});
    const c = el("div", {class: "container"});
    c.innerHTML = `<div class="kicker" style="text-align:left">De ce contează</div><h2 class="section-title-left">${p.diagnosticSection.h}</h2>`;
    p.diagnosticSection.body.forEach(par => c.appendChild(el("p", {}, par)));
    if (p.diagnosticSection.investigations) {
      const grid = el("div", {style: "display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; margin-top: 24px;"});
      p.diagnosticSection.investigations.forEach(inv => {
        grid.appendChild(el("div", {style: "background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 16px;"},
          el("div", {style: "font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: var(--accent);"}, inv.n),
          el("div", {style: "font-size: 12px; color: var(--ink-3); margin-top: 4px;"}, inv.d)
        ));
      });
      c.appendChild(grid);
    }
    sec.appendChild(c);
    root.appendChild(sec);
  }

  // Treatment section
  if (p.treatmentSection) {
    const sec = el("section", {class: "cond-section alt", id: "tratament"});
    const c = el("div", {class: "container"});
    c.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "Spectrul terapeutic"));
    c.appendChild(el("h2", {class: "section-title-left"}, p.treatmentSection.h));
    c.appendChild(el("p", {class: "lede"}, p.treatmentSection.lede));
    const grid = el("div", {class: "grid g3", style: "gap: 16px; margin-top: 32px;"});
    p.treatmentSection.services.forEach(s => {
      const card = el("div", {class: "card"});
      card.innerHTML = `<div class="card-title">${s.h}</div><p class="card-body">${s.body}</p>`;
      grid.appendChild(card);
    });
    c.appendChild(grid);
    sec.appendChild(c);
    root.appendChild(sec);
  }

  // Steps section
  if (p.stepsSection) {
    const sec = el("section", {class: "cond-section", id: "pasi"});
    const c = el("div", {class: "container"});
    c.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "Pașii pacientului"));
    c.appendChild(el("h2", {class: "section-title-left"}, p.stepsSection.h));
    const grid = el("div", {class: "grid g4", style: "gap: 16px; margin-top: 32px;"});
    p.stepsSection.steps.forEach(s => {
      const card = el("div", {class: "card"});
      card.innerHTML = `<div style="font-family: var(--font-mono); font-size: 14px; font-weight: 700; color: var(--accent); margin-bottom: 8px;">${s.n}</div><div class="card-title">${s.h}</div><p class="card-body">${s.body}</p>`;
      grid.appendChild(card);
    });
    c.appendChild(grid);
    sec.appendChild(c);
    root.appendChild(sec);
  }

  // Urgent section
  if (p.urgentSection) {
    const sec = el("section", {class: "cond-section alt", id: "urgente"});
    const c = el("div", {class: "container"});
    c.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "Când să vii la cabinet"));
    c.appendChild(el("h2", {class: "section-title-left"}, p.urgentSection.h));
    const split = el("div", {class: "grid g2", style: "gap: 24px; margin-top: 32px;"});
    const u = el("div", {class: "alarm-box"});
    u.appendChild(el("h4", {}, p.urgentSection.urgentH));
    const ul1 = el("ul", {});
    p.urgentSection.urgent.forEach(it => ul1.appendChild(el("li", {}, it)));
    u.appendChild(ul1);
    split.appendChild(u);
    const r = el("div", {class: "card"});
    r.innerHTML = `<div class="card-title">${p.urgentSection.routineH}</div>`;
    const ul2 = el("ul", {style: "padding: 0; list-style: none; margin: 16px 0 0;"});
    p.urgentSection.routine.forEach(it => {
      ul2.appendChild(el("li", {style: "font-size: 14px; color: var(--ink-2); padding: 6px 0 6px 22px; position: relative; line-height: 1.6;", html: '<span style="position:absolute; left:0; top:9px; width:8px; height:8px; border-radius:50%; background:var(--accent);"></span>' + it}));
    });
    r.appendChild(ul2);
    split.appendChild(r);
    c.appendChild(split);
    sec.appendChild(c);
    root.appendChild(sec);
  }

  // FAQ
  if (p.faq) {
    const sec = el("section", {class: "cond-section", id: "faq"});
    const c = el("div", {class: "container", style: "max-width: 880px;"});
    c.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "Întrebări frecvente"));
    c.appendChild(el("h2", {class: "section-title-left"}, "Răspunsuri la cele mai des întâlnite întrebări"));
    const w = el("div", {style: "margin-top: 32px;"});
    w.appendChild(renderFAQ(p.faq));
    c.appendChild(w);
    sec.appendChild(c);
    root.appendChild(sec);
  }

  root.appendChild(renderCTABand());
  root.appendChild(renderFooter());
  return root;
}

// ============== CATEGORY (Cornee) ==============
function renderCategoryPage(p) {
  const root = el("div", {class: "prod-page-content"});
  root.appendChild(renderNav());
  root.appendChild(renderBreadcrumb(p.breadcrumb));
  root.appendChild(renderHero(p));

  // Layout with TOC
  const sec = el("section", {class: "cond-section"});
  const cont = el("div", {class: "container"});
  const layout = el("div", {class: "cond-layout"});
  layout.appendChild(renderTOCSidebar(p.toc));

  const main = el("main", {class: "prose"});

  // Intro
  if (p.intro) {
    const intro = el("section", {id: "intro", style: "margin-bottom: 48px;"});
    p.intro.forEach((par, i) => {
      intro.appendChild(el("p", {style: i === 0 ? "font-size: 18px; color: var(--ink); line-height: 1.75; font-weight: 500;" : ""}, par));
    });
    main.appendChild(intro);
  }

  // Anatomie
  if (p.anatomie) {
    const s = el("section", {id: "anatomie", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "01 · Anatomie"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.anatomie.h));
    const bwi = el("div", {class: "body-with-illu", style: "margin-top: 24px;"});
    const bod = el("div", {});
    if (p.anatomie.layers) {
      const layersList = el("div", {style: "display: grid; gap: 8px; margin-bottom: 20px;"});
      p.anatomie.layers.forEach(l => {
        const r = el("div", {style: "display: grid; grid-template-columns: 32px 110px 1fr; gap: 10px; padding: 8px 0; border-bottom: 1px solid var(--line); align-items: baseline;"});
        r.appendChild(el("div", {style: "font-family: var(--font-mono); font-size: 11px; color: var(--accent); font-weight: 700;"}, l.n));
        r.appendChild(el("div", {style: "font-weight: 600; color: var(--ink); font-size: 13px;"}, l.h));
        r.appendChild(el("div", {style: "font-size: 13px; color: var(--ink-2); line-height: 1.55;"}, l.d));
        layersList.appendChild(r);
      });
      bod.appendChild(layersList);
    }
    (p.anatomie.body || []).forEach(par => bod.appendChild(el("p", {}, par)));
    bwi.appendChild(bod);
    const il = svg(p.anatomie.illustration);
    if (il) bwi.appendChild(il);
    s.appendChild(bwi);
    main.appendChild(s);
  }

  // Afectiuni
  if (p.afectiuni) {
    const s = el("section", {id: "afectiuni", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "02 · Afecțiuni"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.afectiuni.h));
    const grid = el("div", {class: "grid g2", style: "gap: 14px; margin-top: 24px;"});
    p.afectiuni.items.forEach(c => {
      const slug = (c.href || "").replace("#", "");
      const card = el("a", {class: "card", href: c.href || "#"});
      if (slug) card.setAttribute("data-go", slug);
      card.innerHTML = `<div class="card-eyebrow">Cornee</div><div class="card-title">${c.h}</div><p class="card-body">${c.d}</p><span class="card-arrow">Citește pagina →</span>`;
      grid.appendChild(card);
    });
    s.appendChild(grid);
    main.appendChild(s);
  }

  // Investigatii
  if (p.investigatii) {
    const s = el("section", {id: "investigatii", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "03 · Investigații"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.investigatii.h));
    const grid = el("div", {style: "display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px;"});
    p.investigatii.items.forEach(it => {
      const card = el("div", {style: "background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 18px;"});
      card.innerHTML = `<div style="font-family: var(--font-mono); font-size: 12px; font-weight: 700; color: var(--accent); letter-spacing: 0.04em;">${it.n}</div><div style="font-weight: 700; color: var(--ink); margin-top: 6px; font-size: 15px;">${it.h}</div><p style="font-size: 13px; color: var(--ink-2); margin: 8px 0 0; line-height: 1.6;">${it.d}</p>`;
      grid.appendChild(card);
    });
    s.appendChild(grid);
    main.appendChild(s);
  }

  // Transplant techniques
  if (p.transplant) {
    const s = el("section", {id: "transplant", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "04 · Transplant"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.transplant.h));
    if (p.transplant.lede) s.appendChild(el("p", {class: "lede", style: "max-width: 720px;"}, p.transplant.lede));
    const tw = el("div", {class: "table-wrap", style: "margin-top: 20px;"});
    const tbl = el("table", {class: "wf-table"});
    tbl.innerHTML = `<thead><tr><th>Tehnica</th><th>Strat</th><th>Indicație</th><th>Avantaj</th></tr></thead>`;
    const tbody = el("tbody", {});
    p.transplant.techniques.forEach(t => {
      const tr = el("tr", {});
      if (t.recommended) tr.style.background = "var(--accent-soft)";
      tr.innerHTML = `<td><b>${t.n}</b>${t.recommended ? ' <span style="font-size:10px; color:var(--accent); margin-left:6px;">★ DE ELECȚIE</span>' : ''}</td><td>${t.layer}</td><td>${t.indic}</td><td>${t.adv}</td>`;
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    tw.appendChild(tbl);
    s.appendChild(tw);
    main.appendChild(s);
  }

  // Crosslinking
  if (p.crosslinking) {
    const s = el("section", {id: "crosslinking", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "05 · Crosslinking"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.crosslinking.h));
    p.crosslinking.body.forEach(par => s.appendChild(el("p", {}, par)));
    if (p.crosslinking.callout) {
      const cb = el("div", {style: "display: flex; gap: 24px; align-items: center; margin-top: 24px; padding: 24px; background: var(--accent); color: #fff; border-radius: 16px;"});
      cb.innerHTML = `<div style="font-size: 64px; font-weight: 700; letter-spacing: -0.02em; line-height: 1;">${p.crosslinking.callout.l}</div><div style="font-size: 14px; line-height: 1.6; opacity: 0.92;">${p.crosslinking.callout.r}</div>`;
      s.appendChild(cb);
    }
    main.appendChild(s);
  }

  // FAQ
  if (p.faq) {
    const s = el("section", {id: "faq", style: "margin-bottom: 32px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "06 · FAQ"));
    s.appendChild(el("h2", {class: "section-title-left ink"}, "Întrebări frecvente"));
    s.appendChild(renderFAQ(p.faq));
    main.appendChild(s);
  }

  layout.appendChild(main);
  layout.appendChild(renderDocMini());
  cont.appendChild(layout);
  sec.appendChild(cont);
  root.appendChild(sec);

  root.appendChild(renderCTABand());
  const rel = renderRelated(p.related);
  if (rel) root.appendChild(rel);
  root.appendChild(renderFooter());
  return root;
}

// ============== CONDITION PAGE ==============
function renderConditionPage(p) {
  const root = el("div", {class: "prod-page-content"});
  root.appendChild(renderNav());
  root.appendChild(renderBreadcrumb(p.breadcrumb));
  root.appendChild(renderHero(p));

  const sec = el("section", {class: "cond-section"});
  const cont = el("div", {class: "container"});
  const layout = el("div", {class: "cond-layout"});
  layout.appendChild(renderTOCSidebar(p.toc));

  const main = el("main", {class: "prose"});

  if (p.intro) {
    const s = el("section", {id: "intro", style: "margin-bottom: 48px;"});
    p.intro.forEach((par, i) => s.appendChild(el("p", {style: i === 0 ? "font-size: 18px; color: var(--ink); line-height: 1.75; font-weight: 500;" : ""}, par)));
    main.appendChild(s);
  }

  // ceEste
  if (p.ceEste) {
    const s = el("section", {id: "ce-este", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "01 · Ce este"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.ceEste.h));
    const bwi = el("div", {class: "body-with-illu", style: "margin-top: 24px;"});
    const bod = el("div", {});
    p.ceEste.body.forEach(par => bod.appendChild(el("p", {}, par)));
    bwi.appendChild(bod);
    const il = svg(p.ceEste.illustration);
    if (il) bwi.appendChild(il);
    s.appendChild(bwi);

    if (p.ceEste.risks) {
      s.appendChild(el("h3", {style: "font-size: 18px; font-weight: 700; color: var(--ink); margin: 32px 0 12px;"}, p.ceEste.risks.h));
      const grid = el("div", {class: "risk-grid"});
      p.ceEste.risks.items.forEach(r => {
        const c = el("div", {class: "risk-card"});
        c.appendChild(el("h5", {}, r.h));
        c.appendChild(el("p", {}, r.d));
        grid.appendChild(c);
      });
      s.appendChild(grid);
    }
    main.appendChild(s);
  }

  // simptome
  if (p.simptome) {
    const s = el("section", {id: "simptome", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "02 · Simptome"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.simptome.h));
    const bwi = el("div", {class: "body-with-illu", style: "margin-top: 24px;"});
    const bod = el("div", {});
    if (p.simptome.early) {
      const e = el("div", {class: "sympto-block", style: "margin-bottom: 14px;"});
      e.appendChild(el("h4", {}, p.simptome.early.h));
      e.appendChild(el("p", {}, p.simptome.early.body));
      bod.appendChild(e);
    }
    if (p.simptome.progressed) {
      const e = el("div", {class: "sympto-block"});
      e.appendChild(el("h4", {}, p.simptome.progressed.h));
      const ul = el("ul", {});
      p.simptome.progressed.items.forEach(it => ul.appendChild(el("li", {}, it)));
      e.appendChild(ul);
      bod.appendChild(e);
    }
    bwi.appendChild(bod);
    const il = svg(p.simptome.illustration);
    if (il) bwi.appendChild(il);
    s.appendChild(bwi);

    if (p.simptome.alarm) {
      const a = el("div", {class: "alarm-box", style: "margin-top: 20px;"});
      a.appendChild(el("h4", {}, p.simptome.alarmH || "Semne de alarmă"));
      const ul = el("ul", {});
      p.simptome.alarm.forEach(it => ul.appendChild(el("li", {}, it)));
      a.appendChild(ul);
      s.appendChild(a);
    }
    main.appendChild(s);
  }

  // diagnostic
  if (p.diagnostic) {
    const s = el("section", {id: "diagnostic", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "03 · Diagnostic"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.diagnostic.h));
    p.diagnostic.body.forEach(par => s.appendChild(el("p", {}, par)));
    main.appendChild(s);
  }

  // tratament
  if (p.tratament) {
    const s = el("section", {id: "tratament", style: "margin-bottom: 56px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "04 · Tratament"));
    s.appendChild(el("h2", {class: "section-title-left"}, p.tratament.h));
    if (p.tratament.lede) s.appendChild(el("p", {class: "lede", style: "max-width: 720px;"}, p.tratament.lede));

    if (p.tratament.stages) {
      const w = el("div", {style: "display: grid; gap: 10px; margin-top: 24px;"});
      p.tratament.stages.forEach(st => {
        const card = el("div", {class: "stage-card" + (st.recommended ? " recommended" : "")});
        const head = el("div", {class: "head"});
        head.appendChild(el("span", {class: "level"}, st.level || st.n || "Stadiu"));
        head.appendChild(el("h4", {}, st.h));
        if (st.recommended) head.appendChild(el("span", {class: "recommended-tag"}, "★ De referință"));
        card.appendChild(head);
        card.appendChild(el("p", {}, st.d));
        w.appendChild(card);
      });
      s.appendChild(w);
    }

    if (p.tratament.advantages) {
      s.appendChild(el("h3", {style: "font-size: 16px; font-weight: 700; color: var(--ink); margin: 28px 0 12px;"}, "Ce aducem la Oftavision"));
      const adv = el("div", {class: "advantages-list"});
      p.tratament.advantages.forEach(a => {
        const r = el("div", {class: "adv"});
        r.innerHTML = `<div class="check">✓</div>`;
        r.appendChild(el("p", {}, a));
        adv.appendChild(r);
      });
      s.appendChild(adv);
    }
    main.appendChild(s);
  }

  // Specialist
  const ss = el("section", {id: "specialist", style: "margin-bottom: 56px;"});
  ss.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "05 · Specialistul"));
  ss.appendChild(el("h2", {class: "section-title-left ink"}, "Cine te tratează"));
  const dc = el("div", {class: "doc-card", style: "margin-top: 20px; grid-template-columns: 200px 1fr;"});
  dc.innerHTML = `
    <div class="doc-img"></div>
    <div>
      <div class="kicker" style="text-align:left">Coordonare medicală</div>
      <div class="doc-name">Dr. Alina Gheorghe</div>
      <div class="doc-role">Medic primar oftalmolog · Doctorat în chirurgia corneei</div>
      <p class="doc-bio">Formare la Harvard Medical School, stagii la Ospedale San Raffaele Milano, certificare europeană FEBO.</p>
      <div class="creds"><span class="chip">FEBO</span><span class="chip">Harvard MS</span><span class="chip">San Raffaele</span><span class="chip">Doctorat · cornee</span></div>
    </div>`;
  ss.appendChild(dc);
  main.appendChild(ss);

  // FAQ
  if (p.faq) {
    const s = el("section", {id: "faq", style: "margin-bottom: 24px;"});
    s.appendChild(el("div", {class: "kicker", style: "text-align:left"}, "06 · FAQ"));
    s.appendChild(el("h2", {class: "section-title-left ink"}, "Întrebări frecvente"));
    s.appendChild(renderFAQ(p.faq));
    main.appendChild(s);
  }

  layout.appendChild(main);
  layout.appendChild(renderDocMini());
  cont.appendChild(layout);
  sec.appendChild(cont);
  root.appendChild(sec);

  root.appendChild(renderCTABand());
  const rel = renderRelated(p.related);
  if (rel) root.appendChild(rel);
  root.appendChild(renderFooter());
  return root;
}

window.OV_RENDER = {
  hub: renderHubPage,
  cornee: renderCategoryPage,
  keratoconus: renderConditionPage,
  "distrofia-fuchs": renderConditionPage,
  "edem-cornean": renderConditionPage,
  "keratita": renderConditionPage,
  "herpes-ocular": renderConditionPage,
  "cicatrici": renderConditionPage,
  "distrofii": renderConditionPage,
};
