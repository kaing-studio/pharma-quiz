/**
 * 七科错题集统一前端密钥信封加密网关（纯原生 Web Crypto + IndexedDB + 多源容错加速）
 * - 先 gzip 再 AES-256-GCM（体积直降 72%~78%），老旧设备自动静默回退非压缩版
 * - IndexedDB 本地持久化缓存密文（当前版本二次打开 0 字节请求、0.06 秒秒开，绝不缓存明文）
 * - 停滞超时检测 + 同源/jsDelivr 多线路自动切换 + 实时百分比进度条 + 永不死锁遮罩
 * - 七科同源全科通票输一次全解，VIP 专属信封动态释放私人云同步与导出管理权限
 */
(() => {
  "use strict";

  const CFG = window.__KAING_GATE_CONFIG || {};
  const SHARED_CODE_KEY = "kaing_lic_shared_v1";
  const SUBJECT_CODE_KEY = `kaing_lic_${CFG.subjectId || "default"}_v1`;
  const IDB_NAME = "kaing_vault_cache_v1";
  const IDB_STORE = "vaults";

  // 题库尚未完成载入与首屏渲染前挂骨架态，消灭 "--" 与 "0" 闪烁并防止误触开始按钮
  try {
    document.documentElement.classList.add("kaing-hydrating");
  } catch (_) {}
  let hydratingDone = false;
  function finishHydrating() {
    if (hydratingDone) return;
    hydratingDone = true;
    try {
      document.documentElement.classList.remove("kaing-hydrating");
    } catch (_) {}
  }
  window.__KAING_FINISH_HYDRATING = finishHydrating;
  setTimeout(finishHydrating, 3800);

  window.__KAING_IS_OWNER = false;
  window.__KAING_CAN_CLOUD_SYNC = false;
  window.__KAING_OWNER_SYNC_ENDPOINT = "";
  window.__KAING_BUYER_SYNC_KEY = "";
  window.__KAING_LICENSE_STATE = {
    unlocked: false,
    owner: false,
    cloudSync: false,
    tier: "demo",
    tail: "",
    label: "免费试刷版",
    scopes: [],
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

  function supportsGzipDecompression() {
    return typeof DecompressionStream === "function" && typeof Response === "function";
  }

  async function gunzipBytes(u8) {
    const stream = new Response(u8).body.pipeThrough(new DecompressionStream("gzip"));
    const outBuf = await new Response(stream).arrayBuffer();
    return new Uint8Array(outBuf);
  }

  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const hash = await window.crypto.subtle.digest("SHA-256", data);
    return bytesToHex(hash);
  }

  // ==================== IndexedDB 密文缓存（只存密文，绝不存明文） ====================
  function openVaultDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("NO_IDB"));
        return;
      }
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: "subjectId" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error("IDB_OPEN_FAILED"));
      } catch (err) {
        reject(err);
      }
    });
  }

  async function idbGetVault(subjectId, expectedRev) {
    if (!subjectId || !expectedRev) return null;
    try {
      const db = await openVaultDb();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(subjectId);
        req.onsuccess = () => {
          const rec = req.result;
          if (rec && rec.rev === expectedRev && rec.vault && rec.vault.bank && rec.vault.envelopes) {
            if (rec.vault.bank.z === 1 && !supportsGzipDecompression()) {
              resolve(null);
            } else {
              resolve(rec.vault);
            }
          } else {
            resolve(null);
          }
        };
        req.onerror = () => resolve(null);
      });
    } catch (_) {
      return null;
    }
  }

  async function idbPutVault(subjectId, rev, vault) {
    if (!subjectId || !rev || !vault) return;
    try {
      const db = await openVaultDb();
      await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put({ subjectId, rev, vault, savedAt: Date.now() });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch (_) {}
  }

  // ==================== 多线路容错下载 + 停滞超时 + 实时进度 ====================
  function buildCandidateSources() {
    const useGz = supportsGzipDecompression() && Boolean(CFG.vaultGzUrl);
    const relPath = useGz ? CFG.vaultGzUrl : (CFG.vaultUrl || "data/vault.json");
    const expectedBytes = (useGz ? CFG.vaultGzKb : CFG.vaultPlainKb) * 1024 || 0;
    const isLocalHost = /^(localhost|127\.0\.0\.1|\[::1\])$/i.test(window.location.hostname || "");
    const isVersionedFile = relPath.includes(String(CFG.vaultRev || "__none__"));
    const primaryUrl = isVersionedFile ? relPath : `${relPath}?v=${encodeURIComponent(CFG.vaultRev || "1")}`;

    const sources = [
      { name: "主站直连", url: primaryUrl, cache: isVersionedFile ? "force-cache" : "default", expectedBytes }
    ];

    if (!isLocalHost && CFG.repoSlug) {
      sources.push(
        {
          name: "加速线路 1",
          url: `https://cdn.jsdelivr.net/gh/kaing-studio/${CFG.repoSlug}@main/${relPath}`,
          cache: "force-cache",
          expectedBytes
        },
        {
          name: "加速线路 2",
          url: `https://gcore.jsdelivr.net/gh/kaing-studio/${CFG.repoSlug}@main/${relPath}`,
          cache: "force-cache",
          expectedBytes
        }
      );
    }

    // 最终兜底 1：不带旧版本号的稳定最新密文入口（彻底防止微信强缓存旧 index.html 遇新版发版触发 404 锁死）
    const latestRel = useGz ? (CFG.vaultGzLatestUrl || "data/vault.gz.json") : (CFG.vaultUrl || "data/vault.json");
    sources.push({
      name: "最新密文兜底",
      url: `${latestRel}?r=${Date.now().toString(36)}`,
      cache: "no-store",
      expectedBytes,
      allowNewerRev: true
    });

    // 最终兜底 2：非压缩兼容通道（防极老设备解压失败）
    if (useGz && CFG.vaultUrl) {
      sources.push({
        name: "兼容兜底线路",
        url: `${CFG.vaultUrl}?r=${Date.now().toString(36)}`,
        cache: "no-store",
        expectedBytes: (CFG.vaultPlainKb || 0) * 1024,
        allowNewerRev: true
      });
    }

    return sources;
  }

  async function downloadJsonFromSource(src, { timeoutMs = 14000, stallMs = 6500, externalSignal = null, onProgress = null } = {}) {
    const ac = new AbortController();
    let abortedBy = "";

    const onExternalAbort = () => {
      abortedBy = "EXTERNAL";
      ac.abort();
    };
    if (externalSignal) {
      if (externalSignal.aborted) throw new Error("ABORTED_BY_USER");
      externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }

    const totalTimer = setTimeout(() => {
      abortedBy = "TIMEOUT";
      ac.abort();
    }, timeoutMs);

    let stallTimer = null;
    const bumpStall = () => {
      clearTimeout(stallTimer);
      stallTimer = setTimeout(() => {
        abortedBy = "STALL";
        ac.abort();
      }, stallMs);
    };
    bumpStall();

    try {
      const resp = await fetch(src.url, { cache: src.cache, signal: ac.signal });
      if (!resp.ok) throw new Error(`HTTP_${resp.status}`);
      bumpStall();

      const headerLen = parseInt(resp.headers.get("content-length") || "0", 10) || 0;
      const totalBytes = headerLen || src.expectedBytes || 0;

      let text = "";
      if (resp.body && typeof resp.body.getReader === "function") {
        const reader = resp.body.getReader();
        const chunks = [];
        let loaded = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value && value.byteLength > 0) {
            chunks.push(value);
            loaded += value.byteLength;
            bumpStall();
            if (onProgress) onProgress(loaded, totalBytes);
          }
        }
        const merged = new Uint8Array(loaded);
        let offset = 0;
        for (const c of chunks) {
          merged.set(c, offset);
          offset += c.byteLength;
        }
        text = new TextDecoder().decode(merged);
      } else {
        text = await resp.text();
        if (onProgress) onProgress(text.length, totalBytes || text.length);
      }

      const parsed = JSON.parse(text);
      if (!parsed || !parsed.bank || !parsed.envelopes) {
        throw new Error("INVALID_VAULT_FORMAT");
      }
      if (!src.allowNewerRev && CFG.vaultRev && parsed.rev && parsed.rev !== CFG.vaultRev) {
        throw new Error("STALE_VAULT_REV");
      }
      return parsed;
    } catch (err) {
      if (abortedBy === "EXTERNAL") throw new Error("ABORTED_BY_USER");
      if (abortedBy === "STALL") throw new Error("NETWORK_STALL");
      if (abortedBy === "TIMEOUT") throw new Error("NETWORK_TIMEOUT");
      throw err;
    } finally {
      clearTimeout(totalTimer);
      clearTimeout(stallTimer);
      if (externalSignal) externalSignal.removeEventListener("abort", onExternalAbort);
    }
  }

  async function fetchVault({ onStage = null, onProgress = null, skipSourceCtrl = null, cancelSignal = null } = {}) {
    if (cachedVault) return cachedVault;

    // 1. 优先命中本地 IndexedDB 密文缓存（0 字节网络请求、瞬间秒开）
    if (onStage) onStage("正在读取本机缓存...");
    const localCached = await idbGetVault(CFG.subjectId, CFG.vaultRev);
    if (localCached) {
      cachedVault = localCached;
      if (onProgress) onProgress(100, 100);
      return cachedVault;
    }

    // 2. 依次尝试同源主站 + 加速镜像线路
    const sources = buildCandidateSources();
    let lastErr = null;

    for (let i = 0; i < sources.length; i += 1) {
      if (cancelSignal && cancelSignal.aborted) {
        throw new Error("CANCELLED_BY_USER");
      }
      const src = sources[i];
      const kbHint = src.expectedBytes ? `（约 ${Math.max(1, Math.round(src.expectedBytes / 1024))} KB）` : "";
      if (onStage) {
        onStage(i === 0 ? `正在下载完整题库${kbHint}...` : `当前线路较慢，已切换${src.name}${kbHint}...`);
      }

      const stepAc = new AbortController();
      const bindCancel = () => stepAc.abort();
      if (cancelSignal) cancelSignal.addEventListener("abort", bindCancel, { once: true });
      if (skipSourceCtrl) {
        skipSourceCtrl.skipCurrent = () => stepAc.abort();
      }

      try {
        const vault = await downloadJsonFromSource(src, {
          timeoutMs: i === 0 ? 12000 : 14000,
          stallMs: 6500,
          externalSignal: stepAc.signal,
          onProgress: (loaded, total) => {
            if (!onProgress) return;
            const pct = total > 0 ? Math.min(99, Math.round((loaded / total) * 100)) : 0;
            const loadedKb = Math.max(1, Math.round(loaded / 1024));
            const totalKb = total > 0 ? Math.max(loadedKb, Math.round(total / 1024)) : 0;
            onProgress(pct, 100, loadedKb, totalKb, src.name);
          }
        });

        cachedVault = vault;
        const effectiveRev = (vault && vault.rev) || CFG.vaultRev;
        await idbPutVault(CFG.subjectId, effectiveRev, vault);
        return vault;
      } catch (err) {
        lastErr = err;
        if (cancelSignal && cancelSignal.aborted) {
          throw new Error("CANCELLED_BY_USER");
        }
        // 主站带版本号密文返回 404 时，说明微信/浏览器缓存了旧版 index.html：做一次带 15 秒防循环锁的自动刷新直达最新版
        if (i === 0 && err && err.message === "HTTP_404") {
          try {
            const reloadKey = `kaing_stale_reload_${CFG.subjectId || "sub"}`;
            const lastReload = Number(sessionStorage.getItem(reloadKey) || "0");
            if (Date.now() - lastReload > 15000) {
              sessionStorage.setItem(reloadKey, String(Date.now()));
              const u = new URL(window.location.href);
              u.searchParams.set("_v", Date.now().toString(36));
              window.location.replace(u.toString());
              return new Promise(() => {});
            }
          } catch (_) {}
        }
        console.warn(`[gate] ${src.name} 失败，尝试下一线路:`, err && err.message);
      } finally {
        if (cancelSignal) cancelSignal.removeEventListener("abort", bindCancel);
        if (skipSourceCtrl) skipSourceCtrl.skipCurrent = null;
      }
    }

    throw lastErr || new Error("题库数据包加载超时，请切换网络或稍后重试");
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
          iterations: vault.iter || 60000,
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

      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      if (envData.exp && envData.exp < today) {
        return { ok: false, reason: "EXPIRED", exp: envData.exp };
      }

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

      let decodedBytes = new Uint8Array(bankPlainBuf);
      if (vault.bank.z === 1) {
        decodedBytes = await gunzipBytes(decodedBytes);
      }
      const bankData = JSON.parse(new TextDecoder().decode(decodedBytes));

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
        const toRemove = [];
        for (let i = 0; i < localStorage.length; i += 1) {
          const k = localStorage.key(i);
          if (k && k.startsWith("kaing_lic_") && k !== SHARED_CODE_KEY) {
            toRemove.push(k);
          }
        }
        toRemove.forEach((k) => localStorage.removeItem(k));
      } else if (scopes.length > 1) {
        // 指定多科组合码（如 预防医学+病理生理学 免费个人码）：同时写入所含全部科目，输一次即可跨这几科自动免密全解
        scopes.forEach((subId) => {
          if (subId && subId !== "ALL") {
            localStorage.setItem(`kaing_lic_${subId}_v1`, normCode);
          }
        });
      } else {
        localStorage.setItem(SUBJECT_CODE_KEY, normCode);
      }
    } catch (_) {}
  }

  function clearSavedCode(mode = "current", extraScopes = null) {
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
      } else if (Array.isArray(extraScopes) && extraScopes.length > 1) {
        extraScopes.forEach((subId) => {
          if (subId && subId !== "ALL") localStorage.removeItem(`kaing_lic_${subId}_v1`);
        });
        localStorage.removeItem(SUBJECT_CODE_KEY);
      } else {
        localStorage.removeItem(SUBJECT_CODE_KEY);
      }
      localStorage.removeItem("kaing_buyer_cloud_meta_v1");
    } catch (_) {}
  }

  function applyOwnerVsBuyerDomVisibility(isOwner, canCloudSync) {
    const ownerOnlyIds = ["btnExportJson", "btnExportBankJs"];
    ownerOnlyIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("hidden", !isOwner);
    });
    const cloudIds = ["btnOpenCloudSync", "btnBankCloudSync"];
    const showCloud = Boolean(isOwner || canCloudSync);
    cloudIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("hidden", !showCloud);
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

  function createLoadingOverlay(text, { onSwitchLine = null, onSkipToDemo = null } = {}) {
    const el = document.createElement("div");
    el.className = "gate-loading-overlay";
    el.id = "gateLoadingOverlay";
    el.innerHTML = `
      <div class="gate-loading-card">
        <div class="gate-loading-main">
          <span class="gate-spinner" aria-hidden="true"></span>
          <span id="gateLoadingText">${escapeHtml(text || "正在校验授权并加载完整题库...")}</span>
        </div>
        <div class="gate-loading-bar"><div class="gate-loading-bar-fill" id="gateLoadingBarFill"></div></div>
        <div class="gate-loading-sub hidden" id="gateLoadingSub">首次加载完成后会自动缓存到本机，下次打开秒进</div>
        <div class="gate-loading-actions hidden" id="gateLoadingActions">
          <button type="button" class="btn btn-outline btn-sm" id="gateBtnSwitchLine">切线路加速</button>
          <button type="button" class="btn btn-ghost btn-sm" id="gateBtnSkipDemo">先用试刷版</button>
        </div>
      </div>
    `;
    document.body.appendChild(el);

    const textEl = el.querySelector("#gateLoadingText");
    const barEl = el.querySelector("#gateLoadingBarFill");
    const subEl = el.querySelector("#gateLoadingSub");
    const actionsEl = el.querySelector("#gateLoadingActions");
    const switchBtn = el.querySelector("#gateBtnSwitchLine");
    const skipBtn = el.querySelector("#gateBtnSkipDemo");

    if (onSwitchLine) {
      switchBtn.addEventListener("click", () => {
        textEl.textContent = "正在切换备用加速线路...";
        onSwitchLine();
      });
    }
    if (onSkipToDemo) {
      skipBtn.addEventListener("click", () => {
        onSkipToDemo();
      });
    }

    // 若加载超过 3 秒，自动露出「切线路加速 / 先用试刷版」逃生按钮，永不让用户面对死转圈
    const slowTimer = setTimeout(() => {
      if (subEl) subEl.classList.remove("hidden");
      if (actionsEl) actionsEl.classList.remove("hidden");
    }, 3000);

    return {
      el,
      setText(msg) {
        if (textEl) textEl.textContent = msg;
      },
      setProgress(pct) {
        if (barEl) barEl.style.width = `${Math.max(8, Math.min(100, pct))}%`;
      },
      destroy() {
        clearTimeout(slowTimer);
        el.classList.add("is-hidden");
        setTimeout(() => {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 200);
      }
    };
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

    const totalN = Number(CFG.totalSubjects) || 7;
    const otherN = Math.max(1, totalN - 1);
    const fullText = formatStatsLine(CFG.fullStats);
    const contactTip =
      (cachedVault && cachedVault.contactTip) ||
      CFG.contactTip ||
      `如需获取全 ${totalN} 科打包通票或单科激活码，请联系作者获取。`;
    const wxMatch = String(contactTip).match(/VX[:：]\s*([A-Za-z0-9_-]+)/i);
    const wechatId = wxMatch ? wxMatch[1] : "k15779829635";
    const pr = CFG.pricing || {};
    const hasExplicitPrice = Boolean(pr.freeTierPrice || pr.singlePrice || pr.bundlePrice);
    const priceStripHtml = hasExplicitPrice
      ? `<div class="gate-price-grid">
          ${pr.freeTierPrice ? `<div class="gate-price-tile is-free"><span class="gate-price-name">${escapeHtml(pr.freeTierTitle || "未考 2 科")}</span><strong class="gate-price-val">${escapeHtml(pr.freeTierPrice)}</strong>${pr.freeTierNote ? `<span class="gate-price-sub">${escapeHtml(pr.freeTierNote)}</span>` : ""}</div>` : ""}
          ${pr.singlePrice ? `<div class="gate-price-tile"><span class="gate-price-name">${escapeHtml(pr.singleTitle || "单科完整版")}</span><strong class="gate-price-val">${escapeHtml(pr.singlePrice)}</strong>${pr.singleNote ? `<span class="gate-price-sub">${escapeHtml(pr.singleNote)}</span>` : ""}</div>` : ""}
          ${pr.bundlePrice ? `<div class="gate-price-tile is-featured"><span class="gate-price-name">${escapeHtml(pr.bundleTitle || `全 ${totalN} 科资料包`)}</span><strong class="gate-price-val">${escapeHtml(pr.bundlePrice)}</strong>${pr.bundleNote ? `<span class="gate-price-sub">${escapeHtml(pr.bundleNote)}</span>` : ""}</div>` : ""}
        </div>`
      : "";
    const rulesValidity = pr.validity || "激活码在现有科目范围内长期有效";
    const rulesFuture = pr.futurePolicy || "";
    const rulesDevice = pr.devicePolicy || "个人激活码仅限本人常用设备使用，换手机或清缓存凭原激活码即可恢复";
    const rulesUpgrade = pr.upgradePolicy || "已购单科升级全科资料包支持全额抵扣补差";
    const rulesRefund = pr.refundPolicy || "请先免费试刷满意后再开通；付费激活码发出后不支持无理由退款，系统故障无法使用无条件全额退款";
    const rulesLeak = pr.antiLeakPolicy || "授权页面含防泄露溯源标识，公开转售、共享或大规模传播的激活码将被停用";

    backdrop.innerHTML = `
      <div class="modal-card gate-modal-card">
        <div class="modal-head">
          <h3 id="gateModalTitle">解锁完整题库</h3>
          <button type="button" class="btn btn-ghost btn-icon" id="gateBtnCloseModal" aria-label="关闭">✕</button>
        </div>
        <div class="modal-body" id="gateFormBody">
          <div class="gate-status-card hidden" id="gateCurrentStatusCard"></div>
          <p class="muted small" id="gateModalIntro" style="margin:0">
            输入激活码即可立即解锁<strong>${escapeHtml(CFG.subjectName || "本科目")}</strong>完整版（${escapeHtml(fullText)}），已做的试刷进度自动保留。<strong>全 ${totalN} 科通票只需输入一次，切到其他 ${otherN} 科自动免密全解。</strong>
          </p>
          <label class="field">
            <span id="gateInputLabel">请输入激活码（默认遮罩防旁人偷看）</span>
            <div class="gate-code-row">
              <input type="password" class="gate-code-input" id="gateCodeInput" placeholder="例如：ALL-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" />
              <button type="button" class="btn btn-outline btn-sm gate-toggle-vis" id="gateBtnToggleVis" aria-label="显示或隐藏激活码">显示</button>
            </div>
          </label>
          <div class="gate-msg-box hidden" id="gateModalMsg"></div>

          <div class="gate-logout-confirm hidden" id="gateLogoutConfirmBox">
            <div class="gate-logout-title">确认退出本机授权？</div>
            <ul class="gate-rules-list">
              <li>仅移除当前浏览器的授权，退出后回到免费精选试刷版；</li>
              <li>你的<strong>做题进度、薄弱标记、收藏与笔记全部保留</strong>，不会被删除；</li>
              <li>原激活码不会作废，之后随时可重新输入恢复完整版。</li>
            </ul>
            <div class="gate-logout-actions">
              <button type="button" class="btn btn-ghost btn-sm" id="gateBtnCancelLogout">先不退出</button>
              <button type="button" class="btn btn-danger-solid btn-sm" id="gateBtnConfirmLogout">确认退出本机授权</button>
            </div>
          </div>

          <div class="gate-transfer-box" id="gateTransferBox">
            <div class="gate-rules-head">跨设备 / 微信进度搬家（免下载文件）</div>
            <p class="muted small" style="margin:0; line-height:1.5;">
              在微信里刷了题想换到手机浏览器或电脑？一键复制<strong>本科进度口令</strong>发给微信「文件传输助手」，到另一端粘贴即可 5 秒无损合并；换端时重输原激活码即可恢复授权。<a href="/" style="color:var(--accent); font-weight:600; text-decoration:underline;">去总门户一次性搬家全 ${totalN} 科 →</a>
            </p>
            <div class="gate-transfer-acts">
              <button type="button" class="btn btn-outline btn-sm" id="gateBtnCopySyncCode">📋 复制本科进度口令</button>
              <button type="button" class="btn btn-outline btn-sm" id="gateBtnPasteSyncCode">📥 粘贴口令恢复</button>
            </div>
          </div>

          <div class="gate-rules-box" id="gateRulesBox">
            <div class="gate-rules-head">开通方案、明码标价与使用规则</div>
            ${priceStripHtml}
            <ul class="gate-rules-list">
              <li><strong>有效期与更新</strong>：${escapeHtml(rulesValidity)}。</li>
              ${rulesFuture ? `<li><strong>后续新学期科目</strong>：${escapeHtml(rulesFuture)}。</li>` : ""}
              <li><strong>单科补差升级</strong>：${escapeHtml(rulesUpgrade)}。</li>
              <li><strong>设备与进度恢复</strong>：${escapeHtml(rulesDevice)}；个人进度可在总门户「本机管理」随时导出/导入备份。</li>
              <li><strong>试刷与退款规则</strong>：${escapeHtml(rulesRefund)}。</li>
              <li><strong>防泄露溯源</strong>：${escapeHtml(rulesLeak)}。</li>
            </ul>
            <div class="gate-contact-bar">
              <span class="gate-contact-text" id="gateContactTip">领免费 2 科码 / 开通资料包：<strong>VX: ${escapeHtml(wechatId)}</strong>（备注「错题集」）</span>
              <button type="button" class="btn btn-outline btn-sm" id="gateBtnCopyWx">复制微信号</button>
            </div>
          </div>

          <div class="modal-footer" style="justify-content: space-between; flex-wrap: wrap;">
            <button type="button" class="btn btn-danger-ghost btn-sm hidden" id="gateBtnLogout">退出本机授权</button>
            <div style="display:flex; gap:8px; margin-left:auto;">
              <button type="button" class="btn btn-ghost" id="gateBtnCancel">关闭</button>
              <button type="button" class="btn btn-primary" id="gateBtnSubmit">验证并解锁</button>
            </div>
          </div>
        </div>

        <div class="modal-body gate-success-view hidden" id="gateSuccessView">
          <div class="gate-success-badge">✓ 激活成功</div>
          <h4 class="gate-success-title" id="gateSuccessTitle">已解锁完整题库</h4>
          <div class="gate-status-card" id="gateSuccessMeta"></div>
          <p class="muted small" style="margin:0">
            授权已安全保存在本机浏览器，原有试刷记录与收藏均完整保留。点击下方按钮立即载入完整题库。
          </p>
          <div class="modal-footer" style="justify-content:flex-end;">
            <button type="button" class="btn btn-primary" id="gateBtnEnterFull" style="width:100%;">立即进入完整题库 →</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    let activeModalCancel = null;
    let pendingReloadOnClose = false;
    const close = () => {
      if (activeModalCancel) {
        activeModalCancel.abort();
        activeModalCancel = null;
      }
      if (pendingReloadOnClose) {
        window.location.reload();
        return;
      }
      backdrop.classList.add("hidden");
    };
    backdrop.querySelector("#gateBtnCloseModal").addEventListener("click", close);
    backdrop.querySelector("#gateBtnCancel").addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.classList.contains("hidden")) close();
    });

    const inputEl = backdrop.querySelector("#gateCodeInput");
    const visBtn = backdrop.querySelector("#gateBtnToggleVis");
    const submitBtn = backdrop.querySelector("#gateBtnSubmit");
    const msgEl = backdrop.querySelector("#gateModalMsg");
    const formBody = backdrop.querySelector("#gateFormBody");
    const successView = backdrop.querySelector("#gateSuccessView");
    const successTitle = backdrop.querySelector("#gateSuccessTitle");
    const successMeta = backdrop.querySelector("#gateSuccessMeta");
    const enterFullBtn = backdrop.querySelector("#gateBtnEnterFull");
    const logoutBtn = backdrop.querySelector("#gateBtnLogout");
    const logoutConfirmBox = backdrop.querySelector("#gateLogoutConfirmBox");
    const cancelLogoutBtn = backdrop.querySelector("#gateBtnCancelLogout");
    const confirmLogoutBtn = backdrop.querySelector("#gateBtnConfirmLogout");
    const copyWxBtn = backdrop.querySelector("#gateBtnCopyWx");
    const copySyncBtn = backdrop.querySelector("#gateBtnCopySyncCode");
    const pasteSyncBtn = backdrop.querySelector("#gateBtnPasteSyncCode");

    if (copySyncBtn) {
      copySyncBtn.addEventListener("click", () => {
        backdrop.classList.add("hidden");
        if (typeof window.__KAING_OPEN_SYNC_MODAL === "function") {
          window.__KAING_OPEN_SYNC_MODAL("export");
        } else {
          const fallback = document.getElementById("btnCopySyncCode");
          if (fallback) fallback.click();
        }
      });
    }
    if (pasteSyncBtn) {
      pasteSyncBtn.addEventListener("click", () => {
        backdrop.classList.add("hidden");
        if (typeof window.__KAING_OPEN_SYNC_MODAL === "function") {
          window.__KAING_OPEN_SYNC_MODAL("import");
        } else {
          const fallback = document.getElementById("btnPasteSyncCode");
          if (fallback) fallback.click();
        }
      });
    }

    visBtn.addEventListener("click", () => {
      const isPwd = inputEl.type === "password";
      inputEl.type = isPwd ? "text" : "password";
      visBtn.textContent = isPwd ? "隐藏" : "显示";
      inputEl.focus();
    });

    copyWxBtn.addEventListener("click", () => {
      const done = () => {
        copyWxBtn.textContent = "已复制 ✓";
        setTimeout(() => { copyWxBtn.textContent = "复制微信号"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(wechatId).then(done).catch(() => {
          copyWxBtn.textContent = wechatId;
        });
      } else {
        copyWxBtn.textContent = wechatId;
      }
    });

    enterFullBtn.addEventListener("click", () => {
      window.location.reload();
    });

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

      if (activeModalCancel) activeModalCancel.abort();
      activeModalCancel = new AbortController();

      submitBtn.disabled = true;
      submitBtn.textContent = "加载验证中...";
      showMsg("正在连接题库并校验激活码，请稍候...");

      try {
        const vault = await fetchVault({
          cancelSignal: activeModalCancel.signal,
          onStage: (stageMsg) => showMsg(stageMsg),
          onProgress: (pct, _max, loadedKb, totalKb, lineName) => {
            if (loadedKb && totalKb) {
              showMsg(`正在通过${lineName}加载题库 ${pct}%（${loadedKb}/${totalKb} KB），完成后自动缓存秒开...`);
            }
          }
        });
        showMsg("题库已就绪，正在校验激活码并解密...");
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
        await idbPutVault(CFG.subjectId, (vault && vault.rev) || CFG.vaultRev, vault);

        const env = res.envelope || {};
        const envScopes = Array.isArray(env.scopes) ? env.scopes : [];
        const isAllScope = env.owner || env.tier === "vip" || env.tier === "bundle" || envScopes.includes("ALL");
        const scopeDesc = isAllScope
          ? `全部 ${totalN} 科（切科自动免密全解）`
          : envScopes.length > 1
          ? `已自动同时解锁所含 ${envScopes.length} 科（切至另一科自动生效）`
          : `${CFG.subjectName || "当前科目"}（${fullText}）`;
        const todayStr = new Date().toISOString().slice(0, 10);

        pendingReloadOnClose = true;
        backdrop.querySelector("#gateModalTitle").textContent = "授权激活确认";
        successTitle.textContent = `已解锁【${env.label || "完整版"}】`;
        successMeta.innerHTML = `
          <div class="gate-status-row"><span class="gate-status-label">授权类型</span><span class="gate-status-val">${escapeHtml(env.label || "已授权版")}</span></div>
          <div class="gate-status-row"><span class="gate-status-label">覆盖范围</span><span class="gate-status-val">${escapeHtml(scopeDesc)}</span></div>
          <div class="gate-status-row"><span class="gate-status-label">跨端同步</span><span class="gate-status-val">${(env.owner || env.cloudSync) ? "☁ 已开通自动云同步（免设口令）" : "支持微信进度口令 5 秒搬家"}</span></div>
          <div class="gate-status-row"><span class="gate-status-label">有效期</span><span class="gate-status-val">${escapeHtml(env.exp || "长期有效")}</span></div>
          <div class="gate-status-row"><span class="gate-status-label">激活日期</span><span class="gate-status-val">${escapeHtml(todayStr)}</span></div>
          ${!env.owner && env.tail ? `<div class="gate-status-row"><span class="gate-status-label">防泄露编号</span><span class="gate-status-val">#${escapeHtml(env.tail)}</span></div>` : ""}
        `;
        formBody.classList.add("hidden");
        successView.classList.remove("hidden");
        setTimeout(() => enterFullBtn.focus(), 60);
      } catch (err) {
        if (err && err.message === "CANCELLED_BY_USER") {
          submitBtn.disabled = false;
          submitBtn.textContent = "验证并解锁";
          return;
        }
        showMsg("网络较慢导致题库下载超时，请切换 Wi-Fi / 5G 后再点一次「验证并解锁」（自动切换加速线路）。", "is-error");
        submitBtn.disabled = false;
        submitBtn.textContent = "重新验证并解锁";
      } finally {
        activeModalCancel = null;
      }
    };

    submitBtn.addEventListener("click", handleSubmit);
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSubmit();
      }
    });

    logoutBtn.addEventListener("click", () => {
      logoutConfirmBox.classList.toggle("hidden");
    });
    cancelLogoutBtn.addEventListener("click", () => {
      logoutConfirmBox.classList.add("hidden");
    });
    confirmLogoutBtn.addEventListener("click", () => {
      const st = window.__KAING_LICENSE_STATE;
      const isShared = st.owner || st.tier === "vip" || st.tier === "bundle";
      clearSavedCode(isShared ? "all" : "current", st.scopes);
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
    const visBtn = backdrop.querySelector("#gateBtnToggleVis");
    const msgEl = backdrop.querySelector("#gateModalMsg");
    const logoutBtn = backdrop.querySelector("#gateBtnLogout");
    const logoutConfirmBox = backdrop.querySelector("#gateLogoutConfirmBox");
    const rulesBox = backdrop.querySelector("#gateRulesBox");
    const submitBtn = backdrop.querySelector("#gateBtnSubmit");
    const formBody = backdrop.querySelector("#gateFormBody");
    const successView = backdrop.querySelector("#gateSuccessView");

    formBody.classList.remove("hidden");
    successView.classList.add("hidden");
    logoutConfirmBox.classList.add("hidden");

    submitBtn.disabled = false;
    submitBtn.textContent = st.unlocked ? "更换 / 升级激活码" : "验证并解锁";
    inputEl.value = "";
    inputEl.type = "password";
    if (visBtn) visBtn.textContent = "显示";

    if (st.unlocked) {
      titleEl.textContent = st.owner ? "本机授权管理" : "当前授权信息";
      statusCard.classList.remove("hidden");
      statusCard.innerHTML = `
        <div class="gate-status-row"><span class="gate-status-label">授权类型</span><span class="gate-status-val">${escapeHtml(st.label)}</span></div>
        <div class="gate-status-row"><span class="gate-status-label">跨端同步</span><span class="gate-status-val">${st.cloudSync ? "☁ 已开通手机↔电脑自动云同步" : "进度口令 5 秒搬家（7科包自带云同步）"}</span></div>
        ${!st.owner && st.tail ? `<div class="gate-status-row"><span class="gate-status-label">授权编号</span><span class="gate-status-val">#${escapeHtml(st.tail)}</span></div>` : ""}
        <div class="gate-status-row"><span class="gate-status-label">有效期</span><span class="gate-status-val">${escapeHtml(st.exp || "长期有效")}</span></div>
      `;
      introEl.classList.add("hidden");
      if (rulesBox) rulesBox.classList.toggle("hidden", Boolean(st.owner));
      inputLabel.textContent = "更换或升级为新的激活码（可选）";
      logoutBtn.classList.remove("hidden");
    } else {
      titleEl.textContent = `解锁${CFG.subjectName || "完整题库"}`;
      statusCard.classList.add("hidden");
      introEl.classList.remove("hidden");
      if (rulesBox) rulesBox.classList.remove("hidden");
      inputLabel.textContent = "请输入激活码（默认遮罩防旁人偷看）";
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

  function openChangelogModal() {
    let backdrop = document.getElementById("kaingChangelogModal");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop hidden";
      backdrop.id = "kaingChangelogModal";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("aria-labelledby", "gateChangelogTitle");

      const logs = Array.isArray(CFG.changelog) && CFG.changelog.length > 0
        ? CFG.changelog
        : [{ date: "2026-12-26", version: "当前版", items: ["持续核校题库解析与刷题体验优化"] }];
      const bodyHtml = logs.map((entry) => `
        <div class="gate-log-entry">
          <div class="gate-log-head">
            <strong>${escapeHtml(entry.version || "更新")}</strong>
            <span class="gate-log-date">${escapeHtml(entry.date || "")}</span>
          </div>
          <ul class="gate-rules-list">
            ${(entry.items || []).map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
          </ul>
        </div>
      `).join("");

      backdrop.innerHTML = `
        <div class="modal-card gate-modal-card">
          <div class="modal-head">
            <h3 id="gateChangelogTitle">题库与体验更新日志</h3>
            <button type="button" class="btn btn-ghost btn-icon" id="gateBtnCloseChangelog" aria-label="关闭">✕</button>
          </div>
          <div class="modal-body">
            ${bodyHtml}
            <div class="modal-footer" style="justify-content:flex-end;">
              <button type="button" class="btn btn-ghost" id="gateBtnDoneChangelog">关闭</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
      const close = () => backdrop.classList.add("hidden");
      backdrop.querySelector("#gateBtnCloseChangelog").addEventListener("click", close);
      backdrop.querySelector("#gateBtnDoneChangelog").addEventListener("click", close);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) close();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !backdrop.classList.contains("hidden")) close();
      });
    }
    backdrop.classList.remove("hidden");
  }

  function injectGateUi({ statusNotice = "", hasOtherSubjectCode = false, networkRetryMode = false } = {}) {
    const st = window.__KAING_LICENSE_STATE;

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

    const main = document.querySelector("main.container");
    if (main && !st.unlocked && !document.getElementById("gateDemoBanner")) {
      const demoDesc = formatStatsLine(CFG.demoStats);
      const fullDesc = formatStatsLine(CFG.fullStats);
      const banner = document.createElement("div");
      banner.className = "gate-demo-banner";
      banner.id = "gateDemoBanner";

      const totalN = Number(CFG.totalSubjects) || 7;
      let subLine = `当前开放精选体验（${demoDesc}），解锁后立即获得完整 ${fullDesc}；全 ${totalN} 科通票只需输码一次，切科自动全解。`;
      if (statusNotice) {
        subLine = statusNotice;
      } else if (hasOtherSubjectCode) {
        subLine = `检测到本机已保存其他科目的单科码，当前科目暂为精选试刷（${demoDesc}）；输入本科目码或全 ${totalN} 科通票即可解锁完整 ${fullDesc}。`;
      } else if (!isCryptoSupported()) {
        subLine = `当前为本地离线打开，仅提供精选试刷（${demoDesc}）；如需解锁完整 ${fullDesc}，请访问官方在线网址。`;
      }

      const ctaHtml = networkRetryMode
        ? `<button type="button" class="btn btn-primary btn-sm" id="btnBannerRetryLoad">重试加载完整题库</button>`
        : `<button type="button" class="btn btn-primary btn-sm" id="btnBannerUnlock">输入激活码解锁</button>`;

      banner.innerHTML = `
        <div class="gate-demo-copy">
          <p class="gate-demo-title">
            <span class="gate-demo-pill">${networkRetryMode ? "网络暂未就绪" : "免费试刷版"}</span>
            <span>${escapeHtml(CFG.subjectName || "")} · 已开放 ${escapeHtml(demoDesc)} / 共 ${escapeHtml(fullDesc)}</span>
          </p>
          <p class="gate-demo-sub">${escapeHtml(subLine)}</p>
        </div>
        <div class="gate-demo-actions">
          ${ctaHtml}
        </div>
      `;
      main.insertBefore(banner, main.firstChild);
      if (networkRetryMode) {
        banner.querySelector("#btnBannerRetryLoad").addEventListener("click", () => window.location.reload());
      } else {
        banner.querySelector("#btnBannerUnlock").addEventListener("click", () => openLicenseModal(statusNotice));
      }
    }

    if (!document.getElementById("gateFooterMark")) {
      const footer = document.createElement("footer");
      footer.className = "gate-footer-mark";
      footer.id = "gateFooterMark";
      const bankUpdated =
        (Array.isArray(CFG.changelog) && CFG.changelog[0] && CFG.changelog[0].date) ||
        (window[CFG.bankVar] && window[CFG.bankVar].updatedAt) ||
        "2026-12-26";
      const leftText = st.owner
        ? `凯境自测台 · 完整版`
        : st.unlocked
        ? `已授权 · ${st.label} · 授权编号 #${st.tail}${st.exp ? ` · 有效期至 ${st.exp}` : ""}`
        : `免费试刷体验版 · 完整题库含 ${formatStatsLine(CFG.fullStats)}`;
      footer.innerHTML = `
        <span>${escapeHtml(leftText)}</span>
        <span class="gate-footer-links">
          <button type="button" class="gate-footer-link" id="btnFooterSyncTransfer">跨端搬家</button>
          <span aria-hidden="true">·</span>
          <button type="button" class="gate-footer-link" id="btnFooterChangelog">更新日志 · ${escapeHtml(bankUpdated)}</button>
          <span aria-hidden="true">·</span>
          <button type="button" class="gate-footer-link" id="btnFooterManageLicense">${st.unlocked ? "管理授权" : "输入激活码"}</button>
        </span>
      `;
      document.body.appendChild(footer);
      footer.querySelector("#btnFooterSyncTransfer").addEventListener("click", () => {
        if (typeof window.__KAING_OPEN_SYNC_MODAL === "function") {
          window.__KAING_OPEN_SYNC_MODAL("export");
        } else {
          const fallback = document.getElementById("btnCopySyncCode");
          if (fallback) fallback.click();
        }
      });
      footer.querySelector("#btnFooterManageLicense").addEventListener("click", () => openLicenseModal());
      footer.querySelector("#btnFooterChangelog").addEventListener("click", () => openChangelogModal());
    }

    if (st.unlocked && !st.owner && !document.getElementById("gateWatermarkBadge")) {
      const wm = document.createElement("div");
      wm.className = "gate-watermark-badge";
      wm.id = "gateWatermarkBadge";
      wm.textContent = `授权 #${st.tail}`;
      document.body.appendChild(wm);
    }

    if (st.unlocked && !st.owner && st.tail) {
      mountTiledWatermark(st.tail);
    }
  }

  function buildWatermarkBgUrl(tail, isDark) {
    const label = `Kaing · #${String(tail || "").replace(/[^A-Za-z0-9]/g, "")}`;
    const color = isDark ? "%23f0eeea" : "%231f2220";
    const opacity = isDark ? "0.055" : "0.044";
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='180' viewBox='0 0 260 180'><g transform='rotate(-26 130 90)' fill='${color}' fill-opacity='${opacity}' font-family='ui-monospace,Consolas,sans-serif' font-size='13' font-weight='600' letter-spacing='1.2'><text x='18' y='52'>${label}</text><text x='132' y='138'>${label}</text></g></svg>`;
    return `url("data:image/svg+xml,${svg}")`;
  }

  let wmGuardInstalled = false;
  let wmAttrObs = null;
  function mountTiledWatermark(tail) {
    const applyLayer = () => {
      let el = document.getElementById("gateTiledWatermark");
      const created = !el;
      if (!el) {
        el = document.createElement("div");
        el.id = "gateTiledWatermark";
        el.className = "gate-tiled-watermark";
        el.setAttribute("aria-hidden", "true");
        document.body.appendChild(el);
      }
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      el.style.cssText = [
        "position:fixed",
        "inset:0",
        "z-index:34",
        "pointer-events:none",
        "user-select:none",
        "background-repeat:repeat",
        "background-size:260px 180px",
        `background-image:${buildWatermarkBgUrl(tail, isDark)}`,
        "display:block",
        "visibility:visible",
        "opacity:1"
      ].join(" !important;") + " !important;";
      if (created && wmAttrObs) {
        wmAttrObs.disconnect();
        wmAttrObs.observe(el, { attributes: true, attributeFilter: ["style", "class", "hidden"] });
      }
      return el;
    };

    const el = applyLayer();
    if (wmGuardInstalled) return;
    wmGuardInstalled = true;

    let rafId = 0;
    const scheduleRepair = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const cur = document.getElementById("gateTiledWatermark");
        if (!cur || !document.body.contains(cur) || cur.style.display === "none" || cur.style.opacity === "0") {
          applyLayer();
        }
      });
    };

    const themeObs = new MutationObserver(() => applyLayer());
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    wmAttrObs = new MutationObserver(() => scheduleRepair());
    wmAttrObs.observe(el, { attributes: true, attributeFilter: ["style", "class", "hidden"] });

    const bodyObs = new MutationObserver(() => scheduleRepair());
    bodyObs.observe(document.body, { childList: true });
  }

  function loadAppScript() {
    const s = document.createElement("script");
    s.src = `${CFG.appUrl || "assets/app.js"}?v=${encodeURIComponent(CFG.vaultRev || "1")}`;
    s.async = false;
    s.onload = () => setTimeout(finishHydrating, 16);
    s.onerror = () => finishHydrating();
    document.body.appendChild(s);
  }

  async function bootstrap() {
    const { subCode, sharedCode } = readSavedCodes();
    const candidates = [];
    if (sharedCode) candidates.push({ code: sharedCode, source: "shared" });
    if (subCode && subCode !== sharedCode) candidates.push({ code: subCode, source: "subject" });

    let statusNotice = "";
    let hasOtherSubjectCode = false;
    let networkRetryMode = false;
    let overlayCtrl = null;

    try {
      if (candidates.length > 0 && isCryptoSupported()) {
        const skipSourceCtrl = { skipCurrent: null };
        const cancelAc = new AbortController();

        overlayCtrl = createLoadingOverlay("正在校验授权并加载完整题库...", {
          onSwitchLine: () => {
            if (skipSourceCtrl.skipCurrent) skipSourceCtrl.skipCurrent();
          },
          onSkipToDemo: () => {
            cancelAc.abort();
          }
        });

        try {
          const vault = await fetchVault({
            skipSourceCtrl,
            cancelSignal: cancelAc.signal,
            onStage: (msg) => overlayCtrl && overlayCtrl.setText(msg),
            onProgress: (pct, _max, loadedKb, totalKb, lineName) => {
              if (!overlayCtrl) return;
              overlayCtrl.setProgress(pct);
              if (loadedKb && totalKb) {
                overlayCtrl.setText(`${lineName}加载中 ${pct}%（${loadedKb}/${totalKb} KB）`);
              }
            }
          });

          if (overlayCtrl) {
            overlayCtrl.setProgress(96);
            overlayCtrl.setText("正在本地解密完整题库...");
          }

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
            const isOwner = Boolean(env.owner);
            const canCloudSync = Boolean(isOwner || (env.cloudSync && env.syncEndpoint && env.syncKey));
            window[CFG.bankVar] = unlockedRes.bank;
            window.__KAING_IS_OWNER = isOwner;
            window.__KAING_CAN_CLOUD_SYNC = canCloudSync;
            window.__KAING_OWNER_SYNC_ENDPOINT = canCloudSync && env.syncEndpoint ? env.syncEndpoint : "";
            window.__KAING_BUYER_SYNC_KEY = !isOwner && canCloudSync && env.syncKey ? env.syncKey : "";
            window.__KAING_LICENSE_STATE = {
              unlocked: true,
              owner: isOwner,
              cloudSync: canCloudSync,
              tier: env.tier || "single",
              tail: env.tail || "",
              label: env.label || "已授权版",
              scopes: Array.isArray(env.scopes) ? env.scopes : [],
              exp: env.exp || null
            };
            statusNotice = "";
            if (overlayCtrl) overlayCtrl.setProgress(100);
          }
        } catch (err) {
          console.error("[gate] bootstrap failed:", err);
          networkRetryMode = true;
          if (err && err.message === "CANCELLED_BY_USER") {
            statusNotice = "已暂时进入试刷模式（你的已保存激活码未丢失），网络顺畅时点击右侧即可重试加载完整版。";
          } else {
            statusNotice = "当前网络连题库线路较慢（你的激活码已保留无需重输），请切换 Wi-Fi / 5G 后点击右侧重试加载。";
          }
        }
      } else if (candidates.length === 0) {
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
    } finally {
      applyOwnerVsBuyerDomVisibility(window.__KAING_IS_OWNER, window.__KAING_CAN_CLOUD_SYNC);
      injectGateUi({ statusNotice, hasOtherSubjectCode, networkRetryMode });
      loadAppScript();
      if (overlayCtrl) overlayCtrl.destroy();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
