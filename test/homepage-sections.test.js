const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

const homepage = fs.readFileSync("_site/index.html", "utf8");
const stylesheet = fs.readFileSync("assets/css/custom.css", "utf8");
const embodichainTitle = "EmbodiChain: Generative Simulation and Model Learning for Physical AI";

test("renders projects as a two-item editorial collection", () => {
  const start = homepage.indexOf(
    '<div class="project-list" aria-label="Research projects">'
  );
  const end = homepage.indexOf('<h2 id="publications">', start);
  const grid = homepage.slice(start, end);

  assert.ok(start >= 0 && end > start, "Missing rendered projects grid");
  assert.equal((grid.match(/class="research-row project-row"/g) || []).length, 2);
  assert.ok(grid.includes('aria-label="Research projects"'));
});

test("renders publication controls and fourteen publication rows", () => {
  assert.ok(homepage.includes('id="pub-filter-bar"'));
  assert.ok(homepage.includes('class="publication-list"'));
  assert.equal(
    (homepage.match(/class="research-row publication-row pub-card"/g) || []).length,
    14
  );
  assert.equal((homepage.match(/<h3 class="card-title">/g) || []).length, 16);
  assert.equal(
    (homepage.match(/class="research-row publication-row pub-card" data-year="2026"/g) || [])
      .length,
    11
  );
  assert.equal(
    (homepage.match(/class="research-row publication-row pub-card" data-year="2025"/g) || [])
      .length,
    3
  );
  assert.equal((homepage.match(/data-category="position"/g) || []).length, 1);
});

test("links to the NMG publication resources and the EmbodiChain paper", () => {
  const cards = homepage.match(/<article class="research-row [\s\S]*?<\/article>/g) || [];
  const nmg = cards.find((card) => card.includes("Neural Motion Generator:"));
  const embodichain = cards.find((card) => card.includes(embodichainTitle));

  assert.ok(nmg, "Missing the NMG publication card");
  assert.ok(nmg.includes('<a href="https://arxiv.org/abs/2612.18506" class="action-link">'));
  assert.ok(nmg.includes('<a href="https://gs-world.github.io/nmg/" class="action-link">'));
  assert.ok(embodichain, "Missing the EmbodiChain project card");
  assert.ok(
    embodichain.includes('<a href="https://arxiv.org/abs/2612.18550"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>')
  );
});

test("renders RoboSynChallenge with verified project resources", () => {
  assert.ok(homepage.includes("RoboSynChallenge: Mastering Real-World Dexterity"));
  assert.ok(homepage.includes("RoboSynChallenge Organizing Team"));
  assert.ok(!homepage.includes("RoboSynChallenge Organizing Team, including"));
  assert.ok(homepage.includes("NeurIPS 2026 Competition"));
  assert.ok(homepage.includes('href="https://robosyn-bench.net/#/home"'));
  assert.ok(
    homepage.includes(
      'href="https://robosyn-bench.net/material/RoboSynChallenge-report.pdf"'
    )
  );
  assert.ok(
    homepage.includes('href="https://github.com/EDEM-AI/RoboSynChallenge"')
  );
});

test("uses action links and natural descriptions", () => {
  assert.ok(homepage.includes('class="card-links"'));
  assert.equal((homepage.match(/<i class="fas fa-globe" aria-hidden="true"><\/i> Website/g) || []).length, 3);
  assert.ok(
    homepage.includes(
      '<a href="https://github.com/DexForce/EmbodiChain"><i class="fab fa-github" aria-hidden="true"></i> Code</a>'
    )
  );
  assert.ok(homepage.includes('class="action-links publication-links"'));
  assert.ok(homepage.includes('class="action-link"'));
  assert.ok(homepage.includes("Paper / Project / Code (Coming Soon)"));
  assert.ok(!homepage.includes("<strong>Description:</strong>"));
  assert.ok(homepage.includes("PAct generates complete, part-decomposed"));
});

test("renders the approved editorial section headings", () => {
  assert.ok(homepage.includes('<h2 id="projects">Projects</h2>'));
  assert.ok(homepage.includes('<h2 id="publications">Publications</h2>'));
});

test("opens the research architecture in a standalone view", () => {
  const title = "Close Loop Generate Simulation and Model Learning";
  const diagramLink = homepage.match(/href="([^"]+)" class="research-architecture-expand"/);
  assert.ok(diagramLink, "Missing the homepage diagram link");
  assert.ok(homepage.includes(`<span id="research-architecture-title">${title}</span>`));
  const standalone = fs.readFileSync(`_site${diagramLink[1]}index.html`, "utf8");
  assert.ok(standalone.includes('class="research-architecture"'));
  assert.ok(standalone.includes(`<h1 id="research-architecture-title">${title}</h1>`));
  assert.ok(standalone.includes('href="/assets/css/research-architecture.css"'));
  assert.ok(!standalone.includes("EmbodiChain"));
});

test("keeps project cards compact with the current CV roles and descriptions", () => {
  assert.equal((homepage.match(/class="research-row project-row"/g) || []).length, 2);
  assert.ok(
    homepage.includes(
      `<h3 class="card-title"><a href="https://github.com/DexForce/EmbodiChain" class="papertitle">${embodichainTitle}</a></h3>`
    )
  );
  assert.ok(homepage.includes("<strong>Project Lead</strong>"));
  assert.ok(homepage.includes("<strong>Open-source Collaborator</strong>"));
  assert.ok(homepage.includes("Collaborate on tensor-based geometry, 3D reconstruction"));
});

test("renders the same emphasized EmbodiChain summary on the homepage and CV", () => {
  const cv = fs.readFileSync("_site/cv/index.html", "utf8");
  const summary =
    "<strong>EmbodiChain</strong> is a unified, GPU-accelerated platform for " +
    "<strong>Generative Simulation and Model Learning in Physical AI</strong>. " +
    "It integrates multiphysics simulation, reusable task execution, and Real2Sim/Gen2Sim " +
    "workflows so you can build interactive worlds, scale robot experience, and learn " +
    "both policies and dynamics models in simulation.";
  assert.ok(homepage.includes(`<p class="card-desc">${summary}</p>`));
  assert.ok(cv.includes(`<p>${summary}</p>`));
});

test("shows the updated employment dates, joint degrees, and PDF CV entry", () => {
  const intro = homepage.slice(homepage.indexOf('<div class="intro">'), homepage.indexOf('<section class="research-agenda-section"'));
  assert.ok(intro.includes("Aug 2022 – Aug 2025"));
  assert.ok(!intro.includes("Aug 2022 – Present"));
  assert.ok(intro.includes("joint B.Eng. degrees from UESTC and the University of Glasgow"));
  assert.ok(intro.includes("First Class Honours from Glasgow"));
  assert.ok(/href="\/files\/cv\.pdf" download/.test(intro));
});

test("renders publication venues and complete descriptions", () => {
  const rico = homepage.split("<article ").find((card) => card.includes("RiCo: Neural Simulation"));
  assert.ok(rico?.includes("International Conference on Learning Representations (ICLR), 2026"));
  assert.ok(rico.includes('href="https://arxiv.org/abs/2610.12333"'));
  assert.equal((homepage.match(/class="card-venue venue-pill"/g) || []).length, 11);
  assert.equal((homepage.match(/class="publication-summary"/g) || []).length, 0);
  assert.ok(!/<details[^>]*\sopen(?:\s|>)/.test(homepage));
  assert.ok(homepage.includes("PAct generates complete, part-decomposed"));
});

test("keeps every coarse-pointer control at least 44px tall", () => {
  const phoneStart = stylesheet.indexOf("@media (max-width: 680px)");
  const coarseStart = stylesheet.indexOf("@media (pointer: coarse)");
  const coarseRules = stylesheet.slice(
    coarseStart,
    stylesheet.indexOf("/* --- Reduced motion --- */")
  );

  assert.ok(phoneStart >= 0 && coarseStart > phoneStart);
  assert.ok(coarseRules.includes("#pub-filter-bar .pub-filter-btn"));
  assert.ok(coarseRules.includes(".research-row .card-links a"));
  assert.ok(coarseRules.includes("min-height: 44px"));
});

function classList(initial = []) {
  const values = new Set(initial);
  return {
    add(value) {
      values.add(value);
    },
    remove(value) {
      values.delete(value);
    },
    toggle(value, force) {
      if (force) values.add(value);
      else values.delete(value);
    },
    contains(value) {
      return values.has(value);
    },
  };
}

function filterHarness() {
  const listeners = {};
  const buttons = ["all", "2026", "2025", "position"].map((filter, index) => ({
    attributes: { "data-filter": filter },
    classList: classList(index === 0 ? ["active"] : []),
    getAttribute(name) {
      return this.attributes[name];
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    addEventListener(event, handler) {
      listeners[filter] = handler;
    },
  }));
  const cards = [
    { attributes: { "data-year": "2026" }, classList: classList() },
    { attributes: { "data-year": "2026" }, classList: classList() },
    {
      attributes: { "data-year": "2025", "data-category": "position" },
      classList: classList(),
    },
    { attributes: { "data-year": "2025" }, classList: classList() },
  ].map((card) => ({
    ...card,
    getAttribute(name) {
      return this.attributes[name];
    },
  }));
  const document = {
    addEventListener(event, handler) {
      if (event === "DOMContentLoaded") handler();
    },
    querySelectorAll(selector) {
      return selector.includes("pub-filter-btn") ? buttons : cards;
    },
  };

  vm.runInNewContext(
    fs.readFileSync("assets/js/pub-filter.js", "utf8"),
    { document }
  );

  return { buttons, cards, listeners };
}

test("publication filtering handles all four branches and button states", () => {
  const cases = [
    ["all", [true, true, true, true]],
    ["2026", [true, true, false, false]],
    ["2025", [false, false, true, true]],
    ["position", [false, false, true, false]],
  ];

  for (const [filter, expectedVisibility] of cases) {
    const { buttons, cards, listeners } = filterHarness();
    const selectedIndex = buttons.findIndex(
      (button) => button.attributes["data-filter"] === filter
    );
    listeners[filter].call(buttons[selectedIndex]);

    assert.deepEqual(
      cards.map((card) => !card.classList.contains("hidden")),
      expectedVisibility,
      `${filter} visibility`
    );
    assert.deepEqual(
      buttons.map((button) => button.classList.contains("active")),
      buttons.map((_, index) => index === selectedIndex),
      `${filter} active class`
    );
    assert.deepEqual(
      buttons.map((button) => button.attributes["aria-pressed"]),
      buttons.map((_, index) => String(index === selectedIndex)),
      `${filter} pressed state`
    );
  }
});
