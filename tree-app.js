// NovaCorp CTO V2.4 - 9 大风险挑战主控制器（100% 中英双语 + 实时精准防御度 + 无预算干扰）

(function () {
  const SAVE_KEY = "comp607_cto_tree_v24";

  const state = {
    lang: "zh",
    stageScore: {}, // stores CURRENTLY deployed score per stage (updates both up and down!)
    currentMissionId: null,
    stageIdx: 0,
    path: []
  };

  function getStages(m) {
    return m.stages ? m.stages : [{ id: m.id, title: m.short, root: m.root }];
  }

  function stageKey(m, st) {
    return m.stages ? `${m.id}::${st.id}` : m.id;
  }

  function missionTotalScore(m) {
    return Math.min(m.maxScore, getStages(m).reduce((s, st) => s + (state.stageScore[stageKey(m, st)] || 0), 0));
  }

  function load() {
    try {
      const r = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
      if (r.lang) state.lang = r.lang;
      if (r.stageScore) state.stageScore = r.stageScore;
    } catch (_) {}
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ lang: state.lang, stageScore: state.stageScore }));
    } catch (_) {}
  }

  function t(o) { return !o ? "" : typeof o === "string" ? o : (o[state.lang] || o.zh || ""); }
  function ui() { return window.UI_TEXT[state.lang]; }

  function applyUI() {
    const d = ui();
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (d[el.dataset.i18n]) el.textContent = d[el.dataset.i18n]; });
    document.getElementById("app-title").textContent = d.appTitle;
    document.getElementById("app-subtitle").textContent = d.appSubtitle;
    document.getElementById("seg-zh").classList.toggle("active", state.lang === "zh");
    document.getElementById("seg-en").classList.toggle("active", state.lang === "en");
  }

  function renderHUD() {
    const d = ui();
    const score = window.MISSIONS.reduce((s, m) => s + missionTotalScore(m), 0);
    const maxScore = window.MISSIONS.reduce((s, m) => s + m.maxScore, 0);
    const pct = Math.round((score / maxScore) * 100);
    const resolved = window.MISSIONS.filter((m) => missionTotalScore(m) >= m.maxScore).length;

    document.getElementById("security-bar").style.width = `${pct}%`;
    document.getElementById("security-pct").textContent = `${pct}%`;
    document.getElementById("hud-resolved").textContent = `${resolved} / ${window.MISSIONS.length}`;

    const rIdx = pct >= 85 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;
    document.getElementById("rank-badge").textContent = d.ranks[rIdx];
  }

  function renderSidebar() {
    const d = ui();
    const list = document.getElementById("mission-list");
    list.innerHTML = "";
    window.MISSIONS.forEach((m) => {
      const sc = missionTotalScore(m);
      const done = sc >= m.maxScore;
      const card = document.createElement("button");
      card.className = `mission-card ${state.currentMissionId === m.id ? "active" : ""}`;
      card.innerHTML = `
        <div class="mc-top">
          <span class="mc-title">${m.id} · ${t(m.short)}</span>
          <span class="status-pill ${done ? "ok" : ""}">${done ? d.doneShort : `${sc}/${m.maxScore}`}</span>
        </div>
        <div class="mc-sub">${m.props.map((p) => `<span class="prop-badge prop-${p}">${p}</span>`).join("")} ${t(m.dept)}</div>
      `;
      card.onclick = () => openMission(m.id, 0);
      list.appendChild(card);
    });
  }

  function openMission(id, sIdx) {
    state.currentMissionId = id;
    state.stageIdx = sIdx || 0;
    state.path = [];
    document.getElementById("empty-state").classList.add("hidden");
    document.getElementById("tree-stage").classList.remove("hidden");
    renderSidebar();
    renderHUD();
    renderStage();
  }

  function renderStage() {
    const d = ui();
    const m = window.MISSIONS.find((x) => x.id === state.currentMissionId);
    if (!m) return;
    const stages = getStages(m);
    const st = stages[state.stageIdx] || stages[0];

    document.getElementById("m-id").textContent = m.id;
    document.getElementById("m-props").innerHTML = m.props.map((p) => `<span class="prop-badge prop-${p}">${p}</span>`).join("");
    document.getElementById("m-dept").textContent = t(m.dept);
    document.getElementById("m-title").textContent = t(m.title);
    document.getElementById("m-req").textContent = t(m.req);

    const sc = missionTotalScore(m);
    const stPill = document.getElementById("m-status");
    stPill.className = `status-pill ${sc >= m.maxScore ? "ok" : ""}`;
    stPill.textContent = sc >= m.maxScore ? d.resolvedTag : `${d.scorePrefix} ${sc}/${m.maxScore}`;

    const sBar = document.getElementById("stage-bar");
    if (stages.length > 1) {
      sBar.classList.remove("hidden");
      sBar.innerHTML = stages.map((s, idx) => {
        const done = (state.stageScore[stageKey(m, s)] || 0) > 0;
        return `${idx > 0 ? '<span class="stage-arrow">➔</span>' : ""}<button class="stage-pill ${idx === state.stageIdx ? "active" : ""} ${done ? "done" : ""}" data-sidx="${idx}">${done ? "✓ " : ""}${t(s.title)}</button>`;
      }).join("");
      sBar.querySelectorAll(".stage-pill").forEach((b) => (b.onclick = () => {
        state.stageIdx = +b.dataset.sidx; state.path = []; renderHUD(); renderStage();
      }));
    } else {
      sBar.classList.add("hidden");
    }

    const trail = document.getElementById("breadcrumb-trail");
    trail.innerHTML = "";
    const rootChip = document.createElement("button");
    rootChip.className = `bc-chip ${state.path.length === 0 ? "current" : ""}`;
    rootChip.textContent = stages.length > 1 ? t(st.title) : (state.lang === "zh" ? "起点需求" : "Start");
    rootChip.onclick = () => { state.path = []; renderHUD(); renderStage(); };
    trail.appendChild(rootChip);

    state.path.forEach((opt, idx) => {
      const sep = document.createElement("span");
      sep.className = "bc-sep"; sep.textContent = "➔";
      trail.appendChild(sep);

      const chip = document.createElement("button");
      chip.className = `bc-chip ${idx === state.path.length - 1 ? "current" : ""}`;
      chip.textContent = t(opt.label);
      chip.onclick = () => { state.path = state.path.slice(0, idx + 1); renderHUD(); renderStage(); };
      trail.appendChild(chip);
    });

    const fbEl = document.getElementById("decision-feedback");
    const lastOpt = state.path[state.path.length - 1];
    if (lastOpt && !lastOpt.leaf) {
      fbEl.className = "decision-feedback is-good";
      fbEl.innerHTML = `
        <div class="df-title">📌 ${d.selectedBranch} ${t(lastOpt.label)}</div>
        <div class="df-grid">
          <div class="df-box df-pros"><b>${d.prosTitle}</b><ul>${(t(lastOpt.pros) || []).map((x) => `<li>${x}</li>`).join("")}</ul></div>
          <div class="df-box df-cons"><b>${d.consTitle}</b><ul>${(t(lastOpt.cons) || []).map((x) => `<li>${x}</li>`).join("")}</ul></div>
        </div>
      `;
    } else {
      fbEl.className = "decision-feedback hidden";
    }

    const branchSec = document.getElementById("branch-section");
    const leafSec = document.getElementById("leaf-section");
    const currentLayer = lastOpt ? lastOpt.next : st.root;

    if (currentLayer) {
      branchSec.classList.remove("hidden");
      leafSec.classList.add("hidden");
      document.getElementById("layer-badge").textContent = state.lang === "zh" ? `第 ${state.path.length + 1} 层决策` : `Layer ${state.path.length + 1}`;
      document.getElementById("layer-prompt").textContent = t(currentLayer.prompt);

      const cards = document.getElementById("branch-cards");
      cards.innerHTML = "";
      currentLayer.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.className = "branch-card";
        btn.innerHTML = `
          <div class="bc-meta">
            <span class="bc-tag">${opt.tag}</span>
            <span class="bc-cost">${opt.next ? d.decisionLayer : d.leafLayer}</span>
          </div>
          <div class="bc-name">${t(opt.label)}</div>
          <div class="bc-what">${t(opt.what)}</div>
        `;
        btn.onclick = () => { state.path.push(opt); renderHUD(); renderStage(); };
        cards.appendChild(btn);
      });
    } else if (lastOpt && lastOpt.leaf) {
      branchSec.classList.add("hidden");
      leafSec.classList.remove("hidden");
      renderLeaf(m, st, lastOpt, stages);
    }

    document.getElementById("btn-step-back").disabled = state.path.length === 0;
  }

  function renderLeaf(m, st, lastOpt, stages) {
    const d = ui();
    const leaf = lastOpt.leaf;
    switchLeafTab("lab");

    const labPane = document.getElementById("leaf-lab-pane");
    window.TreeLabs.renderLab(leaf.labId, labPane, state.lang);
    const labNext = document.createElement("div");
    labNext.className = "leaf-next-bar";
    labNext.innerHTML = `<button class="btn btn-primary" id="go-qa-btn">${d.nextToQA}</button>`;
    labNext.querySelector("#go-qa-btn").onclick = () => switchLeafTab("qa");
    labPane.appendChild(labNext);

    const qaPane = document.getElementById("leaf-qa-pane");
    window.TreeLabs.renderQAs(leaf.qas, qaPane, state.lang);
    const qaNext = document.createElement("div");
    qaNext.className = "leaf-next-bar";
    qaNext.innerHTML = `<button class="btn btn-primary" id="go-atk-btn">${d.nextToRisk}</button>`;
    qaNext.querySelector("#go-atk-btn").onclick = () => switchLeafTab("attack");
    qaPane.appendChild(qaNext);

    const atkPane = document.getElementById("leaf-attack-pane");
    atkPane.innerHTML = `
      <div class="lab-box" style="text-align:center; padding:24px;">
        <p style="margin:0 0 12px; color:var(--text-2);">${d.deployPrompt} (<b>${t(lastOpt.label)}</b>)</p>
        <button id="btn-trigger-attack" class="btn btn-primary">${d.deployBtn}</button>
      </div>
    `;
    atkPane.querySelector("#btn-trigger-attack").onclick = () => {
      const k = stageKey(m, st);
      // 实时反映当前上线方案的真实防御度（切换弱方案会如实下降，切换强方案会如实上升！）
      state.stageScore[k] = leaf.score;
      save();
      renderHUD();
      renderSidebar();

      const sc = missionTotalScore(m);
      const stPill = document.getElementById("m-status");
      stPill.className = `status-pill ${sc >= m.maxScore ? "ok" : ""}`;
      stPill.textContent = sc >= m.maxScore ? d.resolvedTag : `${d.scorePrefix} ${sc}/${m.maxScore}`;

      const hasNextStage = state.stageIdx < stages.length - 1;
      atkPane.innerHTML = `
        <div class="decision-feedback is-${leaf.waves.every((w) => w.blocked) ? "good" : "bad"}" style="margin-bottom:12px;">
          <div class="df-title">${d.reviewTitle}${t(lastOpt.label)}</div>
          <div class="df-grid">
            <div class="df-box df-pros"><b>${d.prosTitle}</b><ul>${(t(lastOpt.pros) || []).map((x) => `<li>${x}</li>`).join("")}</ul></div>
            <div class="df-box df-cons"><b>${d.consTitle}</b><ul>${(t(lastOpt.cons) || []).map((x) => `<li>${x}</li>`).join("")}</ul></div>
          </div>
        </div>
        <div id="wave-host"></div>
        ${hasNextStage ? `<div class="leaf-next-bar"><button id="go-next-stage" class="btn btn-primary">${d.nextStageBtn}${t(stages[state.stageIdx + 1].title)} →</button></div>` : ""}
      `;
      if (hasNextStage) {
        atkPane.querySelector("#go-next-stage").onclick = () => {
          state.stageIdx += 1; state.path = []; renderHUD(); renderStage();
        };
      }
      const host = atkPane.querySelector("#wave-host");
      (leaf.waves || []).forEach((w, i) => {
        setTimeout(() => {
          const div = document.createElement("div");
          div.className = `wave-card ${w.blocked ? "blocked" : "breached"}`;
          div.innerHTML = `
            <div class="wave-top">
              <span>⚔️ ${t(w.name)}</span>
              <span class="wave-pill ${w.blocked ? "blocked" : "breached"}">${w.blocked ? d.blockedTag : d.breachedTag}</span>
            </div>
            <div class="wave-detail">${t(w.detail)}</div>
          `;
          host.appendChild(div);
        }, i * 280);
      });
    };
  }

  function switchLeafTab(tab) {
    document.querySelectorAll(".leaf-tab").forEach((b) => b.classList.toggle("active", b.dataset.ltab === tab));
    document.getElementById("leaf-attack-pane").classList.toggle("hidden", tab !== "attack");
    document.getElementById("leaf-lab-pane").classList.toggle("hidden", tab !== "lab");
    document.getElementById("leaf-qa-pane").classList.toggle("hidden", tab !== "qa");
  }

  function openRoadmap() {
    const isEn = state.lang === "en";
    document.getElementById("roadmap-body").innerHTML = isEn ? `
      <div class="roadmap-card">
        <h4>Part I · Cryptography Pillars (M1–M3 · Ch 1–6)</h4>
        <pre class="tree-pre">├── M1 Bulk Encryption (Ch 1–2): Symmetric vs Asymmetric → Classical (Substitution: Caesar/Vigenère vs Transposition: Rail Fence) / Modern Stream (OTP/RC4) / Modern Block (DES/2DES/3DES/AES + 5 Modes)
├── M2 Integrity & Auth (Ch 3): File Hash (MD5 vs SHA-256) → Password DB (Unsalted vs Salt+Key Stretching) → API Auth (Keyless vs MAC/HMAC)
└── M3 Asymmetric & PKI (Ch 4–6): DH / ECDH / RSA → CA X.509 Chain of Trust → Digital Signatures (Hash-then-Sign)</pre>
      </div>
      <div class="roadmap-card">
        <h4>Part II · Threats, IAM, Business Continuity & Wireless (M4–M9 · Ch 7–11)</h4>
        <pre class="tree-pre">├── M4 Threats & Remediation (Ch 7): 5 SocEng → 8 Malware Strains + 4-Gen AV/Sandbox → DOLLS & DDoS 3 Defenses
├── M5 User Auth (Ch 8): Know / Have (RFID+MRZ) / Are (FRR/FAR) → Build Compliant MFA
├── M6 Enterprise IAM (Ch 9): PAP/CHAP/MS-CHAP v2 → AD+KDC / RADIUS / TACACS+ → DAC/MAC/RBAC/Rule-based
├── M7 Pre-Disaster (Ch 10a): Server RAID (0/1/5/0+1) → Facility 4-Defense (UPS / FM-200 / Faraday / HVAC)
├── M8 Post-Disaster (Ch 10b): Cold / Warm (no active net!) / Hot Site + RPO/RTO + Archive Bit → 5-Step Forensics
└── M9 Wireless Security (Ch 11): Wi-Fi Generation → Mode (PSK / Enterprise / OWE) → 4 Enterprise HW Controls → Bluetooth & NFC</pre>
      </div>
    ` : `
      <div class="roadmap-card">
        <h4>Part I · 密码学三大支柱（M1–M3 · Ch 1–6）</h4>
        <pre class="tree-pre">├── M1 防 10GB 财务泄密 (Ch 1–2)：对称 vs 非对称 → 古典(替换:Caesar/Vigenère vs 换位:Rail Fence) / 现代流(OTP/RC4) / 分组(DES/2DES/3DES/AES + 5 模式)
├── M2 防篡改/拖库/伪造 (Ch 3)：下载校验(MD5 vs SHA-256) → 存密(无盐 vs Salt+密钥拉伸) → 接口(纯哈希 vs MAC/HMAC)
└── M3 非对称与 PKI (Ch 4–6)：DH / ECDH / RSA → CA X.509 信任链 → 数字签名(先哈希再签名)</pre>
      </div>
      <div class="roadmap-card">
        <h4>Part II · 漏洞排查、IAM、容灾与无线（M4–M9 · Ch 7–11）</h4>
        <pre class="tree-pre">├── M4 漏洞排查清剿 (Ch 7)：5 类社工 → 8 类恶意软件(病+药配对) → DOLLS 修复与 DDoS 三防线
├── M5 个人身份认证 (Ch 8)：Know / Have(RFID+MRZ) / Are(FRR/FAR) → 组合落地 MFA
├── M6 企业 IAM (Ch 9)：PAP/CHAP/MS-CHAP v2 → AD+KDC / RADIUS / TACACS+ → DAC/MAC/RBAC/Rule
├── M7 灾前预防 (Ch 10上)：RAID 0/1/5/0+1 → 机房物理四防(UPS/FM-200/法拉第笼/HVAC)
├── M8 灾后恢复 (Ch 10下)：Cold / Warm(无活跃网络!) / Hot Site + RPO/RTO + 存档位 → 5 步法定取证
└── M9 无线安全 (Ch 11)：Wi-Fi 2层选型(代际→Personal/Enterprise/Open) → 企业四件套 → 蓝牙/NFC 盲区</pre>
      </div>
    `;
    document.getElementById("modal-roadmap").classList.remove("hidden");
  }

  function openDrill(type) {
    document.getElementById("modal-drill").classList.remove("hidden");
    document.querySelectorAll(".drill-tab").forEach((b) => b.classList.toggle("active", b.dataset.drill === type));
    const map = { caesar: "caesar", vigenere: "vigenere", dh: "dh_lab", rsa: "rsa_lab", raid5: "raid5_lab", rpo: "cold_site_lab" };
    window.TreeLabs.renderLab(map[type], document.getElementById("drill-body"), state.lang);
  }

  function openHelp() {
    const isEn = state.lang === "en";
    document.getElementById("help-body").innerHTML = isEn ? `
      <p><b>1. Objective Choices (No Spoilers):</b> Option cards show only neutral mechanisms before you pick.</p>
      <p><b>2. Three-Step Flow:</b> Complete <b>1. Interactive Lab ➔ 2. Colleague Q&A ➔ 3. Deploy & Face Risk</b> using the bottom Next buttons.</p>
      <p><b>3. Live Defense Rating:</b> Deploying a strong solution raises your Defense Rating; deploying a weak one lowers it immediately so you can compare freely!</p>
    ` : `
      <p><b>1. 零剧透客观选型：</b>未点击前的卡片只展示客观机制，绝不提前透题。</p>
      <p><b>2. 三步连贯推进：</b>依次完成 <b>1. 互动实操 ➔ 2. 同事请教答辩 ➔ 3. 上线应对风险</b>，每步底部均有推进按钮。</p>
      <p><b>3. 实时精准防御度：</b>上线强方案防御度立即上升，改选弱方案上线也会如实回落，随时对比不同架构的效果！</p>
    `;
    document.getElementById("modal-help").classList.remove("hidden");
  }

  function bind() {
    document.getElementById("btn-start-m1").onclick = () => openMission("M1", 0);
    document.getElementById("btn-step-back").onclick = () => { if (state.path.length) { state.path.pop(); renderHUD(); renderStage(); } };
    document.getElementById("btn-next-mission").onclick = () => {
      const idx = window.MISSIONS.findIndex((x) => x.id === state.currentMissionId);
      openMission(window.MISSIONS[(idx + 1) % window.MISSIONS.length].id, 0);
    };
    document.querySelectorAll(".leaf-tab").forEach((b) => (b.onclick = () => switchLeafTab(b.dataset.ltab)));
    document.querySelectorAll(".seg-btn").forEach((b) => (b.onclick = () => {
      state.lang = b.dataset.lang; save(); applyUI(); renderHUD(); renderSidebar(); if (state.currentMissionId) renderStage();
    }));
    document.getElementById("btn-roadmap").onclick = openRoadmap;
    document.getElementById("btn-calc-drill").onclick = () => openDrill("caesar");
    document.getElementById("btn-help").onclick = openHelp;
    document.getElementById("btn-reset").onclick = () => {
      localStorage.removeItem(SAVE_KEY); state.stageScore = {}; load(); renderHUD(); renderSidebar(); if (state.currentMissionId) renderStage();
    };
    document.querySelectorAll(".drill-tab").forEach((b) => (b.onclick = () => openDrill(b.dataset.drill)));
    document.querySelectorAll(".modal-close").forEach((b) => (b.onclick = () => document.getElementById(b.dataset.close).classList.add("hidden")));
  }

  load(); applyUI(); renderHUD(); renderSidebar(); bind();
})();
