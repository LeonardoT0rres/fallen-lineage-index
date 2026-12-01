(function () {
  const state = {
    lang: (() => {
      try {
        const q = new URLSearchParams(location.search).get("lang");
        const l = q || localStorage.getItem("fl_lang");
        return ["en", "pt", "es"].includes(l) ? l : "pt";
      } catch (e) {
        return "pt";
      }
    })(),
    tab: "builder",
    search: "",
    build: {
      level: 60,
      origin: "Exile",
      race: "Sobekan",
      lineage: "Tebtun",
      baseClass: "Warrior",
      superClass: "Knight",
      ultraClass: "Paladin",
      str: 40,
      agi: 20,
      mag: 0,
      spi: 0,
      gear: {
        Weapon: "",
        Quiver: "",
        Head: "",
        Torso: "",
        Feet: "",
        Amulet: "",
        Ring1: "",
        Ring2: ""
      },
      socketedGems: {},
      ultraNodes: {},
      superNodes: {},
      selectedPassives: new Set()
    },
    pity: {
      rolls: 0,
      sinceLeg: 0,
      sinceMythic: 0
    }
  };

  function t(key, vars) {
    let s = (I18N[state.lang] && I18N[state.lang][key]) ?? I18N.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split("{" + k + "}").join(v);
    return s;
  }
  function tx(s) {
    if (!s || state.lang === "en" || typeof DATA_I18N === "undefined") return s;
    const e = DATA_I18N[s];
    return e ? e[state.lang === "pt" ? 0 : 1] || s : s;
  }
  function te(s) {
    return (ENUM_I18N[state.lang] && ENUM_I18N[state.lang][s]) || s;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : state.lang;
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.lang));
    const dict = I18N[state.lang] || I18N.pt;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.placeholder = dict[key];
    });
  }

  function goTo(tab) {
    if (!document.getElementById("tab-" + tab)) return;
    state.tab = tab;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-" + tab));
    document.body.classList.remove("nav-open");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (location.hash !== "#" + tab) history.replaceState(null, "", "#" + tab);
  }

  function renderIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach((el) => {
      if (el.dataset.iconDone) return;
      el.innerHTML = pixelIcon(el.dataset.icon, { size: Number(el.dataset.size) || 24 });
      el.dataset.iconDone = "1";
    });
  }

  function initTabs() {
    document.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => goTo(btn.dataset.tab));
    });
    document.addEventListener("click", (e) => {
      const g = e.target.closest("[data-goto]");
      if (g) {
        e.preventDefault();
        goTo(g.dataset.goto);
      }
    });
    document.addEventListener("click", (e) => {
      const u = e.target.closest("[data-ultra]");
      if (!u) return;
      const input = document.getElementById("globalSearch");
      input.value = u.dataset.ultra;
      state.search = u.dataset.ultra.toLowerCase();
      goTo("classes");
      renderDirectories();
    });
    document.getElementById("burgerBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
    document.getElementById("sidebarBackdrop").addEventListener("click", () => document.body.classList.remove("nav-open"));

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        try {
          localStorage.setItem("fl_lang", btn.dataset.lang);
        } catch (e) {}
        const u = new URL(location.href);
        u.searchParams.set("lang", btn.dataset.lang);
        location.href = u.toString();
      });
    });

    const searchInput = document.getElementById("globalSearch");
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value.toLowerCase().trim();
      if (state.search && (state.tab === "home" || state.tab === "builder")) goTo("items");
      renderDirectories();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  function populateSelect(id, options, selectedVal) {
    const sel = document.getElementById(id);
    sel.innerHTML = "";
    options.forEach((opt) => {
      const o = document.createElement("option");
      o.value = opt.value;
      o.textContent = opt.label;
      if (opt.value === selectedVal) o.selected = true;
      sel.appendChild(o);
    });
  }

  function initBuilderSelectors() {
    populateSelect(
      "buildOrigin",
      FL_DATA.origins.map((o) => ({ value: o.id, label: `${o.name} (${tx(o.bonus)})` })),
      state.build.origin
    );
    populateSelect(
      "buildRace",
      FL_DATA.races.map((r) => ({ value: r.id, label: `${r.name} [${r.rarity}]` })),
      state.build.race
    );
    updateLineageOptions();

    populateSelect(
      "buildBaseClass",
      FL_DATA.baseClasses.map((c) => ({ value: c.id, label: `${c.name} (${te(c.weapon)} / ${c.stat})` })),
      state.build.baseClass
    );
    updateSuperAndUltraOptions();
    renderGearSlots();
  }

  function updateLineageOptions() {
    const raceObj = FL_DATA.races.find((r) => r.id === state.build.race) || FL_DATA.races[0];
    if (!raceObj.lineages.some((l) => l.name === state.build.lineage)) {
      state.build.lineage = raceObj.lineages[0].name;
    }
    populateSelect(
      "buildLineage",
      raceObj.lineages.map((l) => ({ value: l.name, label: `${l.name} (${l.odds}% - ${tx(l.bonus)})` })),
      state.build.lineage
    );
  }

  function updateSuperAndUltraOptions() {
    const baseObj = FL_DATA.baseClasses.find((c) => c.id === state.build.baseClass) || FL_DATA.baseClasses[0];
    if (!baseObj.supers.some((s) => s.id === state.build.superClass)) {
      state.build.superClass = baseObj.supers[0].id;
    }
    populateSelect(
      "buildSuperClass",
      baseObj.supers.map((s) => ({ value: s.id, label: `${s.name} [${s.alignment}]` })),
      state.build.superClass
    );

    const matchingUltras = FL_DATA.ultras.filter(
      (u) => u.base === state.build.baseClass && u.super === state.build.superClass
    );
    if (!matchingUltras.some((u) => u.id === state.build.ultraClass)) {
      state.build.ultraClass = matchingUltras[0] ? matchingUltras[0].id : "";
    }
    populateSelect(
      "buildUltraClass",
      matchingUltras.map((u) => ({ value: u.id, label: `${u.name} [${u.alignment}]` })),
      state.build.ultraClass
    );
  }

  function renderGearSlots() {
    const container = document.getElementById("builderGearSlots");
    const slots = [
      { key: "Weapon", slotType: "Weapon", label: t("slotWeapon") },
      { key: "Quiver", slotType: "Quiver", label: t("slotQuiver") },
      { key: "Head", slotType: "Head", label: t("slotHead") },
      { key: "Torso", slotType: "Torso", label: t("slotTorso") },
      { key: "Feet", slotType: "Feet", label: t("slotFeet") },
      { key: "Amulet", slotType: "Amulet", label: t("slotAmulet") },
      { key: "Ring1", slotType: "Ring", label: t("slotRing1") },
      { key: "Ring2", slotType: "Ring", label: t("slotRing2") }
    ];

    container.innerHTML = "";
    slots.forEach((s) => {
      const wrap = document.createElement("div");
      const equipped = FL_DATA.items.find((it) => it.name === state.build.gear[s.key]);
      wrap.className = "gear-slot-item" + (equipped ? " filled" : "");
      if (equipped) wrap.style.setProperty("--rc", `var(--${equipped.rarity.toLowerCase()})`);
      const ico = document.createElement("div");
      ico.className = "gs-icon";
      ico.innerHTML = pixelIcon(equipped ? ICON_BY_SUBTYPE[equipped.subtype] || ICON_BY_SLOT[s.key] : ICON_BY_SLOT[s.key], { size: 28 });
      const body = document.createElement("div");
      body.className = "gs-body";
      const lbl = document.createElement("span");
      lbl.textContent = s.label;

      const sel = document.createElement("select");
      const noneOpt = document.createElement("option");
      noneOpt.value = "";
      noneOpt.textContent = t("none");
      sel.appendChild(noneOpt);

      FL_DATA.items
        .filter((it) => it.slot === s.slotType)
        .forEach((it) => {
          // Enforce unique ring rule
          if (s.key === "Ring1" && state.build.gear.Ring2 === it.name) return;
          if (s.key === "Ring2" && state.build.gear.Ring1 === it.name) return;

          const opt = document.createElement("option");
          opt.value = it.name;
          opt.textContent = `[${it.rarity[0]}] ${it.name}`;
          if (state.build.gear[s.key] === it.name) opt.selected = true;
          sel.appendChild(opt);
        });

      sel.addEventListener("change", (e) => {
        state.build.gear[s.key] = e.target.value;
        renderGearSlots();
        updateBuilderOutput();
      });

      body.appendChild(lbl);
      body.appendChild(sel);
      wrap.appendChild(ico);
      wrap.appendChild(body);
      container.appendChild(wrap);
    });
  }

  function updateBuilderOutput() {
    const b = state.build;
    const originObj = FL_DATA.origins.find((o) => o.id === b.origin);
    const raceObj = FL_DATA.races.find((r) => r.id === b.race);
    const linObj = raceObj.lineages.find((l) => l.name === b.lineage);
    const baseObj = FL_DATA.baseClasses.find((c) => c.id === b.baseClass);
    const superObj = baseObj.supers.find((s) => s.id === b.superClass);
    const ultraObj = FL_DATA.ultras.find((u) => u.id === b.ultraClass);

    // Base stats calculation
    let rawStr = b.str + (raceObj.stats.str || 0) + (linObj.stats.str || 0);
    let rawAgi = b.agi + (raceObj.stats.agi || 0) + (linObj.stats.agi || 0);
    let rawMag = b.mag + (raceObj.stats.mag || 0) + (linObj.stats.mag || 0);
    let rawSpi = b.spi + (raceObj.stats.spi || 0) + (linObj.stats.spi || 0);

    const finalStr = Math.round(rawStr * (1 + (originObj.stats.strPct || 0)));
    const finalAgi = Math.round(rawAgi * (1 + (originObj.stats.agiPct || 0)));
    const finalMag = Math.round(rawMag * (1 + (originObj.stats.magPct || 0)));
    const finalSpi = Math.round(rawSpi * (1 + (originObj.stats.spiPct || 0)));

    let bonusHp = (raceObj.stats.hp || 0) + (linObj.stats.hp || 0);
    let armor = 0;
    let ward = finalMag * 0.3;
    let startShield = finalMag * 1.0;
    let critRate = 5 + finalAgi * 0.1;
    let critDmg = 150;
    let enChance = 5 + finalSpi * 0.25;
    let maxEn = 5 + Math.floor(finalSpi / 20) + (originObj.stats.maxEn || 0);
    let statusPower = finalSpi * 1.0;
    let tenacity = 0;
    let block = 0;
    let dodge = 0;

    const activeGearEffects = [];
    Object.values(b.gear).forEach((itemName) => {
      if (!itemName) return;
      const item = FL_DATA.items.find((i) => i.name === itemName);
      if (!item) return;
      if (item.stats.hp) bonusHp += item.stats.hp;
      if (item.stats.armor) armor += item.stats.armor;
      if (item.stats.ward) ward += item.stats.ward;
      if (item.stats.critRate) critRate += item.stats.critRate;
      if (item.stats.critDmg) critDmg += item.stats.critDmg;
      if (item.stats.enChance) enChance += item.stats.enChance;
      if (item.stats.maxEn) maxEn += item.stats.maxEn;
      if (item.stats.statusPower) statusPower += item.stats.statusPower;
      if (item.stats.tenacity) tenacity += item.stats.tenacity;
      if (item.stats.block) block += item.stats.block;
      if (item.stats.dodge) dodge += item.stats.dodge;
      activeGearEffects.push(`<strong>${item.name}:</strong> ${item.lines.slice(-2).map(tx).join(" | ")}`);
    });

    const maxHp = Math.round(50 + b.level * 12 + finalStr * 3 + bonusHp);
    const physRed = Math.min(75, (armor / (armor + 100)) * 100).toFixed(1);
    const magRed = Math.min(75, (ward / (ward + 100)) * 100).toFixed(1);
    const cappedBlock = Math.min(75, Math.max(0, block));
    const cappedDodge = Math.min(60, Math.max(0, dodge));
    const cappedTenacity = Math.min(75, Math.max(0, tenacity));

    const totalPts = b.str + b.agi + b.mag + b.spi;
    document.getElementById("statPointsCounter").textContent = `${totalPts} / 128`;

    const kpis = [
      { icon: "heart", label: t("kHp"), val: maxHp, sub: `STR: ${finalStr}` },
      { icon: "armor", label: t("kArmor"), val: `${armor.toFixed(1)} (${physRed}%)`, sub: t("kCap", { n: "75%" }) },
      { icon: "gem", label: t("kWard"), val: `${ward.toFixed(1)} (${magRed}%)`, sub: t("kStartShield", { n: Math.round(startShield) }) },
      { icon: "sword", label: t("kCrit"), val: `${critRate.toFixed(1)}% / ${critDmg.toFixed(0)}%`, sub: `AGI: ${finalAgi}` },
      { icon: "bolt", label: t("kEnergy"), val: `${maxEn} / ${enChance.toFixed(1)}%`, sub: `SPI: ${finalSpi}` },
      { icon: "potion", label: t("kStatus"), val: `+${statusPower.toFixed(0)}%`, sub: `MAG: ${finalMag}` },
      { icon: "shield", label: t("kBlock"), val: `${cappedBlock.toFixed(1)}% / ${cappedDodge.toFixed(1)}%`, sub: t("kCaps") },
      { icon: "crown", label: t("kTen"), val: `${cappedTenacity.toFixed(1)}% / ${baseObj.threat}`, sub: t("kCapTen") }
    ];

    const kpiGrid = document.getElementById("computedStatsGrid");
    kpiGrid.innerHTML = kpis
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-ico">${pixelIcon(k.icon, { size: 20 })}</div>
        <div>
          <div class="kpi-label">${k.label}</div>
          <div class="kpi-val">${k.val}</div>
          <div class="kpi-sub">${k.sub}</div>
        </div>
      </div>`
      )
      .join("");

    const synBox = document.getElementById("activeSynergiesBox");
    synBox.innerHTML = `
      <div><strong>${t("synRace")} (${raceObj.name}):</strong> ${tx(raceObj.ability)}</div>
      <div><strong>${t("synLineage")} (${linObj.name}):</strong> ${tx(linObj.effect)}</div>
      ${ultraObj ? `<div><strong>${t("synUltra")} (${ultraObj.name}):</strong> ${tx(ultraObj.passive)}</div>` : ""}
      ${activeGearEffects.length ? `<div style="margin-top:6px;">${activeGearEffects.join("<br/>")}</div>` : ""}
    `;

    renderBuilderSkills(baseObj, superObj, ultraObj);
    renderBuilderSuperTree(superObj);
    renderBuilderUltraTree(ultraObj);
  }

  function renderBuilderSkills(baseObj, superObj, ultraObj) {
    const container = document.getElementById("builderSkillsList");
    const allSkills = [
      ...baseObj.skills.map((s) => ({ ...s, tier: "Base" })),
      ...superObj.skills.map((s) => ({ ...s, tier: "Super" })),
      ...(ultraObj ? ultraObj.skills.map((s) => ({ ...s, tier: s.isUltra ? "ULTRA" : "Ultra" })) : [])
    ];

    container.innerHTML = "";
    allSkills.forEach((sk) => {
      const card = document.createElement("div");
      card.className = "skill-card" + (sk.isUltra ? " ultra" : "");

      const chosenGems = state.build.socketedGems[sk.name] || ["", "", ""];
      let enCost = sk.en;
      let cdVal = sk.cd;
      let powerMult = 1.0;

      chosenGems.forEach((gName) => {
        const g = FL_DATA.gems.find((x) => x.name === gName);
        if (g) {
          enCost += g.enMod;
          cdVal += g.cdMod;
          powerMult *= g.power;
        }
      });

      const validGems = FL_DATA.gems.filter((g) => {
        if (sk.isUltra) return g.category === "Ultra" || g.category === "Scaling";
        if (g.category === "Ultra") return false;
        if (g.needs.length && !g.needs.every((tag) => sk.tags.includes(tag))) return false;
        if (g.forbids.some((tag) => sk.tags.includes(tag))) return false;
        return true;
      });

      card.innerHTML = `
        <div class="skill-top">
          <div class="skill-name">
            <div class="skill-ico">${pixelIcon(sk.isUltra ? "crown" : sk.tier === "Super" ? "star" : ICON_BY_CLASS[baseObj.id] || "sword", { size: 24 })}</div>
            <div><span class="skill-title">${sk.name}</span><span class="skill-lv">Lv ${sk.lv}</span></div>
          </div>
          <div class="skill-meta">
            <span class="tag ${sk.isUltra ? "mythic" : sk.tier === "Super" ? "epic" : ""}">${te(sk.tier)}</span>
            <span class="tag gold">⚡ ${Math.max(0, enCost)}</span>
            <span class="tag">CD: ${Math.max(0, cdVal)}t</span>
            <span class="tag">${t("power")}: ${Math.round(powerMult * 100)}%</span>
            ${sk.tags.map((g) => `<span class="tag">${te(g)}</span>`).join("")}
          </div>
        </div>
        <p style="font-size:0.83rem; color:var(--muted);">${tx(sk.desc)}</p>
        <div class="gem-sockets-row" data-skill="${sk.name}"></div>
      `;

      const socketRow = card.querySelector(".gem-sockets-row");
      const maxSockets = sk.isUltra ? 1 : 3;
      for (let i = 0; i < maxSockets; i++) {
        const sel = document.createElement("select");
        const empty = document.createElement("option");
        empty.value = "";
        empty.textContent = t("socketEmpty", { n: i + 1 });
        sel.appendChild(empty);

        validGems.forEach((g) => {
          const opt = document.createElement("option");
          opt.value = g.name;
          opt.textContent = `${g.name} [${te(g.category)}]`;
          if (chosenGems[i] === g.name) opt.selected = true;
          sel.appendChild(opt);
        });

        sel.addEventListener("change", (e) => {
          if (!state.build.socketedGems[sk.name]) state.build.socketedGems[sk.name] = ["", "", ""];
          state.build.socketedGems[sk.name][i] = e.target.value;
          updateBuilderOutput();
        });
        socketRow.appendChild(sel);
      }

      container.appendChild(card);
    });
  }

  function renderBuilderUltraTree(ultraObj) {
    const container = document.getElementById("builderUltraTree");
    if (!ultraObj) {
      container.innerHTML = "";
      return;
    }
    container.innerHTML = "";
    ultraObj.branches.forEach((branch) => {
      const col = document.createElement("div");
      col.className = "tree-branch";
      col.innerHTML = `<h4>${pixelIcon("crown", { size: 18 })}${branch.name}</h4>`;

      branch.nodes.forEach((node) => {
        const key = `${ultraObj.id}:${node.name}`;
        const isSel = !!state.build.ultraNodes[key];
        const nDiv = document.createElement("div");
        nDiv.className = "tree-node" + (isSel ? " selected" : "");
        nDiv.innerHTML = `
          <div class="tree-node-title">
            <span>${node.name}</span>
            <span class="tag">${te(node.type)}</span>
          </div>
          <div class="tree-node-desc">${tx(node.desc)}</div>
        `;
        nDiv.addEventListener("click", () => {
          state.build.ultraNodes[key] = !state.build.ultraNodes[key];
          renderBuilderUltraTree(ultraObj);
        });
        col.appendChild(nDiv);
      });
      container.appendChild(col);
    });
  }

  function superTreeHtml(superId, pickable) {
    const tree = SUPER_INFO.trees[superId];
    if (!tree) {
      return `<div class="st-missing">${pixelIcon("star", { size: 14 })} ${t("treeMissing")}</div>`;
    }
    const grid = `
      <div class="st-grid">
        ${tree.paths.map((p, i) => `<div class="st-head">${p.startsWith("Caminho") ? t("path", { n: i + 1 }) : p}</div>`).join("")}
        ${tree.rows
          .map(([type, nodes]) =>
            nodes
              .map(([name, desc], col) => {
                const key = `${superId}:${tree.paths[col]}:${name}:${type}`;
                const sel = pickable && state.build.superNodes[key];
                return `<div class="st-node t-${type.toLowerCase()} ${pickable ? "pickable" : ""} ${sel ? "selected" : ""}" ${pickable ? `data-snode="${encodeURIComponent(key)}"` : ""}>
                  <b><span>${name === "(nome desconhecido)" ? t("unknownName") : name === "Notable" || name === "Capstone" ? te(name) : name}</span><span class="st-type">${te(type)}</span></b>${tx(desc)}</div>`;
              })
              .join("")
          )
          .join("")}
      </div>`;
    const src = `<div class="sc-src ${tree.current ? "current" : ""}">${t("source")}: ${t(tree.sourceKey)}${tree.current ? "" : t("mayChanged")}</div>`;
    if (pickable) return src + grid;
    return `<details class="sc-tree"><summary>${pixelIcon("star", { size: 16 })} ${t("treeTitle")}</summary>${src}${grid}</details>`;
  }

  function renderBuilderSuperTree(superObj) {
    const box = document.getElementById("builderSuperTree");
    const used = Object.keys(state.build.superNodes).filter((k) => k.startsWith(superObj.id + ":") && state.build.superNodes[k]).length;
    document.getElementById("superPointsBadge").textContent = `${used} / 6`;
    box.innerHTML = superTreeHtml(superObj.id, true);
    box.querySelectorAll("[data-snode]").forEach((el) => {
      el.addEventListener("click", () => {
        const key = decodeURIComponent(el.dataset.snode);
        if (state.build.superNodes[key]) delete state.build.superNodes[key];
        else if (used < 6) state.build.superNodes[key] = true;
        renderBuilderSuperTree(superObj);
      });
    });
  }

  function itemCard({ cls, icon, title, sub, tag, body, extra }) {
    return `
      <div class="item-card ${cls || ""}" ${extra || ""}>
        <div class="ic-head">
          <div class="ic-icon">${icon}</div>
          <div class="ic-titles">
            <h3>${title}</h3>
            ${sub ? `<div class="ic-sub">${sub}</div>` : ""}
          </div>
          ${tag || ""}
        </div>
        ${body || ""}
      </div>`;
  }

  function setCount(id, shown, total) {
    const el = document.getElementById(id);
    if (el) el.textContent = shown === total ? t("results", { n: total }) : t("showing", { a: shown, b: total });
  }

  function renderDirectories() {
    const q = state.search;
    const match = (o) => !q || JSON.stringify(o).toLowerCase().includes(q);

    // 1. Classes & Ultras
    const baseFilter = document.getElementById("filterBaseClass").value;
    const alignFilter = document.getElementById("filterAlignment").value;
    const ultras = FL_DATA.ultras
      .filter((u) => baseFilter === "ALL" || u.base === baseFilter)
      .filter((u) => alignFilter === "ALL" || u.alignment === alignFilter)
      .filter(match);
    setCount("countClasses", ultras.length, FL_DATA.ultras.length);
    document.getElementById("classesDirectory").innerHTML = ultras
      .map((u) =>
        itemCard({
          cls: "a-" + u.alignment.toLowerCase(),
          icon: pixelIcon(ICON_BY_CLASS[u.base] || "crown", { size: 36 }),
          title: u.name,
          sub: `<b>${u.base}</b> → <b>${u.super}</b> · ${u.stat}`,
          tag: `<span class="tag ${u.alignment.toLowerCase()}">${u.alignment}</span>`,
          body: `
            <p class="card-text"><strong>${t("passive")}:</strong> ${tx(u.passive)}</p>
            <ul class="item-lines">
              ${u.skills.map((s) => `<li><strong>${s.name}</strong> <span class="tag gold">⚡ ${s.en}</span> ${tx(s.desc)}</li>`).join("")}
            </ul>`
        })
      )
      .join("");

    // 1b. Super Classes
    const sBase = document.getElementById("filterSuperBase").value;
    const sAlign = document.getElementById("filterSuperAlign").value;
    const allSupers = FL_DATA.baseClasses.flatMap((b) => b.supers.map((s) => ({ ...s, base: b })));
    const supers = allSupers
      .filter((s) => sBase === "ALL" || s.base.id === sBase)
      .filter((s) => sAlign === "ALL" || s.alignment === sAlign)
      .filter((s) => !q || JSON.stringify({ ...s, base: s.base.id, tree: SUPER_INFO.trees[s.id] }).toLowerCase().includes(q));
    setCount("countSupers", supers.length, allSupers.length);
    document.getElementById("superRules").innerHTML = [1, 2, 3, 4, 5, 6, 7].map((n) => `<li>${t("superRule" + n)}</li>`).join("");
    document.getElementById("supersDirectory").innerHTML = supers
      .map((s) => {
        const ultras = FL_DATA.ultras.filter((u) => u.super === s.id);
        const order = { Lawful: 0, Neutral: 1, Chaotic: 2 };
        ultras.sort((a, b) => order[a.alignment] - order[b.alignment]);
        return itemCard({
          cls: "a-" + s.alignment.toLowerCase(),
          icon: pixelIcon(ICON_BY_CLASS[s.base.id] || "shield", { size: 36 }),
          title: s.name,
          sub: `${t("superOf", { c: s.base.name })} · ${te(s.base.weapon)} · ${s.base.stat}`,
          tag: `<span class="tag ${s.alignment.toLowerCase()}">${s.alignment}</span>`,
          body: `
            <p class="card-text"><strong>${t("role")}:</strong> ${tx(s.role)}</p>
            <div class="sc-meta">${s.paths.map((p) => `<span class="tag gold">${p}</span>`).join("")}</div>
            <div class="sc-block-title">${t("skills")}</div>
            ${s.skills
              .map(
                (k) => `<div class="sc-skill"><div class="sc-skill-top"><strong>${k.name}</strong>
                  <span class="sc-meta"><span class="tag">Lv ${k.lv}</span><span class="tag gold">⚡ ${k.en}</span><span class="tag">CD ${k.cd}t</span><span class="tag">${te(k.target)}</span></span></div>${tx(k.desc)}</div>`
              )
              .join("")}
            <div class="sc-block-title">${t("ultrasLv40")}</div>
            <div class="sc-ultras">${ultras
              .map((u) => `<button class="sc-ultra ${u.alignment.toLowerCase()}" data-ultra="${u.id}"><small>${u.alignment}</small>${u.name}</button>`)
              .join("")}</div>
            ${superTreeHtml(s.id, false)}`
        });
      })
      .join("");

    // 2. Items
    const slotFilter = document.getElementById("filterItemSlot").value;
    const rarityFilter = document.getElementById("filterItemRarity").value;
    const classFilter = document.getElementById("filterItemClass").value;
    const rarityOrder = { Mythic: 0, Legendary: 1, Epic: 2 };
    const items = FL_DATA.items
      .filter((it) => slotFilter === "ALL" || it.slot === slotFilter)
      .filter((it) => rarityFilter === "ALL" || it.rarity === rarityFilter)
      .filter((it) => classFilter === "ALL" || it.reqClass === classFilter)
      .filter(match)
      .sort((a, b) => (rarityOrder[a.rarity] ?? 9) - (rarityOrder[b.rarity] ?? 9) || b.lv - a.lv);
    setCount("countItems", items.length, FL_DATA.items.length);
    document.getElementById("itemsDirectory").innerHTML = items
      .map((it) =>
        itemCard({
          cls: "r-" + it.rarity.toLowerCase(),
          icon: pixelIcon(ICON_BY_SUBTYPE[it.subtype] || "sword", { size: 36 }),
          title: it.name,
          sub: `${te(it.subtype)} · Lv <b>${it.lv}</b> · ${it.reqClass === "Any" ? te("Any") : it.reqClass}`,
          tag: `<span class="tag ${it.rarity.toLowerCase()}">${it.rarity}</span>`,
          body: `<ul class="item-lines">${it.lines.map((l) => `<li>${tx(l)}</li>`).join("")}</ul>`
        })
      )
      .join("");

    // 3. Passives
    const areaFilter = document.getElementById("filterPassiveArea").value;
    const typeFilter = document.getElementById("filterPassiveType").value;
    const passivesDiv = document.getElementById("passivesDirectory");
    passivesDiv.innerHTML = "";
    FL_DATA.passives
      .filter((p) => areaFilter === "ALL" || p.area === areaFilter)
      .filter((p) => typeFilter === "ALL" || p.type === typeFilter)
      .filter(match)
      .forEach((p) => {
        const isSelected = state.build.selectedPassives.has(p.name);
        const color = AREA_COLOR[p.area] || "#f0b43c";
        const wrap = document.createElement("div");
        wrap.innerHTML = itemCard({
          cls: `passive-card ${p.type === "Keystone" ? "keystone r-legendary" : ""} ${isSelected ? "selected" : ""}`,
          icon: pixelIcon(p.type === "Keystone" ? "star" : p.type === "Notable" ? "gem" : "ring", {
            size: p.type === "Small" ? 26 : 36,
            pal: p.type === "Keystone" ? {} : p.type === "Notable" ? { b: color } : { g: color, b: color }
          }),
          title: p.name,
          sub: `<span style="color:${color}">●</span> ${p.area}`,
          tag: `<span class="tag ${p.type === "Keystone" ? "legendary" : p.type === "Notable" ? "epic" : ""}">${te(p.type)}</span>`,
          body: `<p class="card-text">${tx(p.effect)}</p>`
        }).trim();
        const card = wrap.firstChild;
        card.style.setProperty("--rc", color);
        card.addEventListener("click", () => {
          if (state.build.selectedPassives.has(p.name)) {
            state.build.selectedPassives.delete(p.name);
          } else if (state.build.selectedPassives.size < 60) {
            state.build.selectedPassives.add(p.name);
          }
          document.getElementById("passivePointsBadge").textContent =
            t("nodesSelected", { n: state.build.selectedPassives.size });
          renderDirectories();
        });
        passivesDiv.appendChild(card);
      });

    // 4. Origins & Races
    document.getElementById("originsDirectory").innerHTML = FL_DATA.origins
      .filter(match)
      .map((o) =>
        itemCard({
          cls: "r-legendary",
          icon: pixelIcon("flag", { size: 36 }),
          title: o.name,
          sub: t("origin"),
          body: `<p class="card-text">${tx(o.bonus)}</p>`
        })
      )
      .join("");

    document.getElementById("racesDirectory").innerHTML = FL_DATA.races
      .filter(match)
      .map((r) =>
        itemCard({
          cls: "r-" + r.rarity.toLowerCase(),
          icon: pixelIcon("skull", { size: 36 }),
          title: r.name,
          sub: `${t("chance")} <b>${r.odds}%</b> · ${tx(r.statsText)}`,
          tag: `<span class="tag ${r.rarity.toLowerCase()}">${r.rarity}</span>`,
          body: `
            <p class="card-text">${tx(r.ability)}</p>
            <ul class="item-lines">
              ${r.lineages.map((l) => `<li><strong>${l.name}</strong> <span class="tag">${l.odds}%</span> <span class="tag gold">${tx(l.bonus)}</span> ${tx(l.effect)}</li>`).join("")}
            </ul>`
        })
      )
      .join("");

    // 5. Gems
    const gemCat = document.getElementById("filterGemCategory").value;
    const gems = FL_DATA.gems.filter((g) => gemCat === "ALL" || g.category === gemCat).filter(match);
    setCount("countGems", gems.length, FL_DATA.gems.length);
    document.getElementById("gemsDirectory").innerHTML = gems
      .map((g) => {
        const c = GEM_COLOR[g.category] || "#b06cf0";
        return itemCard({
          cls: g.category === "Ultra" ? "r-mythic" : "",
          extra: `style="--rc:${c}"`,
          icon: pixelIcon("gem", { size: 36, pal: { b: c } }),
          title: g.name,
          sub: `<span style="color:${c}">●</span> ${te(g.category)}`,
          body: `
            <p class="card-text">${tx(g.desc)}</p>
            <div class="skill-meta">
              <span class="tag">${t("needs")}: ${g.needs.length ? g.needs.map(te).join(", ") : t("any")}</span>
              <span class="tag">${t("forbids")}: ${g.forbids.length ? g.forbids.map(te).join(", ") : t("noneShort")}</span>
            </div>`
        });
      })
      .join("");

    // 6. Mechanics & Patch
    document.getElementById("mechanicsDirectory").innerHTML = `
      <h2 class="section-title">${pixelIcon("flame", { size: 22 })} ${t("secReactions")}</h2>
      <div class="cards-grid mb-16">
        ${FL_DATA.mechanics.reactions
          .filter(match)
          .map((r) =>
            itemCard({
              cls: "r-legendary",
              icon: pixelIcon("flame", { size: 36 }),
              title: r.name,
              sub: tx(r.trigger),
              body: `<p class="card-text">${tx(r.effect)}</p>`
            })
          )
          .join("")}
      </div>

      <h2 class="section-title">${pixelIcon("potion", { size: 22 })} ${t("secStatuses")}</h2>
      <div class="cards-grid mb-16">
        ${FL_DATA.mechanics.statuses
          .filter(match)
          .map((s) => {
            const c = STATUS_COLOR[s.category] || "#5fd068";
            return itemCard({
              extra: `style="--rc:${c}"`,
              icon: pixelIcon("potion", { size: 36, pal: { v: c } }),
              title: s.name,
              sub: `<span style="color:${c}">●</span> ${te(s.category)}`,
              body: `<p class="card-text">${tx(s.desc)}</p>`
            });
          })
          .join("")}
      </div>

      <h2 class="section-title">${pixelIcon("star", { size: 22 })} ${t("secPatch")}</h2>
      <div class="panel-card r-legendary" style="--rc:var(--legendary)">
        <ul class="item-lines">
          ${FL_DATA.mechanics.patchNotes.map((p) => `<li>${tx(p)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  /* Transforma <select> de filtro em linha de chips (o select continua sendo a fonte do valor) */
  const CHIP_ICON = {
    filterItemSlot: (v) => ({ Weapon: "sword", Quiver: "quiver", Head: "helm", Torso: "armor", Feet: "boots", Amulet: "amulet", Ring: "ring" }[v]),
    filterBaseClass: (v) => ICON_BY_CLASS[v],
    filterSuperBase: (v) => ICON_BY_CLASS[v],
    filterItemClass: (v) => ICON_BY_CLASS[v],
    filterGemCategory: (v) => (v === "ALL" ? null : "gem"),
    filterPassiveType: (v) => ({ Keystone: "star", Notable: "gem", Small: "ring" }[v])
  };
  const CHIP_PAL = {
    filterGemCategory: (v) => ({ b: GEM_COLOR[v] }),
    filterPassiveArea: (v) => ({ g: AREA_COLOR[v], b: AREA_COLOR[v] })
  };

  function chipify(id) {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.classList.add("chipified");
    const row = document.createElement("div");
    row.className = "chips";
    Array.from(sel.options).forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      const v = opt.value;
      const low = v.toLowerCase();
      b.className = "chip" + (["mythic", "legendary", "epic", "lawful", "neutral", "chaotic"].includes(low) ? " c-" + low : "");
      if (v === sel.value) b.classList.add("active");
      let iconName = CHIP_ICON[id] ? CHIP_ICON[id](v) : null;
      if (id === "filterPassiveArea" && v !== "ALL") iconName = "ring";
      const pal = CHIP_PAL[id] && v !== "ALL" ? CHIP_PAL[id](v) : {};
      b.innerHTML = (iconName ? pixelIcon(iconName, { size: 14, pal }) : "") + `<span>${v === "ALL" ? t("all") : ["filterBaseClass", "filterSuperBase", "filterItemClass", "filterPassiveArea"].includes(id) && v !== "Any" ? opt.textContent : te(opt.textContent)}</span>`;
      b.addEventListener("click", () => {
        sel.value = v;
        row.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        b.classList.add("active");
        sel.dispatchEvent(new Event("change"));
      });
      row.appendChild(b);
    });
    sel.insertAdjacentElement("afterend", row);
  }

  function renderHome() {
    const counts = {
      ultras: FL_DATA.ultras.length,
      items: FL_DATA.items.length,
      passives: FL_DATA.passives.length,
      races: FL_DATA.races.length,
      gems: FL_DATA.gems.length,
      supers: FL_DATA.baseClasses.reduce((n, b) => n + b.supers.length, 0),
      lineages: FL_DATA.races.reduce((n, r) => n + r.lineages.length, 0)
    };
    document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = counts[el.dataset.count] ?? ""));

    document.getElementById("heroStats").innerHTML = [
      [counts.supers, t("statSupers")],
      [counts.ultras, t("statUltras")],
      [counts.items, t("statItems")],
      [counts.passives, t("statPassives")],
      [counts.lineages, t("statLineages")]
    ]
      .map(([n, l]) => `<div><div class="hs-num">${n}</div><div class="hs-lbl">${l}</div></div>`)
      .join("");

    // Arte orbital do hero: itens em volta da moeda
    const orbit = [
      ["sword", "legendary"], ["staff", "epic"], ["amulet", "mythic"], ["bow", "legendary"],
      ["helm", "epic"], ["gem", "mythic"], ["lute", "legendary"], ["ring", "epic"]
    ];
    const R = window.innerWidth < 960 ? 120 : 165;
    document.getElementById("heroArt").innerHTML =
      `<div class="orbit o1"></div><div class="orbit o2"></div>
       <div class="hero-coin">${pixelIcon("crown", { size: 84 })}</div>` +
      orbit
        .map(([ic, r], i) => {
          const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(a) * R, y = Math.sin(a) * R;
          return `<div class="orbit-item r-${r}" style="animation-delay:${i * 0.35}s;left:calc(50% - 26px + ${x.toFixed(1)}px);top:calc(50% - 26px + ${y.toFixed(1)}px)">${pixelIcon(ic, { size: 32 })}</div>`;
        })
        .join("");

    const cards = [
      { tab: "builder", icon: "hammer", title: t("tabBuilder"), count: "", desc: t("cBuilder") },
      { tab: "classes", icon: "crown", title: t("tabClasses"), count: counts.ultras, desc: t("cClasses") },
      { tab: "supers", icon: "shield", title: t("tabSupers"), count: counts.supers, desc: t("cSupers") },
      { tab: "items", icon: "sword", title: t("tabItems"), count: counts.items, desc: t("cItems") },
      { tab: "passives", icon: "star", title: t("tabPassives"), count: counts.passives, desc: t("cPassives") },
      { tab: "races", icon: "skull", title: t("tRacesShort"), count: counts.races, desc: t("cRaces") },
      { tab: "gems", icon: "gem", title: t("tabGems"), count: counts.gems, desc: t("cGems") },
      { tab: "mechanics", icon: "flame", title: t("tMechShort"), count: "", desc: t("cMech") }
    ];
    document.getElementById("homeCards").innerHTML = cards
      .map(
        (c) => `
        <button class="wiki-card" data-goto="${c.tab}">
          <div class="wc-top">
            <div class="wc-icon">${pixelIcon(c.icon, { size: 30 })}</div>
            <div class="wc-title">${c.title}</div>
            ${c.count !== "" ? `<span class="wc-count">${c.count}</span>` : ""}
          </div>
          <div class="wc-desc">${c.desc}</div>
          <div class="wc-foot"><span class="wc-live">${t("live")}</span><span class="wc-arrow">→</span></div>
        </button>`
      )
      .join("");
  }

  function initFilters() {
    const baseSel = document.getElementById("filterBaseClass");
    FL_DATA.baseClasses.forEach((c) => {
      const o = document.createElement("option");
      o.value = c.id;
      o.textContent = c.name;
      baseSel.appendChild(o);
    });

    const slots = [...new Set(FL_DATA.items.map((i) => i.slot))];
    const slotSel = document.getElementById("filterItemSlot");
    slots.forEach((s) => {
      const o = document.createElement("option");
      o.value = s;
      o.textContent = s;
      slotSel.appendChild(o);
    });

    const reqClasses = [...new Set(FL_DATA.items.map((i) => i.reqClass))];
    const classSel = document.getElementById("filterItemClass");
    reqClasses.forEach((c) => {
      const o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      classSel.appendChild(o);
    });

    const areas = [...new Set(FL_DATA.passives.map((p) => p.area))].sort();
    const areaSel = document.getElementById("filterPassiveArea");
    areas.forEach((a) => {
      const o = document.createElement("option");
      o.value = a;
      o.textContent = a;
      areaSel.appendChild(o);
    });

    const superBaseSel = document.getElementById("filterSuperBase");
    FL_DATA.baseClasses.forEach((c) => {
      const o = document.createElement("option");
      o.value = c.id;
      o.textContent = c.name;
      superBaseSel.appendChild(o);
    });
    ["filterBaseClass", "filterAlignment", "filterSuperBase", "filterSuperAlign", "filterItemSlot", "filterItemRarity", "filterItemClass", "filterPassiveArea", "filterPassiveType", "filterGemCategory"].forEach(
      (id) => document.getElementById(id).addEventListener("change", renderDirectories)
    );
    ["filterBaseClass", "filterAlignment", "filterSuperBase", "filterSuperAlign", "filterItemSlot", "filterItemRarity", "filterItemClass", "filterPassiveArea", "filterPassiveType", "filterGemCategory"].forEach(chipify);
  }

  function rollSingle() {
    state.pity.rolls += 1;
    state.pity.sinceLeg += 1;
    state.pity.sinceMythic += 1;

    let chosenRace = null;
    if (state.pity.sinceMythic >= 175) {
      const mythics = FL_DATA.races.filter((r) => r.rarity === "Mythic");
      chosenRace = mythics[Math.floor(Math.random() * mythics.length)];
    } else if (state.pity.sinceLeg >= 25) {
      const legPlus = FL_DATA.races.filter((r) => r.rarity === "Legendary" || r.rarity === "Mythic");
      chosenRace = legPlus[Math.floor(Math.random() * legPlus.length)];
    } else {
      const roll = Math.random() * 100;
      let acc = 0;
      for (const r of FL_DATA.races) {
        acc += r.odds;
        if (roll <= acc) {
          chosenRace = r;
          break;
        }
      }
      if (!chosenRace) chosenRace = FL_DATA.races[0];
    }

    if (chosenRace.rarity === "Mythic") {
      state.pity.sinceMythic = 0;
      state.pity.sinceLeg = 0;
    } else if (chosenRace.rarity === "Legendary") {
      state.pity.sinceLeg = 0;
    }

    const lRoll = Math.random() * 100;
    let lAcc = 0;
    let chosenLin = chosenRace.lineages[0];
    for (const l of chosenRace.lineages) {
      lAcc += l.odds;
      if (lRoll <= lAcc) {
        chosenLin = l;
        break;
      }
    }

    return `${chosenRace.name} [${chosenRace.rarity}] — ${t("lineageLbl")}: ${chosenLin.name} (${chosenLin.odds}%)`;
  }

  function initEvents() {
    document.getElementById("buildLevel").addEventListener("input", (e) => {
      state.build.level = Math.min(60, Math.max(1, Number(e.target.value) || 1));
      updateBuilderOutput();
    });
    document.getElementById("buildOrigin").addEventListener("change", (e) => {
      state.build.origin = e.target.value;
      updateBuilderOutput();
    });
    document.getElementById("buildRace").addEventListener("change", (e) => {
      state.build.race = e.target.value;
      updateLineageOptions();
      updateBuilderOutput();
    });
    document.getElementById("buildLineage").addEventListener("change", (e) => {
      state.build.lineage = e.target.value;
      updateBuilderOutput();
    });
    document.getElementById("buildBaseClass").addEventListener("change", (e) => {
      state.build.baseClass = e.target.value;
      updateSuperAndUltraOptions();
      updateBuilderOutput();
    });
    document.getElementById("buildSuperClass").addEventListener("change", (e) => {
      state.build.superClass = e.target.value;
      updateSuperAndUltraOptions();
      updateBuilderOutput();
    });
    document.getElementById("buildUltraClass").addEventListener("change", (e) => {
      state.build.ultraClass = e.target.value;
      updateBuilderOutput();
    });

    ["statStr", "statAgi", "statMag", "statSpi"].forEach((id) => {
      document.getElementById(id).addEventListener("input", (e) => {
        const key = id.replace("stat", "").toLowerCase();
        state.build[key] = Math.max(0, Number(e.target.value) || 0);
        updateBuilderOutput();
      });
    });

    document.getElementById("resetBuildBtn").addEventListener("click", () => {
      state.build.gear = { Weapon: "", Quiver: "", Head: "", Torso: "", Feet: "", Amulet: "", Ring1: "", Ring2: "" };
      state.build.socketedGems = {};
      state.build.ultraNodes = {};
      state.build.superNodes = {};
      renderGearSlots();
      updateBuilderOutput();
    });

    document.getElementById("copyBuildCodeBtn").addEventListener("click", () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(state.build))));
      navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById("copyBuildCodeBtn");
        const old = btn.textContent;
        btn.textContent = t("copied");
        setTimeout(() => (btn.textContent = old), 1500);
      });
    });

    document.getElementById("rollOnceBtn").addEventListener("click", () => {
      const res = rollSingle();
      document.getElementById("rerollOutput").innerHTML =
        `<strong>Roll #${state.pity.rolls}:</strong> ${res}<br/><small>Pity Legendary: ${state.pity.sinceLeg}/25 | Pity Mythic: ${state.pity.sinceMythic}/175</small>`;
    });

    document.getElementById("rollTenBtn").addEventListener("click", () => {
      const list = [];
      for (let i = 0; i < 10; i++) list.push(`#${state.pity.rolls + 1}: ${rollSingle()}`);
      document.getElementById("rerollOutput").innerHTML =
        `${list.join("<br/>")}<br/><small>Pity Legendary: ${state.pity.sinceLeg}/25 | Pity Mythic: ${state.pity.sinceMythic}/175</small>`;
    });

    document.getElementById("resetRerollBtn").addEventListener("click", () => {
      state.pity = { rolls: 0, sinceLeg: 0, sinceMythic: 0 };
      document.getElementById("rerollOutput").textContent = t("pityReset");
    });
  }

  initTabs();
  initBuilderSelectors();
  initFilters();
  initEvents();
  applyI18n();
  document.getElementById("passivePointsBadge").textContent = t("nodesSelected", { n: 0 });
  renderHome();
  renderIcons();
  updateBuilderOutput();
  renderDirectories();
  const startTab = location.hash.slice(1);
  if (startTab && startTab !== "home") goTo(startTab);
})();
