/**
 * 五科错题集统一前端密钥信封加密网关（纯原生 Web Crypto API，零依赖）
 * - 自动兼容五科同源全科通票（输入一次，五科免密自动解锁）
 * - VIP 专属信封动态释放私人云同步接口与管理导出权限（公开源码中绝不出现私人接口）
 * - 未解锁时优雅进入精选免费试刷模式，解锁后无缝保留全部试刷进度
 */
(() => {
  "use strict";

  const CFG = window.__KAING_GATE_CONFIG || {};
  const SHARED_CODE_KEY = "kaing_lic_shared_v1";
  const SUBJECT_CODE_KEY = `kaing_lic_${CFG.subjectId || "default"}_v1`;

  // 默认严格收紧权限，只有成功解开 VIP 信封才会放开
  window.__KAING_IS_OWNER = false;
  window.__KAING_OWNER_SYNC_ENDPOINT = "";
  window.__KAING_LICENSE_STATE = {
    unlocked: false,
    owner: false,
    tier: "demo",
    tail: "",
    label: "免费试刷版",
    exp: null
  };

  let cachedVault = null;

  function normalizeCode(raw) {
    return String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/[\s_—–－]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      arr[i] = bin.charCodeAt(i);
    }
    return arr;
  }

  function bytesToHex(buf) {
    const arr = new Uint8Array(buf);
    let out = "";
    for (let i = 0; i < arr.length; i += 1) {
      out += arr[i].toString(16).padStart(2, "0");
    }
    return out;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isCryptoSupported() {
    return Boolean(
      typeof window !== "undefined" &&
        window.crypto &&
        window.crypto.subtle &&
        window.location.protocol !== "file:"
    );
  }

  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const hash = await window.crypto.subtle.digest("SHA-256", data);
    return bytesToHex(hash);
  }

  async function fetchVault() {
    if (cachedVault) return cachedVault;
    const url = `${CFG.vaultUrl || "data/vault.json"}?v=${encodeURIComponent(CFG.vaultRev || "1")}`;
    const resp = await fetch(url, { cache: "no-cache" });
    if (!resp.ok) {
      throw new Error(`题库数据包加载失败（HTTP ${resp.status}）`);
    }
    cachedVault = await resp.json();
    return cachedVault;
  }

  async function decryptVaultWithCode(vault, rawCode) {
    const norm = normalizeCode(rawCode);
    if (!norm) return { ok: false, reason: "EMPTY" };

    const envId = (await sha256Hex(`${vault.pepper}:${norm}`)).slice(0, 16);
    const env = vault.envelopes && vault.envelopes[envId];
    if (!env) {
      return { ok: false, reason: "NOT_FOUND" };
    }

    try {
      const enc = new TextEncoder();
      const baseKey = await window.crypto.subtle.importKey(
        "raw",
        enc.encode(norm),
        "PBKDF2",
        false,
        ["deriveKey"]
      );
      const kek = await window.crypto.subtle.deriveKey(
        {
          name: "PBKDF2",
          salt: b64ToBytes(env.s),
          iterations: vault.iter || 100000,
          hash: "SHA-256"
        },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"]
      );

      const envPlainBuf = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: b64ToBytes(env.i) },
        kek,
        b64ToBytes(env.d)
      );
      const envData = JSON.parse(new TextDecoder().decode(envPlainBuf));

      // 客户端本地日期校验（按设备本地日历 YYYY-MM-DD，截止日当天全天有效，次日 00:00 起失效）
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      if (envData.exp && envData.exp < today) {
        return { ok: false, reason: "EXPIRED", exp: envData.exp };
      }

      // 用主密钥 DEK 解密完整题库
      const dekKey = await window.crypto.subtle.importKey(
        "raw",
        b64ToBytes(envData.dek),
        { name: "AES-GCM" },
        false,
        ["decrypt"]
      );
      const bankPlainBuf = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: b64ToBytes(vault.bank.i) },
        dekKey,
        b64ToBytes(vault.bank.d)
      );
      const bankData = JSON.parse(new TextDecoder().decode(bankPlainBuf));

      return { ok: true, code: norm, envelope: envData, bank: bankData };
    } catch (err) {
      console.error("[gate] decrypt failed:", err);
      return { ok: false, reason: "DECRYPT_FAILED" };
    }
  }

  function readSavedCodes() {
    let subCode = "";
    let sharedCode = "";
    try {
      subCode = normalizeCode(localStorage.getItem(SUBJECT_CODE_KEY) || "");
      sharedCode = normalizeCode(localStorage.getItem(SHARED_CODE_KEY) || "");
    } catch (_) {}
    return { subCode, sharedCode };
  }

  function saveVerifiedCode(normCode, envelope) {
    try {
      const scopes = Array.isArray(envelope.scopes) ? envelope.scopes : [];
      if (envelope.owner || envelope.tier === "vip" || envelope.tier === "bundle" || scopes.includes("ALL")) {
        localStorage.setItem(SHARED_CODE_KEY, normCode);
        // 升级为全科通票 / VIP 时，清理同源下所有历史单科码，避免切科时被旧单科码覆盖
        const toRemove = [];
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith("kaing_lic_") && k !== SHARED_CODE_KEY) {
            toRemove.push(k);
          }
        }
        toRemove.forEach((k) => localStorage.removeItem(k));
      } else {
        localStorage.setItem(SUBJECT_CODE_KEY, normCode);
      }
    } catch (_) {}
  }

  function clearSavedCode(mode = "current") {
    try {
      if (mode === "all") {
        const toRemove = [];
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith("kaing_lic_")) {
            toRemove.push(k);
          }
        }
        toRemove.forEach((k) => localStorage.removeItem(k));
      } else {
        localStorage.removeItem(SUBJECT_CODE_KEY);
      }
    } catch (_) {}
  }

  function applyOwnerVsBuyerDomVisibility(isOwner) {
    const ownerOnlyIds = ["btnOpenCloudSync", "btnBankCloudSync", "btnExportJson", "btnExportBankJs"];
    ownerOnlyIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("hidden", !isOwner);
    });
    const importInput = document.getElementById("inputImportJson");
    if (importInput) {
      const wrapper = importInput.closest("label") || importInput;
      wrapper.classList.toggle("hidden", !isOwner);
    }
  }

  function formatStatsLine(stats) {
    if (!stats) return "";
    const parts = [];
    if (stats.choice) parts.push(`${stats.choice} 题`);
    else if (stats.items) parts.push(`${stats.items} 条`);
    if (stats.flashcard) parts.push(`${stats.flashcard} 张速记卡`);
    if (stats.contrastCards) parts.push(`${stats.contrastCards} 组易混对比卡`);
    return parts.join(" + ");
  }

  function createLoadingOverlay(text) {
    const el = document.createElement("div");
    el.className = "gate-loading-overlay";
    el.id = "gateLoadingOverlay";
    el.innerHTML = `
      <div class="gate-loading-card">
        <span class="gate-spinner" aria-hidden="true"></span>
        <span>${escapeHtml(text || "正在校验授权并加载完整题库...")}</span>
      </div>
    `;
    document.body.appendChild(el);
    return el;
  }

  function removeLoadingOverlay(el) {
    if (!el) return;
    el.classList.add("is-hidden");
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 200);
  }

  function ensureLicenseModal() {
    let backdrop = document.getElementById("kaingLicenseModal");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop hidden";
    backdrop.id = "kaingLicenseModal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "gateModalTitle");

    const fullText = formatStatsLine(CFG.fullStats);
    const contactTip =
      (cachedVault && cachedVault.contactTip) ||
      CFG.contactTip ||
      "如需获取五科打包通票或单科激活码，请联系作者获取。";

    backdrop.innerHTML = `
      <div class="modal-card gate-modal-card">
        <div class="modal-head">
          <h3 id="gateModalTitle">解锁完整题库</h3>
          <button type="button" class="btn btn-ghost btn-icon" id="gateBtnCloseModal" aria-label="关闭">✕</button>
        </div>
        <div class="modal-body">
          <div class="gate-status-card hidden" id="gateCurrentStatusCard"></div>
          <p class="muted small" id="gateModalIntro" style="margin:0">
            输入激活码即可立即解锁<strong>${escapeHtml(CFG.subjectName || "本科目")}</strong>完整版（${escapeHtml(fullText)}），已做的试刷进度自动保留。<strong>五科全科通票只需输入一次，切到其他四科自动免密全解。</strong>
          </p>
          <label class="field">
            <span id="gateInputLabel">请输入激活码</span>
            <input type="text" class="gate-code-input" id="gateCodeInput" placeholder="例如：ALL-XXXX-XXXX" autocomplete="off" spellcheck="false" />
          </label>
          <div class="gate-msg-box hidden" id="gateModalMsg"></div>
          <p class="gate-contact-tip" id="gateContactTip">${escapeHtml(contactTip)}</p>
          <div class="modal-footer" style="justify-content: space-between; flex-wrap: wrap;">
            <button type="button" class="btn btn-danger-ghost btn-sm hidden" id="gateBtnLogout">退出本机授权</button>
            <div style="display:flex; gap:8px; margin-left:auto;">
              <button type="button" class="btn btn-ghost" id="gateBtnCancel">关闭</button>
              <button type="button" class="btn btn-primary" id="gateBtnSubmit">验证并解锁</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const close = () => backdrop.classList.add("hidden");
    backdrop.querySelector("#gateBtnCloseModal").addEventListener("click", close);
    backdrop.querySelector("#gateBtnCancel").addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.classList.contains("hidden")) close();
    });

    const inputEl = backdrop.querySelector("#gateCodeInput");
    const submitBtn = backdrop.querySelector("#gateBtnSubmit");
    const msgEl = backdrop.querySelector("#gateModalMsg");

    const showMsg = (text, type = "") => {
      msgEl.textContent = text;
      msgEl.className = `gate-msg-box${type ? " " + type : ""}`;
    };

    const handleSubmit = async () => {
      if (!isCryptoSupported()) {
        showMsg("为保护题库安全，完整版需通过官方 HTTPS 网址访问（当前本地离线模式仅支持试刷）。", "is-error");
        return;
      }
      const raw = normalizeCode(inputEl.value);
      if (raw.length < 6) {
        showMsg("请输入完整的激活码（例如 ALL-XXXX-XXXX）", "is-error");
        inputEl.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "验证解密中...";
      showMsg("正在校验激活码并解密题库，请稍候...");

      try {
        const vault = await fetchVault();
        const res = await decryptVaultWithCode(vault, raw);
        if (!res.ok) {
          if (res.reason === "EXPIRED") {
            showMsg(`该激活码已于 ${res.exp} 过期，请联系作者续期或更换新码。`, "is-error");
          } else {
            showMsg("激活码无效、已停用，或暂未包含本科目，请核对后重试。", "is-error");
          }
          submitBtn.disabled = false;
          submitBtn.textContent = "验证并解锁";
          return;
        }

        saveVerifiedCode(res.code, res.envelope);
        showMsg(`验证成功！已解锁【${res.envelope.label}】，正在载入完整题库...`, "is-ok");
        setTimeout(() => {
          window.location.reload();
        }, 260);
      } catch (err) {
        showMsg(err.message || "网络异常，请稍后重试", "is-error");
        submitBtn.disabled = false;
        submitBtn.textContent = "验证并解锁";
      }
    };

    submitBtn.addEventListener("click", handleSubmit);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSubmit();
      }
    });

    backdrop.querySelector("#gateBtnLogout").addEventListener("click", () => {
      const st = window.__KAING_LICENSE_STATE;
      const isShared = st.owner || st.tier === "vip" || st.tier === "bundle";
      const tip = isShared
        ? "退出后将清除本机保存的全科/VIP 授权码并回到试刷模式（你的做题进度与收藏均完整保留），确定吗？"
        : "退出后将清除本机保存的当前科目激活码并回到试刷模式（你的做题进度与收藏均完整保留），确定吗？";
      if (!window.confirm(tip)) return;
      clearSavedCode(isShared ? "all" : "current");
      window.location.reload();
    });

    return backdrop;
  }

  function openLicenseModal(initialNotice = "") {
    const backdrop = ensureLicenseModal();
    const st = window.__KAING_LICENSE_STATE;
    const titleEl = backdrop.querySelector("#gateModalTitle");
    const statusCard = backdrop.querySelector("#gateCurrentStatusCard");
    const introEl = backdrop.querySelector("#gateModalIntro");
    const inputLabel = backdrop.querySelector("#gateInputLabel");
    const inputEl = backdrop.querySelector("#gateCodeInput");
    const msgEl = backdrop.querySelector("#gateModalMsg");
    const logoutBtn = backdrop.querySelector("#gateBtnLogout");
    const submitBtn = backdrop.querySelector("#gateBtnSubmit");

    submitBtn.disabled = false;
    submitBtn.textContent = st.unlocked ? "更换 / 升级激活码" : "验证并解锁";
    inputEl.value = "";

    if (st.unlocked) {
      titleEl.textContent = st.owner ? "尊享自用版 · 授权管理" : "当前授权信息";
      statusCard.classList.remove("hidden");
      statusCard.innerHTML = `
        <div class="gate-status-row"><span class="gate-status-label">授权类型</span><span class="gate-status-val">${escapeHtml(st.label)}</span></div>
        <div class="gate-status-row"><span class="gate-status-label">授权编号</span><span class="gate-status-val">#${escapeHtml(st.tail)}</span></div>
        <div class="gate-status-row"><span class="gate-status-label">有效期</span><span class="gate-status-val">${escapeHtml(st.exp || "长期有效")}</span></div>
      `;
      introEl.classList.add("hidden");
      inputLabel.textContent = "更换或升级为新的激活码（可选）";
      logoutBtn.classList.remove("hidden");
    } else {
      titleEl.textContent = `解锁${CFG.subjectName || "完整题库"}`;
      statusCard.classList.add("hidden");
      introEl.classList.remove("hidden");
      inputLabel.textContent = "请输入激活码";
      logoutBtn.classList.add("hidden");
    }

    if (initialNotice) {
      msgEl.textContent = initialNotice;
      msgEl.className = "gate-msg-box is-error";
    } else {
      msgEl.className = "gate-msg-box hidden";
      msgEl.textContent = "";
    }

    backdrop.classList.remove("hidden");
    setTimeout(() => inputEl.focus(), 60);
  }

  function injectGateUi({ statusNotice = "", hasOtherSubjectCode = false } = {}) {
    const st = window.__KAING_LICENSE_STATE;

    // 1. 顶栏按钮：VIP 模式保持原 4 按钮 0 增量（防 390px 移动端挤爆）；非 VIP 恰好占用被隐藏的云同步按钮位置
    const actions = document.querySelector(".topbar-actions");
    const cloudBtn = document.getElementById("btnOpenCloudSync");
    if (actions && !st.owner && !document.getElementById("btnOpenLicenseModal")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btnOpenLicenseModal";
      btn.className = `btn btn-outline btn-sm gate-top-btn${st.unlocked ? " is-unlocked" : ""}`;
      btn.title = st.unlocked ? `已解锁：${st.label}（#${st.tail}）` : "输入激活码解锁完整题库";
      btn.innerHTML = st.unlocked
        ? `<span class="gate-status-dot" aria-hidden="true"></span><span>#${escapeHtml(st.tail)}</span>`
        : `<span class="gate-status-dot" aria-hidden="true"></span><span>解锁</span>`;
      btn.addEventListener("click", () => openLicenseModal());
      if (cloudBtn && cloudBtn.parentNode === actions) {
        actions.insertBefore(btn, cloudBtn);
      } else {
        actions.appendChild(btn);
      }
    }

    // 2. 未解锁试刷模式：在 <main class="container"> 顶部插入清晰体面的试刷引导条
    const main = document.querySelector("main.container");
    if (main && !st.unlocked && !document.getElementById("gateDemoBanner")) {
      const demoDesc = formatStatsLine(CFG.demoStats);
      const fullDesc = formatStatsLine(CFG.fullStats);
      const banner = document.createElement("div");
      banner.className = "gate-demo-banner";
      banner.id = "gateDemoBanner";

      let subLine = `当前开放精选体验（${demoDesc}），解锁后立即获得完整 ${fullDesc}；五科全科通票只需输码一次，切科自动全解。`;
      if (statusNotice) {
        subLine = statusNotice;
      } else if (hasOtherSubjectCode) {
        subLine = `检测到本机已保存其他科目的单科码，当前科目暂为精选试刷（${demoDesc}）；输入本科目码或五科通票即可解锁完整 ${fullDesc}。`;
      } else if (!isCryptoSupported()) {
        subLine = `当前为本地离线打开，仅提供精选试刷（${demoDesc}）；如需解锁完整 ${fullDesc}，请访问官方在线网址。`;
      }

      banner.innerHTML = `
        <div class="gate-demo-copy">
          <p class="gate-demo-title">
            <span class="gate-demo-pill">免费试刷版</span>
            <span>${escapeHtml(CFG.subjectName || "")} · 已开放 ${escapeHtml(demoDesc)} / 共 ${escapeHtml(fullDesc)}</span>
          </p>
          <p class="gate-demo-sub">${escapeHtml(subLine)}</p>
        </div>
        <div class="gate-demo-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btnBannerUnlock">输入激活码解锁</button>
        </div>
      `;
      main.insertBefore(banner, main.firstChild);
      banner.querySelector("#btnBannerUnlock").addEventListener("click", () => openLicenseModal(statusNotice));
    }

    // 3. 页脚克制授权标识与管理入口
    if (!document.getElementById("gateFooterMark")) {
      const footer = document.createElement("footer");
      footer.className = "gate-footer-mark";
      footer.id = "gateFooterMark";
      const leftText = st.owner
        ? `尊享自用版 · 全科同步已启用 · #${st.tail}`
        : st.unlocked
        ? `已授权 · ${st.label} · 授权编号 #${st.tail}${st.exp ? ` · 有效期至 ${st.exp}` : ""}`
        : `免费试刷体验版 · 完整题库含 ${formatStatsLine(CFG.fullStats)}`;
      footer.innerHTML = `
        <span>${escapeHtml(leftText)}</span>
        <button type="button" class="gate-footer-link" id="btnFooterManageLicense">${st.unlocked ? "管理授权" : "输入激活码"}</button>
      `;
      document.body.appendChild(footer);
      footer.querySelector("#btnFooterManageLicense").addEventListener("click", () => openLicenseModal());
    }

    // 4. 普通付费授权：极淡角落编号水印（防大面积截屏外流，完全不遮挡阅读）
    if (st.unlocked && !st.owner && !document.getElementById("gateWatermarkBadge")) {
      const wm = document.createElement("div");
      wm.className = "gate-watermark-badge";
      wm.id = "gateWatermarkBadge";
      wm.textContent = `授权 #${st.tail}`;
      document.body.appendChild(wm);
    }
  }

  function loadAppScript() {
    const s = document.createElement("script");
    s.src = `${CFG.appUrl || "assets/app.js"}?v=${encodeURIComponent(CFG.vaultRev || "1")}`;
    s.async = false;
    document.body.appendChild(s);
  }

  async function bootstrap() {
    const { subCode, sharedCode } = readSavedCodes();
    const candidates = [];
    // 优先校验高权限全科通票 / VIP 共享码，其次校验当前科目单科码
    if (sharedCode) candidates.push({ code: sharedCode, source: "shared" });
    if (subCode && subCode !== sharedCode) candidates.push({ code: subCode, source: "subject" });

    let statusNotice = "";
    let hasOtherSubjectCode = false;
    let overlay = null;

    if (candidates.length > 0 && isCryptoSupported()) {
      overlay = createLoadingOverlay("正在校验授权并加载完整题库...");
      try {
        const vault = await fetchVault();
        let unlockedRes = null;

        for (const cand of candidates) {
          const res = await decryptVaultWithCode(vault, cand.code);
          if (res.ok) {
            unlockedRes = res;
            break;
          }
          if (cand.source === "subject") {
            clearSavedCode("current");
            statusNotice =
              res.reason === "EXPIRED"
                ? `之前保存的本科目激活码已于 ${res.exp} 过期，已自动切回试刷版。`
                : "之前保存的本科目激活码已停用或失效，请重新输入有效激活码。";
          } else if (cand.source === "shared") {
            // 共享码只保存全科通票或 VIP 码，若在当前科目校验失败说明已拉黑或已过期，清理避免下次重复卡顿
            clearSavedCode("all");
            if (res.reason === "EXPIRED") {
              statusNotice = `之前保存的激活码已于 ${res.exp} 过期，已自动切回试刷版。`;
            } else {
              statusNotice = "之前保存的激活码已停用或已更换，请重新输入有效激活码。";
            }
          }
        }

        if (unlockedRes) {
          const env = unlockedRes.envelope;
          window[CFG.bankVar] = unlockedRes.bank;
          window.__KAING_IS_OWNER = Boolean(env.owner);
          window.__KAING_OWNER_SYNC_ENDPOINT = env.owner && env.syncEndpoint ? env.syncEndpoint : "";
          window.__KAING_LICENSE_STATE = {
            unlocked: true,
            owner: Boolean(env.owner),
            tier: env.tier || "single",
            tail: env.tail || "",
            label: env.label || "已授权版",
            exp: env.exp || null
          };
          statusNotice = "";
        }
      } catch (err) {
        console.error("[gate] bootstrap failed:", err);
        statusNotice = "网络波动导致完整题库暂未加载成功，请刷新页面重试（当前已安全降级为试刷模式）。";
      }
    } else if (candidates.length === 0) {
      // 检查是否保存了其他科目的单科码，用于贴心提示
      try {
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith("kaing_lic_") && k !== SUBJECT_CODE_KEY && k !== SHARED_CODE_KEY) {
            hasOtherSubjectCode = true;
            break;
          }
        }
      } catch (_) {}
    }

    applyOwnerVsBuyerDomVisibility(window.__KAING_IS_OWNER);
    injectGateUi({ statusNotice, hasOtherSubjectCode });
    loadAppScript();
    removeLoadingOverlay(overlay);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
