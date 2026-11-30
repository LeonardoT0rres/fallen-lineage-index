(function () {
  const state = {
    lang: "pt",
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
      selectedPassives: new Set()
    },
    pity: {
      rolls: 0,
      sinceLeg: 0,
      sinceMythic: 0
    }
  };

  function applyI18n() {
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

  function initTabs() {
    document.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        state.tab = btn.dataset.tab;
        document.getElementById("tab-" + state.tab).classList.add("active");
      });
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.lang = btn.dataset.lang;
        applyI18n();
      });
    });

    const searchInput = document.getElementById("globalSearch");
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value.toLowerCase().trim();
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
      FL_DATA.origins.map((o) => ({ value: o.id, label: `${o.name} (${o.bonus})` })),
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
      FL_DATA.baseClasses.map((c) => ({ value: c.id, label: `${c.name} (${c.weapon} / ${c.stat})` })),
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
      raceObj.lineages.map((l) => ({ value: l.name, label: `${l.name} (${l.odds}% - ${l.bonus})` })),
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
      { key: "Weapon", slotType: "Weapon", label: "Arma Principal" },
      { key: "Quiver", slotType: "Quiver", label: "Aljava (Quiver)" },
      { key: "Head", slotType: "Head", label: "Elmo / Cabeça" },
      { key: "Torso", slotType: "Torso", label: "Armadura / Torso" },
      { key: "Feet", slotType: "Feet", label: "Botas / Pés" },
      { key: "Amulet", slotType: "Amulet", label: "Amuleto" },
      { key: "Ring1", slotType: "Ring", label: "Anel 1" },
      { key: "Ring2", slotType: "Ring", label: "Anel 2 (Único)" }
    ];

    container.innerHTML = "";
    slots.forEach((s) => {
      const wrap = document.createElement("div");
      wrap.className = "gear-slot-item";
      const lbl = document.createElement("span");
      lbl.textContent = s.label;

      const sel = document.createElement("select");
      const noneOpt = document.createElement("option");
      noneOpt.value = "";
      noneOpt.textContent = "— Nenhum —";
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

      wrap.appendChild(lbl);
      wrap.appendChild(sel);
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
      activeGearEffects.push(`<strong>${item.name}:</strong> ${item.lines.slice(-2).join(" | ")}`);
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
      { label: "Max HP", val: maxHp, sub: `STR: ${finalStr}` },
      { label: "Armor / Phys Red", val: `${armor.toFixed(1)} (${physRed}%)`, sub: "Cap: 75%" },
      { label: "Ward / Elem Red", val: `${ward.toFixed(1)} (${magRed}%)`, sub: `Start Shield: ${Math.round(startShield)}` },
      { label: "Crit Chance / Dmg", val: `${critRate.toFixed(1)}% / ${critDmg.toFixed(0)}%`, sub: `AGI: ${finalAgi}` },
      { label: "Max Energy / Chance", val: `${maxEn} / ${enChance.toFixed(1)}%`, sub: `SPI: ${finalSpi}` },
      { label: "Status Power", val: `+${statusPower.toFixed(0)}%`, sub: `MAG: ${finalMag}` },
      { label: "Block / Dodge", val: `${cappedBlock.toFixed(1)}% / ${cappedDodge.toFixed(1)}%`, sub: "Caps: 75% / 60%" },
      { label: "Tenacity & Threat", val: `${cappedTenacity.toFixed(1)}% / ${baseObj.threat}`, sub: "Cap Tenacity: 75%" }
    ];

    const kpiGrid = document.getElementById("computedStatsGrid");
    kpiGrid.innerHTML = kpis
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-val">${k.val}</div>
        <div class="kpi-sub">${k.sub}</div>
      </div>`
      )
      .join("");

    const synBox = document.getElementById("activeSynergiesBox");
    synBox.innerHTML = `
      <div><strong>Passiva Racial (${raceObj.name}):</strong> ${raceObj.ability}</div>
      <div><strong>Linhagem (${linObj.name}):</strong> ${linObj.effect}</div>
      ${ultraObj ? `<div><strong>Passiva Ultra (${ultraObj.name}):</strong> ${ultraObj.passive}</div>` : ""}
      ${activeGearEffects.length ? `<div style="margin-top:6px;">${activeGearEffects.join("<br/>")}</div>` : ""}
    `;

    renderBuilderSkills(baseObj, superObj, ultraObj);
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
      card.className = "skill-card";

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
          <span class="skill-title">[Lv ${sk.lv}] ${sk.name}</span>
          <div class="skill-meta">
            <span class="tag">${sk.tier}</span>
            <span class="tag">Energy: ${Math.max(0, enCost)}</span>
            <span class="tag">CD: ${Math.max(0, cdVal)}t</span>
            <span class="tag">Power: ${Math.round(powerMult * 100)}%</span>
            ${sk.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
        <p style="font-size:0.83rem; color:var(--muted);">${sk.desc}</p>
        <div class="gem-sockets-row" data-skill="${sk.name}"></div>
      `;

      const socketRow = card.querySelector(".gem-sockets-row");
      const maxSockets = sk.isUltra ? 1 : 3;
      for (let i = 0; i < maxSockets; i++) {
        const sel = document.createElement("select");
        const empty = document.createElement("option");
        empty.value = "";
        empty.textContent = `Socket ${i + 1} (Vazio)`;
        sel.appendChild(empty);

        validGems.forEach((g) => {
          const opt = document.createElement("option");
          opt.value = g.name;
          opt.textContent = `${g.name} [${g.category}]`;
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
      col.innerHTML = `<h4>${branch.name}</h4>`;

      branch.nodes.forEach((node) => {
        const key = `${ultraObj.id}:${node.name}`;
        const isSel = !!state.build.ultraNodes[key];
        const nDiv = document.createElement("div");
        nDiv.className = "tree-node" + (isSel ? " selected" : "");
        nDiv.innerHTML = `
          <div class="tree-node-title">
            <span>${node.name}</span>
            <span class="tag">${node.type}</span>
          </div>
          <div class="tree-node-desc">${node.desc}</div>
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

  function renderDirectories() {
    const q = state.search;

    // 1. Classes & Ultras
    const baseFilter = document.getElementById("filterBaseClass").value;
    const alignFilter = document.getElementById("filterAlignment").value;
    const classesDiv = document.getElementById("classesDirectory");
    classesDiv.innerHTML = FL_DATA.ultras
      .filter((u) => (baseFilter === "ALL" || u.base === baseFilter))
      .filter((u) => (alignFilter === "ALL" || u.alignment === alignFilter))
      .filter((u) => !q || JSON.stringify(u).toLowerCase().includes(q))
      .map(
        (u) => `
      <div class="item-card">
        <div class="skill-top">
          <h3>${u.name}</h3>
          <span class="tag ${u.alignment.toLowerCase()}">${u.alignment}</span>
        </div>
        <div style="font-size:0.78rem; color:var(--accent);">${u.base} → ${u.super} (${u.stat})</div>
        <p style="font-size:0.82rem;"><strong>Passiva:</strong> ${u.passive}</p>
        <ul class="item-lines">
          ${u.skills.map((s) => `<li><strong>${s.name} (En ${s.en}):</strong> ${s.desc}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");

    // 2. Items
    const slotFilter = document.getElementById("filterItemSlot").value;
    const rarityFilter = document.getElementById("filterItemRarity").value;
    const classFilter = document.getElementById("filterItemClass").value;
    const itemsDiv = document.getElementById("itemsDirectory");
    itemsDiv.innerHTML = FL_DATA.items
      .filter((it) => slotFilter === "ALL" || it.slot === slotFilter)
      .filter((it) => rarityFilter === "ALL" || it.rarity === rarityFilter)
      .filter((it) => classFilter === "ALL" || it.reqClass === classFilter)
      .filter((it) => !q || JSON.stringify(it).toLowerCase().includes(q))
      .map(
        (it) => `
      <div class="item-card">
        <div class="skill-top">
          <h3>${it.name}</h3>
          <span class="tag ${it.rarity.toLowerCase()}">${it.rarity}</span>
        </div>
        <div style="font-size:0.78rem; color:var(--muted);">${it.subtype} • Lv ${it.lv} • ${it.reqClass}</div>
        <ul class="item-lines">
          ${it.lines.map((l) => `<li>${l}</li>`).join("")}
        </ul>
      </div>`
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
      .filter((p) => !q || JSON.stringify(p).toLowerCase().includes(q))
      .forEach((p) => {
        const card = document.createElement("div");
        const isSelected = state.build.selectedPassives.has(p.name);
        card.className = "item-card" + (isSelected ? " selected" : "");
        if (isSelected) card.style.borderColor = "var(--success)";
        card.style.cursor = "pointer";
        card.innerHTML = `
          <div class="skill-top">
            <h3>${p.name}</h3>
            <div>
              <span class="tag">${p.area}</span>
              <span class="tag">${p.type}</span>
            </div>
          </div>
          <p style="font-size:0.83rem; color:var(--muted);">${p.effect}</p>
        `;
        card.addEventListener("click", () => {
          if (state.build.selectedPassives.has(p.name)) {
            state.build.selectedPassives.delete(p.name);
          } else if (state.build.selectedPassives.size < 60) {
            state.build.selectedPassives.add(p.name);
          }
          document.getElementById("passivePointsBadge").textContent =
            `Nós Selecionados: ${state.build.selectedPassives.size} / 60`;
          renderDirectories();
        });
        passivesDiv.appendChild(card);
      });

    // 4. Origins & Races
    document.getElementById("originsDirectory").innerHTML = FL_DATA.origins
      .filter((o) => !q || JSON.stringify(o).toLowerCase().includes(q))
      .map(
        (o) => `
      <div class="item-card">
        <h3>${o.name}</h3>
        <p style="font-size:0.84rem; color:var(--muted);">${o.bonus}</p>
      </div>`
      )
      .join("");

    document.getElementById("racesDirectory").innerHTML = FL_DATA.races
      .filter((r) => !q || JSON.stringify(r).toLowerCase().includes(q))
      .map(
        (r) => `
      <div class="item-card">
        <div class="skill-top">
          <h3>${r.name} (${r.odds}%)</h3>
          <span class="tag ${r.rarity.toLowerCase()}">${r.rarity}</span>
        </div>
        <div style="font-size:0.78rem; color:var(--accent);">${r.statsText}</div>
        <p style="font-size:0.82rem;">${r.ability}</p>
        <ul class="item-lines">
          ${r.lineages.map((l) => `<li><strong>${l.name} (${l.odds}% | ${l.bonus}):</strong> ${l.effect}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");

    // 5. Gems
    const gemCat = document.getElementById("filterGemCategory").value;
    document.getElementById("gemsDirectory").innerHTML = FL_DATA.gems
      .filter((g) => gemCat === "ALL" || g.category === gemCat)
      .filter((g) => !q || JSON.stringify(g).toLowerCase().includes(q))
      .map(
        (g) => `
      <div class="item-card">
        <div class="skill-top">
          <h3>${g.name}</h3>
          <span class="tag">${g.category}</span>
        </div>
        <p style="font-size:0.83rem; color:var(--muted);">${g.desc}</p>
        <div style="font-size:0.76rem; color:var(--accent);">
          Needs: ${g.needs.length ? g.needs.join(", ") : "Any"} | Forbids: ${g.forbids.length ? g.forbids.join(", ") : "None"}
        </div>
      </div>`
      )
      .join("");

    // 6. Mechanics & Patch
    document.getElementById("mechanicsDirectory").innerHTML = `
      <h2 class="section-title">8 Reações Elementais & Físicas</h2>
      <div class="cards-grid mb-16">
        ${FL_DATA.mechanics.reactions
          .map(
            (r) => `
          <div class="item-card">
            <h3>${r.name}</h3>
            <div style="font-size:0.78rem; color:var(--accent);">${r.trigger}</div>
            <p style="font-size:0.83rem; color:var(--muted);">${r.effect}</p>
          </div>`
          )
          .join("")}
      </div>

      <h2 class="section-title">Status, DoTs, Controle & Buffs</h2>
      <div class="cards-grid mb-16">
        ${FL_DATA.mechanics.statuses
          .map(
            (s) => `
          <div class="item-card">
            <div class="skill-top">
              <h3>${s.name}</h3>
              <span class="tag">${s.category}</span>
            </div>
            <p style="font-size:0.83rem; color:var(--muted);">${s.desc}</p>
          </div>`
          )
          .join("")}
      </div>

      <h2 class="section-title">Patch Notes & Mecânicas Recentes (30 Nov 2026)</h2>
      <div class="panel-card">
        <ul class="item-lines">
          ${FL_DATA.mechanics.patchNotes.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    `;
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

    ["filterBaseClass", "filterAlignment", "filterItemSlot", "filterItemRarity", "filterItemClass", "filterPassiveArea", "filterPassiveType", "filterGemCategory"].forEach(
      (id) => document.getElementById(id).addEventListener("change", renderDirectories)
    );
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

    return `${chosenRace.name} [${chosenRace.rarity}] — Linhagem: ${chosenLin.name} (${chosenLin.odds}%)`;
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
      renderGearSlots();
      updateBuilderOutput();
    });

    document.getElementById("copyBuildCodeBtn").addEventListener("click", () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(state.build))));
      navigator.clipboard.writeText(code).then(() => {
        const btn = document.getElementById("copyBuildCodeBtn");
        const old = btn.textContent;
        btn.textContent = "Copiado!";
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
      document.getElementById("rerollOutput").textContent = "Contadores de Pity zerados.";
    });
  }

  initTabs();
  initBuilderSelectors();
  initFilters();
  initEvents();
  applyI18n();
  updateBuilderOutput();
  renderDirectories();
})();
