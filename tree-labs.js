// NovaCorp CTO V2.4 - 100% 双语互动实操引擎（零静态死图 · 纯英模式零中文残留）

window.TreeLabs = (function () {
  let CUR_LANG = "zh";
  const L = (zh, en) => (CUR_LANG === "en" ? en : zh);

  function caesarEnc(text, shift) {
    return text.toUpperCase().split("").map((ch) => {
      const c = ch.charCodeAt(0);
      return c >= 65 && c <= 90 ? String.fromCharCode(((c - 65 + shift) % 26) + 65) : ch;
    }).join("");
  }

  function vigenereEnc(text, key) {
    let ki = 0;
    return text.toUpperCase().split("").map((ch) => {
      const c = ch.charCodeAt(0);
      if (c >= 65 && c <= 90) {
        const k = key.charCodeAt(ki % key.length) - 65; ki++;
        return String.fromCharCode(((c - 65 + k) % 26) + 65);
      }
      return ch;
    }).join("");
  }

  function simpleHash(str, bits) {
    let h1 = 0x811c9dc5, h2 = 0x1a2b3c4d;
    for (let i = 0; i < str.length; i++) {
      h1 ^= str.charCodeAt(i); h1 = Math.imul(h1, 0x01000193);
      h2 ^= str.charCodeAt(i) + i * 31; h2 = Math.imul(h2, 0x85ebca6b);
    }
    const hex = (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
    return bits === 128 ? hex.slice(0, 12) : hex;
  }

  function xorBits(a, b) {
    return a.split("").map((bit, i) => (bit === b[i] ? "0" : "1")).join("");
  }

  function flowHTML(steps) {
    return `<div class="vflow">${steps.map((s, i) => `
      <div class="vstep ${s.cls || ""}">
        <div class="vstep-num">${s.badge || `Step ${i + 1}`}</div>
        <div class="vstep-title">${s.title}</div>
        <div class="vstep-desc">${s.desc}</div>
      </div>
      ${i < steps.length - 1 ? '<div class="varrow">➔</div>' : ""}
    `).join("")}</div>`;
  }

  // ==================== M1 实操 ====================
  function labCaesar(el) {
    const plain = "WASTE NOT WANT NOT", ans = caesarEnc(plain, 4);
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("凯撒加密手算 (Caesar Shift · Key = 4)", "Caesar Cipher Hands-On (Key = 4)")}</b><span class="lab-pill">A=0 … Z=25</span></div>
      ${flowHTML([
        { title: L("1. 取明文字母", "1. Plaintext"), desc: "W(22), A(0), S(18)..." },
        { title: L("2. 固定移位 +4", "2. Shift +4"), desc: "(P + 4) mod 26" },
        { title: L("3. 输出密文", "3. Ciphertext"), desc: "A, E, W..." }
      ])}
      <p class="lab-note">${L(`将 <code>${plain}</code> 用 Key=4 加密（空格保留）：`, `Encrypt <code>${plain}</code> with Key=4 (keep spaces):`)}</p>
      <div class="lab-row">
        <input id="c-in" class="lab-input" style="flex:1" placeholder="${L("输入密文...", "Enter ciphertext...")}" />
        <button id="c-chk" class="btn btn-primary">${L("验证加密", "Verify")}</button>
        <button id="c-ans" class="btn btn-outline">${L("核对答案", "Show Answer")}</button>
      </div>
      <div id="c-msg"></div>
    </div>`;
    el.querySelector("#c-chk").onclick = () => {
      const ok = el.querySelector("#c-in").value.trim().toUpperCase().replace(/\s+/g, " ") === ans;
      el.querySelector("#c-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L(`加密正确！密文：<code>${ans}</code>`, `Correct! Ciphertext: <code>${ans}</code>`)}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("提示：W+4=A, A+4=E, S+4=W, T+4=X, E+4=I…", "Hint: W+4=A, A+4=E, S+4=W, T+4=X, E+4=I…")}</div>`;
    };
    el.querySelector("#c-ans").onclick = () => { el.querySelector("#c-in").value = ans; };
  }

  function labRailFence(el) {
    const chars = "HELLOWORLD".split("");
    const row1 = chars.map((ch, i) => (i % 2 === 0 ? `<div class="zz-cell r1">${ch}</div>` : `<div class="zz-cell empty">↘</div>`)).join("");
    const row2 = chars.map((ch, i) => (i % 2 === 1 ? `<div class="zz-cell r2">${ch}</div>` : `<div class="zz-cell empty">↗</div>`)).join("");
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("栅栏换位密码 (Rail Fence · 2 条折线轨道)", "Rail Fence Transposition (2 Zigzag Rails)")}</b><span class="lab-pill">Transposition</span></div>
      <p class="lab-note">${L("明文 <code>HELLOWORLD</code> 按 <b>上下折线 (Zigzag)</b> 交替写入，再按“先读轨道 1、再读轨道 2”拼成密文：", "Write <code>HELLOWORLD</code> in a <b>zigzag</b> across 2 rails, then read Rail 1 followed by Rail 2:")}</p>
      <div class="zz-wrap">
        <div class="zz-row"><span class="zz-lbl">${L("轨道 1", "Rail 1")}</span>${row1}</div>
        <div class="zz-row"><span class="zz-lbl">${L("轨道 2", "Rail 2")}</span>${row2}</div>
      </div>
      <div class="lab-row" style="margin-top:10px">
        <input id="rf-in" class="lab-input" placeholder="${L("先读轨道1，再接轨道2...", "Rail 1 + Rail 2...")}" />
        <button id="rf-chk" class="btn btn-primary">${L("验证密文", "Verify")}</button>
        <button id="rf-freq" class="btn btn-outline">📊 ${L("对比字母频次", "Compare Frequencies")}</button>
      </div>
      <div id="rf-msg"></div>
    </div>`;
    el.querySelector("#rf-chk").onclick = () => {
      const ok = el.querySelector("#rf-in").value.trim().toUpperCase().replace(/\s+/g, "") === "HLOOLELWRD";
      el.querySelector("#rf-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("正确！<code>HLOOL</code> + <code>ELWRD</code> = <code>HLOOLELWRD</code>。", "Correct! <code>HLOOL</code> + <code>ELWRD</code> = <code>HLOOLELWRD</code>.")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("提示：横向读第 1 行 (HLOOL)，再接第 2 行 (ELWRD)。", "Hint: Read Row 1 (HLOOL) then Row 2 (ELWRD).")}</div>`;
    };
    el.querySelector("#rf-freq").onclick = () => {
      el.querySelector("#rf-msg").innerHTML = `<div class="feedback-msg feedback-info">📊 ${L("明文与密文中 L 都出现 3 次、O 都出现 2 次！<b>换位密码只改位置、不改字母本身</b>，因此字母频次 100% 不变。", "Both plaintext and ciphertext have 3 Ls and 2 Os! <b>Transposition only reorders letters</b>, leaving frequencies 100% unchanged.")}</div>`;
    };
  }

  function labVigenere(el) {
    const plain = "ATTACK", key = "KEY", ans = vigenereEnc(plain, key);
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("维吉尼亚多表替换加密 (Vigenère · Key = KEY)", "Vigenère Poly-alphabetic Substitution (Key = KEY)")}</b><span class="lab-pill">Substitution</span></div>
      <p class="lab-note">${L("明文 <code>ATTACK</code> 对齐循环密钥 <code>KEYKEY</code>，逐位 <code>(P + K) mod 26</code>：", "Align <code>ATTACK</code> with repeating key <code>KEYKEY</code> using <code>(P + K) mod 26</code>:")}</p>
      <div class="ecb-blocks">
        <span class="block-chip">A(0)+K(10)=K</span><span class="block-chip">T(19)+E(4)=X</span><span class="block-chip">T(19)+Y(24)=R</span>
        <span class="block-chip">A(0)+K(10)=K</span><span class="block-chip">C(2)+E(4)=G</span><span class="block-chip">K(10)+Y(24)=I</span>
      </div>
      <div class="lab-row">
        <input id="vg-in" class="lab-input" placeholder="${L("输入 6 位密文...", "6-letter ciphertext...")}" />
        <button id="vg-chk" class="btn btn-primary">${L("验证加密", "Verify")}</button>
        <button id="vg-ans" class="btn btn-outline">${L("核对答案", "Show Answer")}</button>
      </div>
      <div id="vg-msg"></div>
    </div>`;
    el.querySelector("#vg-chk").onclick = () => {
      const ok = el.querySelector("#vg-in").value.trim().toUpperCase() === ans;
      el.querySelector("#vg-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L(`正确！密文 <code>${ans}</code>。两个相同的 T 加密成不同的 X 和 R，成功打散单字母频率！`, `Correct! <code>${ans}</code>. Two identical 'T's encrypt to X and R, flattening single-letter frequencies!`)}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("注意第 6 位：K(10)+Y(24)=34 mod 26 = 8 → I。", "Check letter 6: K(10)+Y(24)=34 mod 26 = 8 → I.")}</div>`;
    };
    el.querySelector("#vg-ans").onclick = () => { el.querySelector("#vg-in").value = ans; };
  }

  function labOTP(el) {
    const m1 = "10110010";
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("亲手执行 OTP 逐位异或加密 (One-Time Pad)", "Hands-On OTP Bitwise XOR Encryption")}</b><span class="lab-pill">XOR</span></div>
      <p class="lab-note">${L(`明文 <code>M1 = ${m1}</code>。输入你自己的 <b>8 位随机密钥 K</b> 并手算 <code>C1 = M1 ⊕ K</code>：`, `Plaintext <code>M1 = ${m1}</code>. Enter your own <b>8-bit key K</b> and compute <code>C1 = M1 ⊕ K</code>:`)}</p>
      <div class="lab-row">
        <span>${L("8 位密钥 K：", "8-bit Key K:")}</span>
        <input id="otp-k" class="lab-input" style="width:120px" value="11001101" maxlength="8" />
        <button id="otp-rnd" class="btn btn-outline">🎲 ${L("随机密钥", "Random Key")}</button>
      </div>
      <div class="lab-row">
        <span>${L("密文 C1 = M1 ⊕ K：", "Cipher C1 = M1 ⊕ K:")}</span>
        <input id="otp-c" class="lab-input" style="width:120px" placeholder="8 bits..." maxlength="8" />
        <button id="otp-chk" class="btn btn-primary">${L("验证加密", "Verify")}</button>
        <button id="otp-ans" class="btn btn-outline">${L("帮我算 C1", "Compute C1")}</button>
      </div>
      <div id="otp-msg"></div>
    </div>`;
    const getK = () => el.querySelector("#otp-k").value.trim();
    el.querySelector("#otp-rnd").onclick = () => {
      let k = ""; for (let i = 0; i < 8; i++) k += Math.random() > 0.5 ? "1" : "0";
      el.querySelector("#otp-k").value = k; el.querySelector("#otp-c").value = ""; el.querySelector("#otp-msg").innerHTML = "";
    };
    el.querySelector("#otp-ans").onclick = () => {
      const k = getK();
      if (!/^[01]{8}$/.test(k)) { el.querySelector("#otp-msg").innerHTML = `<div class="feedback-msg feedback-bad">❌ ${L("K 必须是 8 位 0/1！", "Key K must be 8 bits (0/1)!")}</div>`; return; }
      el.querySelector("#otp-c").value = xorBits(m1, k);
    };
    el.querySelector("#otp-chk").onclick = () => {
      const k = getK(), c = el.querySelector("#otp-c").value.trim();
      if (!/^[01]{8}$/.test(k)) { el.querySelector("#otp-msg").innerHTML = `<div class="feedback-msg feedback-bad">❌ ${L("K 必须是 8 位 0/1！", "Key K must be 8 bits!")}</div>`; return; }
      const exp = xorBits(m1, k);
      el.querySelector("#otp-msg").innerHTML = c === exp
        ? `<div class="feedback-msg feedback-ok">✅ ${L(`加密成功！<code>${m1} ⊕ ${k} = ${exp}</code>。解密只需再异或 K 即可还原。`, `Encrypted! <code>${m1} ⊕ ${k} = ${exp}</code>. XORing with K again restores M1.`)}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L(`按位异或（同0异1），正确答案：<code>${exp}</code>`, `Bitwise XOR (same=0, diff=1) gives <code>${exp}</code>.`)}</div>`;
    };
  }

  function labRC4(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("RC4 流密码字节流加密演练", "RC4 Stream Cipher Interactive Lab")}</b><span class="lab-pill">PRNG Stream</span></div>
      ${flowHTML([
        { title: L("1. 短密钥种子", "1. Short Seed Key"), desc: "Key = 'NOVA'" },
        { title: L("2. PRNG 生成字节流", "2. PRNG Keystream"), desc: "A3 7F 1C 04..." },
        { title: L("3. 逐字节 XOR 明文", "3. Byte-by-Byte XOR"), desc: L("低延迟输出密文流", "Low-latency ciphertext") }
      ])}
      <div class="lab-row"><button id="rc4-go" class="btn btn-primary">▶ ${L("逐字节执行 RC4 加密演示", "Run RC4 Byte Encryption")}</button></div>
      <div id="rc4-msg"></div>
    </div>`;
    el.querySelector("#rc4-go").onclick = () => {
      el.querySelector("#rc4-msg").innerHTML = `<div class="feedback-msg feedback-info">${L("已生成伪随机字节流并与明文 <code>PAY</code> 逐字节 XOR → <code>F3 3E 45</code>。注意：RC4 初始字节存在统计偏差，请进入答辩与上线风险验证！", "Generated pseudorandom keystream and XORed <code>PAY</code> → <code>F3 3E 45</code>. Proceed to Q&A and Live Risk Test to inspect RC4 bias!")}</div>`;
    };
  }

  function labDES(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("单 DES (64-bit 分组 / 56-bit 有效密钥) 结构核验", "Single DES (64-bit Block / 56-bit Key) Lab")}</b><span class="lab-pill">DES</span></div>
      <p class="lab-note">${L("从下方选出 DES 真正用于加密的有效密钥位数：", "Select the actual effective key length of DES (after removing parity bits):")}</p>
      <div class="chip-pool">
        <button class="chip des-c" data-ok="0">64-bit</button>
        <button class="chip des-c" data-ok="1">56-bit (8-bit parity)</button>
        <button class="chip des-c" data-ok="0">128-bit</button>
      </div>
      <div id="des-msg"></div>
    </div>`;
    el.querySelectorAll(".des-c").forEach((b) => (b.onclick = () => {
      el.querySelector("#des-msg").innerHTML = b.dataset.ok === "1"
        ? `<div class="feedback-msg feedback-ok">✅ ${L("正确！DES 总密钥 64-bit，去掉 8-bit 校验位后有效密钥仅 56-bit（空间 2^56）。", "Correct! 64 bits minus 8 parity bits leaves only a 56-bit effective key (2^56).")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("再想想：64-bit 是分组长度，密钥去掉 8-bit 校验位后只剩 56-bit！", "Not quite: 64 bits is the block size; removing 8 parity bits leaves 56 effective key bits!")}</div>`;
    }));
  }

  function lab2DES(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("2DES 中间相遇攻击复杂度手算", "2DES Meet-in-the-Middle Complexity Lab")}</b><span class="lab-pill">K1 + K2</span></div>
      ${flowHTML([
        { title: L("正向加密存表", "Forward Table"), desc: "X = E(K1, P) · 2^56" },
        { title: L("中间值 X 匹配", "Match X"), desc: "2^56 + 2^56 = ?" },
        { title: L("反向解密查表", "Backward Lookup"), desc: "X = D(K2, C) · 2^56" }
      ])}
      <p class="lab-note">${L("请计算 2^56 + 2^56 等于 2 的多少次方？（选出 2DES 实际破解复杂度）：", "Compute 2^56 + 2^56 = 2^? (Choose actual 2DES attack complexity):")}</p>
      <div class="chip-pool">
        <button class="chip d2-c" data-ok="0">2^112</button>
        <button class="chip d2-c" data-ok="1">2^57</button>
        <button class="chip d2-c" data-ok="0">2^28</button>
      </div>
      <div id="d2-msg"></div>
    </div>`;
    el.querySelectorAll(".d2-c").forEach((b) => (b.onclick = () => {
      el.querySelector("#d2-msg").innerHTML = b.dataset.ok === "1"
        ? `<div class="feedback-msg feedback-ok">✅ ${L("算对了！2^56 + 2^56 = 2 × 2^56 = <b>2^57</b>（仅比单 DES 难 1 倍），所以 2DES 彻底失败，工业界直接跳到 3DES！", "Correct! 2^56 + 2^56 = <b>2^57</b> (barely stronger than single DES), which is why 3DES is used!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("提示：2^56 + 2^56 = 2 × 2^56 = 2^57，不是 2^112！", "Hint: 2^56 + 2^56 = 2 × 2^56 = 2^57, NOT 2^112!")}</div>`;
    }));
  }

  function lab3DES(el) {
    const seq = [];
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("亲手拼装 2-Key 3DES 流水线 (Ks1, Ks2)", "Assemble the 2-Key 3DES Pipeline (Ks1, Ks2)")}</b><span class="lab-pill">112-bit · E-D-E</span></div>
      <p class="lab-note">${L("按顺序点击模块，拼出 <code>C = E(Ks1, D(Ks2, E(Ks1, P)))</code>：", "Click modules in order to build <code>C = E(Ks1, D(Ks2, E(Ks1, P)))</code>:")}</p>
      <div class="chip-pool">
        <button class="chip" data-v="E(Ks1)">E(Ks1)</button>
        <button class="chip" data-v="D(Ks2)">D(Ks2)</button>
        <button class="chip" data-v="E(Ks2)">E(Ks2)</button>
        <button class="chip" data-v="D(Ks1)">D(Ks1)</button>
      </div>
      <div class="slot-row"><div class="slot-box" id="s0">1</div>➔<div class="slot-box" id="s1">2</div>➔<div class="slot-box" id="s2">3</div></div>
      <div class="lab-row">
        <button id="d3-chk" class="btn btn-primary">${L("验证流水线", "Verify")}</button>
        <button id="d3-clr" class="btn btn-outline">${L("清空重拼", "Clear")}</button>
      </div>
      <div id="d3-msg"></div>
    </div>`;
    const draw = () => [0, 1, 2].forEach((i) => { el.querySelector(`#s${i}`).textContent = seq[i] || `${i + 1}`; });
    el.querySelectorAll(".chip").forEach((b) => (b.onclick = () => { if (seq.length < 3) { seq.push(b.dataset.v); draw(); } }));
    el.querySelector("#d3-clr").onclick = () => { seq.length = 0; draw(); el.querySelector("#d3-msg").innerHTML = ""; };
    el.querySelector("#d3-chk").onclick = () => {
      const ok = seq.join("|") === "E(Ks1)|D(Ks2)|E(Ks1)";
      el.querySelector("#d3-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("拼装成功！112-bit 有效强度，且 Ks1=Ks2 时兼容单 DES 硬件！", "Correct! 112-bit strength and backwards compatible with single DES when Ks1=Ks2!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("正确顺序：E(Ks1) → D(Ks2) → E(Ks1)。", "Correct order: E(Ks1) → D(Ks2) → E(Ks1).")}</div>`;
    };
  }

  function labAesECB(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("AES-ECB 独立分块加密演示", "AES-ECB Independent Block Encryption")}</b><span class="lab-pill">No IV</span></div>
      <p class="lab-note">${L("明文 3 块：<code>[PAY $500]</code> <code>[PAY $500]</code> <code>[PAY $999]</code>。点击执行 ECB：", "3 blocks: <code>[PAY $500]</code> <code>[PAY $500]</code> <code>[PAY $999]</code>. Run ECB:")}</p>
      <div class="lab-row"><button id="ecb-go" class="btn btn-primary">🔒 ${L("执行 ECB 加密", "Encrypt with ECB")}</button></div>
      <div id="ecb-out"></div>
    </div>`;
    el.querySelector("#ecb-go").onclick = () => {
      el.querySelector("#ecb-out").innerHTML = `
        <div class="ecb-blocks"><span class="block-chip same">C1: 8F4A-91C2</span><span class="block-chip same">C2: 8F4A-91C2 (${L("完全相同!", "Identical!")})</span><span class="block-chip diff">C3: 1B9E-77D0</span></div>
        <div class="feedback-msg feedback-info">🔍 ${L("相同明文块在 ECB 下输出了完全相同的密文块！", "Identical plaintext blocks produce identical ciphertext blocks in ECB!")}</div>`;
    };
  }

  function labAesCBC(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("AES-CBC 亲手计算首块 IV 异或输入", "AES-CBC Hands-On IV XOR Step")}</b><span class="lab-pill">Random IV</span></div>
      ${flowHTML([
        { title: "IV ⊕ P1", desc: "1010 ⊕ 1100 = ?" },
        { title: "AES_Enc(K)", desc: "→ C1" },
        { title: "C1 ⊕ P2", desc: L("前块密文异或 P2", "Chain C1 into Block 2") },
        { title: "AES_Enc(K)", desc: "→ C2 ≠ C1", cls: "is-ok" }
      ])}
      <p class="lab-note">${L("设随机 <b>IV = 1010</b>，明文首块 <b>P1 = 1100</b>，请先手算喂给 AES 的异或输入 <code>IV ⊕ P1</code>：", "Given random <b>IV = 1010</b> and <b>P1 = 1100</b>, compute <code>IV ⊕ P1</code> fed into AES:")}</p>
      <div class="lab-row">
        <input id="cbc-in" class="lab-input" style="width:110px" placeholder="4 bits..." maxlength="4" />
        <button id="cbc-chk" class="btn btn-primary">${L("验证异或并加密", "Verify & Encrypt")}</button>
      </div>
      <div id="cbc-out"></div>
    </div>`;
    el.querySelector("#cbc-chk").onclick = () => {
      const ok = el.querySelector("#cbc-in").value.trim() === "0110";
      el.querySelector("#cbc-out").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("正确！<code>1010 ⊕ 1100 = 0110</code> 送入 AES 得 C1；下一块再用 C1 异或 P2，即使 P1 = P2 也会变成截然不同的密文！", "Correct! <code>1010 ⊕ 1100 = 0110</code> enters AES → C1; chaining C1 into P2 ensures identical blocks encrypt differently!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("按位异或（同0异1）：1⊕1=0, 0⊕1=1, 1⊕0=1, 0⊕0=0 → 0110。", "Bitwise XOR: 1⊕1=0, 0⊕1=1, 1⊕0=1, 0⊕0=0 → 0110.")}</div>`;
    };
  }

  function labAesStreamModes(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("CFB / OFB / CTR 流式分组模式交互对比", "CFB / OFB / CTR Stream-Like Block Modes")}</b><span class="lab-pill">Parallel CTR</span></div>
      <div class="chip-pool">
        <button class="chip sm-b" data-k="cfb">CFB</button>
        <button class="chip sm-b" data-k="ofb">OFB</button>
        <button class="chip sm-b" data-k="ctr">CTR (Counter)</button>
      </div>
      <div id="sm-out"></div>
    </div>`;
    const m = {
      cfb: L("<b>CFB (密文反馈)：</b>将前一块密文加密后与明文异或，实现流式加密，无需填充。", "<b>CFB (Cipher Feedback):</b> Feeds previous ciphertext back into AES to act as a stream cipher."),
      ofb: L("<b>OFB (输出反馈)：</b>将加密器输出连续反馈生成独立密钥流，传输误码不会扩散到后续块。", "<b>OFB (Output Feedback):</b> Feeds cipher output to build an independent keystream; bit errors don't propagate."),
      ctr: L("<b>CTR (计数器模式)：</b>对 Nonce+计数器 (1, 2, 3...) 加密再异或明文，<b>支持多核完全并行</b>，吞吐 10GB 极快！（切记 Nonce 不可重复）", "<b>CTR (Counter Mode):</b> Encrypts Nonce+Counter (1, 2, 3...) and XORs plaintext—<b>fully parallelizable</b> for 10GB speed! (Never reuse Nonce)")
    };
    const show = (k) => { el.querySelector("#sm-out").innerHTML = `<div class="feedback-msg feedback-ok">${m[k]}</div>`; };
    el.querySelectorAll(".sm-b").forEach((b) => (b.onclick = () => show(b.dataset.k)));
    show("ctr");
  }

  function labPkcSlow(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("10GB 性能压测：对称 vs 非对称", "10GB Benchmark: Symmetric vs Asymmetric")}</b><span class="lab-pill">Speed Test</span></div>
      <div class="lab-row"><button id="bm-go" class="btn btn-primary">▶ ${L("运行 10GB 加密耗时测试", "Run 10GB Speed Benchmark")}</button></div>
      <div id="bm-out"></div>
    </div>`;
    el.querySelector("#bm-go").onclick = () => {
      el.querySelector("#bm-out").innerHTML = `
        <div class="bench-row"><span>AES-CTR</span><div class="bench-bar"><div style="width:6%;background:#16a34a"></div></div><b>${L("12 秒 ✅", "12 sec ✅")}</b></div>
        <div class="bench-row"><span>RSA-2048</span><div class="bench-bar"><div style="width:100%;background:#dc2626"></div></div><b>${L("4.5 小时 💥", "4.5 hrs 💥")}</b></div>`;
    };
  }

  // ==================== M2 实操 ====================
  function labHashMD5(el) {
    const good = simpleHash("NovaApp_v3.0_Official", 128);
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("MD5 文件校验与碰撞实操 (128-bit)", "MD5 Download Check & Collision Lab (128-bit)")}</b><span class="lab-pill">MD5</span></div>
      ${flowHTML([
        { title: L("1. 管理员发布", "1. Admin Publishes"), desc: `NovaApp.exe + MD5: <code>${good}</code>` },
        { title: L("2. 用户下载", "2. User Downloads"), desc: L("本地重算 MD5 比对", "Recompute MD5 locally") }
      ])}
      <div class="lab-row">
        <button id="md5-ok" class="btn btn-outline">✅ ${L("校验正常安装包", "Verify Legit App")}</button>
        <button id="md5-col" class="btn btn-primary">😈 ${L("模拟：用生日攻击造出同 MD5 木马包", "Simulate MD5 Collision Trojan")}</button>
      </div>
      <div id="md5-msg"></div>
    </div>`;
    el.querySelector("#md5-ok").onclick = () => {
      el.querySelector("#md5-msg").innerHTML = `<div class="feedback-msg feedback-ok">✅ ${L(`正常包重算 MD5 = <code>${good}</code>，与官网一致。`, `Legit file MD5 = <code>${good}</code> matches official digest.`)}</div>`;
    };
    el.querySelector("#md5-col").onclick = () => {
      el.querySelector("#md5-msg").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L(`木马包 MD5 竟同样算出 <code>${good}</code>！因 MD5 仅 128-bit，生日攻击将碰撞难度降至 2^(128/2) = 2^64，已被现代算力攻破！`, `Trojanized file ALSO produces MD5 <code>${good}</code>! Birthday Attack cuts 128-bit collision work to 2^64!`)}</div>`;
    };
  }

  function labHashSHA256(el) {
    const off = "NovaApp_v3.0_Official_Build", offH = simpleHash(off, 256);
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("SHA-256 下载校验 + 雪崩效应实验室", "SHA-256 Download Check & Avalanche Lab")}</b><span class="lab-pill">256-bit</span></div>
      <p class="lab-note">${L(`官网公布 SHA-256：<code>${offH}</code>。试改 1 个字符观察雪崩效应：`, `Official SHA-256: <code>${offH}</code>. Modify 1 character to see the Avalanche Effect:`)}</p>
      <div class="lab-row">
        <input id="sh-in" class="lab-input" style="flex:1" value="${off}" />
        <button id="sh-tamper" class="btn btn-outline">😈 ${L("篡改 1 字符", "Tamper 1 Char")}</button>
      </div>
      <div id="sh-out"></div>
    </div>`;
    const calc = () => {
      const h = simpleHash(el.querySelector("#sh-in").value, 256), ok = h === offH;
      el.querySelector("#sh-out").innerHTML = `<div class="feedback-msg ${ok ? "feedback-ok" : "feedback-bad"}">${L("本地重算：", "Local SHA-256:")} <code>${h}</code> — ${ok ? L("✅ 与官网一致，文件完好！", "✅ Matches official digest!") : L("💥 雪崩效应触发，检测到篡改！", "💥 Avalanche Effect! Tampering detected!")}</div>`;
    };
    el.querySelector("#sh-in").oninput = calc;
    el.querySelector("#sh-tamper").onclick = () => { el.querySelector("#sh-in").value = "NovaApp_v3.0_Official_BuilX"; calc(); };
    calc();
  }

  function labPwdNoSalt(el) {
    const h = simpleHash("qwerty123", 256);
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("无盐哈希存库 + 彩虹表测试", "Unsalted Password DB & Rainbow Table Test")}</b><span class="lab-pill">Unsalted</span></div>
      <table class="mini-tbl">
        <tr><th>${L("员工", "User")}</th><th>${L("原始密码", "Password")}</th><th>SHA-256(Password)</th></tr>
        <tr><td>Alice</td><td>qwerty123</td><td><code>${h}</code></td></tr>
        <tr><td>Bob</td><td>qwerty123</td><td><code>${h}</code></td></tr>
      </table>
      <div class="lab-row"><button id="ns-atk" class="btn btn-primary">🌈 ${L("运行彩虹表反查", "Run Rainbow Table Lookup")}</button></div>
      <div id="ns-msg"></div>
    </div>`;
    el.querySelector("#ns-atk").onclick = () => {
      el.querySelector("#ns-msg").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("0.2 秒命中！不仅查出密码是 qwerty123，而且一眼暴露 Alice 和 Bob 密码完全相同！", "Cracked in 0.2s! Exposes 'qwerty123' AND reveals Alice and Bob share the exact same password!")}</div>`;
    };
  }

  function labSalt(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("加盐 (Salt) + 密钥拉伸 (Key Stretching) 实验室", "Unique Salt + Key Stretching Lab")}</b><span class="lab-pill">Password DB</span></div>
      <div class="feedback-msg feedback-info" style="margin-top:0;margin-bottom:10px">
        💡 ${L("<b>什么是密钥拉伸迭代 100,000 次？</b>把 <code>Hash(Salt+密码)</code> 连续套娃算 10 万遍！正常员工登录只算 1 次（~0.1 秒无感），黑客暴力猜 1 亿个密码得算 10 万 × 1 亿次，算力直接崩盘！", "<b>What is 100,000x Key Stretching?</b> Hashing <code>(Salt+Password)</code> 100,000 times in a loop! Normal login takes ~0.1s (unnoticeable), while brute-forcing 100M passwords becomes 100,000x slower!")}
      </div>
      <div class="lab-row">
        <label>${L("迭代次数：", "Iterations:")} <input id="sl-iter" type="range" min="1" max="4" value="3" /> <b id="sl-itxt">100,000</b></label>
        <button id="sl-gen" class="btn btn-primary">🧂 ${L("生成独立随机 Salt", "Generate Unique Salts")}</button>
      </div>
      <div id="sl-out"></div>
    </div>`;
    const cfg = [
      { n: L("1 次 (无拉伸)", "1x (None)"), u: "0.000001s", h: L("1 秒猜完 💥", "1 sec 💥") },
      { n: "1,000x", u: "0.001s", h: L("16 分钟", "16 mins") },
      { n: L("100,000x (推荐)", "100,000x (Recommended)"), u: L("0.1 秒 (无感 ✅)", "0.1s (Smooth ✅)"), h: L("1.1 年 🛡️", "1.1 years 🛡️") },
      { n: "1,000,000x", u: "1.0s", h: L("11 年 🛡️", "11 years 🛡️") }
    ];
    const run = () => {
      const c = cfg[+el.querySelector("#sl-iter").value - 1];
      el.querySelector("#sl-itxt").textContent = c.n;
      const s1 = Math.random().toString(16).slice(2, 8), s2 = Math.random().toString(16).slice(2, 8);
      el.querySelector("#sl-out").innerHTML = `
        <table class="mini-tbl">
          <tr><th>${L("员工", "User")}</th><th>${L("相同密码", "Password")}</th><th>Salt</th><th>Hash(Salt+Pwd)</th></tr>
          <tr><td>Alice</td><td>qwerty123</td><td><code>${s1}</code></td><td><code>${simpleHash(s1 + "qwerty123", 256)}</code></td></tr>
          <tr><td>Bob</td><td>qwerty123</td><td><code>${s2}</code></td><td><code>${simpleHash(s2 + "qwerty123", 256)}</code></td></tr>
        </table>
        <div class="feedback-msg feedback-ok">⏱️ ${L(`正常登录：<b>${c.u}</b> ｜ 黑客离线暴力猜库：<b>${c.h}</b>`, `Normal login: <b>${c.u}</b> | Offline brute force: <b>${c.h}</b>`)}</div>`;
    };
    el.querySelector("#sl-gen").onclick = run; el.querySelector("#sl-iter").oninput = run; run();
  }

  function labApiKeyless(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("无密钥 API 报文双改演示", "Keyless API Dual-Tampering Demo")}</b><span class="lab-pill">No Key</span></div>
      <p class="lab-note">${L("原报文：<code>PAY=$100</code>。点击模拟黑客同时篡改金额并重算 SHA-256：", "Original: <code>PAY=$100</code>. Simulate attacker modifying payload AND recomputing SHA-256:")}</p>
      <div class="lab-row"><button id="ak-go" class="btn btn-primary">😈 ${L("改金额为 $99999 + 重算 SHA-256", "Change to $99999 + Recompute Hash")}</button></div>
      <div id="ak-msg"></div>
    </div>`;
    el.querySelector("#ak-go").onclick = () => {
      el.querySelector("#ak-msg").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L(`服务器收到 <code>PAY=$99999</code> 和新摘要 <code>${simpleHash("PAY=$99999", 256)}</code>，本地重算完全匹配，竟然放行了！`, `Server recomputes <code>${simpleHash("PAY=$99999", 256)}</code> — matches! Forged transfer approved!`)}</div>`;
    };
  }

  function labHMAC(el) {
    const key = "SECRET_API_KEY_99", msg = "TRANSFER:$100->VendorA", goodTag = simpleHash(key + msg, 256);
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("带共享密钥 MAC / HMAC-SHA256 验签", "Keyed MAC / HMAC-SHA256 Verification")}</b><span class="lab-pill">I + Au</span></div>
      <div class="lab-row">
        <input id="hm-in" class="lab-input" style="flex:1" value="${msg}" />
        <button id="hm-atk" class="btn btn-outline">😈 ${L("改成 $99999", "Tamper to $99999")}</button>
      </div>
      <div id="hm-out"></div>
    </div>`;
    const check = () => {
      const ok = simpleHash(key + el.querySelector("#hm-in").value, 256) === goodTag;
      el.querySelector("#hm-out").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("HMAC 匹配！保障完整性 + 真实性（因双方共享密钥 K，不防赖账）。", "HMAC verified! Guarantees Integrity + Authenticity (no Non-repudiation since both share K).")}</div>`
        : `<div class="feedback-msg feedback-bad">🛡️ ${L("验签失败！黑客没有共享密钥 K，算不出合法 HMAC，当场拦截！", "Rejected! Without shared key K, forged HMAC fails immediately!")}</div>`;
    };
    el.querySelector("#hm-in").oninput = check;
    el.querySelector("#hm-atk").onclick = () => { el.querySelector("#hm-in").value = "TRANSFER:$99999->Hacker"; check(); };
    check();
  }

  // ==================== M3 实操 ====================
  function labDH(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("Diffie-Hellman (G=3, n=7) 亲手协商密钥", "Diffie-Hellman (G=3, n=7) Key Exchange")}</b><span class="lab-pill">DLP</span></div>
      <p class="lab-note">${L("公开 <b>G=3, n=7</b>，Alice 私钥 <b>a=2</b>，Bob 私钥 <b>b=4</b>，计算交换值与共享密钥：", "Public <b>G=3, n=7</b>; Alice private <b>a=2</b>, Bob private <b>b=4</b>. Compute:")}</p>
      <div class="lab-row">
        <span>X=3² mod 7=</span><input id="dh-x" class="lab-input" style="width:60px" />
        <span>Y=3⁴ mod 7=</span><input id="dh-y" class="lab-input" style="width:60px" />
        <span>K=</span><input id="dh-k" class="lab-input" style="width:60px" />
        <button id="dh-chk" class="btn btn-primary">${L("验证", "Verify")}</button>
      </div>
      <div id="dh-msg"></div>
    </div>`;
    el.querySelector("#dh-chk").onclick = () => {
      const ok = +el.querySelector("#dh-x").value === 2 && +el.querySelector("#dh-y").value === 4 && +el.querySelector("#dh-k").value === 2;
      el.querySelector("#dh-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("全对！X=2, Y=4, 共享密钥 K = 4² mod 7 = 2！", "Correct! X=2, Y=4, Shared Key K = 4² mod 7 = 2!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("提示：3² mod 7 = 2；3⁴ mod 7 = 4；K = 4² mod 7 = 2。", "Hint: 3² mod 7 = 2; 3⁴ mod 7 = 4; K = 4² mod 7 = 2.")}</div>`;
    };
  }

  function labECDH(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("ECDH vs 传统 DH 密钥长度对比测试", "ECDH vs Classic DH Key-Size Test")}</b><span class="lab-pill">ECDLP</span></div>
      <div class="lab-row"><button id="ec-go" class="btn btn-primary">⚡ ${L("对比 128-bit 等效安全所需密钥长度", "Compare Keys for 128-bit Security")}</button></div>
      <div id="ec-out"></div>
    </div>`;
    el.querySelector("#ec-go").onclick = () => {
      el.querySelector("#ec-out").innerHTML = `
        <div class="bench-row"><span>ECDH</span><div class="bench-bar"><div style="width:12%;background:#16a34a"></div></div><b>256-bit (${L("快·省电 ✅", "Fast & Light ✅")})</b></div>
        <div class="bench-row"><span>Classic DH</span><div class="bench-bar"><div style="width:100%;background:#f59e0b"></div></div><b>3072-bit (${L("长 12 倍", "12x Longer")})</b></div>`;
    };
  }

  function labRSA(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("RSA 密钥生成与加密手算 (p=3, q=11, e=3)", "RSA Keygen & Encryption (p=3, q=11, e=3)")}</b><span class="lab-pill">Factorization</span></div>
      <div class="lab-row">
        <span>n=</span><input id="r-n" class="lab-input" style="width:55px" />
        <span>φ(n)=</span><input id="r-p" class="lab-input" style="width:55px" />
        <span>d=</span><input id="r-d" class="lab-input" style="width:55px" />
        <span>${L("加密 M=2 得 C=", "Enc M=2 → C=")}</span><input id="r-c" class="lab-input" style="width:55px" />
        <button id="r-chk" class="btn btn-primary">${L("验证", "Verify")}</button>
      </div>
      <div id="r-msg"></div>
    </div>`;
    el.querySelector("#r-chk").onclick = () => {
      const ok = +el.querySelector("#r-n").value === 33 && +el.querySelector("#r-p").value === 20 && +el.querySelector("#r-d").value === 7 && +el.querySelector("#r-c").value === 8;
      el.querySelector("#r-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("全对！n=33, φ(n)=20, d=7 (3×7≡1 mod 20), C=2³ mod 33 = 8！", "Correct! n=33, φ(n)=20, d=7, C=2³ mod 33 = 8!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("提示：n=3×11=33；φ(n)=2×10=20；3d mod 20=1→d=7；C=2³ mod 33=8。", "Hint: n=33, φ(n)=20, 3d mod 20=1 → d=7, C=2³ mod 33=8.")}</div>`;
    };
  }

  function labPkRaw(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("裸发公钥中间人掉包实验", "Raw Public Key MiTM Swap Demo")}</b><span class="lab-pill">No CA</span></div>
      <div class="lab-row"><button id="pr-go" class="btn btn-primary">😈 ${L("模拟黑客 Eve 拦截并替换公钥", "Simulate Eve Swapping Public Keys")}</button></div>
      <div id="pr-msg"></div>
    </div>`;
    el.querySelector("#pr-go").onclick = () => {
      el.querySelector("#pr-msg").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("Eve 截获伦敦方的 PK_London，换成自己的 PK_Eve 发给奥克兰！因无 CA 信任链验签，双方毫无察觉，所有机密全被 Eve 解密偷看！", "Eve intercepts PK_London and substitutes PK_Eve! Without CA verification, both sides encrypt directly to Eve!")}</div>`;
    };
  }

  function labPKI(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("PKI / CA 信任链验证 + PKC 现实应用", "PKI / CA Chain of Trust & Real-World PKC")}</b><span class="lab-pill">X.509</span></div>
      ${flowHTML([
        { title: "Root CA", desc: L("预装在操作系统", "Pre-installed in OS") },
        { title: "Intermediate CA", desc: L("根 CA 私钥签发", "Signed by Root CA") },
        { title: L("合作方 X.509 证书", "Partner X.509 Cert"), desc: L("绑定身份 + 公钥", "Binds ID + Public Key"), cls: "is-ok" }
      ])}
      <div class="chip-pool">
        <button class="chip pki-b" data-k="self">⚠️ ${L("自签名证书", "Self-Signed Cert")}</button>
        <button class="chip pki-b" data-k="ssh">🔑 ${L("SSH / 智能卡 / 电子护照", "SSH / Smart Card / e-Passport")}</button>
        <button class="chip pki-b" data-k="set">💳 ${L("SET 为何失败？", "Why Did SET Fail?")}</button>
      </div>
      <div id="pki-msg"></div>
    </div>`;
    const m = {
      self: L("自签名证书不在 Root CA 信任链中，浏览器立即红屏拦截。", "Self-signed certs lack Root CA backing and trigger browser security warnings."),
      ssh: L("SSH 用非对称密钥免密认证；智能卡与电子护照用内置芯片证书防伪。", "SSH uses key-pair auth; Smart Cards and e-Passports embed chip certificates."),
      set: L("SET 因运行低效且强迫每个普通消费者办理个人证书，门槛过高而失败。", "SET failed because it was slow and forced every consumer to obtain a personal certificate.")
    };
    el.querySelectorAll(".pki-b").forEach((b) => (b.onclick = () => { el.querySelector("#pki-msg").innerHTML = `<div class="feedback-msg feedback-info">${m[b.dataset.k]}</div>`; }));
  }

  function labContractHmac(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("法庭质证：为什么 HMAC 无法防赖账？", "Court Test: Why HMAC Fails Non-Repudiation")}</b><span class="lab-pill">Shared K</span></div>
      <div class="lab-row"><button id="ch-go" class="btn btn-primary">⚖️ ${L("模拟对方在法庭否认签署合同", "Simulate Partner Denying Contract")}</button></div>
      <div id="ch-msg"></div>
    </div>`;
    el.querySelector("#ch-go").onclick = () => {
      el.querySelector("#ch-msg").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("对方律师：“你我双方都持有同一把共享密钥 K，你完全可以自己算出一模一样的 HMAC 陷害我们！”法官判定无法证明签署方！", "Opposing Counsel: 'Both parties share key K—you could have generated that HMAC yourself!' Non-repudiation fails!")}</div>`;
    };
  }

  function labDSASign(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("数字签名：先哈希再私钥签名 (RSA / DSA / ECDSA)", "Digital Signature: Hash-then-Sign")}</b><span class="lab-pill">Non-repudiation</span></div>
      ${flowHTML([
        { title: L("1. 500万合同", "1. $5M Contract"), desc: "PDF" },
        { title: "2. SHA-256", desc: L("压成定长摘要提速", "Fixed digest for speed") },
        { title: L("3. 私钥签名", "3. Private Sign"), desc: L("全网仅签署方持有", "Unique private key"), cls: "is-ok" },
        { title: L("4. 公钥验签", "4. Public Verify"), desc: L("比对摘要防篡改", "Verify digest match") }
      ])}
      <div class="lab-row"><button id="ds-t" class="btn btn-primary">🔍 ${L("测试：偷改合同金额后验签", "Test: Tamper Amount & Verify")}</button></div>
      <div id="ds-msg"></div>
    </div>`;
    el.querySelector("#ds-t").onclick = () => {
      el.querySelector("#ds-msg").innerHTML = `<div class="feedback-msg feedback-ok">🛡️ ${L("公钥解开的签名摘要与本地重算哈希瞬间不符！且原合同验签通过后，对方绝无法抵赖！", "Tampering immediately fails signature verification, and valid signatures legally prevent repudiation!")}</div>`;
    };
  }

  // ==================== M4 实操（漏洞识别 + 消除） ====================
  function labSocEng(el) {
    const cases = [
      { log: L("群发邮件《包裹待签收，点链接填银行卡》发给全公司 500 人", "Mass email sent to all 500 staff asking for bank card details"), ans: "Phishing" },
      { log: L("专门针对财务小张定制邮件，精准提到昨天对接的供应商名", "Tailored email to Finance staff citing yesterday's exact vendor"), ans: "Spear Phishing" },
      { log: L("伪造董事长签名发给 CFO，要求立刻秘密汇款 500 万", "Fake CEO email ordering the CFO to wire $5M urgently"), ans: "Whaling" },
      { log: L("员工手动敲对了网银官方域名，却被篡改的 DNS 跳到假站", "User typed the exact bank URL manually, yet poisoned DNS redirected to a fake site"), ans: "Pharming" },
      { log: L("邮件正文无文字，只放一张写满诱导文字的 JPG 图片绕过过滤", "Spam embeds text inside a JPG image to bypass text filters"), ans: "Image Spam" }
    ];
    let idx = 0, score = 0;
    const render = () => {
      if (idx >= cases.length) {
        el.innerHTML = `<div class="lab-box"><div class="feedback-msg feedback-ok">🎉 ${L(`5/5 社工漏洞全部识别消除！（首判 ${score}/5）`, `All 5 social engineering alerts resolved! (${score}/5)`)} <button id="se-re" class="btn btn-outline">${L("重玩", "Replay")}</button></div></div>`;
        el.querySelector("#se-re").onclick = () => { idx = 0; score = 0; render(); }; return;
      }
      const c = cases[idx];
      el.innerHTML = `<div class="lab-box">
        <div class="lab-head"><b>🎣 ${L(`排查社工告警 (${idx + 1}/5)`, `Social Engineering Alert (${idx + 1}/5)`)}</b><span class="lab-pill">SOC</span></div>
        <div class="soc-alert">📩 ${c.log}</div>
        <div class="chip-pool">${["Phishing", "Spear Phishing", "Whaling", "Pharming", "Image Spam"].map((o) => `<button class="chip se-opt" data-v="${o}">${o}</button>`).join("")}</div>
        <div id="se-msg"></div>
      </div>`;
      el.querySelectorAll(".se-opt").forEach((b) => (b.onclick = () => {
        const ok = b.dataset.v === c.ans; if (ok) score++;
        el.querySelector("#se-msg").innerHTML = `<div class="feedback-msg ${ok ? "feedback-ok" : "feedback-bad"}">${ok ? "✅ " + L("识别并消除！", "Identified & blocked!") : "❌ " + L(`应为 <b>${c.ans}</b>`, `Correct: <b>${c.ans}</b>`)} <button id="se-n" class="btn btn-primary" style="margin-left:8px">${L("下一条 ➔", "Next ➔")}</button></div>`;
        el.querySelector("#se-n").onclick = () => { idx++; render(); };
      }));
    };
    render();
  }

  function labMalware8(el) {
    const waves = [
      { log: L("附着在《报销模板.exe》宿主中，双击后感染本机其他 .exe。", "Attaches to host .exe; replicates when user runs it."), ans: "Virus", cure: L("需宿主+会复制 → 隔离宿主并杀毒", "Host+Replicates → Quarantine & AV scan") },
      { log: L("无需宿主无需点击，自动扫描内网 445 端口自我复制占满带宽。", "Standalone, zero clicks; scans port 445 and floods LAN."), ans: "Worm", cure: L("独立+会复制 → 断网封端口打补丁", "Standalone+Replicates → Isolate & patch") },
      { log: L("伪装成免费《年终奖计算器》骗安装，不复制但悄悄开后门。", "Disguised as bonus calculator; non-replicating backdoor."), ans: "Trojan", cure: L("需宿主+不复制 → 卸载并封外连", "Host+No-replicate → Remove & block C2") },
      { log: L("硬盘零落地文件！纯驻留内存 (RAM) 借 PowerShell 窃密。", "Zero disk files! Lives purely in RAM via PowerShell."), ans: "Fileless", cure: L("纯内存 → 监控 PowerShell 并清 RAM", "RAM-only → Monitor PowerShell & clear RAM") },
      { log: L("每次复制都自加密变形，1st Gen 特征码杀软完全抓不住！", "Encrypts/mutates signature on each copy; evades 1st-Gen AV."), ans: "Polymorphic", cure: L("多态变形 → 升级 4th Gen AV + Sandboxing 沙箱", "Mutating → 4th-Gen AV + Sandboxing") },
      { log: L("批量加密全盘财务文档并弹窗索要比特币赎金。", "Encrypts all finance files and demands Bitcoin ransom."), ans: "Ransomware", cure: L("勒索 → 立即断网 + 用离线洁净备份恢复", "Ransomware → Isolate + restore offline backup") },
      { log: L("潜伏在薪资代码里，检测到某员工离职即触发删库。", "Dormant in payroll code; wipes DB when employee is removed."), ans: "Logic Bomb", cure: L("条件触发 → 代码审计 + 最小权限", "Trigger-based → Code audit + Least privilege") },
      { log: L("受黑客 C&C 指挥发 DDoS，且主机 USB 被插物理窃听接头！", "Controlled by C&C for DDoS + physical USB keylogger plugged in!"), ans: "Botnet / Hardware Keylogger", cure: L("封 C&C + 物理巡检拔除硬件记录器", "Block C&C + physical inspection") }
    ];
    let idx = 0, hit = 0;
    const opts = waves.map((w) => w.ans);
    const render = () => {
      if (idx >= waves.length) {
        el.innerHTML = `<div class="lab-box"><div class="feedback-msg feedback-ok">🎉 ${L(`8 类恶意软件全部识别并清除！（首判 ${hit}/8）`, `All 8 malware strains identified & cured! (${hit}/8)`)} <button id="mw-re" class="btn btn-outline">${L("重玩", "Replay")}</button></div></div>`;
        el.querySelector("#mw-re").onclick = () => { idx = 0; hit = 0; render(); }; return;
      }
      const w = waves[idx];
      el.innerHTML = `<div class="lab-box">
        <div class="lab-head"><b>🦠 ${L(`恶意软件识别与清除 (${idx + 1}/8)`, `Malware Triage & Cure (${idx + 1}/8)`)}</b><span class="lab-pill">SOC</span></div>
        <div class="soc-alert">🚨 ${w.log}</div>
        <div class="chip-pool">${opts.map((o) => `<button class="chip mw-opt" data-v="${o}">${o}</button>`).join("")}</div>
        <div id="mw-msg"></div>
      </div>`;
      el.querySelectorAll(".mw-opt").forEach((b) => (b.onclick = () => {
        const ok = b.dataset.v === w.ans; if (ok) hit++;
        el.querySelector("#mw-msg").innerHTML = `<div class="feedback-msg ${ok ? "feedback-ok" : "feedback-bad"}">${ok ? "✅ " : "❌ "}<b>${w.ans}</b> ｜ 💊 ${w.cure} <button id="mw-n" class="btn btn-primary" style="margin-left:8px">${L("下一波 ➔", "Next ➔")}</button></div>`;
        el.querySelector("#mw-n").onclick = () => { idx++; render(); };
      }));
    };
    render();
  }

  function labDollsAvDdos(el) {
    const flaws = [
      { txt: L("漏洞 1：实习生账号竟然拥有财务库删除权限", "Flaw 1: Intern account has DELETE rights on Finance DB"), ans: "Least Privilege" },
      { txt: L("漏洞 2：Web 服务器对外暴露了精确版本号与补丁号", "Flaw 2: Web server broadcasts exact OS & version banners"), ans: "Obscurity" },
      { txt: L("漏洞 3：登录页面允许无限次试错密码不锁定", "Flaw 3: Login portal allows unlimited password guesses"), ans: "Limiting" },
      { txt: L("漏洞 4：仅靠单层防火墙，内网无杀软也无 MFA", "Flaw 4: Only a single firewall—no AV and no MFA inside"), ans: "Defense in Depth" },
      { txt: L("漏洞 5：防火墙堆了 8000 条混乱冲突规则没人看得懂", "Flaw 5: 8,000 tangled, conflicting firewall rules"), ans: "Simplicity" }
    ];
    let idx = 0;
    const render = () => {
      if (idx >= flaws.length) {
        el.innerHTML = `<div class="lab-box">
          <div class="feedback-msg feedback-ok">🎉 ${L("5 项 DOLLS 架构漏洞全部修复！再复习 DDoS 三道防线：", "All 5 DOLLS flaws fixed! DDoS 3 Lines of Defense:")}</div>
          ${flowHTML([
            { badge: L("事前防", "Before"), title: "Prevent", desc: L("加固主机防沦为肉鸡", "Harden hosts against botnets") },
            { badge: L("事中滤", "During"), title: "Filter", desc: L("流量清洗与限流", "Scrubbing & rate limiting"), cls: "is-ok" },
            { badge: L("事后追", "After"), title: "Trace", desc: L("日志追踪溯源", "Log tracing & attribution") }
          ])}
        </div>`; return;
      }
      const f = flaws[idx];
      el.innerHTML = `<div class="lab-box">
        <div class="lab-head"><b>🛡️ ${L(`DOLLS 架构漏洞修复 (${idx + 1}/5)`, `DOLLS Flaw Remediation (${idx + 1}/5)`)}</b><span class="lab-pill">DOLLS</span></div>
        <div class="soc-alert">⚠️ ${f.txt}</div>
        <div class="chip-pool">${["Defense in Depth", "Obscurity", "Least Privilege", "Limiting", "Simplicity"].map((o) => `<button class="chip dl-o" data-v="${o}">${o}</button>`).join("")}</div>
        <div id="dl-msg"></div>
      </div>`;
      el.querySelectorAll(".dl-o").forEach((b) => (b.onclick = () => {
        const ok = b.dataset.v === f.ans;
        el.querySelector("#dl-msg").innerHTML = `<div class="feedback-msg ${ok ? "feedback-ok" : "feedback-bad"}">${ok ? "✅ " + L("修复成功！", "Fixed!") : "❌ " + L(`对应原则：<b>${f.ans}</b>`, `Matches: <b>${f.ans}</b>`)} <button id="dl-n" class="btn btn-primary" style="margin-left:8px">${L("下一条 ➔", "Next ➔")}</button></div>`;
        el.querySelector("#dl-n").onclick = () => { idx++; render(); };
      }));
    };
    render();
  }

  // ==================== M5 (Ch 8) & M6 (Ch 9) 全部互动实操 ====================
  function labPwdSingle(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("密码 4 大攻击面互动排查", "4 Password Attack Surfaces Explorer")}</b><span class="lab-pill">Know</span></div>
      <div class="chip-pool">
        <button class="chip ps-b" data-k="rest">${L("1. 静止 (At Rest)", "1. At Rest")}</button>
        <button class="chip ps-b" data-k="trans">${L("2. 传输 (In Transit)", "2. In Transit")}</button>
        <button class="chip ps-b" data-k="use">${L("3. 使用 (In Use)", "3. In Use")}</button>
        <button class="chip ps-b" data-k="user">${L("4. 用户 (User)", "4. User")}</button>
      </div>
      <div id="ps-out"></div>
    </div>`;
    const m = {
      rest: L("数据库泄露 → 彩虹表 / 掩码攻击 (Mask Attack)。防线：加盐 Salt + 密钥拉伸。", "DB breach → Rainbow Tables / Mask Attacks. Fix: Salt + Key Stretching."),
      trans: L("未加密线路嗅探截获。防线：HTTPS/TLS、CHAP/MS-CHAP v2。", "Wire sniffing. Fix: TLS, CHAP / MS-CHAP v2."),
      use: L("终端木马或物理硬件键盘记录器截获击键。", "Keyloggers (software or hardware) capturing keystrokes."),
      user: L("肩窥 (Shoulder Surfing)、翻垃圾桶 (Dumpster Diving)、密码复用多米诺效应。缓解：CAPTCHA、锁号、密码历史。", "Shoulder Surfing, Dumpster Diving, Password Reuse domino effect. Mitigate with CAPTCHA, lockout & password history.")
    };
    const show = (k) => { el.querySelector("#ps-out").innerHTML = `<div class="feedback-msg feedback-info">${m[k]}</div>`; };
    el.querySelectorAll(".ps-b").forEach((b) => (b.onclick = () => show(b.dataset.k)));
    show("user");
  }

  function labRFID(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("无源 RFID 与电子护照 MRZ/OCR 解锁测试", "Passive RFID & e-Passport MRZ/OCR Lab")}</b><span class="lab-pill">Have</span></div>
      <div class="lab-row">
        <button id="rf-closed" class="btn btn-outline">😈 ${L("合上护照隔包偷读芯片", "Skim Closed Passport")}</button>
        <button id="rf-open" class="btn btn-primary">📖 ${L("翻开护照光学扫描 MRZ/OCR", "Open & Scan MRZ/OCR")}</button>
      </div>
      <div id="rfid-msg"></div>
    </div>`;
    el.querySelector("#rf-closed").onclick = () => { el.querySelector("#rfid-msg").innerHTML = `<div class="feedback-msg feedback-ok">🛡️ ${L("偷读失败！未光学读取 MRZ 机读区无法派生访问密钥，无源 RFID 芯片拒绝回应！", "Blocked! Without optical MRZ scan to derive the access key, passive RFID refuses to answer!")}</div>`; };
    el.querySelector("#rf-open").onclick = () => { el.querySelector("#rfid-msg").innerHTML = `<div class="feedback-msg feedback-info">✅ ${L("OCR 扫描 MRZ 派生密钥成功，边检合法读取芯片数据！（另记三类：无源/半无源/有源）", "MRZ scanned via OCR → key derived → authorized border check succeeds! (Types: Passive / Semi-passive / Active)")}</div>`; };
  }

  function labBiometrics(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("生物识别：FRR (Type I) vs FAR (Type II) 阈值调优", "Biometrics: FRR (Type I) vs FAR (Type II) Tuner")}</b><span class="lab-pill">Are</span></div>
      <div class="lab-row">
        <label>${L("严格度阈值：", "Threshold:")} <input id="bio-sl" type="range" min="1" max="10" value="7" /></label>
        <button id="bio-cmp" class="btn btn-outline">👁️ ${L("虹膜 vs 视网膜", "Iris vs Retina")}</button>
      </div>
      <div id="bio-out"></div>
    </div>`;
    const update = () => {
      const v = +el.querySelector("#bio-sl").value, frr = (v * 0.8).toFixed(1), far = ((11 - v) * 0.9).toFixed(1);
      el.querySelector("#bio-out").innerHTML = `
        <div class="ecb-blocks">
          <span class="block-chip">FRR (Type I ${L("拒真", "False Reject")}): <b>${frr}%</b></span>
          <span class="block-chip ${far > 3 ? "same" : "diff"}">FAR (Type II ${L("认假·风险最大", "False Accept · Highest Risk")}): <b>${far}%</b></span>
        </div>
        <div class="feedback-msg ${far > 3 ? "feedback-bad" : "feedback-ok"}">${far > 3 ? L("⚠️ 阈值太松，FAR 过高！", "⚠️ Threshold too loose—high FAR!") : L("✅ 严格阈值压低 FAR！", "✅ Tight threshold minimizes FAR!")} (1:N Identification vs 1:1 Verification)</div>`;
    };
    el.querySelector("#bio-sl").oninput = update;
    el.querySelector("#bio-cmp").onclick = () => { el.querySelector("#bio-out").innerHTML += `<div class="feedback-msg feedback-info">👁️ ${L("视网膜 (Retina) 需近距红外扫描排斥感强；虹膜 (Iris) 非接触拍照易接受。", "Retina needs intrusive close-up IR scan; Iris is contactless and user-friendly.")}</div>`; };
    update();
  }

  function labMFA(el) {
    const picked = new Set();
    const parts = [
      { id: "pwd", cat: "Know", name: L("账号密码 (Know)", "Password (Know)") },
      { id: "pin", cat: "Know", name: L("4位 PIN 码 (Know)", "4-Digit PIN (Know)") },
      { id: "otp", cat: "Have", name: L("手机 OTP / 智能卡 (Have)", "Phone OTP / Smart Card (Have)") },
      { id: "iris", cat: "Are", name: L("虹膜 / 指纹 (Are)", "Iris / Fingerprint (Are)") }
    ];
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("亲手拼装合规 MFA (组合 ≥2 种不同类别零件)", "Build Compliant MFA (Combine ≥2 Distinct Categories)")}</b><span class="lab-pill">MFA</span></div>
      <div class="chip-pool">${parts.map((p) => `<button class="chip mfa-p" data-id="${p.id}">${p.name}</button>`).join("")}</div>
      <div id="mfa-out" class="feedback-msg feedback-info">${L("请点击勾选 2 个零件...", "Click 2 factors to test...")}</div>
    </div>`;
    el.querySelectorAll(".mfa-p").forEach((b) => (b.onclick = () => {
      const id = b.dataset.id;
      if (picked.has(id)) { picked.delete(id); b.classList.remove("active-chip"); }
      else if (picked.size < 2) { picked.add(id); b.classList.add("active-chip"); }
      if (picked.size < 2) { el.querySelector("#mfa-out").className = "feedback-msg feedback-info"; el.querySelector("#mfa-out").textContent = `${picked.size}/2...`; return; }
      const cats = new Set([...picked].map((i) => parts.find((p) => p.id === i).cat));
      const ok = cats.size >= 2;
      el.querySelector("#mfa-out").className = `feedback-msg ${ok ? "feedback-ok" : "feedback-bad"}`;
      el.querySelector("#mfa-out").innerHTML = ok
        ? `✅ ${L(`合规 MFA！你组合了 <code>${[...cats].join(" + ")}</code> 两种不同类别！`, `Valid MFA! Combined <code>${[...cats].join(" + ")}</code>!`)}`
        : `❌ ${L("伪 MFA！密码和 PIN 同属 Know 类别，请换一个 Have 或 Are 零件！", "Fake MFA! Password + PIN are both 'Know'—pick a Have or Are factor!")}`;
    }));
  }

  function labPAP(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("PAP 明文传输抓包实验", "PAP Plaintext Packet Capture")}</b><span class="lab-pill">PAP</span></div>
      <div class="lab-row"><button id="pap-s" class="btn btn-primary">📡 ${L("发送登录请求并开启嗅探器", "Send Login & Sniff Packet")}</button></div>
      <div id="pap-m"></div>
    </div>`;
    el.querySelector("#pap-s").onclick = () => {
      el.querySelector("#pap-m").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("嗅探器直接读出明文：<code>user=alice & pwd=Nova2026</code>！", "Sniffer captures plaintext: <code>user=alice & pwd=Nova2026</code>!")}</div>`;
    };
  }

  function labCHAP(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("CHAP 三次握手：亲手组装客户端响应包", "CHAP 3-Way Handshake: Build Client Response")}</b><span class="lab-pill">1-Way Auth</span></div>
      <p class="lab-note">${L("Server 刚发来随机数 <code>Challenge = 84920</code>。请选择客户端应当回传给 Server 的正确载荷：", "Server sent random <code>Challenge = 84920</code>. Pick the exact payload Client must send back:")}</p>
      <div class="chip-pool">
        <button class="chip ch-o" data-ok="0">Plaintext Password ("Nova2026")</button>
        <button class="chip ch-o" data-ok="1">Hash(84920 + Password)</button>
        <button class="chip ch-o" data-ok="0">Challenge Only (84920)</button>
      </div>
      <div id="ch-m"></div>
    </div>`;
    el.querySelectorAll(".ch-o").forEach((b) => (b.onclick = () => {
      el.querySelector("#ch-m").innerHTML = b.dataset.ok === "1"
        ? `<div class="feedback-msg feedback-ok">✅ ${L("组装正确！明文密码绝不发上网，Server 本地用同一公式重算比对即可！（局限：仅单向认证）", "Correct! Plaintext password never crosses the wire; Server recomputes to verify! (Limitation: 1-way only)")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("错！CHAP 必须把 Challenge + Password 一起做哈希回传，绝不传明文密码！", "Wrong! CHAP hashes (Challenge + Password) so the password never travels in clear!")}</div>`;
    }));
  }

  function labMSCHAPv2(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("MS-CHAP v2 双向认证 + VPN / SSH 场景匹配", "MS-CHAP v2 Mutual Auth + VPN / SSH")}</b><span class="lab-pill">Mutual</span></div>
      <div class="chip-pool">
        <button class="chip ms-b" data-k="mut">🔄 ${L("验证双向防假服务器", "Test Mutual Auth")}</button>
        <button class="chip ms-b" data-k="vpn">🌐 ${L("Remote-access vs Site-to-site VPN", "Remote-access vs Site-to-site VPN")}</button>
        <button class="chip ms-b" data-k="ssh">💻 ${L("SSH 远程管理", "SSH Remote CLI")}</button>
      </div>
      <div id="ms-m"></div>
    </div>`;
    const m = {
      mut: L("✅ 客户端与服务器互相核验挑战哈希，假冒接入点当场穿帮！", "✅ Client and server authenticate each other—rogue servers are rejected!"),
      vpn: L("🌐 Remote-access VPN 供出差员工个人连公司；Site-to-site VPN 连接两地分公司机房。", "🌐 Remote-access VPN connects travelers; Site-to-site VPN links two branch offices."),
      ssh: L("💻 SSH 提供全加密远程命令行与文件传输通道，替代不安全的 Telnet。", "💻 SSH encrypts remote CLI administration and file transfers.")
    };
    el.querySelectorAll(".ms-b").forEach((b) => (b.onclick = () => { el.querySelector("#ms-m").innerHTML = `<div class="feedback-msg feedback-ok">${m[b.dataset.k]}</div>`; }));
  }

  function labKDC(el) {
    let step = 0;
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("Kerberos (KDC 纯对称加密) M1 / M2 票据交互演练", "Kerberos (Symmetric KDC) M1 / M2 Ticket Stepper")}</b><span class="lab-pill">M1 & M2</span></div>
      <div class="lab-row"><button id="kd-s" class="btn btn-primary">🎟️ ${L("执行下一步票据签发", "Next Ticket Step")}</button></div>
      <div id="kd-m" class="feedback-msg feedback-info">${L("点击体验 M1 → M2 两步单点登录与 AD/LDAP 目录树！", "Click to step through M1 → M2 SSO and AD/LDAP!")}</div>
    </div>`;
    const msgs = [
      L("<b>M1 步骤：</b>Client 向 AS (认证服务) 认证，用纯对称加密领取 <b>TGT (票据授予票据)</b>。", "<b>M1 Step:</b> Client authenticates to AS (pure symmetric crypto) and gets a <b>TGT</b>."),
      L("<b>M2 步骤：</b>Client 出示 TGT 向 TGS 换取文件服务器的 <b>Service Ticket + 会话密钥</b>。", "<b>M2 Step:</b> Client presents TGT to TGS for a <b>Service Ticket + session key</b>."),
      L("<b>AD / LDAP (DIT/DIB)：</b>500 人只需各与 KDC 共享 1 把密钥，彻底消灭 N(N-1)/2 密钥爆炸！", "<b>AD / LDAP (DIT/DIB):</b> Each user shares just 1 key with KDC, eliminating N(N-1)/2 key explosion!")
    ];
    el.querySelector("#kd-s").onclick = () => { el.querySelector("#kd-m").innerHTML = msgs[step % 3]; step++; };
  }

  function labRADIUS(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("RADIUS 协议配置核验 (vs TACACS+)", "RADIUS Protocol & Packet Check (vs TACACS+)")}</b><span class="lab-pill">AAA</span></div>
      <p class="lab-note">${L("请为 RADIUS 选出正确的【传输协议 + 加密范围】组合：", "Select the exact [Transport + Encryption Scope] used by RADIUS:")}</p>
      <div class="chip-pool">
        <button class="chip rd-o" data-ok="1">${L("UDP · 仅加密密码字段", "UDP · Encrypts Password Only")}</button>
        <button class="chip rd-o" data-ok="0">${L("TCP · 全数据包加密", "TCP · Full Packet Encrypted")}</button>
        <button class="chip rd-o" data-ok="0">${L("UDP · 完全明文不加密", "UDP · Plaintext")}</button>
      </div>
      <div id="rd-m"></div>
    </div>`;
    el.querySelectorAll(".rd-o").forEach((b) => (b.onclick = () => {
      el.querySelector("#rd-m").innerHTML = b.dataset.ok === "1"
        ? `<div class="feedback-msg feedback-ok">✅ ${L("正确！RADIUS 走 <b>UDP</b> 且<b>仅加密密码</b>（TCP 全包加密是 TACACS+！）。Accounting 记账用于审计/计费/排障/容量规划。", "Correct! RADIUS uses <b>UDP</b> and encrypts <b>password only</b> (TCP full-packet is TACACS+!). Accounting covers auditing, billing, troubleshooting & capacity planning.")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("别记串啦！TCP 全包加密是 TACACS+，RADIUS 是 UDP + 仅加密密码！", "Don't mix them up! TCP full-packet is TACACS+; RADIUS is UDP + password-only!")}</div>`;
    }));
  }

  function labTACACS(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("TACACS+ (TCP · 全包加密 + 独立命令授权)", "TACACS+ (TCP · Full Enc + Command AuthZ)")}</b><span class="lab-pill">TCP</span></div>
      <div class="chip-pool">
        <button class="chip tc-b" data-ok="1">show running-config</button>
        <button class="chip tc-b" data-ok="0">erase startup-config (删路由配置!)</button>
      </div>
      <div id="tc-m"></div>
    </div>`;
    el.querySelectorAll(".tc-b").forEach((b) => (b.onclick = () => {
      el.querySelector("#tc-m").innerHTML = b.dataset.ok === "1"
        ? `<div class="feedback-msg feedback-ok">✅ ${L("TCP 全包加密传输，独立 Authorization 模块批准只读命令！", "Encrypted over TCP; separate Authorization module approves read-only command!")}</div>`
        : `<div class="feedback-msg feedback-bad">🛡️ ${L("独立 Authorization 模块当场拦截高危删除命令，并写入 Accounting 审计日志！", "Separate Authorization module blocks destructive command and logs it!")}</div>`;
    }));
  }

  function labDAC(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("DAC (自主访问控制) 权限与木马继承测试", "DAC Owner Permission & Trojan Test")}</b><span class="lab-pill">DAC</span></div>
      <div class="lab-row"><button id="dac-t" class="btn btn-primary">😈 ${L("模拟 Alice 误点木马程序", "Simulate Alice Running a Trojan")}</button></div>
      <div id="dac-m"></div>
    </div>`;
    el.querySelector("#dac-t").onclick = () => {
      el.querySelector("#dac-m").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("木马以 Alice 身份运行，自动继承她的 DAC 拥有者权限，直接把机密薪资表改成了公开可读！", "Trojan inherits Alice's DAC owner rights and changes payroll permissions to Public!")}</div>`;
    };
  }

  function labMAC(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("MAC (Bell-LaPadula) 两条铁律实时测试", "MAC (Bell-LaPadula) Interactive Test")}</b><span class="lab-pill">No Read Up / No Write Down</span></div>
      <p class="lab-note">${L("当前用户密级：<b>Secret</b>。点击测试不同读写操作：", "Current clearance: <b>Secret</b>. Test read/write actions:")}</p>
      <div class="chip-pool">
        <button class="chip mac-b" data-k="ru">📖 ${L("读 Top Secret (绝密)", "Read Top Secret")}</button>
        <button class="chip mac-b" data-k="wd">✏️ ${L("写 Unclassified (公开)", "Write Unclassified")}</button>
        <button class="chip mac-b" data-k="ok">📖 ${L("读同级 Secret", "Read Secret")}</button>
      </div>
      <div id="mac-m"></div>
    </div>`;
    const m = {
      ru: { ok: false, txt: L("🛡️ 拦截！违反 No Read Up（不向上读）！", "🛡️ Denied! Violates No Read Up!") },
      wd: { ok: false, txt: L("🛡️ 拦截！违反 No Write Down（不向下写，防木马泄密）！", "🛡️ Denied! Violates No Write Down (stops Trojan leaks)!") },
      ok: { ok: true, txt: L("✅ 放行！符合 Bell-LaPadula 强制规则。", "✅ Allowed! Complies with Bell-LaPadula.") }
    };
    el.querySelectorAll(".mac-b").forEach((b) => (b.onclick = () => {
      const r = m[b.dataset.k]; el.querySelector("#mac-m").innerHTML = `<div class="feedback-msg ${r.ok ? "feedback-ok" : "feedback-bad"}">${r.txt}</div>`;
    }));
  }

  function labRBAC(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("RBAC (基于角色) 岗位切换自动换权", "RBAC Role Switcher")}</b><span class="lab-pill">RBAC</span></div>
      <div class="lab-row">
        <span>${L("切换角色：", "Role:")}</span>
        <select id="rb-sel" class="lab-input">
          <option value="intern">Intern</option>
          <option value="fin">Finance</option>
          <option value="admin">SysAdmin</option>
        </select>
      </div>
      <div id="rb-out"></div>
    </div>`;
    const map = {
      intern: L("仅读公共文档（禁访财务库）", "Read public docs only (no Finance DB)"),
      fin: L("读写财务报表（自动收回实习生旧权）", "Read/Write Finance (old rights auto-revoked)"),
      admin: L("管理服务器与账号（受审计约束）", "Manage servers & accounts (audited)")
    };
    const draw = () => { el.querySelector("#rb-out").innerHTML = `<div class="feedback-msg feedback-ok">✅ ${map[el.querySelector("#rb-sel").value]}</div>`; };
    el.querySelector("#rb-sel").onchange = draw; draw();
  }

  function labRuleACL(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔧 ${L("Rule-based (基于规则) 访问测试", "Rule-Based Access Control Tester")}</b><span class="lab-pill">Time & IP</span></div>
      <p class="lab-note"><code>ALLOW 09:00-18:00 & Internal IP</code> | <code>DENY Others</code></p>
      <div class="chip-pool">
        <button class="chip rl-b" data-ok="1">14:30 · 10.0.1.22 (Internal)</button>
        <button class="chip rl-b" data-ok="0">03:15 · 203.0.113.9 (External)</button>
      </div>
      <div id="rl-m"></div>
    </div>`;
    el.querySelectorAll(".rl-b").forEach((b) => (b.onclick = () => {
      el.querySelector("#rl-m").innerHTML = b.dataset.ok === "1"
        ? `<div class="feedback-msg feedback-ok">✅ ${L("命中放行规则！", "Allowed by policy!")}</div>`
        : `<div class="feedback-msg feedback-bad">🛡️ ${L("非工作时间 + 外部 IP，当场拦截！", "Off-hours + external IP—denied!")}</div>`;
    }));
  }

  // ==================== M7 (Ch 10 灾前：RAID + 机房四防) & M8 (Ch 10 灾后：冷温热 + 取证) ====================
  function labRaid0(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>💾 RAID 0 (${L("条带化 · 0 容错", "Striping · 0 Tolerance")})</b><span class="lab-pill">100% Cap</span></div>
      <div class="disk-grid"><div class="disk-card ok"><b>Disk 1</b><div>A | C</div></div><div class="disk-card ok" id="r0-d2"><b>Disk 2</b><div>B | D</div></div></div>
      <button id="r0-kill" class="btn btn-primary">💥 ${L("拔掉 Disk 2", "Kill Disk 2")}</button>
      <div id="r0-msg"></div>
    </div>`;
    el.querySelector("#r0-kill").onclick = () => {
      el.querySelector("#r0-d2").className = "disk-card dead"; el.querySelector("#r0-d2").innerHTML = "<b>Disk 2 ❌</b><div>LOST</div>";
      el.querySelector("#r0-msg").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("零容错！坏 1 盘全组数据毁灭！", "Zero redundancy—all striped data destroyed!")}</div>`;
    };
  }

  function labRaid1(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>💾 RAID 1 (${L("双盘镜像", "Mirroring")})</b><span class="lab-pill">50% Cap</span></div>
      <div class="disk-grid"><div class="disk-card ok"><b>Disk 1</b><div>A | B</div></div><div class="disk-card ok" id="r1-d2"><b>Disk 2</b><div>A | B</div></div></div>
      <button id="r1-kill" class="btn btn-primary">💥 ${L("拔掉 Disk 2", "Kill Disk 2")}</button>
      <div id="r1-msg"></div>
    </div>`;
    el.querySelector("#r1-kill").onclick = () => {
      el.querySelector("#r1-d2").className = "disk-card dead"; el.querySelector("#r1-d2").innerHTML = "<b>Disk 2 ❌</b><div>OFFLINE</div>";
      el.querySelector("#r1-msg").innerHTML = `<div class="feedback-msg feedback-ok">✅ ${L("无缝切换 Disk 1 读取，零中断！（代价：50% 容量）", "Seamless failover to Disk 1! (Cost: 50% capacity)")}</div>`;
    };
  }

  function labRaid5(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>💾 RAID 5 (${L("3 盘分布式 XOR 奇偶校验", "3-Disk Distributed XOR Parity")})</b><span class="lab-pill">(N-1)/N Cap</span></div>
      <div class="disk-grid">
        <div class="disk-card ok"><b>Disk 1 (D1)</b><div><code>1010</code></div></div>
        <div class="disk-card dead"><b>Disk 2 ❌</b><div><code>????</code></div></div>
        <div class="disk-card ok"><b>Disk 3 (P)</b><div><code>0110</code></div></div>
      </div>
      <p class="lab-note">${L("计算 <b>D1 (1010) XOR P (0110)</b> 重建 Disk 2：", "Compute <b>D1 (1010) XOR P (0110)</b> to rebuild Disk 2:")}</p>
      <div class="lab-row"><input id="r5-in" class="lab-input" style="width:110px" placeholder="4 bits..." /><button id="r5-chk" class="btn btn-primary">${L("XOR 重建", "Rebuild")}</button></div>
      <div id="r5-msg"></div>
    </div>`;
    el.querySelector("#r5-chk").onclick = () => {
      const ok = el.querySelector("#r5-in").value.trim() === "1100";
      el.querySelector("#r5-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("重建成功！1010 ⊕ 0110 = 1100，3 盘利用率达 2/3！", "Rebuilt! 1010 ⊕ 0110 = 1100; 2/3 usable capacity!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("按位异或：1010 ⊕ 0110 = 1100。", "Bitwise XOR: 1010 ⊕ 0110 = 1100.")}</div>`;
    };
  }

  function labRaid01(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>💾 RAID 0+1 (${L("4 盘先条带再镜像", "4-Disk Mirror of Stripes")})</b><span class="lab-pill">50% Cap</span></div>
      <div class="disk-grid"><div class="disk-card ok"><b>Stripe A (D1+D2)</b><div>A, B, C, D</div></div><div class="disk-card ok" id="r01-b"><b>Stripe B (D3+D4)</b><div>A, B, C, D</div></div></div>
      <button id="r01-kill" class="btn btn-primary">💥 ${L("损坏 Disk 3", "Kill Disk 3")}</button>
      <div id="r01-msg"></div>
    </div>`;
    el.querySelector("#r01-kill").onclick = () => {
      el.querySelector("#r01-b").className = "disk-card dead"; el.querySelector("#r01-b").innerHTML = "<b>Stripe B ❌</b><div>DEGRADED</div>";
      el.querySelector("#r01-msg").innerHTML = `<div class="feedback-msg feedback-ok">✅ ${L("条带组 A 立即接管，高吞吐+容错（缺点：至少 4 盘最贵）。", "Stripe A takes over—high speed + tolerance (costly, ≥4 disks).")}</div>`;
    };
  }

  function labFacility4Def(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🏢 ${L("机房物理四防验收勾选", "Facility 4-Defense Checklist")}</b><span class="lab-pill">Pre-Incident</span></div>
      <div class="lab-row"><label><input type="checkbox" class="f4" value="ups" /> <b>UPS:</b> ${L("支持停电有序关机", "Orderly shutdown on power loss")}</label></div>
      <div class="lab-row"><label><input type="checkbox" class="f4" value="fm" /> <b>Class C Fire:</b> ${L("FM-200 / CO₂ 清洁剂（忌干粉）", "FM-200 / CO₂ clean agent (no dry powder)")}</label></div>
      <div class="lab-row"><label><input type="checkbox" class="f4" value="far" /> <b>Faraday / TEMPEST:</b> ${L("防 Van Eck 范艾克电磁窃听", "Blocks Van Eck electromagnetic eavesdropping")}</label></div>
      <div class="lab-row"><label><input type="checkbox" class="f4" value="hvac" /> <b>HVAC:</b> ${L("控温控湿防 ESD 静电放电", "Humidity control against ESD")}</label></div>
      <div class="lab-row"><label><input type="checkbox" class="f4" value="bad" /> <b>(${L("陷阱", "Trap")})</b> ${L("安装普通干粉灭火器", "Install standard dry powder extinguisher")}</label></div>
      <button id="f4-chk" class="btn btn-primary">${L("验收机房防护", "Verify Controls")}</button>
      <div id="f4-msg"></div>
    </div>`;
    el.querySelector("#f4-chk").onclick = () => {
      const vals = [...el.querySelectorAll(".f4:checked")].map((x) => x.value);
      if (vals.includes("bad")) { el.querySelector("#f4-msg").innerHTML = `<div class="feedback-msg feedback-bad">❌ ${L("严禁干粉！会严重腐蚀服务器主板！", "Never use dry powder—it corrodes circuit boards!")}</div>`; return; }
      const ok = ["ups", "fm", "far", "hvac"].every((k) => vals.includes(k));
      el.querySelector("#f4-msg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("机房物理四防全部验收通过！", "All 4 physical facility controls verified!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("请勾齐全部 4 项正确措施！", "Select all 4 valid physical defenses!")}</div>`;
    };
  }

  function renderRpoArchiveExtra(host) {
    let bit = 1;
    host.innerHTML = `<div class="sub-lab">
      <b>🧮 ${L("RPO / RTO 实操计算", "RPO / RTO Calculator")}</b>
      <p class="lab-note">${L("12:00 备份 → 15:00 宕机 → 17:00 恢复上线，请算出：", "12:00 Backup → 15:00 Crash → 17:00 Restored. Calculate:")}</p>
      <div class="lab-row">
        <span>RPO (${L("小时", "hrs")})=</span><input id="m8-rpo" class="lab-input" style="width:55px" />
        <span>RTO (${L("小时", "hrs")})=</span><input id="m8-rto" class="lab-input" style="width:55px" />
        <button id="m8-calc" class="btn btn-primary">${L("核对", "Check")}</button>
      </div>
      <div id="m8-cmsg"></div>
    </div>
    <div class="sub-lab">
      <b>💡 ${L("4 种备份存档位 (Archive Bit) 记号灯", "4 Backup Types: Archive Bit Indicator")}</b>
      <div id="ab-flow"></div>
      <div class="chip-pool">
        <button class="chip ab-b" data-t="full">Full</button>
        <button class="chip ab-b" data-t="inc">Incremental</button>
        <button class="chip ab-b" data-t="diff">Differential</button>
        <button class="chip ab-b" data-t="copy">Copy</button>
        <button class="chip ab-b" data-t="mod">✏️ ${L("修改文件(置1)", "Modify (Set 1)")}</button>
      </div>
      <div class="feedback-msg feedback-info" style="margin-top:8px">📚 ${L("补充介质演进：Tape (GFS) → D2D → D2D2T → CDP (近零 RPO)；对称/非对称集群 + NIC Teaming 消单点故障 (SPOF)。", "Backup media: Tape (GFS) → D2D → D2D2T → CDP (near-zero RPO); Symmetric/Asymmetric Clustering + NIC Teaming remove SPOFs.")}</div>
    </div>`;
    host.querySelector("#m8-calc").onclick = () => {
      const ok = +host.querySelector("#m8-rpo").value === 3 && +host.querySelector("#m8-rto").value === 2;
      host.querySelector("#m8-cmsg").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("全对！RPO=3h（最大丢数），RTO=2h（恢复耗时）！", "Correct! RPO=3h (data loss), RTO=2h (downtime)!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("RPO = 15:00-12:00 = 3h；RTO = 17:00-15:00 = 2h。", "RPO = 15:00-12:00 = 3h; RTO = 17:00-15:00 = 2h.")}</div>`;
    };
    const drawBit = (act, note) => {
      const before = bit ? "🔴 1" : "🟢 0";
      if (act === "Full" || act === "Incremental") bit = 0;
      if (act === "Modify") bit = 1;
      host.querySelector("#ab-flow").innerHTML = flowHTML([
        { badge: L("前", "Before"), title: L("原存档位", "Prior Bit"), desc: before },
        { badge: L("动作", "Action"), title: act || "Init", desc: note },
        { badge: L("后", "After"), title: L("新存档位", "New Bit"), desc: bit ? "🔴 1 (Not Cleared)" : "🟢 0 (Cleared)", cls: bit ? "is-warn" : "is-ok" }
      ]);
    };
    host.querySelectorAll(".ab-b").forEach((b) => (b.onclick = () => {
      const t = b.dataset.t;
      if (t === "full") drawBit("Full", L("清零为 0", "Clears bit to 0"));
      if (t === "inc") drawBit("Incremental", L("清零为 0", "Clears bit to 0"));
      if (t === "diff") drawBit("Differential", L("保持 1 不清零", "Leaves bit at 1"));
      if (t === "copy") drawBit("Copy", L("保持 1 不清零", "Leaves bit at 1"));
      if (t === "mod") drawBit("Modify", L("文件改动，亮红灯 1", "File edited → bit set to 1"));
    }));
    drawBit("", L("口诀：Full & Inc 清零；Diff & Copy 不清零", "Rule: Full & Inc CLEAR; Diff & Copy DO NOT"));
  }

  function labColdSite(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>❄️ Cold Site (${L("仅空场地与电力 · 恢复需数周", "Empty Space + Power · Weeks")})</b><span class="lab-pill">Cold</span></div>
      ${flowHTML([
        { title: L("灾前", "Before"), desc: L("0 硬件 / 0 网络 / 0 数据", "0 HW / 0 Net / 0 Data") },
        { title: L("买设备+拉线", "Procure HW"), desc: L("9 天", "9 days"), cls: "is-bad" },
        { title: L("导磁带恢复", "Restore"), desc: L("总停机 12 天", "12 days total"), cls: "is-bad" }
      ])}
      <div id="ex-c"></div>
    </div>`;
    renderRpoArchiveExtra(el.querySelector("#ex-c"));
  }

  function labWarmSite(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🌤️ Warm Site (${L("有硬件 · 无活跃网络 · 无最新数据", "HW Ready · NO Active Net · NO Live Data")})</b><span class="lab-pill">Warm</span></div>
      ${flowHTML([
        { title: L("灾前 (PPT原文!)", "Before (Exact)"), desc: L("已装硬件，无活跃互联网/电信线路，无新数据", "HW installed; NO active Internet/telecom; NO latest data"), cls: "is-warn" },
        { title: L("接通线路", "Activate Net"), desc: L("6 小时", "6 hrs") },
        { title: L("导入备份", "Restore"), desc: L("总耗时 18 小时", "18 hrs total"), cls: "is-warn" }
      ])}
      <div id="ex-w"></div>
    </div>`;
    renderRpoArchiveExtra(el.querySelector("#ex-w"));
  }

  function labHotSite(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔥 Hot Site (${L("硬件 + 活跃网络 + 实时数据全齐", "HW + Active Net + Real-Time Data")})</b><span class="lab-pill">Hot</span></div>
      ${flowHTML([
        { title: L("灾前", "Before"), desc: L("实时镜像同步", "Real-time mirrored sync") },
        { title: L("火灾切换", "Failover"), desc: L("8 分钟无缝接管！", "8-min seamless failover!"), cls: "is-ok" }
      ])}
      <div id="ex-h"></div>
    </div>`;
    renderRpoArchiveExtra(el.querySelector("#ex-h"));
  }

  function labIRForensics(el) {
    const order = [];
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>🔍 ${L("数字取证法定 5 步排序闯关", "Legal 5-Step Forensics Ordering")}</b><span class="lab-pill">IR & Forensics</span></div>
      <div class="chip-pool">
        <button class="chip ir-c" data-s="3">3. ${L("硬盘全扇区镜像（锁原机查镜像）", "Bit-level Disk Image (lock original)")}</button>
        <button class="chip ir-c" data-s="1">1. ${L("碰前多角度拍照 + 线缆贴标签", "Photo & Label Cables First")}</button>
        <button class="chip ir-c" data-s="5">5. ${L("查 Metadata / Memory Slack / Drive Slack", "Inspect Metadata & Memory/Drive Slack")}</button>
        <button class="chip ir-c" data-s="2">2. ${L("优先抓取易失性内存 (RAM)", "Capture Volatile RAM First")}</button>
        <button class="chip ir-c" data-s="4">4. ${L("严守监管链 (Chain of Custody)", "Maintain Chain of Custody")}</button>
      </div>
      <div id="ir-out" class="feedback-msg feedback-info">${L("请按 1→5 正确顺序点击上方按钮...", "Click steps in exact 1→5 order...")}</div>
    </div>`;
    el.querySelectorAll(".ir-c").forEach((b) => (b.onclick = () => {
      if (order.includes(b.dataset.s)) return;
      order.push(b.dataset.s); b.disabled = true;
      if (order.length < 5) { el.querySelector("#ir-out").textContent = `${order.length}/5...`; return; }
      const ok = order.join("") === "12345";
      el.querySelector("#ir-out").className = `feedback-msg ${ok ? "feedback-ok" : "feedback-bad"}`;
      el.querySelector("#ir-out").innerHTML = ok
        ? `✅ ${L("法定取证顺序 100% 满分！Memory Slack 藏本次开机残留，Drive Slack 藏已删文件残骸！", "100% Legal Order! Memory Slack = current boot remnants; Drive Slack = deleted file remnants!")}`
        : `❌ ${L("顺序错了！铁律：1.拍照贴签 → 2.先抓 RAM → 3.硬盘镜像 → 4.监管链 → 5.查 Slack！", "Wrong order! 1.Photo/Labels → 2.RAM → 3.Disk Image → 4.Chain of Custody → 5.Slack!")} <button id="ir-re" class="btn btn-outline">${L("重排", "Retry")}</button>`;
      if (!ok) el.querySelector("#ir-re").onclick = () => labIRForensics(el);
    }));
  }

  // ==================== M9 (Ch 11 无线安全) 全部互动实操 ====================
  function labWifiBasic(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 ${L("隐藏 SSID + MAC 白名单抓包测试", "Hidden SSID + MAC Filter Sniff Test")}</b><span class="lab-pill">No Enc</span></div>
      <div class="lab-row"><button id="wb-g" class="btn btn-primary">📡 ${L("监听无线管理帧并克隆 MAC", "Sniff Probe Frame & Spoof MAC")}</button></div>
      <div id="wb-m"></div>
    </div>`;
    el.querySelector("#wb-g").onclick = () => {
      el.querySelector("#wb-m").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("管理帧明文暴露 SSID='NovaCorp_Hidden'，帧头明文暴露 MAC=AA:BB:CC:11:22:33，10 秒伪造接入且看光所有明文！", "Management frames leak SSID='NovaCorp_Hidden' & plaintext MAC—spoofed in 10s with zero encryption!")}</div>`;
    };
  }

  function labWEP(el) {
    let pkts = 0;
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 ${L("WEP (RC4 + 24-bit IV) 碰撞破译实操", "WEP (RC4 + 24-bit IV) Collision Lab")}</b><span class="lab-pill">24-bit IV</span></div>
      <div class="lab-row"><button id="wep-cap" class="btn btn-primary">📡 ${L("捕获下一批无线帧", "Capture Wireless Frames")}</button></div>
      <div id="wep-out"></div>
    </div>`;
    el.querySelector("#wep-cap").onclick = () => {
      pkts++;
      el.querySelector("#wep-out").innerHTML = pkts === 1
        ? `<div class="ecb-blocks"><span class="block-chip">Frame #102 · IV=0x4A1F02</span><span class="block-chip">Frame #891 · IV=0x9C021B</span></div>`
        : `<div class="ecb-blocks"><span class="block-chip same">Frame #102 · IV=0x4A1F02</span><span class="block-chip same">Frame #4821 · IV=0x4A1F02 💥</span></div><div class="feedback-msg feedback-bad">💥 ${L("24-bit IV 迅速碰撞复用，密钥流抵消还原 WEP 主密钥！", "24-bit IV collides rapidly—keystream cancels and exposes the WEP key!")}</div>`;
    };
  }

  function labWPA(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 ${L("WPA (TKIP + MIC) 临时补丁测试", "WPA (TKIP + MIC) Stopgap Lab")}</b><span class="lab-pill">TKIP</span></div>
      <div class="lab-row"><button id="wpa-g" class="btn btn-primary">🔍 ${L("查看 TKIP 如何临时修补 WEP", "Inspect TKIP + MIC Patch")}</button></div>
      <div id="wpa-m"></div>
    </div>`;
    el.querySelector("#wpa-g").onclick = () => {
      el.querySelector("#wpa-m").innerHTML = `<div class="feedback-msg feedback-info">${L("TKIP 将 IV 扩至 48-bit 并每包动态混合密钥 + MIC 校验，不换硬件临时修了 WEP；但底层仍是老旧 RC4，已被 AES-CCMP 取代。", "TKIP expands IV to 48-bit with per-packet mixing + MIC on old hardware, but still relies on legacy RC4 (replaced by AES-CCMP).")}</div>`;
    };
  }

  function labWPA2PSK(el) {
    const devs = ["Alice (Leaving)", "Bob", "Finance PC", "Boardroom iPad", "Dev (...500 total)"];
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 WPA2-Personal (PSK + AES-CCMP)</b><span class="lab-pill">Home Best</span></div>
      <div id="psk-grid" class="dev-grid">${devs.map((d) => `<div class="dev-badge ok">🟢 ${d}</div>`).join("")}</div>
      <div class="lab-row" style="margin-top:8px"><button id="psk-leave" class="btn btn-primary">🚨 ${L("模拟：Alice 离职！", "Simulate: Alice Leaves!")}</button></div>
      <div id="psk-msg"></div>
    </div>`;
    el.querySelector("#psk-leave").onclick = () => {
      el.querySelector("#psk-grid").innerHTML = devs.map((d) => `<div class="dev-badge bad">🔴 ${d}</div>`).join("");
      el.querySelector("#psk-msg").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("500 台设备共享同一把 PSK，必须全公司停工逐台改密码！PSK 只适合家庭网络！", "All 500 devices share one PSK and must be rekeyed! PSK is for Home networks only!")}</div>`;
    };
  }

  function labWPA2Ent(el) {
    const devs = ["Alice (alice@nova)", "Bob (bob@nova)", "Finance (fin@nova)", "Boardroom", "Dev (...496)"];
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 WPA2-Enterprise (802.1X + EAP + RADIUS)</b><span class="lab-pill">Enterprise</span></div>
      <div id="ent-grid" class="dev-grid">${devs.map((d) => `<div class="dev-badge ok">🟢 ${d}</div>`).join("")}</div>
      <div class="lab-row" style="margin-top:8px"><button id="ent-rev" class="btn btn-primary">🛡️ ${L("在 RADIUS 一键吊销 Alice", "Revoke Alice on RADIUS")}</button></div>
      <div id="ent-msg"></div>
    </div>`;
    el.querySelector("#ent-rev").onclick = () => {
      el.querySelector("#ent-grid").innerHTML = devs.map((d, i) => i === 0 ? `<div class="dev-badge bad">🔴 ${d}</div>` : `<div class="dev-badge ok">🟢 ${d}</div>`).join("");
      el.querySelector("#ent-msg").innerHTML = `<div class="feedback-msg feedback-ok">✅ ${L("仅 Alice 秒级断网，其余 499 台设备零改密成本！", "Only Alice is disconnected; 499 other devices stay online untouched!")}</div>`;
    };
  }

  function labWPA3Per(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 WPA3-Personal (SAE / Dragonfly)</b><span class="lab-pill">Home Next-Gen</span></div>
      <div class="lab-row"><button id="w3p-g" class="btn btn-primary">😈 ${L("模拟抓取握手包离线字典破解", "Test Offline Dictionary Crack")}</button></div>
      <div id="w3p-m"></div>
    </div>`;
    el.querySelector("#w3p-g").onclick = () => {
      el.querySelector("#w3p-m").innerHTML = `<div class="feedback-msg feedback-ok">🛡️ ${L("SAE (Dragonfly) + ECDH 提供前向保密，离线字典破解彻底失效！（但仍为共享密码，企业请用 Enterprise）", "SAE + ECDH Forward Secrecy defeats offline dictionary cracking! (Still shared passphrase—use Enterprise for 500 staff)")}</div>`;
    };
  }

  function labWPA3Ent(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 WPA3-Enterprise (192-bit + 802.1X/RADIUS)</b><span class="lab-pill">500-Staff Top Tier</span></div>
      <div class="lab-row"><button id="w3e-g" class="btn btn-primary">✅ ${L("运行企业合规全项检查", "Run Enterprise Compliance Check")}</button></div>
      <div id="w3e-m"></div>
    </div>`;
    el.querySelector("#w3e-g").onclick = () => {
      el.querySelector("#w3e-m").innerHTML = `<div class="feedback-msg feedback-ok">✅ ${L("500 人企业最高标准：独立凭证一键吊销 + 192-bit 高强度套件 + 前向保密全部达标！", "Top enterprise standard: per-user RADIUS revocation + 192-bit suite + Forward Secrecy!")}</div>`;
    };
  }

  function labWPA3Open(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📡 WPA3-Open (OWE · Public Wi-Fi)</b><span class="lab-pill">Public Only</span></div>
      <div class="lab-row"><button id="w3o-g" class="btn btn-primary">😈 ${L("测试：黑客在咖啡馆架同名假热点 (MiTM)", "Test: Evil Twin Hotspot (MiTM)")}</button></div>
      <div id="w3o-m"></div>
    </div>`;
    el.querySelector("#w3o-g").onclick = () => {
      el.querySelector("#w3o-m").innerHTML = `<div class="feedback-msg feedback-bad">💥 ${L("OWE 能防路人被动嗅探，但没有身份认证、防不住假热点 MiTM！绝对不能用于企业内网！", "OWE stops passive sniffing but lacks authentication—still vulnerable to Evil Twin MiTM! Never use for corporate LAN!")}</div>`;
    };
  }

  function labWifiEntHW(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📶 ${L("企业无线基础设施四件套勾选部署", "Enterprise Wi-Fi 4-Control Deployment")}</b><span class="lab-pill">Overlay</span></div>
      <div class="lab-row"><label><input type="checkbox" class="whw" value="thin" /> <b>Thin AP + Wireless Switch:</b> ${L("集中认证加密，AP 被偷不泄密", "Centralized auth/enc; stolen AP leaks nothing")}</label></div>
      <div class="lab-row"><label><input type="checkbox" class="whw" value="vlan" /> <b>Wireless VLANs:</b> ${L("隔离员工 / 访客 / 管理员流量", "Isolate Staff / Guest / Admin traffic")}</label></div>
      <div class="lab-row"><label><input type="checkbox" class="whw" value="probe" /> <b>Wireless Probes:</b> ${L("全天候抓捕流氓 AP (Rogue AP)", "Detect Rogue APs 24/7")}</label></div>
      <div class="lab-row"><label><input type="checkbox" class="whw" value="portal" /> <b>Captive Portal:</b> ${L("访客强制认证门户页", "Guest web login portal")}</label></div>
      <button id="whw-chk" class="btn btn-primary">${L("验证企业无线架构", "Verify Stack")}</button>
      <div id="whw-m"></div>
    </div>`;
    el.querySelector("#whw-chk").onclick = () => {
      const ok = el.querySelectorAll(".whw:checked").length === 4;
      el.querySelector("#whw-m").innerHTML = ok
        ? `<div class="feedback-msg feedback-ok">✅ ${L("企业无线四件套部署完成！", "All 4 enterprise Wi-Fi controls deployed!")}</div>`
        : `<div class="feedback-msg feedback-bad">❌ ${L("请勾齐全部 4 项基础设施！", "Select all 4 controls!")}</div>`;
    };
  }

  function labShortWireless(el) {
    el.innerHTML = `<div class="lab-box">
      <div class="lab-head"><b>📱 ${L("短距离无线攻防辨析 (蓝牙 / NFC / RFID)", "Short-Range Wireless Triage (BT / NFC / RFID)")}</b><span class="lab-pill">Short-Range</span></div>
      <div class="chip-pool">
        <button class="chip sw-b" data-k="bj">1. ${L("蓝牙收到陌生垃圾广告弹窗", "Unsolicited Bluetooth spam popup")}</button>
        <button class="chip sw-b" data-k="bs">2. ${L("未授权连蓝牙偷走通讯录与文件", "Unauthorized Bluetooth data theft")}</button>
        <button class="chip sw-b" data-k="nfc">3. ${L("电梯里隔空读卡并克隆门禁", "Silent card skimming & cloning")}</button>
      </div>
      <div id="sw-msg"></div>
    </div>`;
    const m = {
      bj: L("📩 <b>Bluejacking（蓝劫）：</b>发未请求垃圾消息骚扰（不偷数据）。", "📩 <b>Bluejacking:</b> Sends unsolicited spam messages (harassment, no data theft)."),
      bs: L("💥 <b>Bluesnarfing（蓝窃）：</b>未授权窃取敏感数据（危害大得多！）。", "💥 <b>Bluesnarfing:</b> Unauthorized theft of private contacts/files (far more severe!)."),
      nfc: L("💳 <b>NFC / RFID 风险：</b>窃听、隔空窃密 (Skimming)、克隆假标签与 MiTM。", "💳 <b>NFC / RFID Threats:</b> Eavesdropping, Skimming, Tag Cloning & MiTM.")
    };
    el.querySelectorAll(".sw-b").forEach((b) => (b.onclick = () => { el.querySelector("#sw-msg").innerHTML = `<div class="feedback-msg feedback-info">${m[b.dataset.k]}</div>`; }));
  }

  const REGISTRY = {
    caesar: labCaesar, railfence: labRailFence, vigenere: labVigenere,
    otp_lab: labOTP, rc4_lab: labRC4, des_lab: labDES, des2_lab: lab2DES, des3_lab: lab3DES,
    aes_ecb_lab: labAesECB, aes_cbc_lab: labAesCBC, aes_stream_mode_lab: labAesStreamModes, pkc_slow_lab: labPkcSlow,
    hash_md5_lab: labHashMD5, hash_sha256_lab: labHashSHA256, pwd_nosalt_lab: labPwdNoSalt, salt_lab: labSalt,
    api_keyless_lab: labApiKeyless, hmac_lab: labHMAC,
    dh_lab: labDH, ecdh_lab: labECDH, rsa_lab: labRSA, pk_raw_lab: labPkRaw, pki_ca_lab: labPKI,
    contract_hmac_lab: labContractHmac, dsa_sign_lab: labDSASign,
    soc_eng_lab: labSocEng, malware_8wave_lab: labMalware8, dolls_av_ddos_lab: labDollsAvDdos,
    pwd_single_lab: labPwdSingle, rfid_epassport_lab: labRFID, biometrics_lab: labBiometrics, mfa_otp_lab: labMFA,
    pap_lab: labPAP, chap_lab: labCHAP, mschapv2_lab: labMSCHAPv2,
    kdc_kerberos_lab: labKDC, radius_lab: labRADIUS, tacacs_lab: labTACACS,
    dac_lab: labDAC, mac_lab: labMAC, rbac_lab: labRBAC, rule_acl_lab: labRuleACL,
    raid0_lab: labRaid0, raid1_lab: labRaid1, raid5_lab: labRaid5, raid01_lab: labRaid01, facility_4def_lab: labFacility4Def,
    cold_site_lab: labColdSite, warm_site_lab: labWarmSite, hot_site_lab: labHotSite, ir_forensics_lab: labIRForensics,
    wifi_basic_lab: labWifiBasic, wep_lab: labWEP, wpa_lab: labWPA,
    wpa2_psk_lab: labWPA2PSK, wpa2_ent_lab: labWPA2Ent,
    wpa3_per_lab: labWPA3Per, wpa3_ent_lab: labWPA3Ent, wpa3_open_lab: labWPA3Open,
    wifi_ent_hw_lab: labWifiEntHW, short_wireless_lab: labShortWireless
  };

  function renderLab(labId, container, lang) {
    CUR_LANG = lang || "zh";
    container.innerHTML = "";
    const fn = REGISTRY[labId];
    if (fn) fn(container);
    else container.innerHTML = `<div class="lab-box">Lab not found: ${labId}</div>`;
  }

  function renderQAs(qaIds, container, lang) {
    CUR_LANG = lang || "zh";
    const tObj = (o) => (!o ? "" : typeof o === "string" ? o : (o[CUR_LANG] || o.zh || ""));
    const ids = (qaIds || []).filter((id) => window.QA_BANK[id]);
    if (!ids.length) { container.innerHTML = `<div class="lab-box">${L("无额外问答。", "No additional Q&A.")}</div>`; return; }
    let active = 0;
    const draw = () => {
      const qa = window.QA_BANK[ids[active]];
      container.innerHTML = `<div class="lab-box">
        ${ids.length > 1 ? `<div class="qa-tabs">${ids.map((id, i) => `<button class="qa-tab ${i === active ? "active" : ""}" data-i="${i}">#${i + 1} · ${tObj(window.QA_BANK[id].speaker)}</button>`).join("")}</div>` : ""}
        <div class="chat-bubble">
          <div class="chat-avatar">💬</div>
          <div class="chat-msg">
            <div class="chat-speaker">${tObj(qa.speaker)} · ${L("原理与特性请教 (What & Why)", "Colleague Question (What & Why)")}</div>
            <div>“${tObj(qa.question)}”</div>
          </div>
        </div>
        <textarea id="qa-in" class="briefing-textarea" placeholder="${L("先用自己的话（中英文均可）回答，再点击下方按钮核对要点...", "Explain in your own words first, then click below to reveal key points...")}"></textarea>
        <div class="lab-row" style="margin-top:8px">
          <button id="qa-sub" class="btn btn-primary">📤 ${L("发送汇报并揭晓参考回答", "Submit & Reveal Reference Answer")}</button>
        </div>
        <div id="qa-res" class="hidden"></div>
      </div>`;
      container.querySelectorAll(".qa-tab").forEach((b) => (b.onclick = () => { active = +b.dataset.i; draw(); }));
      container.querySelector("#qa-sub").onclick = () => {
        const txt = container.querySelector("#qa-in").value.trim().toLowerCase();
        if (!txt) {
          const r = container.querySelector("#qa-res");
          r.className = "feedback-msg feedback-bad";
          r.textContent = L("请先写下你的理解（哪怕几个关键词），再查看参考回答！", "Write down your answer (even a few keywords) before revealing the reference!");
          return;
        }
        let hits = 0;
        const pills = qa.keywords.map((kp) => {
          const ok = kp.match.some((m) => txt.includes(m.toLowerCase()));
          if (ok) hits++;
          return `<span class="kp-pill ${ok ? "hit" : ""}">${ok ? "✓" : "○"} ${tObj(kp.label)}</span>`;
        }).join("");
        const r = container.querySelector("#qa-res");
        r.className = "";
        r.innerHTML = `
          <div class="kp-checklist">${pills}</div>
          <div class="feedback-msg feedback-ok" style="margin-top:10px">
            <b>🎯 ${L(`命中 ${hits}/${qa.keywords.length} 个核心要点 · 参考回答：`, `Matched ${hits}/${qa.keywords.length} key points · Reference:`)}</b><br>
            ${CUR_LANG === "en"
              ? `<div style="margin-top:6px">${qa.refEn}</div>`
              : `<div style="margin-top:6px">🇨🇳 ${qa.refZh}</div><div style="margin-top:6px;color:#0f172a">🇬🇧 ${qa.refEn}</div>`}
          </div>`;
      };
    };
    draw();
  }

  return { renderLab, renderQAs, REGISTRY };
})();
