/* 本文件由 错题集公共内核/build_subjects.mjs 自动编译生成（药理学错题集 · v3.0 统一内核），改公共功能请编辑 错题集公共内核/src/js/ */
(() => {
  "use strict";

  const STORAGE_KEY = "pharma_mistake_bank_v1";
  const DAY_MS = 24 * 60 * 60 * 1000;
  const CLOUD_SYNC_ENDPOINT = window.__KAING_OWNER_SYNC_ENDPOINT || "";
  const CLOUD_SYNC_NAMESPACE = "";
  const FAVORITES_META_ID = "__meta_favorites__";
  const FAVORITE_ITEM_PREFIX = "__fav__:";

  const BASE_BANK = (() => { const _b = window.PHARMA_BANK; try { delete window.PHARMA_BANK; } catch (_) {} return _b; })() || {
    "version": "1.0.0",
    "chapters": [
      "药理学总论",
      "传出神经系统药",
      "中枢神经系统药",
      "心血管系统药",
      "抗病原微生物药"
    ],
    "mistakeTags": [
      "概念混淆",
      "机制不清",
      "药名记串",
      "不良反应混淆",
      "禁忌证遗漏",
      "审题粗心",
      "记忆盲区"
    ],
    "items": []
  };

  const PROFILE = {"id":"pharma","name":"药理学错题集","shortName":"药理学","bankVar":"PHARMA_BANK","storageKey":"pharma_mistake_bank_v1","cloudNamespace":"","sourceDesc":"人卫《药理学学习指导与习题集（第5版）》考纲 39 章 + 核心药物速记卡","features":{"flashcards":true,"contrast":false,"editions":false,"quickPacks":false,"caution":false,"figures":false,"bankKindFilter":true,"bankSubtypeFilter":false,"editionConflict":false},"bankUnitStyle":"records","searchSortTag":"药理","emptySearchHint":"可以试试简化关键词、换用别名（如 L-dopa / AD / 小发作），或清空筛选条件。","bankFallback":{"version":"1.0.0","chapters":["药理学总论","传出神经系统药","中枢神经系统药","心血管系统药","抗病原微生物药"],"mistakeTags":["概念混淆","机制不清","药名记串","不良反应混淆","禁忌证遗漏","审题粗心","记忆盲区"],"items":[]},"flashcardLabels":{"forwardDir":"正向：看药名答机制与不良反应","reverseDir":"反向：看不良反应 / 临床特征反推药名","forwardHint":"先在脑中完整回忆：作用机制、首选/主要适应证、典型不良反应与易混药对比","reverseHint":"说出这是哪一个药物（或哪类代表药）？","reverseFallbackPrefix":"临床特点：","sec1":"作用机制","sec2":"临床应用","sec3":"不良反应","sec4":"易混对比","bankSec1":"机制","bankSec2":"临床应用","bankSec3":"不良反应","bankSec4":"对比"},"contrastLabels":null,"synonymGroups":[["左旋多巴","l-dopa","ldopa","多巴前体"],["阿尔茨海默","阿尔茨海默病","ad","老年痴呆"],["帕金森","帕金森病","pd","震颤麻痹"],["苯海索","安坦","trihexyphenidyl"],["地西泮","安定","diazepam"],["艾司唑仑","舒乐安定"],["苯巴比妥","鲁米那","phenobarbital"],["苯妥英钠","大仑丁","phenytoin"],["卡马西平","酰胺咪嗪","carbamazepine"],["丙戊酸钠","丙戊酸","valproate"],["氯丙嗪","冬眠灵"],["呋塞米","速尿"],["小发作","失神","失神发作","失神性发作"],["大发作","强直-阵挛","强直阵挛"],["精神运动性","复杂部分性","精神运动"],["局限性发作","部分性发作"],["苯二氮䓬","苯二氮卓","bz","bzd"],["非苯二氮䓬","非苯二氮卓","z药","z-drugs"],["多巴胺","da"],["乙酰胆碱","ach"],["γ-氨基丁酸","gaba"],["5-羟色胺","5-ht","5ht"],["胆碱酯酶抑制","achei","chei","胆碱酯酶"],["ca2+","钙离子","钙通道","t型钙"],["na+","钠离子","钠通道"],["cl-","氯离子","氯通道"],["mg2+","镁离子","硫酸镁"],["维生素b6","vitb6","b6"],["单胺氧化酶b","mao-b","maob"],["谷氨酸","nmda"],["开-关现象","开关现象","on-off"],["食欲素","dora","orexin"],["褪黑素","mt1","mt2","倒时差"],["去甲肾上腺素","na","ne","正肾"],["肾上腺素","epi","adr","副肾"],["异丙肾上腺素","iso","喘息定"],["普萘洛尔","心得安","propranolol"],["山莨菪碱","654-2","6542"],["毛果芸香碱","匹鲁卡品","pilocarpine"],["有机磷","有机磷酸酯","敌百虫","敌敌畏","乐果"],["碘解磷定","解磷定","派姆","pam","氯解磷定"],["琥珀胆碱","司可林","去极化肌松"],["筒箭毒碱","非去极化肌松","竞争性肌松"],["酚妥拉明","立其丁"],["间羟胺","阿拉明"],["去氧肾上腺素","苯肾上腺素","新福林"],["β受体","beta受体"],["β1","beta1","b1"],["β2","beta2","b2"],["α受体","alpha受体"],["α1","alpha1","a1"],["α2","alpha2","a2"],["半衰期","消除半衰期","t1/2","t12"],["表观分布容积","分布容积","vd"],["稳态血药浓度","稳态浓度","坪浓度","css"],["生物利用度","曲线下面积","auc"],["消除速率常数","ke"],["清除率","cl"],["首过消除","首关消除","首过效应"],["肝药酶","cyp450","p450"],["解离常数","pka"],["负荷剂量","首剂加倍"],["acei","普利","血管紧张素转化酶抑制"],["arb","沙坦","at1受体阻断"],["arni","沙库巴曲缬沙坦","沙库巴曲"],["ccb","地平","钙通道阻滞"],["nsaid","nsaids","非甾体抗炎","解热镇痛"],["cox-2","cox2","塞来昔布"],["ppi","拉唑","质子泵抑制"],["h1","抗组胺"],["h2","替丁"],["lmwh","低分子肝素","低分子量肝素"],["ptu","丙硫氧嘧啶"],["sglt-2","sglt2","列净","达格列净"],["glp-1","glp1","利拉鲁肽","司美格鲁肽"],["dpp-4","dpp4","列汀","西格列汀"],["mrsa","耐甲氧西林金葡菌","万古霉素"],["smz","磺胺甲噁唑","复方新诺明"],["tmp","甲氧苄啶"],["异烟肼","雷米封","inh"],["利福平","rfp"],["乙胺丁醇","emb"],["吡嗪酰胺","pza"],["对氨基水杨酸钠","pas"],["氨苯砜","dds"],["甲氨蝶呤","mtx"],["氟尿嘧啶","5-fu","5fu"],["环磷酰胺","ctx"],["多柔比星","阿霉素","adm"],["顺铂","ddp"],["长春新碱","vcr"],["巯乙磺酸钠","美司钠","mesna"],["全反式维a酸","atra"],["三氧化二砷","亚砷酸","ato"],["急性早幼粒细胞白血病","apl"],["周期特异性","ccsa"],["周期非特异性","ccnsa"],["表皮生长因子受体","egfr"],["多药耐药","mdr","p-糖蛋白"]]};

// ==================== 模块 01：状态存储、进度算法、收藏、打卡与隐藏题核心管理 ====================
  const FEATURES = PROFILE.features || {};

  function defaultState() {
    const base = {
      progress: {},     // id -> { status, streak, correctCount, wrongCount, lastTestedAt, nextReviewAt, mistakeTags, note }
      favorites: {},    // id -> { v: boolean, t: timestamp }
      customItems: [],  // 网页新增或覆盖的题目
      deletedIds: [],   // 已隐藏/删除的原库题目 id
      hideSamples: false,
      daily: {},        // "YYYY-MM-DD" -> { total, correct }
      theme: "light",
      cloudSync: {
        key: "",
        auto: true,
        lastSyncAt: null
      }
    };
    if (FEATURES.editions) {
      base.editionScope = "both";
    }
    return base;
  }

  function normalizeFavoritesMap(raw) {
    const out = {};
    if (!raw || typeof raw !== "object") return out;
    if (Array.isArray(raw)) {
      raw.forEach((id) => {
        if (id) out[String(id)] = { v: true, t: 1 };
      });
      return out;
    }
    Object.entries(raw).forEach(([id, val]) => {
      if (!id) return;
      if (typeof val === "boolean") {
        out[id] = { v: val, t: 1 };
      } else if (val && typeof val === "object") {
        out[id] = { v: Boolean(val.v), t: Number(val.t || 0) };
      }
    });
    return out;
  }

  function mergeFavoritesMap(localFavs, incomingFavs) {
    const a = normalizeFavoritesMap(localFavs);
    const b = normalizeFavoritesMap(incomingFavs);
    const merged = {};
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    keys.forEach((id) => {
      const ea = a[id];
      const eb = b[id];
      if (!ea) merged[id] = eb;
      else if (!eb) merged[id] = ea;
      else merged[id] = eb.t >= ea.t ? eb : ea;
    });
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        progress: parsed.progress || {},
        favorites: normalizeFavoritesMap(parsed.favorites),
        customItems: Array.isArray(parsed.customItems)
          ? parsed.customItems.filter(
              (it) => it && it.id !== FAVORITES_META_ID && !String(it.id || "").startsWith(FAVORITE_ITEM_PREFIX) && it.kind !== "meta"
            )
          : [],
        deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
        daily: parsed.daily && typeof parsed.daily === "object" ? parsed.daily : {},
        cloudSync: {
          ...defaultState().cloudSync,
          ...(parsed.cloudSync || {})
        }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState(options = {}) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (!options.skipCloud && state.cloudSync && state.cloudSync.key && state.cloudSync.auto) {
        scheduleAutoCloudSync();
      }
      if (!options.skipCloud && typeof scheduleV29BuyerCloudSync === "function") {
        scheduleV29BuyerCloudSync();
      }
    } catch (err) {
      showToast("本地保存失败，请检查浏览器存储权限");
      console.error(err);
    }
  }

  function getAllItems(includeHiddenSamples = false) {
    const deletedSet = new Set(state.deletedIds);
    const mergedMap = new Map();

    for (const item of BASE_BANK.items || []) {
      if (!deletedSet.has(item.id)) {
        mergedMap.set(item.id, item);
      }
    }
    for (const item of state.customItems || []) {
      if (item && item.id !== FAVORITES_META_ID && item.kind !== "meta" && !deletedSet.has(item.id)) {
        mergedMap.set(item.id, item);
      }
    }

    let list = Array.from(mergedMap.values());
    if (!includeHiddenSamples && state.hideSamples) {
      list = list.filter((it) => !it.isSample);
    }
    if (
      !includeHiddenSamples &&
      FEATURES.editions &&
      typeof itemMatchesEdition === "function" &&
      state.editionScope &&
      state.editionScope !== "both"
    ) {
      list = list.filter((it) => itemMatchesEdition(it, state.editionScope));
    }
    return list;
  }

  function getProgress(id) {
    const p = state.progress[id];
    if (!p) {
      return {
        status: "untested",
        streak: 0,
        correctCount: 0,
        wrongCount: 0,
        lastTestedAt: null,
        nextReviewAt: null,
        mistakeTags: [],
        note: ""
      };
    }
    return {
      status: p.status || "untested",
      streak: p.streak || 0,
      correctCount: p.correctCount || 0,
      wrongCount: p.wrongCount || 0,
      lastTestedAt: p.lastTestedAt || null,
      nextReviewAt: p.nextReviewAt || null,
      mistakeTags: Array.isArray(p.mistakeTags) ? p.mistakeTags : [],
      note: p.note || ""
    };
  }

  function isDueForReview(id) {
    const p = getProgress(id);
    if (p.status === "weak") return true;
    if (p.nextReviewAt && p.nextReviewAt <= Date.now()) return true;
    return false;
  }

  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function recordDailyAttempt(isCorrect) {
    const key = getLocalDateKey();
    state.daily = state.daily && typeof state.daily === "object" ? state.daily : {};
    const entry = state.daily[key] || { total: 0, correct: 0 };
    entry.total = (Number(entry.total) || 0) + 1;
    if (isCorrect) entry.correct = (Number(entry.correct) || 0) + 1;
    state.daily[key] = entry;
    const keys = Object.keys(state.daily).sort();
    if (keys.length > 35) {
      keys.slice(0, keys.length - 35).forEach((oldK) => delete state.daily[oldK]);
    }
  }

  function getTodayStats() {
    const key = getLocalDateKey();
    const entry = (state.daily && state.daily[key]) || { total: 0, correct: 0 };
    const total = Number(entry.total) || 0;
    const correct = Number(entry.correct) || 0;
    const rate = total > 0 ? Math.round((correct / total) * 100) : null;
    return { total, correct, rate };
  }

  function formatDurationZh(ms) {
    const sec = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h} 时 ${m} 分 ${s} 秒`;
    if (m > 0) return `${m} 分 ${s} 秒`;
    return `${s} 秒`;
  }

  function recordOutcome(id, outcome) {
    const p = getProgress(id);
    const now = Date.now();

    if (outcome === "correct") {
      p.correctCount += 1;
      p.streak += 1;
      if (p.streak >= 3) {
        p.status = "mastered";
        const days = Math.min(30, 7 * Math.pow(2, p.streak - 3));
        p.nextReviewAt = now + days * DAY_MS;
      } else if (p.streak === 2) {
        p.status = "learning";
        p.nextReviewAt = now + 3 * DAY_MS;
      } else {
        p.status = "learning";
        p.nextReviewAt = now + 1 * DAY_MS;
      }
    } else if (outcome === "hard") {
      p.streak = Math.min(p.streak, 1);
      p.status = "learning";
      p.nextReviewAt = now + 1 * DAY_MS;
    } else {
      p.wrongCount += 1;
      p.streak = 0;
      p.status = "weak";
      p.nextReviewAt = now;
    }

    p.lastTestedAt = now;
    state.progress[id] = p;
    recordDailyAttempt(outcome === "correct");
    saveState();
    return p;
  }

  function updateItemNote(id, note, mistakeTags) {
    const p = getProgress(id);
    p.note = note;
    if (mistakeTags) p.mistakeTags = mistakeTags;
    state.progress[id] = p;
    saveState();
  }

  function isStarred(id) {
    const entry = state.favorites && state.favorites[id];
    return Boolean(entry && entry.v);
  }

  function toggleStar(id) {
    if (!id) return false;
    state.favorites = state.favorites || {};
    const next = !isStarred(id);
    state.favorites[id] = { v: next, t: Date.now() };
    saveState();
    showToast(next ? "已加入「★ 我的收藏」" : "已取消收藏");
    return next;
  }

  function getStarredCount(items = null) {
    const list = items || getAllItems();
    return list.filter((it) => isStarred(it.id)).length;
  }

  function statusLabel(status) {
    const map = {
      untested: "未测",
      weak: "薄弱",
      learning: "巩固中",
      mastered: "已掌握"
    };
    return map[status] || "未测";
  }

  function subtypeLabel(subtype) {
    const map = {
      single: "单选题",
      multiple: "多选题",
      case: FEATURES.caution && PROFILE.id === "preventive" ? "病例/计算" : "病例题"
    };
    return map[subtype] || "选择题";
  }

  // ==================== 隐藏题目核心操作（单题 / 按筛选精准批量 / 全部放回 / 报告顺手隐藏） ====================
  function isItemHidden(id) {
    return Array.isArray(state.deletedIds) && state.deletedIds.includes(id);
  }

  function getHiddenItems(respectEdition = true) {
    const deletedList = Array.isArray(state.deletedIds) ? state.deletedIds : [];
    if (deletedList.length === 0) return [];
    const byId = new Map();
    for (const item of BASE_BANK.items || []) {
      if (state.hideSamples && item.isSample) continue;
      byId.set(item.id, item);
    }
    const list = [];
    // 按 deletedIds 倒序展示：刚隐藏的题排在最顶部，一秒找回
    for (let i = deletedList.length - 1; i >= 0; i -= 1) {
      const it = byId.get(deletedList[i]);
      if (!it) continue;
      if (
        respectEdition &&
        FEATURES.editions &&
        typeof itemMatchesEdition === "function" &&
        state.editionScope &&
        state.editionScope !== "both"
      ) {
        if (!itemMatchesEdition(it, state.editionScope)) continue;
      }
      list.push(it);
    }
    return list;
  }

  function syncAfterHiddenChange() {
    if (typeof syncEditionControls === "function") syncEditionControls();
    if (typeof renderDashboard === "function") renderDashboard();
    if (typeof updateQuizMatchPreview === "function") updateQuizMatchPreview();
  }

  function restoreSingleHiddenItem(id) {
    if (!id) return;
    const prevDeleted = (state.deletedIds || []).slice();
    if (!prevDeleted.includes(id)) return;

    state.deletedIds = prevDeleted.filter((x) => x !== id);
    saveState();
    syncAfterHiddenChange();

    const remainTotal = getHiddenItems(false).length;
    const statusSel = document.getElementById("bankStatusFilter");
    if (remainTotal === 0 && statusSel && statusSel.value === "hidden") {
      statusSel.value = "ALL";
    }
    if (typeof renderBankList === "function") renderBankList();

    showUndoToast(
      remainTotal === 0 ? "已放回题库（已无隐藏题）" : "已将该题放回题库",
      () => {
        state.deletedIds = prevDeleted;
        saveState();
        syncAfterHiddenChange();
        if (typeof renderBankList === "function") renderBankList();
        showToast("已撤销，题目保持隐藏");
      }
    );
  }

  // 需求 1A：筛选状态下精准只放回当前命中的这批题目，不影响其他章节/版本的隐藏题
  function restoreHiddenItemsByIds(ids) {
    const idSet = new Set(Array.isArray(ids) ? ids : []);
    if (idSet.size === 0) return;
    const prevDeleted = (state.deletedIds || []).slice();
    const nextDeleted = prevDeleted.filter((x) => !idSet.has(x));
    const restoredCnt = prevDeleted.length - nextDeleted.length;
    if (restoredCnt <= 0) return;

    state.deletedIds = nextDeleted;
    saveState();
    const remainTotal = getHiddenItems(false).length;
    const statusSel = document.getElementById("bankStatusFilter");
    if (remainTotal === 0 && statusSel && statusSel.value === "hidden") {
      statusSel.value = "ALL";
    }
    syncAfterHiddenChange();
    if (typeof renderBankList === "function") renderBankList();

    showUndoToast(
      remainTotal === 0
        ? `已放回全部 ${restoredCnt} 道已隐藏题目`
        : `已放回当前筛选的 ${restoredCnt} 道题目（其余 ${remainTotal} 道仍保持隐藏）`,
      () => {
        state.deletedIds = prevDeleted;
        saveState();
        syncAfterHiddenChange();
        if (typeof renderBankList === "function") renderBankList();
        showToast("已撤销，恢复原隐藏列表");
      }
    );
  }

  function restoreAllHiddenItems() {
    const prevDeleted = (state.deletedIds || []).slice();
    if (prevDeleted.length === 0) return;

    state.deletedIds = [];
    saveState();
    const statusSel = document.getElementById("bankStatusFilter");
    if (statusSel && statusSel.value === "hidden") {
      statusSel.value = "ALL";
    }
    syncAfterHiddenChange();
    if (typeof renderBankList === "function") renderBankList();

    showUndoToast("已放回全部 " + prevDeleted.length + " 道已隐藏题目", () => {
      state.deletedIds = prevDeleted;
      saveState();
      syncAfterHiddenChange();
      if (typeof renderBankList === "function") renderBankList();
      showToast("已撤销，恢复原隐藏列表");
    });
  }

  function openHiddenBankView() {
    const statusSel = document.getElementById("bankStatusFilter");
    if (statusSel) statusSel.value = "hidden";
    if (typeof renderBankList === "function") renderBankList();
    const toolbar = document.querySelector("#view-bank .bank-toolbar");
    if (toolbar) toolbar.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 需求 1B：交卷报告页每条题原地顺手隐藏 / 放回（不打断阅读位置 + 5 秒撤销）
  function toggleSummaryItemHidden(id, onChanged = null) {
    if (!id) return false;
    const prevDeleted = (state.deletedIds || []).slice();
    const isCustom = Array.isArray(state.customItems) && state.customItems.some((c) => c.id === id);
    if (isCustom) {
      const backupCustom = state.customItems.find((c) => c.id === id);
      state.customItems = state.customItems.filter((c) => c.id !== id);
      saveState();
      syncAfterHiddenChange();
      if (typeof onChanged === "function") onChanged(true);
      showUndoToast("已移除该自录题", () => {
        if (backupCustom) state.customItems.unshift(backupCustom);
        saveState();
        syncAfterHiddenChange();
        if (typeof onChanged === "function") onChanged(false);
        showToast("已撤销，题目已恢复");
      });
      return true;
    }

    const wasHidden = prevDeleted.includes(id);
    if (wasHidden) {
      state.deletedIds = prevDeleted.filter((x) => x !== id);
    } else {
      state.deletedIds = Array.from(new Set([...prevDeleted, id]));
    }
    saveState();
    syncAfterHiddenChange();
    const nowHidden = !wasHidden;
    if (typeof onChanged === "function") onChanged(nowHidden);

    showUndoToast(
      nowHidden ? "已隐藏该题（可在错题本「已隐藏」放回）" : "已将该题放回题库",
      () => {
        state.deletedIds = prevDeleted;
        saveState();
        syncAfterHiddenChange();
        if (typeof onChanged === "function") onChanged(wasHidden);
        showToast("已撤销");
      }
    );
    return nowHidden;
  }

// ==================== 模块 03：通用工具、否定词防呆、选项乱序重映射、配图与沉浸态 ====================

  const V2_SUBJECT_ID = PROFILE.id;

  const V2_SUBJECT_NAME = PROFILE.name;

  const V2_SUBJECT_SOURCE = PROFILE.sourceDesc;

  const V2_CLOUD_NS = PROFILE.cloudNamespace;

function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

function parseQuestionStem(item) {
    const raw = String((item && item.stem) || "");
    const sharedMatch = raw.match(/^【共用病例】\s*([\s\S]*?)[\s\u3000]*问题[：:]\s*([\s\S]+)$/);
    if (sharedMatch) {
      return {
        sharedLabel: "共用病例（A3/A4）",
        sharedText: sharedMatch[1].trim(),
        mainStem: sharedMatch[2].trim()
      };
    }
    if (/^【B型配伍题】\s*/.test(raw)) {
      return {
        sharedLabel: "",
        sharedText: "",
        mainStem: raw.replace(/^【B型配伍题】\s*/, "").trim()
      };
    }
    return { sharedLabel: "", sharedText: "", mainStem: raw };
  }

  function getItemFigures(item) {
    if (!item) return [];
    const list = [];
    if (item.figure) {
      list.push(typeof item.figure === "string" ? { src: item.figure, caption: item.figureCaption || "" } : item.figure);
    }
    if (Array.isArray(item.figures)) {
      item.figures.forEach((f) => {
        if (!f) return;
        list.push(typeof f === "string" ? { src: f, caption: "" } : f);
      });
    }
    return list.filter((f) => f && f.src);
  }

const NEG_CUE_RE = /(不包括|不属于|不正确|不恰当|不合适|不符合|不具有|不用于|不产生|不出现|不引起|不能|不可|不得|不会|错误的是|错误的说法|说法错误|叙述错误|描述错误|哪项错误|下列错误|除外|不是)/g;
  const INSTANT_JUDGE_KEY = "kaing_instant_judge_v1";
  const SHARED_CLOUD_KEY_STORAGE = "kaing_owner_cloud_sync_v1";
  const SHARED_CLOUD_META_STORAGE = "kaing_owner_cloud_meta_v1";
  const V2_BANK_PAGE_SIZE = 40;
  let _v2LastRenderedKey = "";
  let _v2BankLimit = V2_BANK_PAGE_SIZE;
  let _v2BankFilterSig = "";
  let _v2UndoToastTimer = null;
  let _v2PendingNewCloudKey = null;
  let _v2PendingCloudAuto = true;

  function highlightNegationText(text) {
    return escapeHtml(text).replace(NEG_CUE_RE, '<mark class="neg-cue">$1</mark>');
  }

  function highlightNegationInHtml(html) {
    if (!html) return "";
    let inMark = false;
    return String(html).split(/(<[^>]+>)/g).map((part) => {
      if (!part) return "";
      if (part.startsWith("<")) {
        if (/^<mark\b/i.test(part)) inMark = true;
        else if (/^<\/mark>/i.test(part)) inMark = false;
        return part;
      }
      if (inMark) return part;
      return part.replace(NEG_CUE_RE, '<mark class="neg-cue">$1</mark>');
    }).join("");
  }

  function buildOptionKeyMap(qState) {
    if (!qState || !Array.isArray(qState.renderedOptions)) return null;
    const map = {};
    let changed = false;
    for (const opt of qState.renderedOptions) {
      map[opt.origKey] = opt.displayKey;
      if (opt.origKey !== opt.displayKey) changed = true;
    }
    return changed ? map : null;
  }

  function remapOptionLettersInText(text, keyMap) {
    if (!text || !keyMap) return text;
    const s = String(text);
    const validKeys = new Set(Object.keys(keyMap));
    const P = "\uE000";

    const mapSingle = (ch) => (validKeys.has(ch) ? P + keyMap[ch] : ch);
    const mapGroup = (grp) => {
      if (/^[A-E]{2,5}$/.test(grp)) {
        return grp.split("").map((c) => (validKeys.has(c) ? keyMap[c] : c)).sort().map((c) => P + c).join("");
      }
      const tokens = grp.split(/([、,，/和与及\s]+)/);
      const letters = [];
      for (let i = 0; i < tokens.length; i += 2) {
        if (/^[A-E]$/.test(tokens[i])) letters.push(validKeys.has(tokens[i]) ? keyMap[tokens[i]] : tokens[i]);
      }
      letters.sort();
      let li = 0;
      return tokens.map((tok, i) => (i % 2 === 0 && /^[A-E]$/.test(tok) ? P + letters[li++] : tok)).join("");
    };

    let out = s;

    // 1. 显式前导词（含“排除 D”等空格变体）
    const leadRe = /(故选|应选|本题选|按排除法选|排除法选|故本题选|选|标准答案[是为：:\s]*|正确答案[是为：:\s]*|答案[是为：:\s]*|排除|对应本题|对应)\s*([A-E](?:(?:\s*[、,，/]\s*|\s*[和与及]\s*)[A-E])*|[A-E]{2,5})(?![A-Za-z0-9\uE000\-－型群类级组波带区期度细胞受体酶素酸醇胺苷酯酮酚醛肽糖蛋白病毒杆菌球菌毒素抗原抗体基因])/g;
    out = out.replace(leadRe, (full, lead, grp) => {
      const sepMatch = full.slice(lead.length).match(/^(\s*)/);
      return lead + (sepMatch ? sepMatch[1] : "") + mapGroup(grp);
    });

    // 2. 显式选项后缀词
    const trailRe = /(?<![A-Za-z0-9\uE000\-－维生素甲乙丙丁戊型群类级组])([A-E](?:(?:\s*[、,，/]\s*|\s*[和与及]\s*)[A-E])*|[A-E]{2,5})(\s*(?:项|选项|均属于|均属|均为|均是|均错|均对|均不|均在|均非|均无|均指|均见于|均可|均应|均能|均须|均有|均与|正确|错误|错在|错(?![误综])|对(?![照比应于象称症])|为干扰|为错误|为正确|表述错误|表述正确|说法错误|说法正确|描述错误|描述正确|叙述错误|叙述正确|不符合|不属于|仅指|仅片面|本身|不足以|同理))/g;
    out = out.replace(trailRe, (full, grp, trail) => mapGroup(grp) + trail);

    // 3. 选项字母紧跟中文括号释义：B（毒理学数据）、C（药效学数据）
    const letterParenRe = /(^|[。；！？，、\n]\s*|[和与及]\s*)([A-E])([（(][^）)\n]{2,36}[）)])/g;
    out = out.replace(letterParenRe, (full, pre, ch, paren, offset, str) => {
      const before = str.slice(Math.max(0, offset - 4), offset);
      if (/[A-Za-z0-9维生素甲乙丙丁戊]$/.test(before)) return full;
      if (!/[\u4e00-\u9fa5]{2}/.test(paren)) return full;
      return pre + mapSingle(ch) + paren;
    });

    // 4. 括号内纯选项汇总：（ABC）、（A错）、（A、E错）——保护 吸收（A）/分布（D）/排泄（E）等医学缩写
    const parenRe = /([（(])(\s*)([A-E](?:(?:\s*[、,，/]\s*|\s*[和与及]\s*)[A-E])*|[A-E]{2,5})(\s*(?:项|选项|错|对|正确|错误)?)(\s*[）)])/g;
    out = out.replace(parenRe, (full, lp, sp1, grp, suf, rp, offset, str) => {
      const before = str.slice(Math.max(0, offset - 6), offset);
      if (/(?:吸收|分布|代谢|排泄|维生素|甲型|乙型|丙型|丁型|戊型|甲肝|乙肝|丙肝|血型|链球菌|免疫球蛋白|受体|细胞|亚基|因子|蛋白|通道|基团|环|链|构型|立体|型|级|类|组|群|期|波|带|区|度|点|线|段|法|素|酸|酶|[A-Za-z0-9])$/.test(before)) {
        return full;
      }
      if (/^[A-E]$/.test(grp) && !suf) {
        if (!/(?:答案|选项|正确|错误|标准|本题|排除|选|对应)/.test(str.slice(Math.max(0, offset - 18), offset))) {
          return full;
        }
      }
      return lp + sp1 + mapGroup(grp) + suf + rp;
    });

    // 5. 逐项释义句首/分句首：。A为...、，B为...、；E仅指...
    const clauseRe = /(^|[。；！？，,\n]\s*)([A-E](?:(?:\s*[、/]\s*|\s*[和与及]\s*)[A-E])*)(\s*(?:为|是|指|系|属|见于|用于|仅指|仅涉及|片面|主要涉及|主要反映|代表|表示|可致|可引起|又称|即(?![使将])))/g;
    out = out.replace(clauseRe, (full, pre, grp, verb, offset, str) => {
      const after = str.slice(offset + full.length, offset + full.length + 8);
      if (/^(?:型|群|类|级|组|细胞|受体|病毒|抗原|抗体|蛋白|维生素|血型)/.test(after)) return full;
      return pre + mapGroup(grp) + verb;
    });

    return out.replace(/\uE000/g, "");
  }

  function formatSummaryOptions(qState, keySet) {
    if (!qState) return "";
    if (Array.isArray(qState.renderedOptions) && qState.renderedOptions.length > 0) {
      return qState.renderedOptions
        .filter((o) => keySet.has(o.origKey))
        .map((o) => o.displayKey + ". " + o.text)
        .join("；");
    }
    const q = qState.item || {};
    return (q.options || [])
      .filter((o) => keySet.has(o.key))
      .map((o) => o.key + ". " + o.text)
      .join("；");
  }

  function syncV2ExplanationExtras(qState, keyMap, anyRemapped) {
    const noticeEl = document.getElementById("quizShuffleNotice");
    if (noticeEl) {
      if (keyMap) {
        noticeEl.textContent = anyRemapped
          ? "本轮选项已乱序，解析中的选项字母已自动同步对齐为本轮顺序（各选项右侧另标有原卷序号供对照）。"
          : "本轮选项已乱序（各选项右侧标有原卷序号供对照）。";
        noticeEl.classList.remove("hidden");
      } else {
        noticeEl.classList.add("hidden");
      }
    }
    const issueBtn = document.getElementById("btnReportQuestionIssue");
    if (issueBtn && qState && qState.item) {
      issueBtn.onclick = () => copyQuestionIssue(qState.item);
    }
  }

  function copyQuestionIssue(q) {
    if (!q) return;
    const stemShort = String(q.stem || q.front || "").replace(/\s+/g, " ").slice(0, 26);
    const payload = "【" + V2_SUBJECT_NAME + "｜题号 " + q.id + "】" + stemShort + "... 纠错反馈：";
    const wx = "k15779829635";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload)
        .then(() => showToast("已复制题号信息，请发送至微信 " + wx + " 反馈，我们会核查修正"))
        .catch(() => showToast("题号 " + q.id + "，可加微信 " + wx + " 反馈瑕疵"));
    } else {
      showToast("题号 " + q.id + "，可加微信 " + wx + " 反馈瑕疵");
    }
  }

  function isInstantJudgeEnabled() {
    try { return localStorage.getItem(INSTANT_JUDGE_KEY) === "1"; } catch (_) { return false; }
  }

  function setInstantJudgeEnabled(flag) {
    try { localStorage.setItem(INSTANT_JUDGE_KEY, flag ? "1" : "0"); } catch (_) {}
  }

  function clearV2Focus() {
    try {
      if (document.activeElement && typeof document.activeElement.blur === "function" && document.activeElement !== document.body) {
        document.activeElement.blur();
      }
    } catch (_) {}
  }

  function syncV2ImmersiveState() {
    const arena = document.getElementById("quizArena");
    const quizView = document.getElementById("view-quiz");
    const active = Boolean(
      arena &&
      quizView &&
      quizView.classList.contains("active") &&
      !arena.classList.contains("hidden")
    );
    document.body.classList.toggle("is-quizzing", active);
    document.body.dataset.view = typeof currentView !== "undefined" ? currentView : "dashboard";
    if (typeof window._v26UpdateFabVis === "function") window._v26UpdateFabVis();
  }

  function triggerV2CardEnterIfChanged(qId) {
    const curKey = (quizSession ? quizSession.index : -1) + ":" + String(qId || "");
    if (curKey === _v2LastRenderedKey) return;
    _v2LastRenderedKey = curKey;
    clearV2Focus();
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => clearV2Focus());
    }
    const optsWrap = document.getElementById("quizOptions");
    if (optsWrap) {
      optsWrap.classList.add("v2-suppress-hover");
      const releaseHover = () => optsWrap.classList.remove("v2-suppress-hover");
      document.addEventListener("pointermove", releaseHover, { once: true, passive: true });
    }
    const qc = document.getElementById("questionCard");
    if (qc) {
      qc.classList.remove("v2-card-enter");
      void qc.offsetWidth;
      qc.classList.add("v2-card-enter");
    }
  }

  function toggleEliminateOption(origKey) {
    if (!quizSession) return;
    const qState = quizSession.questions[quizSession.index];
    if (!qState || qState.submitted) return;
    if (!Array.isArray(qState.eliminatedOrigKeys)) qState.eliminatedOrigKeys = [];
    const idx = qState.eliminatedOrigKeys.indexOf(origKey);
    if (idx >= 0) {
      qState.eliminatedOrigKeys.splice(idx, 1);
    } else {
      qState.eliminatedOrigKeys.push(origKey);
      const selIdx = qState.selectedOrigKeys.indexOf(origKey);
      if (selIdx >= 0) qState.selectedOrigKeys.splice(selIdx, 1);
    }
    persistQuizSession();
    renderCurrentQuestion();
  }

  function syncV2QuizUi(qState, total, isExam) {
    syncV2ImmersiveState();
    const isRecite = Boolean(quizSession && quizSession.mode === "recite");
    const isReview = Boolean(quizSession && quizSession.mode === "review");
    const expNextBtn = document.getElementById("btnExpNextQuestion");
    const expPrevBtn = document.getElementById("btnExpPrevQuestion");
    if (expNextBtn) {
      if (isRecite) expNextBtn.textContent = quizSession.index === total - 1 ? "背完返回 →" : "下一题 →";
      else if (isReview) expNextBtn.textContent = quizSession.index === total - 1 ? "返回本次报告 →" : "下一题 →";
      else expNextBtn.textContent = quizSession.index === total - 1 ? "查看自测报告 →" : "下一题 →";
    }
    if (expPrevBtn) {
      expPrevBtn.disabled = quizSession.index <= 0;
    }

    const comboEl = document.getElementById("quizComboBadge");
    if (comboEl) {
      const c = Number(quizSession.combo || 0);
      if (!isExam && !isRecite && !isReview && c >= 3) {
        const nextText = "🔥 " + c + " 连对";
        const changed = comboEl.textContent !== nextText || comboEl.classList.contains("hidden");
        comboEl.textContent = nextText;
        comboEl.classList.remove("hidden");
        if (changed) {
          comboEl.classList.remove("is-pop");
          void comboEl.offsetWidth;
          comboEl.classList.add("is-pop");
        }
      } else {
        comboEl.classList.add("hidden");
      }
    }
  }

  function syncV2NoteCollapse(qState, prog) {
    const box = document.querySelector("#quizExplanation .mistake-note-box");
    if (!box) return;
    let bodyWrap = box.querySelector(".note-body-wrap");
    let toggleBtn = box.querySelector(".note-collapse-btn");
    if (!bodyWrap) {
      const oldLabel = box.querySelector(".exp-label");
      const tagSel = box.querySelector("#quizMistakeTags");
      const noteTa = box.querySelector("#quizUserNote");
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "note-collapse-btn";
      bodyWrap = document.createElement("div");
      bodyWrap.className = "note-body-wrap";
      if (oldLabel) oldLabel.replaceWith(toggleBtn);
      else box.insertBefore(toggleBtn, box.firstChild);
      if (tagSel) bodyWrap.appendChild(tagSel);
      if (noteTa) bodyWrap.appendChild(noteTa);
      box.appendChild(bodyWrap);
      toggleBtn.addEventListener("click", () => {
        const collapsed = box.classList.toggle("is-collapsed");
        toggleBtn.setAttribute("aria-expanded", String(!collapsed));
        const arrow = toggleBtn.querySelector(".note-toggle-caret");
        if (arrow) arrow.textContent = collapsed ? "展开 ▾" : "收起 ▴";
      });
    }
    const hasSavedNote = Boolean((prog.note || "").trim()) || (Array.isArray(prog.mistakeTags) && prog.mistakeTags.length > 0);
    const shouldExpand = !qState.isCorrect || hasSavedNote;
    box.classList.toggle("is-collapsed", !shouldExpand);
    toggleBtn.setAttribute("aria-expanded", String(shouldExpand));
    const titleStr = hasSavedNote
      ? "个人错因标记与复盘笔记（已记录 · 自动保存）"
      : (qState.isCorrect ? "+ 添加个人错因 / 复盘笔记（答对默认折叠）" : "个人错因标记与复盘笔记（自动保存）");
    toggleBtn.innerHTML = '<span>' + titleStr + '</span><span class="note-toggle-caret">' + (shouldExpand ? "收起 ▴" : "展开 ▾") + "</span>";
  }

  function renderV2SourceStrip() {
    if (!V2_SUBJECT_SOURCE) return;
    const summaryEl = document.getElementById("heroSummaryText");
    if (!summaryEl || !summaryEl.parentNode) return;
    let strip = document.getElementById("v2SourceStrip");
    if (!strip) {
      strip = document.createElement("div");
      strip.id = "v2SourceStrip";
      strip.className = "v2-source-strip";
      summaryEl.insertAdjacentElement("afterend", strip);
    }
    strip.innerHTML = "<strong>题库来源：</strong>" + escapeHtml(V2_SUBJECT_SOURCE);
  }

  function renderV2HeroRing(masteryRate, masteredCount, totalCount) {
    renderV2SourceStrip();
    const strip = document.querySelector("#view-dashboard .hero-strip");
    if (!strip) return;
    let box = document.getElementById("v2HeroRing");
    if (!box) {
      box = document.createElement("div");
      box.id = "v2HeroRing";
      box.className = "hero-ring-box";
      const cta = strip.querySelector(".hero-cta");
      if (cta) strip.insertBefore(box, cta);
      else strip.appendChild(box);
    }
    const pct = Math.max(0, Math.min(100, Number(masteryRate) || 0));
    const r = 26;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - pct / 100);
    const today = getTodayStats();
    const todayText = today.total > 0
      ? `今日已刷 ${today.total} 题 · 正确率 ${today.rate}%`
      : "今日待开刷 · 加油";
    box.innerHTML =
      '<svg class="hero-ring-svg" viewBox="0 0 64 64" aria-hidden="true">' +
        '<circle class="hero-ring-track" cx="32" cy="32" r="' + r + '"></circle>' +
        '<circle class="hero-ring-fill" cx="32" cy="32" r="' + r + '" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"></circle>' +
        '<text class="hero-ring-pct" x="32" y="32">' + pct + '%</text>' +
      '</svg>' +
      '<div class="hero-ring-meta">' +
        '<span class="hero-ring-label">全科掌握度</span>' +
        '<span class="hero-ring-num">' + masteredCount + ' / ' + totalCount + ' 题</span>' +
        '<span class="hero-ring-today">' + escapeHtml(todayText) + '</span>' +
      '</div>';
    if (typeof queueMicrotask === "function") queueMicrotask(syncV2DemoLabels);
    else setTimeout(syncV2DemoLabels, 0);
  }

  function scrollQuizArenaTop() {
    clearV2Focus();
    const arena = document.getElementById("quizArena");
    if (arena && typeof arena.scrollIntoView === "function") {
      arena.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function syncV2DemoLabels() {
    if (!BASE_BANK || !BASE_BANK.isDemo) return;
    const gateCfg = window.__KAING_GATE_CONFIG || {};
    const fullC = (gateCfg.fullStats && gateCfg.fullStats.contrastCards) || 0;
    const demoC = Array.isArray(BASE_BANK.contrastCards) ? BASE_BANK.contrastCards.length : 0;
    const metaContrast = document.getElementById("metaContrastCount");
    if (metaContrast && demoC > 0) {
      metaContrast.textContent = fullC > demoC
        ? "试刷开放 " + demoC + " 组（完整版 " + fullC + " 组）"
        : demoC + " 组易混对比";
    }
    const setupSub = document.querySelector("#quizSetupPanel .section-head .muted");
    const fullItems = (gateCfg.fullStats && gateCfg.fullStats.choice) || 0;
    const demoItems = Array.isArray(BASE_BANK.items) ? BASE_BANK.items.filter((i) => i.kind !== "flashcard").length : 0;
    if (setupSub && fullItems > demoItems) {
      setupSub.textContent = "当前为精选试刷模式（开放 " + demoItems + " 题 / 完整版 " + fullItems + " 题），激活解锁后立即全库畅刷";
    }
  }

  function showUndoToast(message, onUndo) {
    const el = document.getElementById("toast");
    if (!el) return;
    clearTimeout(_v2UndoToastTimer);
    el.innerHTML = '<span>' + escapeHtml(message) + '</span><button type="button" class="toast-undo-btn" id="btnToastUndo">撤销</button>';
    el.classList.remove("hidden");
    const undoBtn = el.querySelector("#btnToastUndo");
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        clearTimeout(_v2UndoToastTimer);
        el.classList.add("hidden");
        if (typeof onUndo === "function") onUndo();
      });
    }
    _v2UndoToastTimer = setTimeout(() => {
      el.classList.add("hidden");
    }, 5200);
  }

  function updateV2BankPaginationState(sig) {
    if (sig !== _v2BankFilterSig) {
      _v2BankFilterSig = sig;
      _v2BankLimit = V2_BANK_PAGE_SIZE;
    }
  }

  function appendV2BankFooter(wrap, shownCount, totalCount) {
    if (!wrap) return;
    if (shownCount < totalCount) {
      const remain = totalCount - shownCount;
      const moreDiv = document.createElement("div");
      moreDiv.className = "bank-load-more";
      moreDiv.innerHTML =
        '<span class="bank-load-more-meta">已流畅加载前 <strong>' + shownCount + '</strong> / ' + totalCount + ' 题（剩余 ' + remain + ' 题）</span>' +
        '<div class="bank-load-more-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnBankLoadMore">加载更多 (+' + Math.min(V2_BANK_PAGE_SIZE, remain) + ')</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnBankLoadAll">显示全部</button>' +
        '</div>';
      wrap.appendChild(moreDiv);
      moreDiv.querySelector("#btnBankLoadMore").addEventListener("click", () => {
        _v2BankLimit += V2_BANK_PAGE_SIZE;
        renderBankList();
      });
      moreDiv.querySelector("#btnBankLoadAll").addEventListener("click", () => {
        _v2BankLimit = totalCount + 10;
        renderBankList();
      });
    }

    const statusSelFooter = document.getElementById("bankStatusFilter");
    const inHiddenView = Boolean(statusSelFooter && statusSelFooter.value === "hidden");
    const hiddenCnt = typeof getHiddenItems === "function" ? getHiddenItems(false).length : (Array.isArray(state.deletedIds) ? state.deletedIds.length : 0);
    if (!inHiddenView && hiddenCnt > 0) {
      const hidDiv = document.createElement("div");
      hidDiv.className = "bank-hidden-bar";
      hidDiv.innerHTML =
        '<span>当前已隐藏 <strong>' + hiddenCnt + '</strong> 道题目（也可直接在列表顶部「已隐藏」管理）</span>' +
        '<div class="bhb-acts">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btnManageHiddenItems">查看 / 单题放回 ↑</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btnRestoreHiddenItems">全部放回</button>' +
        '</div>';
      wrap.appendChild(hidDiv);
      hidDiv.querySelector("#btnManageHiddenItems").addEventListener("click", () => openHiddenBankView());
      hidDiv.querySelector("#btnRestoreHiddenItems").addEventListener("click", () => restoreAllHiddenItems());
    }
  }

  function handleV2HideOrDeleteItem(id, item) {
    const isCustom = Array.isArray(state.customItems) && state.customItems.some((c) => c.id === id);
    const backupCustom = isCustom ? state.customItems.find((c) => c.id === id) : null;
    const prevDeleted = (state.deletedIds || []).slice();

    if (isCustom) {
      state.customItems = state.customItems.filter((c) => c.id !== id);
    } else {
      state.deletedIds = Array.from(new Set([...(state.deletedIds || []), id]));
    }
    saveState();
    renderBankList();
    renderDashboard();

    if (typeof syncAfterHiddenChange === "function") syncAfterHiddenChange();
    showUndoToast(isCustom ? "已移除自录题目" : "已隐藏该题（可在顶部「已隐藏」随时单独放回）", () => {
      if (backupCustom) {
        state.customItems.unshift(backupCustom);
      } else {
        state.deletedIds = prevDeleted;
      }
      saveState();
      if (typeof syncAfterHiddenChange === "function") syncAfterHiddenChange();
      renderBankList();
      showToast("已撤销，题目已恢复");
    });
  }

function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function smartSort(items) {
    const now = Date.now();
    return items.slice().sort((a, b) => {
      const pa = getProgress(a.id);
      const pb = getProgress(b.id);
      const score = (p) => {
        if (p.status === "weak") return 0 - Math.min(p.wrongCount, 20) * 0.01;
        if (p.nextReviewAt && p.nextReviewAt <= now) return 1;
        if (p.status === "untested") return 2;
        if (p.status === "learning") return 3;
        return 4;
      };
      const diff = score(pa) - score(pb);
      if (diff !== 0) return diff;
      return (pa.lastTestedAt || 0) - (pb.lastTestedAt || 0);
    });
  }

  function formatRelativeNext(ts) {
    if (!ts) return "待首测";
    const diff = ts - Date.now();
    if (diff <= 0) return "今日应复测";
    const days = Math.ceil(diff / DAY_MS);
    return `${days} 天后复测`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  // ==================== 主题与导航 ====================
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeIcon").textContent = state.theme === "dark" ? "☀" : "☾";
    saveState({ skipCloud: true });
  }

  let currentView = "dashboard";
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    syncV2ImmersiveState();
    if (viewName === "dashboard") renderDashboard();
    if (viewName === "quiz") updateQuizMatchPreview();
    if (viewName === "flashcards" && typeof initFlashcardDeck === "function") initFlashcardDeck();
    if (viewName === "contrast" && typeof refreshContrastDeck === "function") refreshContrastDeck();
    if (viewName === "bank") renderBankList();
  }

  function populateChapterSelects() {
    const rawChapters = Array.from(new Set(getAllItems(true).map((i) => i.chapter).filter(Boolean)));
    const allChapters = typeof sortChaptersByOfficialOrder === "function"
      ? sortChaptersByOfficialOrder(rawChapters)
      : rawChapters;
    const bankChs = Array.isArray(BASE_BANK.chapters) ? BASE_BANK.chapters : [];
    const merged = Array.from(new Set([...bankChs, ...allChapters]));

    const selects = [
      document.getElementById("quizChapter"),
      document.getElementById("fcChapter"),
      document.getElementById("bankChapterFilter")
    ].filter(Boolean);

    selects.forEach((sel) => {
      const prev = sel.value || "ALL";
      sel.innerHTML = '<option value="ALL">全部章节</option>' +
        allChapters.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
      sel.value = allChapters.includes(prev) ? prev : "ALL";
    });

    ["chapterSuggestions", "chapterDatalist"].forEach((dlId) => {
      const dataList = document.getElementById(dlId);
      if (dataList) {
        dataList.innerHTML = merged.map((c) => `<option value="${escapeHtml(c)}"></option>`).join("");
      }
    });
    const formCh = document.getElementById("formChapter");
    if (formCh && formCh.tagName === "SELECT") {
      const prevForm = formCh.value;
      formCh.innerHTML = merged.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
      if (merged.includes(prevForm)) formCh.value = prevForm;
    }
    if (typeof syncSubtypeControls === "function") syncSubtypeControls();
  }

// ==================== 模块 04：统一总览视图（自适应速记卡 / 对比卡 / 纯选择 / 四源多选） ====================
  function renderDashboard() {
    if (FEATURES.editions && typeof syncEditionControls === "function") {
      syncEditionControls();
    }

    const items = getAllItems();
    const choices = FEATURES.flashcards ? items.filter((i) => i.kind === "choice") : items;
    const cards = FEATURES.flashcards ? items.filter((i) => i.kind === "flashcard") : [];

    let dueCount = 0;
    let weakCount = 0;
    let masteredCount = 0;
    let totalCorrect = 0;
    let totalWrong = 0;

    items.forEach((it) => {
      const p = getProgress(it.id);
      if (isDueForReview(it.id) || p.status === "untested") dueCount += 1;
      if (p.status === "weak") weakCount += 1;
      if (p.status === "mastered") masteredCount += 1;
      totalCorrect += p.correctCount;
      totalWrong += p.wrongCount;
    });

    const masteryRate = items.length ? Math.round((masteredCount / items.length) * 100) : 0;
    const accuracyRate = totalCorrect + totalWrong > 0
      ? Math.round((totalCorrect / (totalCorrect + totalWrong)) * 100)
      : null;

    const starredCount = getStarredCount(items);
    const starredChoiceCount = getStarredCount(choices);
    const chapterCount = new Set(choices.map((c) => c.chapter).filter(Boolean)).size;

    const singleCount = choices.filter((c) => c.subtype === "single" || (!c.subtype && (c.answer || []).length === 1)).length;
    const caseCount = choices.filter((c) => c.subtype === "case").length;
    const multiCount = choices.filter((c) => c.subtype === "multiple" || (Array.isArray(c.answer) && c.answer.length > 1)).length;

    const typeParts = [`常规单选 ${singleCount}`];
    if (caseCount > 0) typeParts.push(`${PROFILE.id === "preventive" ? "病例/计算" : "病例"} ${caseCount}`);
    if (multiCount > 0) typeParts.push(`多选 ${multiCount}`);

    // 1. Hero 副标题自适应
    const heroEl = document.getElementById("heroSummaryText");
    if (heroEl) {
      if (items.length === 0) {
        heroEl.textContent = FEATURES.editions
          ? "当前筛选范围下暂无题目，可切换版本或点击右上角「+ 录新题」。"
          : "题库已就绪！点击右上角「+ 录新题」即可入库开测。";
      } else if (FEATURES.flashcards) {
        const scopePrefix = FEATURES.editions && state.editionScope && state.editionScope !== "both"
          ? `【${editionScopeLabel(state.editionScope)}】`
          : "";
        heroEl.textContent = `${scopePrefix}当前题库共 ${items.length} 条（选择题 ${choices.length} 道 · 速记卡 ${cards.length} 张），待复测/未测 ${dueCount} 条，薄弱 ${weakCount} 条，已收藏 ${starredCount} 条。`;
      } else if (FEATURES.contrast && typeof getAllContrastCards === "function") {
        const cardsCount = getAllContrastCards().length;
        const unitLabel = (PROFILE.contrastLabels && PROFILE.contrastLabels.unitName) || "组易混对比卡";
        heroEl.textContent = `当前收录 ${chapterCount} 个专题共 ${choices.length} 题（${typeParts.join(" + ")}）与 ${cardsCount} ${unitLabel}，待复测/未测 ${dueCount} 题，薄弱 ${weakCount} 题。`;
      } else {
        heroEl.textContent = `当前考纲共 ${chapterCount} 章 ${choices.length} 道选择题，待复测/未测 ${dueCount} 题，薄弱 ${weakCount} 题，已收藏 ${starredCount} 题。`;
      }
    }

    // 2. 顶部快捷行动按钮计数同步（按各科实际 DOM 存在自动适配）
    const quickStarBtn = document.getElementById("btnQuickStarredDrill");
    const quickStarTxt = document.getElementById("quickStarredText");
    if (quickStarTxt) quickStarTxt.textContent = `我的收藏 (${starredChoiceCount})`;
    if (quickStarBtn) quickStarBtn.classList.toggle("is-starred", starredChoiceCount > 0);

    const caseBtn = document.getElementById("btnQuickCaseDrill");
    if (caseBtn) caseBtn.textContent = `专攻病例/计算 (${caseCount})`;

    const multiBtn = document.getElementById("btnQuickMultiDrill");
    if (multiBtn) multiBtn.textContent = `专攻多选题 (${multiCount})`;

    const contrastQuickBtn = document.getElementById("btnQuickContrastDeck");
    if (contrastQuickBtn && typeof getAllContrastCards === "function") {
      const ccTotal = getAllContrastCards().length;
      contrastQuickBtn.textContent = `易混法条对比卡 (${ccTotal} 组)`;
    }

    // 3. 四格统计卡片 + SVG 掌握度仪表环
    const unitWord = FEATURES.flashcards ? "条" : "题";
    const statsHtml = `
      <div class="stat-card">
        <div class="stat-label">今日待复测 / 未测</div>
        <div class="stat-value is-amber">${dueCount}</div>
        <div class="stat-sub">到期复习 + 薄弱 + 未首测</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">薄弱错题</div>
        <div class="stat-value is-red">${weakCount}</div>
        <div class="stat-sub">答错自动归入，优先重测</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已掌握进度</div>
        <div class="stat-value is-green">${masteryRate}%</div>
        <div class="stat-sub">${masteredCount} / ${items.length} ${unitWord}连续 3 次答对</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">历史作答正确率</div>
        <div class="stat-value is-accent">${accuracyRate === null ? "--" : accuracyRate + "%"}</div>
        <div class="stat-sub">累计对 ${totalCorrect} 次 · 错 ${totalWrong} 次</div>
      </div>
    `;
    const statsEl = document.getElementById("dashboardStats");
    if (statsEl) statsEl.innerHTML = statsHtml;
    renderV2HeroRing(masteryRate, masteredCount, items.length);

    // 4. 模式卡片实时题量
    const smartChoiceCount = choices.filter((it) => isDueForReview(it.id) || getProgress(it.id).status === "untested").length;
    const weakChoiceCount = choices.filter((it) => getProgress(it.id).status === "weak").length;
    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    setText("metaSmartCount", `${smartChoiceCount} 道选择题待测`);
    setText("metaWeakCount", `${weakChoiceCount} 道薄弱选择题`);
    setText("metaFlashCount", `共 ${cards.length} 张速记卡`);
    setText("metaStarredCount", `${starredChoiceCount} 题已收藏`);
    if (FEATURES.contrast && typeof getAllContrastCards === "function") {
      const allCC = getAllContrastCards();
      const cardMastered = allCC.filter((c) => getProgress(c.id).status === "mastered").length;
      setText("metaContrastCount", `${allCC.length} 组对比卡 · 已掌握 ${cardMastered}`);
      setText("metaChoiceCount", typeParts.join(" · "));
    } else {
      setText("metaChoiceCount", `共 ${choices.length} 道选择题`);
    }

    // 5. 各章节掌握度与逐题背题入口
    const chapterMap = new Map();
    items.forEach((it) => {
      const ch = it.chapter || "未分类";
      if (!chapterMap.has(ch)) {
        chapterMap.set(ch, {
          total: 0, mastered: 0, learning: 0, weak: 0,
          choiceTotal: 0, choiceMastered: 0, choiceWeak: 0,
          fcTotal: 0, fcMastered: 0,
          single: 0, caseCnt: 0, multiple: 0
        });
      }
      const stat = chapterMap.get(ch);
      stat.total += 1;
      const st = getProgress(it.id).status;
      if (st === "mastered") stat.mastered += 1;
      else if (st === "learning") stat.learning += 1;
      else if (st === "weak") stat.weak += 1;

      if (!FEATURES.flashcards || it.kind === "choice") {
        stat.choiceTotal += 1;
        if (st === "mastered") stat.choiceMastered += 1;
        if (st === "weak") stat.choiceWeak += 1;
        if (it.subtype === "multiple" || (Array.isArray(it.answer) && it.answer.length > 1)) stat.multiple += 1;
        else if (it.subtype === "case") stat.caseCnt += 1;
        else stat.single += 1;
      } else {
        stat.fcTotal += 1;
        if (st === "mastered") stat.fcMastered += 1;
      }
    });

    const listEl = document.getElementById("chapterProgressList");
    if (!listEl) return;
    if (chapterMap.size === 0) {
      listEl.innerHTML = `<p class="muted small">录入第一道错题后，这里会自动按章节生成掌握度进度条。</p>`;
      return;
    }

    const chapterKeys = typeof sortChaptersByOfficialOrder === "function"
      ? sortChaptersByOfficialOrder(Array.from(chapterMap.keys()))
      : Array.from(chapterMap.keys());

    listEl.innerHTML = chapterKeys
      .map((ch, idx) => {
        const st = chapterMap.get(ch);
        const mPct = (st.mastered / st.total) * 100;
        const lPct = (st.learning / st.total) * 100;
        const wPct = (st.weak / st.total) * 100;

        const parts = [];
        if (FEATURES.flashcards) {
          if (st.choiceTotal > 0) parts.push(`选择 ${st.choiceMastered}/${st.choiceTotal}`);
          if (st.fcTotal > 0) parts.push(`速记卡 ${st.fcMastered}/${st.fcTotal}`);
          if (st.weak > 0) parts.push(`薄弱 ${st.weak}`);
        } else {
          parts.push(`已掌握 ${st.mastered}/${st.total}`);
          if (st.learning > 0) parts.push(`巩固 ${st.learning}`);
          if (st.weak > 0) parts.push(`薄弱 ${st.weak}`);
        }

        let subMetaHtml = "";
        if (FEATURES.contrast) {
          const subParts = [`常规单选 ${st.single} 题`];
          if (st.caseCnt > 0) subParts.push(`${PROFILE.id === "preventive" ? "病例/计算" : "病例"} ${st.caseCnt} 题`);
          if (st.multiple > 0) subParts.push(`多选 ${st.multiple} 题`);
          subMetaHtml = `<div class="chapter-sub-meta">${subParts.join(" · ")}</div>`;
        }

        return `
          <div class="chapter-row" data-chapter="${escapeHtml(ch)}">
            <div class="chapter-row-top">
              <span class="chapter-name">${escapeHtml(ch)}</span>
              <div class="chapter-row-right">
                <span class="chapter-nums">${parts.join(" · ")}</span>
                ${st.choiceTotal > 0 ? `<button type="button" class="chapter-recite-link${idx === 0 ? " has-new" : ""}" data-ch-act="recite" data-chapter="${escapeHtml(ch)}" title="逐题背题：直接亮答案、解析与口诀，不计入掌握度统计"><span class="recite-ico" aria-hidden="true">📖</span><span>背题</span>${idx === 0 ? `<span class="recite-new-badge">新</span>` : ""}</button>` : ""}
              </div>
            </div>
            ${subMetaHtml}
            <div class="mini-bar" title="绿：已掌握 / 主题色：巩固中 / 红：薄弱 / 灰：未测">
              <div class="mini-bar-mastered" style="width:${mPct}%"></div>
              <div class="mini-bar-learning" style="width:${lPct}%"></div>
              <div class="mini-bar-weak" style="width:${wPct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll('[data-ch-act="recite"]').forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const ch = btn.dataset.chapter;
        const chChoices = choices.filter((c) => c.chapter === ch);
        if (chChoices.length === 0) return;
        const chSel = document.getElementById("quizChapter");
        if (chSel) chSel.value = ch;
        const stSel = document.getElementById("quizSubtype");
        if (stSel) stSel.value = "ALL";
        switchView("quiz");
        startQuizSession(chChoices, { mode: "recite", label: `${ch} · 逐题背题`, shuffleOptions: false });
      });
    });

    listEl.querySelectorAll(".chapter-row").forEach((row) => {
      row.addEventListener("click", () => {
        const ch = row.dataset.chapter;
        const chChoices = choices.filter((c) => c.chapter === ch);
        if (chChoices.length > 0) {
          const scopeEl = document.getElementById("quizScope");
          const chEl = document.getElementById("quizChapter");
          const stEl = document.getElementById("quizSubtype");
          if (scopeEl) scopeEl.value = "coverage";
          if (chEl) chEl.value = ch;
          if (stEl) stEl.value = "ALL";
          switchView("quiz");
          startQuizSession();
        } else if (FEATURES.flashcards) {
          const fcCh = document.getElementById("fcChapter");
          const fcSc = document.getElementById("fcScope");
          if (fcCh) fcCh.value = ch;
          if (fcSc) fcSc.value = "all";
          switchView("flashcards");
        }
      });
    });
  }

// ==================== 模块 05：统一选择题自测引擎、一键隐藏跳过（含账目透明）与交卷报告 ====================
  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const SESSION_STORAGE_KEY = STORAGE_KEY + "_session";
  let quizSession = null;
  let examTimerId = null;

  let _v26SummaryFilter = "wrong";
  let _v26SummaryExpandAnalysis = false;
  let _v26SummaryLastEntries = [];

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function updateExamTimerUi() {
    const pill = document.getElementById("examTimerPill");
    if (!pill) return;
    if (!quizSession || quizSession.mode !== "exam") {
      pill.classList.add("hidden");
      return;
    }
    pill.classList.remove("hidden");
    pill.textContent = `⏱ ${formatMMSS(quizSession.remainingSec)}`;
    pill.classList.toggle("is-urgent", quizSession.remainingSec <= 300);
  }

  function startExamTimer() {
    stopExamTimer();
    if (!quizSession || quizSession.mode !== "exam") return;
    updateExamTimerUi();
    examTimerId = setInterval(() => {
      if (!quizSession || quizSession.mode !== "exam" || quizSession.finished) {
        stopExamTimer();
        return;
      }
      quizSession.remainingSec = Math.max(0, (quizSession.remainingSec || 0) - 1);
      updateExamTimerUi();
      if (quizSession.remainingSec % 5 === 0) persistQuizSession();
      if (quizSession.remainingSec <= 0) {
        stopExamTimer();
        showToast("模拟考倒计时结束，已自动交卷判分！");
        gradeAndSubmitExam({ force: true });
      }
    }, 1000);
  }

  function persistQuizSession() {
    try {
      if (!quizSession || quizSession.finished || quizSession.mode === "review" || !Array.isArray(quizSession.questions) || quizSession.questions.length === 0) {
        if (!quizSession || quizSession.finished) localStorage.removeItem(SESSION_STORAGE_KEY);
        return;
      }
      const snap = {
        v: 1,
        savedAt: Date.now(),
        mode: quizSession.mode || "practice",
        label: quizSession.label || "",
        index: quizSession.index || 0,
        startedAt: quizSession.startedAt || Date.now(),
        remainingSec: quizSession.remainingSec || 0,
        totalSec: quizSession.totalSec || 0,
        hiddenSkipped: Number(quizSession.hiddenSkipped) || 0,
        questions: quizSession.questions.map((qs) => ({
          id: qs.item.id,
          optKeys: qs.renderedOptions.map((o) => o.origKey),
          selectedOrigKeys: qs.selectedOrigKeys || [],
          submitted: Boolean(qs.submitted),
          isCorrect: Boolean(qs.isCorrect),
          flagged: Boolean(qs.flagged)
        }))
      };
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(snap));
    } catch (_) {}
  }

  function clearSavedQuizSession() {
    try { localStorage.removeItem(SESSION_STORAGE_KEY); } catch (_) {}
    renderResumeBanners();
  }

  function loadSavedQuizSession() {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const snap = JSON.parse(raw);
      if (!snap || !Array.isArray(snap.questions) || snap.questions.length === 0) return null;
      const allSrc = getAllItems(true);
      const itemMap = new Map(
        allSrc.filter((it) => it && (!FEATURES.flashcards || it.kind === "choice")).map((it) => [it.id, it])
      );
      const rebuilt = [];
      for (const qSnap of snap.questions) {
        const item = itemMap.get(qSnap.id);
        if (!item) continue;
        const optMap = new Map((item.options || []).map((o) => [o.key, o]));
        let orderedOpts = (qSnap.optKeys || []).map((k) => optMap.get(k)).filter(Boolean);
        if (orderedOpts.length !== (item.options || []).length) orderedOpts = (item.options || []).slice();
        rebuilt.push({
          item,
          renderedOptions: orderedOpts.map((o, idx) => ({
            displayKey: LETTERS[idx] || o.key,
            origKey: o.key,
            text: o.text
          })),
          selectedOrigKeys: Array.isArray(qSnap.selectedOrigKeys) ? qSnap.selectedOrigKeys : [],
          submitted: Boolean(qSnap.submitted),
          isCorrect: Boolean(qSnap.isCorrect),
          flagged: Boolean(qSnap.flagged)
        });
      }
      if (rebuilt.length === 0) return null;
      const validMode = ["exam", "recite", "practice"].includes(snap.mode) ? snap.mode : "practice";
      return {
        mode: validMode,
        originMode: validMode,
        label: snap.label || "",
        index: Math.max(0, Math.min(rebuilt.length - 1, Number(snap.index) || 0)),
        startedAt: Number(snap.startedAt) || Number(snap.savedAt) || Date.now(),
        remainingSec: Number(snap.remainingSec) || 0,
        totalSec: Number(snap.totalSec) || 0,
        hiddenSkipped: Number(snap.hiddenSkipped) || 0,
        finished: false,
        questions: rebuilt
      };
    } catch (_) {
      return null;
    }
  }

  function renderResumeBanners() {
    const wraps = [document.getElementById("dashboardResumeWrap"), document.getElementById("quizResumeWrap")].filter(Boolean);
    const snap = loadSavedQuizSession();
    const arenaEl = document.getElementById("quizArena");
    const isArenaActive = Boolean(quizSession && !quizSession.finished && arenaEl && !arenaEl.classList.contains("hidden"));
    if (!snap || isArenaActive) {
      wraps.forEach((w) => { w.classList.add("hidden"); w.innerHTML = ""; });
      return;
    }
    const doneCount = snap.mode === "exam"
      ? snap.questions.filter((q) => q.selectedOrigKeys.length > 0).length
      : snap.mode === "recite"
        ? (snap.index + 1)
        : snap.questions.filter((q) => q.submitted).length;
    const modeTag = snap.mode === "exam"
      ? `限时模拟考（剩余 ${formatMMSS(snap.remainingSec)}）`
      : snap.mode === "recite"
        ? (snap.label || "逐题背题")
        : (snap.label || "自测队列");
    const progressTxt = snap.mode === "recite"
      ? `已看到第 ${doneCount} / ${snap.questions.length} 题`
      : `已答 ${doneCount} / ${snap.questions.length} 题`;
    const html = `
      <div class="resume-banner">
        <div class="resume-banner-copy">
          <div class="resume-banner-title">发现上次未完成的${escapeHtml(modeTag)}（${progressTxt}）</div>
          <p class="resume-banner-sub">已自动为你断点保存，切微信或刷新页面都不怕丢题。</p>
        </div>
        <div class="resume-banner-actions">
          <button type="button" class="btn btn-primary btn-sm" data-resume-act="go">继续上次进度 →</button>
          <button type="button" class="btn btn-ghost btn-sm" data-resume-act="drop">放弃</button>
        </div>
      </div>
    `;
    wraps.forEach((w) => {
      w.classList.remove("hidden");
      w.innerHTML = html;
      w.querySelector('[data-resume-act="go"]').addEventListener("click", () => {
        const latest = loadSavedQuizSession();
        if (!latest) return renderResumeBanners();
        quizSession = latest;
        switchView("quiz");
        document.getElementById("quizSetupPanel").classList.add("hidden");
        document.getElementById("quizSummary").classList.add("hidden");
        document.getElementById("quizArena").classList.remove("hidden");
        if (quizSession.mode === "exam") startExamTimer();
        renderResumeBanners();
        renderCurrentQuestion();
        showToast("已恢复上次未完成的答题队列！");
      });
      w.querySelector('[data-resume-act="drop"]').addEventListener("click", () => {
        clearSavedQuizSession();
        showToast("已清除上次断点记录");
      });
    });
  }

  function renderExamSheet() {
    const panel = document.getElementById("examSheetPanel");
    const grid = document.getElementById("examSheetGrid");
    const stat = document.getElementById("examAnsweredStat");
    if (!panel || !grid) return;
    if (!quizSession || quizSession.mode !== "exam") {
      panel.classList.add("hidden");
      return;
    }
    panel.classList.remove("hidden");
    const answered = quizSession.questions.filter((q) => q.selectedOrigKeys.length > 0).length;
    const flagged = quizSession.questions.filter((q) => q.flagged).length;
    if (stat) stat.textContent = `已答 ${answered} / ${quizSession.questions.length}${flagged > 0 ? ` · 存疑 ${flagged}` : ""}`;
    grid.innerHTML = quizSession.questions.map((qs, i) => {
      const cls = ["sheet-cell", qs.selectedOrigKeys.length > 0 ? "is-answered" : "", i === quizSession.index ? "is-current" : "", qs.flagged ? "is-flagged" : ""].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" data-sheet-idx="${i}">${i + 1}</button>`;
    }).join("");
    grid.querySelectorAll("[data-sheet-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = parseInt(btn.dataset.sheetIdx, 10);
        if (!Number.isNaN(target) && quizSession) {
          quizSession.index = target;
          persistQuizSession();
          renderCurrentQuestion();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  function gradeAndSubmitExam({ force = false } = {}) {
    if (!quizSession || quizSession.mode !== "exam") return;
    const unanswered = quizSession.questions.filter((q) => q.selectedOrigKeys.length === 0).length;
    if (!force && unanswered > 0) {
      if (!confirm(`当前还有 ${unanswered} 道题未作答，确定现在交卷统一判分吗？`)) return;
    }
    stopExamTimer();
    quizSession.questions.forEach((qs) => {
      const correctSorted = (qs.item.answer || []).slice().sort().join(",");
      const selectedSorted = (qs.selectedOrigKeys || []).slice().sort().join(",");
      qs.isCorrect = qs.selectedOrigKeys.length > 0 && correctSorted === selectedSorted;
      qs.submitted = true;
      recordOutcome(qs.item.id, qs.isCorrect ? "correct" : "wrong");
    });
    quizSession.finished = true;
    clearSavedQuizSession();
    showQuizSummary();
  }

  function getFilteredQuizChoices() {
    const scopeEl = document.getElementById("quizScope");
    const chapterEl = document.getElementById("quizChapter");
    const subtypeEl = document.getElementById("quizSubtype");
    const scope = scopeEl ? scopeEl.value : "smart";
    const chapter = chapterEl ? chapterEl.value : "ALL";
    const subtype = subtypeEl ? subtypeEl.value : "ALL";

    let pool = getAllItems().filter((i) => !FEATURES.flashcards || i.kind === "choice");
    if (chapter !== "ALL") pool = pool.filter((i) => i.chapter === chapter);
    if (subtype !== "ALL") {
      if (FEATURES.editions && typeof itemMatchesSubtypeFilter === "function") {
        pool = pool.filter((i) => itemMatchesSubtypeFilter(i, subtype));
      } else {
        pool = pool.filter((i) => (i.subtype || "single") === subtype);
      }
    }

    if (scope === "weak") {
      pool = pool.filter((i) => getProgress(i.id).status === "weak");
    } else if (scope === "starred") {
      pool = smartSort(pool.filter((i) => isStarred(i.id)));
    } else if (scope === "untested") {
      pool = shuffle(pool.filter((i) => getProgress(i.id).status === "untested"));
    } else if (scope === "coverage") {
      const rank = { untested: 0, weak: 1, learning: 2, mastered: 3 };
      pool = shuffle(pool).sort((a, b) => {
        const pa = getProgress(a.id);
        const pb = getProgress(b.id);
        const rDiff = (rank[pa.status] ?? 0) - (rank[pb.status] ?? 0);
        if (rDiff !== 0) return rDiff;
        const countDiff = (pa.correctCount + pa.wrongCount) - (pb.correctCount + pb.wrongCount);
        if (countDiff !== 0) return countDiff;
        return (pa.lastTestedAt || 0) - (pb.lastTestedAt || 0);
      });
    } else if (scope === "smart") {
      const dueOrNew = pool.filter((i) => isDueForReview(i.id) || getProgress(i.id).status === "untested");
      pool = dueOrNew.length > 0 ? smartSort(dueOrNew) : smartSort(pool);
    } else {
      pool = shuffle(pool);
    }

    return pool;
  }

  function openAnswerSheetModal() {
    if (!quizSession) return;
    const modal = document.getElementById("answerSheetModal");
    const titleEl = document.getElementById("answerSheetTitle");
    const legendEl = document.getElementById("answerSheetLegend");
    const gridEl = document.getElementById("answerSheetModalGrid");
    const sumEl = document.getElementById("answerSheetSummary");
    if (!modal || !gridEl) return;

    const mode = quizSession.mode;
    const total = quizSession.questions.length;
    let rightCnt = 0;
    let wrongCnt = 0;
    let answeredCnt = 0;
    let flaggedCnt = 0;

    quizSession.questions.forEach((qs) => {
      if (qs.flagged) flaggedCnt += 1;
      if (mode === "exam") {
        if (qs.selectedOrigKeys.length > 0) answeredCnt += 1;
      } else if (qs.submitted) {
        answeredCnt += 1;
        if (qs.isCorrect) rightCnt += 1;
        else wrongCnt += 1;
      }
    });

    if (titleEl) {
      titleEl.textContent = mode === "recite" ? "背题目录（点击题号秒跳）"
        : mode === "review" ? "本次作答回顾答题卡"
        : mode === "exam" ? "模拟考答题卡"
        : "本轮答题卡（点击题号自由跳转）";
    }
    if (legendEl) {
      if (mode === "recite") {
        legendEl.innerHTML = `<span><i class="lg-dot is-cur"></i>当前题</span><span>共 ${total} 题 · 背题模式不计统计</span>`;
      } else if (mode === "exam") {
        legendEl.innerHTML = `<span><i class="lg-dot is-ans"></i>已选</span><span><i class="lg-dot is-cur"></i>当前</span><span><i class="lg-dot is-idle"></i>未选</span><span>橙点=存疑</span>`;
      } else {
        legendEl.innerHTML = `<span><i class="lg-dot is-ok"></i>答对 ${rightCnt}</span><span><i class="lg-dot is-err"></i>答错 ${wrongCnt}</span><span><i class="lg-dot is-idle"></i>未答 ${total - answeredCnt}</span><span><i class="lg-dot is-cur"></i>当前</span>`;
      }
    }

    gridEl.innerHTML = quizSession.questions.map((qs, i) => {
      const cls = ["sheet-cell"];
      if (mode === "exam") {
        if (qs.selectedOrigKeys.length > 0) cls.push("is-answered");
        if (qs.flagged) cls.push("is-flagged");
      } else if (mode !== "recite" && qs.submitted) {
        cls.push(qs.isCorrect ? "is-correct" : "is-wrong");
      }
      if (i === quizSession.index) cls.push("is-current");
      return `<button type="button" class="${cls.join(" ")}" data-modal-sheet-idx="${i}">${i + 1}</button>`;
    }).join("");

    gridEl.querySelectorAll("[data-modal-sheet-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = parseInt(btn.dataset.modalSheetIdx, 10);
        if (!Number.isNaN(target) && quizSession) {
          quizSession.index = target;
          persistQuizSession();
          closeAnswerSheetModal();
          renderCurrentQuestion();
          scrollQuizArenaTop();
        }
      });
    });

    if (sumEl) {
      const skipTxt = (quizSession.hiddenSkipped || 0) > 0 ? ` · 本轮隐藏跳过 ${quizSession.hiddenSkipped} 题` : "";
      if (mode === "recite") {
        sumEl.textContent = `当前第 ${quizSession.index + 1} / ${total} 题 · 点击任意题号立即跳转${skipTxt}`;
      } else if (mode === "exam") {
        sumEl.textContent = `已选 ${answeredCnt} / ${total} 题${flaggedCnt > 0 ? ` · 存疑 ${flaggedCnt} 题` : ""}${skipTxt}`;
      } else {
        sumEl.textContent = `已答 ${answeredCnt} / ${total} 题（对 ${rightCnt} · 错 ${wrongCnt}）${skipTxt}`;
      }
    }

    modal.classList.remove("hidden");
  }

  function closeAnswerSheetModal() {
    const modal = document.getElementById("answerSheetModal");
    if (modal) modal.classList.add("hidden");
  }

  function updateQuizMatchPreview() {
    if (FEATURES.editions && typeof syncSubtypeControls === "function") {
      syncSubtypeControls();
    }
    const matched = getFilteredQuizChoices();
    const limitEl = document.getElementById("quizLimit");
    const limit = parseInt((limitEl && limitEl.value) || "10", 10) || 10;
    const actual = Math.min(matched.length, limit);
    const subtypeEl = document.getElementById("quizSubtype");
    const subtype = subtypeEl ? subtypeEl.value : "ALL";
    let emptyMsg = "当前筛选下暂无符合条件的选择题";
    if (FEATURES.editions && typeof isOnlyEd3Scope === "function" && matched.length === 0 && subtype === "b" && isOnlyEd3Scope(state.editionScope)) {
      emptyMsg = "仅第 3 版不含 B 型题，再叠加「第 2 版」「雨课堂」「人卫测试」或点「全部合并」即可刷";
    }
    const previewEl = document.getElementById("quizMatchPreview");
    if (previewEl) {
      previewEl.textContent = matched.length > 0 ? `符合条件 ${matched.length} 题，本次抽取 ${actual} 题` : emptyMsg;
    }
    const startBtn = document.getElementById("btnStartQuiz");
    if (startBtn) startBtn.disabled = matched.length === 0;
    const reciteBtn = document.getElementById("btnStartRecite");
    if (reciteBtn) reciteBtn.disabled = matched.length === 0;
  }

  function startQuizSession(customItems = null, options = {}) {
    let pool = customItems ? customItems.slice() : getFilteredQuizChoices();
    if (!customItems) {
      const limit = parseInt(document.getElementById("quizLimit").value, 10) || 10;
      pool = pool.slice(0, limit);
    }
    if (pool.length === 0) {
      showToast("没有符合条件的选择题，请调整筛选范围");
      return;
    }

    const examCheck = document.getElementById("quizExamMode");
    const mode = options.mode || (examCheck && examCheck.checked ? "exam" : "practice");
    const isExam = mode === "exam";
    const isRecite = mode === "recite";
    const doShuffleOpts = typeof options.shuffleOptions === "boolean"
      ? options.shuffleOptions
      : (isRecite ? false : document.getElementById("quizShuffleOptions").checked);
    const examMins = parseInt((document.getElementById("quizExamMinutes") && document.getElementById("quizExamMinutes").value) || "45", 10) || 45;
    const totalSec = examMins * 60;

    stopExamTimer();
    quizSession = {
      mode,
      originMode: mode,
      label: options.label || "",
      startedAt: Date.now(),
      durationMs: 0,
      totalSec: isExam ? totalSec : 0,
      remainingSec: isExam ? totalSec : 0,
      hiddenSkipped: 0,
      finished: false,
      questions: pool.map((q) => {
        const opts = doShuffleOpts ? shuffle(q.options) : q.options.slice();
        return {
          item: q,
          renderedOptions: opts.map((o, idx) => ({
            displayKey: LETTERS[idx] || o.key,
            origKey: o.key,
            text: o.text
          })),
          selectedOrigKeys: [],
          submitted: false,
          isCorrect: false,
          flagged: false
        };
      }),
      index: 0
    };

    document.getElementById("quizSetupPanel").classList.add("hidden");
    document.getElementById("quizSummary").classList.add("hidden");
    document.getElementById("quizArena").classList.remove("hidden");
    persistQuizSession();
    renderResumeBanners();
    if (isExam) startExamTimer();
    else updateExamTimerUi();
    renderCurrentQuestion();
  }

  function enterSessionReview(targetIndex = 0) {
    if (!quizSession || !Array.isArray(quizSession.questions) || quizSession.questions.length === 0) return;
    quizSession.mode = "review";
    quizSession.index = Math.max(0, Math.min(quizSession.questions.length - 1, Number(targetIndex) || 0));
    document.getElementById("quizSummary").classList.add("hidden");
    document.getElementById("quizSetupPanel").classList.add("hidden");
    document.getElementById("quizArena").classList.remove("hidden");
    renderCurrentQuestion();
    scrollQuizArenaTop();
  }

  function renderCurrentQuestion() {
    if (!quizSession) return;
    const qState = quizSession.questions[quizSession.index];
    const q = qState.item;
    const prog = getProgress(q.id);
    const total = quizSession.questions.length;
    const isExam = quizSession.mode === "exam";
    const isRecite = quizSession.mode === "recite";
    const isReview = quizSession.mode === "review";
    const revealAnswer = isRecite || isReview || (!isExam && qState.submitted);

    document.getElementById("quizIndexBadge").textContent = `${quizSession.index + 1} / ${total}`;
    document.getElementById("quizChapterBadge").textContent = q.chapter || "未分类";
    const typeLabelText = FEATURES.editions && typeof itemExamTypeLabel === "function"
      ? itemExamTypeLabel(q)
      : subtypeLabel(q.subtype || "single");
    const typeBadgeEl = document.getElementById("quizTypeBadge");
    if (typeBadgeEl) typeBadgeEl.textContent = typeLabelText;

    const edBadgeEl = document.getElementById("quizEditionBadge");
    if (edBadgeEl) {
      const edInfo = FEATURES.editions && typeof itemEditionBadgeInfo === "function" ? itemEditionBadgeInfo(q) : null;
      if (edInfo) {
        edBadgeEl.textContent = (edInfo.cls === "is-common" || edInfo.cls === "is-ykt" || edInfo.cls === "is-rwtest") ? edInfo.text : `· ${edInfo.text}`;
        edBadgeEl.className = `arena-edition ${edInfo.cls}`;
      } else {
        edBadgeEl.className = "arena-edition hidden";
        edBadgeEl.textContent = "";
      }
    }

    const modePillEl = document.getElementById("quizModePill");
    if (modePillEl) {
      if (isRecite) {
        modePillEl.textContent = "背题";
        modePillEl.className = "arena-mode-tag is-recite";
      } else if (isReview) {
        modePillEl.textContent = "回顾";
        modePillEl.className = "arena-mode-tag is-review";
      } else {
        modePillEl.className = "arena-mode-tag hidden";
        modePillEl.textContent = "";
      }
    }

    const masteryEl = document.getElementById("quizMasteryBadge");
    masteryEl.textContent = `${statusLabel(prog.status)}${prog.wrongCount ? ` · 错${prog.wrongCount}` : ""}`;
    masteryEl.className = `status-dot-label status-${prog.status}`;

    const starBtn = document.getElementById("btnToggleStar");
    if (starBtn) {
      const starred = isStarred(q.id);
      starBtn.classList.toggle("is-starred", starred);
      starBtn.querySelector(".star-icon").textContent = starred ? "★" : "☆";
      starBtn.querySelector(".star-text").textContent = starred ? "已藏" : "收藏";
    }

    const prevBtn = document.getElementById("btnPrevQuestion");
    if (prevBtn) prevBtn.disabled = quizSession.index <= 0;

    const pct = isRecite || isReview
      ? ((quizSession.index + 1) / total) * 100
      : ((quizSession.index + (qState.submitted ? 1 : 0)) / total) * 100;
    document.getElementById("quizProgressFill").style.width = `${pct}%`;

    // 知识点标签仅在解析底展示，题干上方清零
    const tagsEl = document.getElementById("quizTags");
    if (tagsEl) {
      const knowTags = FEATURES.editions && typeof getKnowledgeTags === "function"
        ? getKnowledgeTags(q)
        : (Array.isArray(q.tags) ? q.tags : []).map((t) => String(t || "").trim()).filter(Boolean);
      const tagChips = [
        ...(q.caution ? [`<span class="pill pill-caution">⚠ 原卷瑕疵</span>`] : []),
        ...knowTags.map((t) => `<span class="tag-chip"># ${escapeHtml(t)}</span>`)
      ];
      tagsEl.classList.toggle("hidden", !revealAnswer || tagChips.length === 0);
      tagsEl.innerHTML = revealAnswer && tagChips.length > 0 ? tagChips.join("") : "";
    }

    // 共用病例分层卡片（A3/A4）
    const parsedStem = parseQuestionStem(q);
    const sharedWrap = document.getElementById("quizSharedCase");
    const sharedLabelEl = document.getElementById("quizSharedCaseLabel");
    const sharedTextEl = document.getElementById("quizSharedCaseText");
    if (sharedWrap && sharedTextEl) {
      if (parsedStem.sharedText) {
        sharedWrap.classList.remove("hidden");
        if (sharedLabelEl) sharedLabelEl.textContent = parsedStem.sharedLabel || "共用病例";
        sharedTextEl.textContent = parsedStem.sharedText;
      } else {
        sharedWrap.classList.add("hidden");
        sharedTextEl.textContent = "";
      }
    }

    // 题目配图（系谱图 / 临床影像等）
    const figWrap = document.getElementById("quizFigureWrap");
    if (figWrap) {
      const figs = getItemFigures(q);
      if (figs.length > 0) {
        figWrap.classList.remove("hidden");
        figWrap.innerHTML = figs
          .map((f) => `
            <figure class="question-figure" style="margin:0">
              <img src="${escapeHtml(f.src)}" alt="${escapeHtml(f.caption || "题目配图")}" />
              ${f.caption ? `<figcaption class="question-figure-caption muted small" style="margin-top:4px;text-align:center">${escapeHtml(f.caption)}</figcaption>` : ""}
            </figure>
          `)
          .join("");
      } else {
        figWrap.classList.add("hidden");
        figWrap.innerHTML = "";
      }
    }

    document.getElementById("quizStem").innerHTML = highlightNegationText(parsedStem.mainStem);
    triggerV2CardEnterIfChanged(q.id);
    const isMulti = q.subtype === "multiple" || (q.answer && q.answer.length > 1);
    if (typeBadgeEl) typeBadgeEl.className = isMulti ? "arena-qtype is-multi" : "arena-qtype";
    document.getElementById("quizMultiHint").classList.toggle("hidden", !isMulti || isRecite || isReview);

    const optsWrap = document.getElementById("quizOptions");
    optsWrap.innerHTML = "";
    const answerSet = new Set(q.answer || []);

    qState.renderedOptions.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-item";
      const isSelected = qState.selectedOrigKeys.includes(opt.origKey);
      let verdictHtml = "";

      if (isRecite) {
        btn.classList.add("locked");
        if (answerSet.has(opt.origKey)) {
          btn.classList.add("is-correct");
          verdictHtml = `<span class="opt-verdict ok">正解</span>`;
        }
      } else if (revealAnswer) {
        btn.classList.add("locked");
        const isAns = answerSet.has(opt.origKey);
        if (isAns && isSelected) {
          btn.classList.add("is-correct");
          verdictHtml = `<span class="opt-verdict ok">选对</span>`;
        } else if (!isAns && isSelected) {
          btn.classList.add("is-wrong");
          verdictHtml = `<span class="opt-verdict wrong">误选</span>`;
        } else if (isAns && !isSelected) {
          btn.classList.add("is-missed");
          verdictHtml = `<span class="opt-verdict missed">${isMulti ? "漏选" : "正解"}</span>`;
        }
      } else if (isSelected) {
        btn.classList.add("selected");
      }

      const isElim = !revealAnswer && Array.isArray(qState.eliminatedOrigKeys) && qState.eliminatedOrigKeys.includes(opt.origKey);
      if (isElim) btn.classList.add("is-eliminated");
      const elimBtnHtml = revealAnswer
        ? ""
        : `<span class="opt-elim-btn" role="button" title="排除法划线（电脑可右键）" aria-label="排除此选项">${isElim ? "↺" : "⊘"}</span>`;
      const origKeyTagHtml = (revealAnswer && opt.origKey !== opt.displayKey)
        ? `<span class="opt-orig-tag" title="原卷选项序号">原${opt.origKey}</span>`
        : "";
      btn.innerHTML = `
        <span class="opt-letter">${opt.displayKey}</span>
        <span class="opt-text">${escapeHtml(opt.text)}</span>
        ${origKeyTagHtml}
        ${verdictHtml}
        ${elimBtnHtml}
      `;

      if (!revealAnswer) {
        btn.addEventListener("click", () => toggleQuizOption(opt.origKey, isMulti));
        btn.addEventListener("contextmenu", (ev) => { ev.preventDefault(); toggleEliminateOption(opt.origKey); });
        const elimEl = btn.querySelector(".opt-elim-btn");
        if (elimEl) {
          elimEl.addEventListener("click", (ev) => { ev.stopPropagation(); toggleEliminateOption(opt.origKey); });
        }
      }
      optsWrap.appendChild(btn);
    });

    const flagBtn = document.getElementById("btnFlagQuestion");
    const submitExamBtn = document.getElementById("btnSubmitExamNow");
    const backSummaryBtn = document.getElementById("btnBackToSummary");
    const quitBtn = document.getElementById("btnQuitQuiz");
    if (flagBtn) {
      flagBtn.classList.toggle("hidden", !isExam);
      flagBtn.classList.toggle("is-flagged", Boolean(qState.flagged));
      flagBtn.textContent = qState.flagged ? "🚩 已标存疑" : "🚩 存疑";
    }
    if (submitExamBtn) submitExamBtn.classList.toggle("hidden", !isExam);
    if (backSummaryBtn) backSummaryBtn.classList.toggle("hidden", !isReview);
    if (quitBtn) {
      quitBtn.classList.toggle("hidden", isReview);
      quitBtn.textContent = isExam ? "退出" : (isRecite ? "退出" : "结束");
    }
    updateExamTimerUi();
    if (isExam) {
      const doneExam = quizSession.questions.filter((qs) => qs.selectedOrigKeys.length > 0).length;
      document.getElementById("quizProgressFill").style.width = `${(doneExam / total) * 100}%`;
    }

    const submitBtn = document.getElementById("btnSubmitAnswer");
    const nextBtn = document.getElementById("btnNextQuestion");
    const expBox = document.getElementById("quizExplanation");

    if (isExam) {
      submitBtn.classList.add("hidden");
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = quizSession.index === total - 1 ? "完成并交卷判分 →" : "下一题 →";
      expBox.classList.add("hidden");
    } else if (isRecite) {
      submitBtn.classList.add("hidden");
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = quizSession.index === total - 1 ? "背完返回 →" : "下一题 →";
      expBox.classList.remove("hidden");
      renderQuestionExplanation(qState);
    } else if (isReview) {
      submitBtn.classList.add("hidden");
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = quizSession.index === total - 1 ? "返回本次报告 →" : "下一题 →";
      expBox.classList.remove("hidden");
      renderQuestionExplanation(qState);
    } else if (!qState.submitted) {
      submitBtn.classList.remove("hidden");
      submitBtn.disabled = qState.selectedOrigKeys.length === 0;
      nextBtn.classList.add("hidden");
      expBox.classList.add("hidden");
    } else {
      submitBtn.classList.add("hidden");
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = quizSession.index === total - 1 ? "查看自测报告 →" : "下一题 →";
      expBox.classList.remove("hidden");
      renderQuestionExplanation(qState);
    }
    syncV2QuizUi(qState, total, isExam);
    renderExamSheet();
  }

  function toggleQuizOption(origKey, isMulti) {
    if (!quizSession) return;
    const qState = quizSession.questions[quizSession.index];
    if (qState.submitted) return;

    if (Array.isArray(qState.eliminatedOrigKeys)) {
      const eIdx = qState.eliminatedOrigKeys.indexOf(origKey);
      if (eIdx >= 0) qState.eliminatedOrigKeys.splice(eIdx, 1);
    }
    if (isMulti) {
      const idx = qState.selectedOrigKeys.indexOf(origKey);
      if (idx >= 0) qState.selectedOrigKeys.splice(idx, 1);
      else qState.selectedOrigKeys.push(origKey);
    } else {
      qState.selectedOrigKeys = [origKey];
      if (quizSession.mode !== "exam" && isInstantJudgeEnabled()) {
        submitCurrentAnswer();
        return;
      }
    }
    persistQuizSession();
    renderCurrentQuestion();
  }

  function submitCurrentAnswer() {
    if (!quizSession) return;
    if (quizSession.mode === "exam") {
      nextQuizQuestion();
      return;
    }
    const qState = quizSession.questions[quizSession.index];
    if (qState.submitted || qState.selectedOrigKeys.length === 0) return;

    const correctSorted = (qState.item.answer || []).slice().sort().join(",");
    const selectedSorted = qState.selectedOrigKeys.slice().sort().join(",");
    qState.isCorrect = correctSorted === selectedSorted;
    qState.submitted = true;
    quizSession.combo = qState.isCorrect ? (quizSession.combo || 0) + 1 : 0;

    recordOutcome(qState.item.id, qState.isCorrect ? "correct" : "wrong");
    persistQuizSession();
    renderCurrentQuestion();
  }

  function renderQuestionExplanation(qState) {
    const q = qState.item;
    const prog = getProgress(q.id);
    const ansSet = new Set(q.answer || []);
    const displayAnswers = qState.renderedOptions
      .filter((o) => ansSet.has(o.origKey))
      .map((o) => o.displayKey)
      .join("、");

    const banner = document.getElementById("quizResultBanner");
    const isRecite = Boolean(quizSession && quizSession.mode === "recite");
    const isReview = Boolean(quizSession && quizSession.mode === "review");
    if (isRecite) {
      banner.className = "result-banner recite";
      banner.textContent = `📖 背题模式 · 正确答案：${displayAnswers}（不计作答次数、不改动掌握度，可放心速览记忆）`;
    } else if (isReview && !qState.submitted) {
      banner.className = "result-banner recite";
      banner.textContent = `本题未作答 · 正确答案：${displayAnswers}`;
    } else if (qState.isCorrect) {
      banner.className = "result-banner ok";
      banner.textContent = `回答正确！正确答案：${displayAnswers}（当前状态：${statusLabel(prog.status)} · 连续答对 ${prog.streak} 次 · ${formatRelativeNext(prog.nextReviewAt)}）`;
    } else {
      banner.className = "result-banner fail";
      const isMulti = q.subtype === "multiple" || (q.answer && q.answer.length > 1);
      if (isMulti) {
        const selSet = new Set(qState.selectedOrigKeys || []);
        const missedKeys = qState.renderedOptions.filter((o) => ansSet.has(o.origKey) && !selSet.has(o.origKey)).map((o) => o.displayKey);
        const extraKeys = qState.renderedOptions.filter((o) => !ansSet.has(o.origKey) && selSet.has(o.origKey)).map((o) => o.displayKey);
        const parts = [];
        if (missedKeys.length) parts.push(`漏选 ${missedKeys.join("、")}`);
        if (extraKeys.length) parts.push(`误选 ${extraKeys.join("、")}`);
        const diag = parts.length ? `（${parts.join("，")}）` : "";
        banner.textContent = `多选未全对${diag}，正确答案应为：${displayAnswers}（已归入「薄弱」高频复测队列）`;
      } else {
        banner.textContent = `回答有误，正确答案应为：${displayAnswers}（已自动标为「薄弱」加入高频复测队列）`;
      }
    }

    const _v2KeyMap = buildOptionKeyMap(qState);
    const _v2RawAnalysis = q.analysis || "暂无解析";
    const _v2MappedAnalysis = remapOptionLettersInText(_v2RawAnalysis, _v2KeyMap);
    let _v2AnyRemapped = _v2MappedAnalysis !== _v2RawAnalysis;
    document.getElementById("expAnalysis").textContent = _v2MappedAnalysis;

    // 病理生理学两版/原卷勘误警示条（保留印刷原序号，不乱序替换）
    const conflictEl = document.getElementById("quizConflictNotice");
    if (conflictEl) {
      if (q.editionConflict) {
        conflictEl.textContent = `⚠ ${q.editionConflict}`;
        conflictEl.classList.remove("hidden");
      } else {
        conflictEl.classList.add("hidden");
        conflictEl.textContent = "";
      }
    }

    // 预防医学 / 卫生法规原卷瑕疵提示条
    const cautionWrap = document.getElementById("expCautionWrap");
    const cautionText = document.getElementById("expCautionText");
    if (cautionWrap && cautionText) {
      if (q.caution) {
        const mappedCaution = remapOptionLettersInText(q.caution, _v2KeyMap);
        if (mappedCaution !== q.caution) _v2AnyRemapped = true;
        cautionWrap.classList.remove("hidden");
        cautionText.textContent = mappedCaution;
      } else {
        cautionWrap.classList.add("hidden");
        cautionText.textContent = "";
      }
    }

    const compWrap = document.getElementById("expCompareWrap");
    if (q.comparison) {
      compWrap.classList.remove("hidden");
      const _v2MappedComp = remapOptionLettersInText(q.comparison, _v2KeyMap);
      if (_v2MappedComp !== q.comparison) _v2AnyRemapped = true;
      document.getElementById("expComparison").textContent = _v2MappedComp;
    } else {
      compWrap.classList.add("hidden");
    }

    const mneWrap = document.getElementById("expMnemonicWrap");
    if (q.mnemonic) {
      mneWrap.classList.remove("hidden");
      document.getElementById("expMnemonic").textContent = q.mnemonic;
    } else {
      mneWrap.classList.add("hidden");
    }

    const tagBox = document.getElementById("quizMistakeTags");
    if (tagBox) {
      tagBox.innerHTML = "";
      const allMistakeTags = BASE_BANK.mistakeTags || ["概念混淆", "机制不清", "审题粗心", "记忆盲区"];
      const selectedTags = new Set(prog.mistakeTags || []);

      allMistakeTags.forEach((tag) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "tag-toggle" + (selectedTags.has(tag) ? " active" : "");
        pill.textContent = tag;
        pill.addEventListener("click", () => {
          if (selectedTags.has(tag)) selectedTags.delete(tag);
          else selectedTags.add(tag);
          pill.classList.toggle("active");
          updateItemNote(q.id, document.getElementById("quizUserNote").value, Array.from(selectedTags));
        });
        tagBox.appendChild(pill);
      });
    }

    const noteInput = document.getElementById("quizUserNote");
    noteInput.value = prog.note || "";
    noteInput.oninput = () => {
      const latest = getProgress(q.id);
      updateItemNote(q.id, noteInput.value, latest.mistakeTags);
    };
    syncV2ExplanationExtras(qState, _v2KeyMap, _v2AnyRemapped);
    syncV2NoteCollapse(qState, prog);
  }

  function prevQuizQuestion() {
    if (!quizSession || quizSession.index <= 0) return;
    quizSession.index -= 1;
    persistQuizSession();
    renderCurrentQuestion();
    scrollQuizArenaTop();
  }

  function nextQuizQuestion() {
    if (!quizSession) return;
    if (quizSession.index < quizSession.questions.length - 1) {
      quizSession.index += 1;
      persistQuizSession();
      renderCurrentQuestion();
      scrollQuizArenaTop();
    } else if (quizSession.mode === "exam") {
      gradeAndSubmitExam({ force: false });
    } else if (quizSession.mode === "recite") {
      clearSavedQuizSession();
      resetQuizToSetup();
      showToast("本轮逐题背题已完成！");
    } else if (quizSession.mode === "review") {
      showQuizSummary();
    } else {
      quizSession.finished = true;
      clearSavedQuizSession();
      showQuizSummary();
    }
  }

  // 刷题过程中一键隐藏跳过当前题（不计对错、不污染统计，附 5 秒撤销 + 账目计数）
  function hideCurrentQuizQuestion() {
    if (!quizSession || !Array.isArray(quizSession.questions) || quizSession.questions.length === 0) return;
    const idx = quizSession.index;
    const qState = quizSession.questions[idx];
    if (!qState || !qState.item) return;

    const q = qState.item;
    const id = q.id;
    const isCustom = Array.isArray(state.customItems) && state.customItems.some((c) => c.id === id);
    const backupCustom = isCustom ? state.customItems.find((c) => c.id === id) : null;
    const prevDeleted = (state.deletedIds || []).slice();
    const removedEntry = qState;
    const removedIdx = idx;
    const sessionRef = quizSession;
    const prevMode = quizSession.mode;

    if (isCustom) {
      state.customItems = state.customItems.filter((c) => c.id !== id);
    } else {
      state.deletedIds = Array.from(new Set([...prevDeleted, id]));
    }
    saveState();

    // 从本轮队列移出并记录本轮隐藏跳过数（需求 2：交卷账目透明）
    quizSession.questions.splice(idx, 1);
    quizSession.hiddenSkipped = (quizSession.hiddenSkipped || 0) + 1;
    syncAfterHiddenChange();

    if (quizSession.questions.length === 0) {
      clearSavedQuizSession();
      resetQuizToSetup();
    } else if (prevMode === "review") {
      quizSession.index = Math.min(idx, quizSession.questions.length - 1);
      renderCurrentQuestion();
      scrollQuizArenaTop();
    } else if (
      prevMode === "practice" &&
      idx >= quizSession.questions.length &&
      quizSession.questions.every((x) => x.submitted)
    ) {
      quizSession.finished = true;
      clearSavedQuizSession();
      showQuizSummary();
    } else {
      quizSession.index = Math.min(idx, quizSession.questions.length - 1);
      persistQuizSession();
      renderCurrentQuestion();
      scrollQuizArenaTop();
    }

    showUndoToast(
      isCustom ? "已移除自录题并跳过" : "已隐藏本题并跳过（可在「已隐藏」放回）",
      () => {
        if (backupCustom) {
          state.customItems.unshift(backupCustom);
        } else {
          state.deletedIds = prevDeleted;
        }
        saveState();
        syncAfterHiddenChange();
        if (quizSession === sessionRef && !quizSession.finished) {
          quizSession.hiddenSkipped = Math.max(0, (quizSession.hiddenSkipped || 1) - 1);
          const restorePos = Math.min(removedIdx, quizSession.questions.length);
          quizSession.questions.splice(restorePos, 0, removedEntry);
          quizSession.index = restorePos;
          persistQuizSession();
          renderCurrentQuestion();
          scrollQuizArenaTop();
        }
        if (currentView === "bank" && typeof renderBankList === "function") {
          renderBankList();
        }
        showToast("已撤销，题目已恢复");
      }
    );
  }

  function showQuizSummary() {
    stopExamTimer();
    if (typeof flushV29BuyerCloudSync === "function") flushV29BuyerCloudSync(false);
    if (quizSession && !quizSession.durationMs) {
      const originIsExam = quizSession.originMode === "exam";
      quizSession.durationMs = originIsExam && quizSession.totalSec
        ? Math.max(1000, (quizSession.totalSec - (quizSession.remainingSec || 0)) * 1000)
        : Math.max(1000, Date.now() - (quizSession.startedAt || Date.now()));
    }
    const qs = quizSession.questions;
    const total = qs.length;
    const answeredEntries = qs.map((qState, idx) => ({ qState, origIdx: idx })).filter((x) => x.qState.submitted);
    const answered = answeredEntries.map((x) => x.qState);
    const rightCount = answered.filter((q) => q.isCorrect).length;
    const wrongList = answered.filter((q) => !q.isCorrect);
    const rate = answered.length ? Math.round((rightCount / answered.length) * 100) : 0;
    const usedText = formatDurationZh(quizSession.durationMs);
    const skipCnt = Number(quizSession.hiddenSkipped) || 0;
    const skipNote = skipCnt > 0 ? ` · 本轮隐藏跳过 ${skipCnt} 题` : "";

    document.getElementById("quizArena").classList.add("hidden");
    document.getElementById("quizSummary").classList.remove("hidden");
    syncV2ImmersiveState();

    document.getElementById("summaryScoreRing").textContent = `${rate}%`;
    document.getElementById("summaryTitle").textContent =
      rate >= 85 ? "掌握很扎实！" : rate >= 60 ? "有进步，重点复盘错题" : "暴露出薄弱点了，正好趁热攻破";
    document.getElementById("summarySubtitle").textContent =
      `本次完成 ${answered.length} / ${total} 题，答对 ${rightCount} 题，答错 ${wrongList.length} 题 · 本次用时 ${usedText}${skipNote}。`;

    document.getElementById("summaryStats").innerHTML = `
      <div class="stat-card"><div class="stat-label">答对题数</div><div class="stat-value is-green">${rightCount}</div></div>
      <div class="stat-card"><div class="stat-label">答错题数</div><div class="stat-value is-red">${wrongList.length}</div></div>
      <div class="stat-card"><div class="stat-label">本次正确率</div><div class="stat-value is-accent">${rate}%</div></div>
      <div class="stat-card"><div class="stat-label">本次用时</div><div class="stat-value">${escapeHtml(usedText)}</div></div>
    `;

    const retryBtn = document.getElementById("btnRetryWrong");
    retryBtn.classList.toggle("hidden", wrongList.length === 0);
    retryBtn.onclick = () => startQuizSession(wrongList.map((w) => w.item), { mode: "practice", label: "错题重做" });

    const reviewAllBtn = document.getElementById("btnReviewSession");
    if (reviewAllBtn) {
      const firstWrongEntry = answeredEntries.find((x) => !x.qState.isCorrect);
      reviewAllBtn.textContent = firstWrongEntry ? "逐题回顾（从首错题）" : "逐题回顾";
      reviewAllBtn.onclick = () => enterSessionReview(firstWrongEntry ? firstWrongEntry.origIdx : 0);
    }

    renderV26SummaryBody(answeredEntries, { wrongList, rightCount });
  }

  function renderV26SummaryBody(answeredEntries, { wrongList, rightCount }) {
    _v26SummaryLastEntries = answeredEntries;
    _v26SummaryFilter = wrongList.length > 0 ? "wrong" : "all";
    _v26SummaryExpandAnalysis = wrongList.length > 0 && wrongList.length <= 3;

    // 1. 专题诊断按得分率升序排列并折叠
    const diagEl = document.getElementById("summaryChapterDiag");
    if (diagEl) {
      const chStat = new Map();
      answeredEntries.forEach(({ qState }) => {
        const ch = qState.item.chapter || "未分类";
        if (!chStat.has(ch)) chStat.set(ch, { total: 0, right: 0 });
        const s = chStat.get(ch);
        s.total += 1;
        if (qState.isCorrect) s.right += 1;
      });
      if (chStat.size > 1) {
        const sortedChs = Array.from(chStat.entries())
          .map(([ch, s]) => ({ ch, total: s.total, right: s.right, pct: Math.round((s.right / s.total) * 100) }))
          .sort((a, b) => a.pct - b.pct || b.total - a.total);
        const worst = sortedChs[0];
        const worstCls = worst.pct >= 85 ? "is-good" : worst.pct >= 60 ? "is-mid" : "is-low";
        const rowsHtml = sortedChs
          .map((x) => {
            const cls = x.pct >= 85 ? "is-good" : x.pct >= 60 ? "is-mid" : "is-low";
            return `<div class="diag-row"><span class="diag-ch">${escapeHtml(x.ch)}</span><span class="diag-rate ${cls}">${x.right}/${x.total} (${x.pct}%)</span></div>`;
          })
          .join("");
        diagEl.classList.remove("hidden");
        diagEl.innerHTML = `
          <details class="summary-diag-details">
            <summary class="summary-diag-summary">
              <span class="diag-sum-title">各专题诊断（${sortedChs.length} 专题）</span>
              <span class="diag-sum-worst ${worstCls}">最弱：${escapeHtml(worst.ch)} ${worst.pct}%</span>
              <span class="diag-caret" aria-hidden="true">▾</span>
            </summary>
            <div class="summary-diag-body">${rowsHtml}</div>
          </details>
        `;
      } else {
        diagEl.classList.add("hidden");
        diagEl.innerHTML = "";
      }
    }

    const retryBtn = document.getElementById("btnRetryWrong");
    if (retryBtn && wrongList.length > 0) {
      retryBtn.textContent = `只重做本次错题 (${wrongList.length})`;
    }

    // 2. 题号速览矩阵
    const qmapEl = document.getElementById("summaryQMap");
    if (qmapEl) {
      if (answeredEntries.length > 0) {
        qmapEl.classList.remove("hidden");
        const cellsHtml = answeredEntries
          .map(({ qState, origIdx }, idx) => {
            const cls = qState.isCorrect ? "is-ok" : "is-err";
            return `<button type="button" class="sqmap-cell ${cls}" data-sqmap-idx="${origIdx}" title="第 ${idx + 1} 题（${qState.isCorrect ? "答对" : "答错"}）· 点击直看完整原题">${idx + 1}</button>`;
          })
          .join("");
        qmapEl.innerHTML = `
          <div class="sqmap-head">
            <span class="sqmap-title">本轮题号速览<span class="muted">（点题号直看完整原题与解析）</span></span>
            <span class="sqmap-legend"><i class="sq-dot is-ok"></i>对 ${rightCount} <i class="sq-dot is-err"></i>错 ${wrongList.length}</span>
          </div>
          <div class="sqmap-grid${answeredEntries.length > 40 ? " is-scrollable" : ""}">${cellsHtml}</div>
        `;
        qmapEl.querySelectorAll("[data-sqmap-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const targetIdx = parseInt(btn.dataset.sqmapIdx, 10);
            if (!Number.isNaN(targetIdx)) enterSessionReview(targetIdx);
          });
        });
      } else {
        qmapEl.classList.add("hidden");
        qmapEl.innerHTML = "";
      }
    }

    renderV26SummaryFilteredList();
  }

  function renderV26SummaryFilteredList() {
    const allEntries = _v26SummaryLastEntries || [];
    const wrongCount = allEntries.filter((x) => !x.qState.isCorrect).length;
    const rightCount = allEntries.length - wrongCount;

    const filterBar = document.getElementById("summaryFilterBar");
    if (filterBar) {
      if (allEntries.length > 0) {
        filterBar.classList.remove("hidden");
        filterBar.innerHTML = `
          <div class="sfb-tabs" role="tablist" aria-label="筛选交卷结果">
            <button type="button" class="sfb-tab${_v26SummaryFilter === "wrong" ? " active" : ""}" data-sf="wrong">错题 <span>${wrongCount}</span></button>
            <button type="button" class="sfb-tab${_v26SummaryFilter === "all" ? " active" : ""}" data-sf="all">全部 <span>${allEntries.length}</span></button>
            <button type="button" class="sfb-tab${_v26SummaryFilter === "right" ? " active" : ""}" data-sf="right">答对 <span>${rightCount}</span></button>
          </div>
          <button type="button" class="sfb-exp-btn" id="btnToggleSummaryExp">${_v26SummaryExpandAnalysis ? "收起解析" : "展开解析"}</button>
        `;
        filterBar.querySelectorAll("[data-sf]").forEach((btn) => {
          btn.addEventListener("click", () => {
            _v26SummaryFilter = btn.dataset.sf;
            renderV26SummaryFilteredList();
          });
        });
        const expBtn = filterBar.querySelector("#btnToggleSummaryExp");
        if (expBtn) {
          expBtn.addEventListener("click", () => {
            _v26SummaryExpandAnalysis = !_v26SummaryExpandAnalysis;
            renderV26SummaryFilteredList();
          });
        }
      } else {
        filterBar.classList.add("hidden");
        filterBar.innerHTML = "";
      }
    }

    const filtered = allEntries
      .map((entry, idx) => ({ ...entry, seqNum: idx + 1 }))
      .filter(({ qState }) => {
        if (_v26SummaryFilter === "wrong") return !qState.isCorrect;
        if (_v26SummaryFilter === "right") return qState.isCorrect;
        return true;
      });

    const listEl = document.getElementById("summaryReviewList");
    if (!listEl) return;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state" style="padding:20px 14px"><p class="muted" style="margin:0">${_v26SummaryFilter === "wrong" ? "太棒了！本轮全对，没有错题 🎉（可切换「全部」查看各题解析）" : "当前筛选下暂无题目"}</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(({ qState, origIdx, seqNum }) => {
        const q = qState.item;
        const ansSet = new Set(q.answer || []);
        const selSet = new Set(qState.selectedOrigKeys || []);
        const myTexts = qState.renderedOptions
          .filter((o) => selSet.has(o.origKey))
          .map((o) => `${o.displayKey}. ${o.text}`)
          .join("；");
        const ansTexts = qState.renderedOptions
          .filter((o) => ansSet.has(o.origKey))
          .map((o) => `${o.displayKey}. ${o.text}`)
          .join("；");
        const keyMap = buildOptionKeyMap(qState);
        const remappedAnalysis = remapOptionLettersInText(q.analysis || "", keyMap);
        const starred = isStarred(q.id);
        const hiddenNow = isItemHidden(q.id);
        const qTypeText = FEATURES.editions && typeof itemExamTypeLabel === "function"
          ? itemExamTypeLabel(q)
          : subtypeLabel(q.subtype || "single");
        return `
          <div class="review-v26-card ${qState.isCorrect ? "ok" : "fail"}${hiddenNow ? " is-hidden-row" : ""}" data-summary-card="${escapeHtml(q.id)}">
            <div class="review-v26-head">
              <div class="review-v26-meta">
                <span class="rv-seq">#${seqNum}</span>
                <span class="rv-verdict ${qState.isCorrect ? "is-ok" : "is-err"}">${qState.isCorrect ? "答对" : "答错"}</span>
                <span class="b-dot" aria-hidden="true">·</span>
                <span class="rv-type">${escapeHtml(qTypeText)}</span>
                ${q.caution ? '<span class="b-mini-pill is-warn">⚠ 瑕疵</span>' : ""}
                <span class="b-dot" aria-hidden="true">·</span>
                <span class="rv-chap" title="${escapeHtml(q.chapter || "")}">${escapeHtml(q.chapter || "")}</span>
              </div>
              <div class="review-v26-acts">
                <button type="button" class="btn-star-lite${starred ? " is-starred" : ""}" data-summary-star="${escapeHtml(q.id)}" title="${starred ? "取消收藏" : "收藏本题"}" aria-label="${starred ? "取消收藏" : "收藏本题"}">
                  <span class="star-icon" aria-hidden="true">${starred ? "★" : "☆"}</span>
                </button>
                <button type="button" class="bank-act-link is-muted rv-hide-btn${hiddenNow ? " is-hidden-on" : ""}" data-summary-hide="${escapeHtml(q.id)}" title="${hiddenNow ? "点此放回题库" : "隐藏此题，今后不再抽到"}">${hiddenNow ? "↺ 放回" : "隐藏"}</button>
                <button type="button" class="bank-act-link is-primary" data-summary-review="${origIdx}">原题 →</button>
              </div>
            </div>
            <div class="review-row-stem" data-summary-review="${origIdx}" title="点击进入完整单题回顾卡片">${escapeHtml(q.stem)}</div>
            <div class="review-v26-answers">
              ${!qState.isCorrect ? `<div class="rv-ans-line is-mine"><span>你的作答：</span>${escapeHtml(myTexts || "未作答")}</div>` : ""}
              <div class="rv-ans-line is-correct"><span>正确答案：</span>${escapeHtml(ansTexts)}</div>
            </div>
            ${remappedAnalysis ? `
              <div class="review-v26-exp-wrap">
                <button type="button" class="rv-exp-toggle" data-rv-exp-toggle>${_v26SummaryExpandAnalysis ? "收起解析 ▴" : "查看解析 ▾"}</button>
                <div class="rv-exp-body${_v26SummaryExpandAnalysis ? "" : " hidden"}">${escapeHtml(remappedAnalysis)}</div>
              </div>
            ` : ""}
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-summary-review]").forEach((el) => {
      el.addEventListener("click", () => {
        const targetIdx = parseInt(el.dataset.summaryReview, 10);
        if (!Number.isNaN(targetIdx)) enterSessionReview(targetIdx);
      });
    });

    listEl.querySelectorAll("[data-summary-star]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.summaryStar;
        const nowStarred = toggleStar(qid);
        btn.classList.toggle("is-starred", nowStarred);
        btn.querySelector(".star-icon").textContent = nowStarred ? "★" : "☆";
        btn.title = nowStarred ? "取消收藏" : "收藏本题";
      });
    });

    // 需求 1B：交卷报告页每条题原地顺手隐藏 / 放回
    listEl.querySelectorAll("[data-summary-hide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.summaryHide;
        const card = btn.closest(".review-v26-card");
        toggleSummaryItemHidden(qid, (nowHidden) => {
          btn.textContent = nowHidden ? "↺ 放回" : "隐藏";
          btn.classList.toggle("is-hidden-on", nowHidden);
          btn.title = nowHidden ? "点此放回题库" : "隐藏此题，今后不再抽到";
          if (card) card.classList.toggle("is-hidden-row", nowHidden);
        });
      });
    });

    listEl.querySelectorAll("[data-rv-exp-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const body = btn.nextElementSibling;
        if (!body) return;
        const isHidden = body.classList.toggle("hidden");
        btn.textContent = isHidden ? "查看解析 ▾" : "收起解析 ▴";
      });
    });
  }

  function resetQuizToSetup() {
    stopExamTimer();
    quizSession = null;
    document.getElementById("quizArena").classList.add("hidden");
    syncV2ImmersiveState();
    document.getElementById("quizSummary").classList.add("hidden");
    document.getElementById("quizSetupPanel").classList.remove("hidden");
    updateQuizMatchPreview();
    renderResumeBanners();
  }

// ==================== 视图 3：药物速记卡 ====================
  let fcDeck = [];
  let fcIndex = 0;
  let fcDirection = "forward"; // forward | reverse
  let fcFlipped = false;

  function initFlashcardDeck() {
    const ch = document.getElementById("fcChapter").value;
    const scope = document.getElementById("fcScope").value;

    let pool = getAllItems().filter((i) => i.kind === "flashcard");
    if (ch !== "ALL") pool = pool.filter((i) => i.chapter === ch);

    if (scope === "weak") {
      pool = pool.filter((i) => getProgress(i.id).status === "weak");
    } else if (scope === "smart") {
      pool = smartSort(pool);
    } else {
      pool = shuffle(pool);
    }

    fcDeck = pool;
    fcIndex = 0;
    fcFlipped = false;
    renderCurrentFlashcard();
  }

  function renderCurrentFlashcard() {
    const stage = document.getElementById("fcStage");
    const empty = document.getElementById("fcEmpty");
    const counter = document.getElementById("fcCounter");

    if (fcDeck.length === 0) {
      stage.classList.add("hidden");
      empty.classList.remove("hidden");
      counter.textContent = "0 / 0";
      return;
    }

    stage.classList.remove("hidden");
    empty.classList.add("hidden");
    if (fcIndex >= fcDeck.length) fcIndex = 0;

    const card = fcDeck[fcIndex];
    const prog = getProgress(card.id);
    counter.textContent = `第 ${fcIndex + 1} / ${fcDeck.length} 张`;

    document.getElementById("fcChapterBadge").textContent = card.chapter || "未分类";
    const mBadge = document.getElementById("fcMasteryBadge");
    mBadge.textContent = `${statusLabel(prog.status)} · ${formatRelativeNext(prog.nextReviewAt)}`;
    mBadge.className = `status-dot-label status-${prog.status}`;

    document.getElementById("fcDirectionLabel").textContent =
      fcDirection === "forward" ? PROFILE.flashcardLabels.forwardDir : PROFILE.flashcardLabels.reverseDir;

    if (fcDirection === "forward") {
      document.getElementById("fcCategory").textContent = card.category || "";
      document.getElementById("fcPrompt").textContent = card.drugName || "";
      document.getElementById("fcFrontHint").textContent =
        PROFILE.flashcardLabels.forwardHint;
    } else {
      document.getElementById("fcCategory").textContent = `线索反推 · ${card.chapter || ""}`;
      document.getElementById("fcPrompt").textContent =
        card.reversePrompt || `${PROFILE.flashcardLabels.reverseFallbackPrefix}${card.indications || card.mechanism}`;
      document.getElementById("fcFrontHint").textContent = PROFILE.flashcardLabels.reverseHint;
    }

    document.getElementById("fcDrugTitle").textContent = card.drugName || "";
    document.getElementById("fcCategoryPill").textContent = card.category || "";
    document.getElementById("fcMechanism").textContent = card.mechanism || "—";
    document.getElementById("fcIndications").textContent = card.indications || "—";
    document.getElementById("fcAdverse").textContent = card.adverseEffects || "—";

    const compCell = document.getElementById("fcCompareCell");
    if (card.comparison) {
      compCell.classList.remove("hidden");
      document.getElementById("fcComparison").textContent = card.comparison;
    } else {
      compCell.classList.add("hidden");
    }

    const noteInput = document.getElementById("fcUserNote");
    noteInput.value = prog.note || "";
    noteInput.oninput = () => {
      const latest = getProgress(card.id);
      updateItemNote(card.id, noteInput.value, latest.mistakeTags);
    };

    document.getElementById("fcFront").classList.toggle("hidden", fcFlipped);
    document.getElementById("fcBack").classList.toggle("hidden", !fcFlipped);
  }

  function revealFlashcard() {
    if (fcDeck.length === 0) return;
    fcFlipped = true;
    renderCurrentFlashcard();
  }

  function rateFlashcard(rating) {
    if (fcDeck.length === 0 || !fcFlipped) return;
    const card = fcDeck[fcIndex];
    const outcome = rating === "good" ? "correct" : rating === "hard" ? "hard" : "wrong";
    recordOutcome(card.id, outcome);

    if (rating === "again" && fcDeck.length > 1) {
      // 完全忘了的卡片插回当前队列末尾再巩固一遍
      fcDeck.push(card);
    }

    fcIndex += 1;
    fcFlipped = false;
    if (fcIndex >= fcDeck.length) {
      showToast("本轮速记卡已过完一轮！已按最新掌握度重新排序");
      initFlashcardDeck();
    } else {
      renderCurrentFlashcard();
    }
  }

// ==================== 模块 08：统一同义词搜索引擎、错题本（含筛选精准放回）与编辑弹窗 ====================
  const SUPER_SUB_MAP = {
    "“": "\"", "”": "\"", "（": "(", "）": ")", "　": " ", "－": "-", "—": "-", "–": "-",
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁺": "+", "⁻": "-"
  };

  function normalizeSearchText(str) {
    return String(str || "")
      .replace(/[“”（）　－—–₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, (ch) => SUPER_SUB_MAP[ch] || ch)
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function compactText(str) {
    return normalizeSearchText(str).replace(/[\s·\-_/\\,，。、；;：:（）()【】\[\]<>《》"'`?!？！]/g, "");
  }

  const SYNONYM_GROUPS = PROFILE.synonymGroups || [];

  function expandQueryTerm(rawTerm) {
    const norm = normalizeSearchText(rawTerm);
    const comp = compactText(rawTerm);
    const expanded = new Set([norm]);
    if (comp && comp !== norm) expanded.add(comp);

    // 仅精确命中词条本身才展开同义词，杜绝双向子串模糊触发同义词雪崩
    for (const group of SYNONYM_GROUPS) {
      const hit = group.some((g) => {
        const ng = normalizeSearchText(g);
        const cg = compactText(g);
        return ng === norm || (comp && cg === comp);
      });
      if (hit) {
        group.forEach((g) => {
          const ng = normalizeSearchText(g);
          const cg = compactText(g);
          if (ng) expanded.add(ng);
          if (cg) expanded.add(cg);
        });
      }
    }
    return Array.from(expanded).filter(Boolean);
  }

  function splitSearchTerms(rawKeyword) {
    return normalizeSearchText(rawKeyword)
      .split(/[\s,，、；;+＋]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function getSearchableFields(item) {
    const p = getProgress(item.id);
    const optText = Array.isArray(item.options)
      ? item.options.map((o) => `${o.key}.${o.text}`).join(" ")
      : "";
    const fields = [
      { label: "章节", text: item.chapter || "", weight: 46, inTitle: false },
      { label: "标签", text: (item.tags || []).join(" "), weight: 72, inTitle: false },
      { label: "题干", text: item.stem || "", weight: 100, inTitle: true },
      { label: "选项", text: optText, weight: 62, inTitle: false },
      { label: "解析", text: item.analysis || "", weight: 52, inTitle: false },
      { label: "对比", text: item.comparison || "", weight: 48, inTitle: false },
      { label: "口诀", text: item.mnemonic || "", weight: 55, inTitle: false },
      { label: "笔记", text: p.note || "", weight: 60, inTitle: false },
      { label: "出处", text: item.source || "", weight: 42, inTitle: false }
    ];
    if (item.caution) {
      fields.push({ label: "原卷瑕疵", text: "原卷瑕疵 " + item.caution, weight: 64, inTitle: false });
    }
    if (item.editionConflict) {
      fields.push({ label: "勘误提示", text: "原卷勘误 " + item.editionConflict, weight: 60, inTitle: false });
    }
    if (item.kind === "flashcard") {
      fields.push(
        { label: "词条名", text: item.drugName || "", weight: 110, inTitle: true },
        { label: "分类", text: item.category || "", weight: 70, inTitle: true },
        { label: "机制", text: item.mechanism || "", weight: 65, inTitle: false },
        { label: "适应证", text: item.indications || "", weight: 55, inTitle: false },
        { label: "不良反应", text: item.adverseEffects || "", weight: 55, inTitle: false },
        { label: "线索", text: item.reversePrompt || "", weight: 48, inTitle: false }
      );
    }
    return fields.filter((f) => f.text);
  }

  function fuzzyCharRatio(needle, haystack) {
    const a = compactText(needle);
    const b = compactText(haystack);
    if (!a || !b || a.length < 2) return 0;
    let hits = 0;
    let lastPos = -1;
    let inOrder = 0;
    for (const ch of a) {
      const idx = b.indexOf(ch);
      if (idx >= 0) {
        hits += 1;
        if (idx > lastPos) {
          inOrder += 1;
          lastPos = idx;
        }
      }
    }
    return (hits / a.length) * 0.65 + (inOrder / a.length) * 0.35;
  }

  function runSubjectSearch(list, rawKeyword) {
    const raw = String(rawKeyword || "").trim();
    if (!raw) {
      return {
        results: list.map((item) => ({ item, score: 0, snippet: null, terms: [] })),
        terms: [],
        fuzzyUsed: false
      };
    }

    const baseTerms = splitSearchTerms(raw);
    const termVariants = baseTerms.map((t) => ({ raw: t, variants: expandQueryTerm(t) }));
    const highlightTerms = Array.from(
      new Set(
        termVariants
          .flatMap((tv) => [tv.raw, ...tv.variants])
          .filter((t) => t.length >= 1)
      )
    ).sort((a, b) => b.length - a.length);

    const exactMatches = [];
    for (const item of list) {
      const fields = getSearchableFields(item);
      const normFields = fields.map((f) => ({
        ...f,
        norm: normalizeSearchText(f.text),
        comp: compactText(f.text)
      }));

      let allHit = true;
      let totalScore = 0;
      let bestSnippet = null;

      for (const tv of termVariants) {
        let bestForTerm = 0;
        for (const f of normFields) {
          for (const v of tv.variants) {
            const pos = f.norm.indexOf(v);
            const cpos = pos < 0 ? f.comp.indexOf(v) : -1;
            if (pos >= 0 || cpos >= 0) {
              const isExactRaw = v === tv.raw || v === compactText(tv.raw);
              let sc = f.weight * (isExactRaw ? 1.25 : 0.9);
              if (pos === 0) sc += 22;
              if (sc > bestForTerm) {
                bestForTerm = sc;
                if (!f.inTitle && (!bestSnippet || sc > bestSnippet.score)) {
                  bestSnippet = { label: f.label, text: f.text, pos: Math.max(0, pos), score: sc };
                }
              }
            }
          }
        }
        if (bestForTerm <= 0) {
          allHit = false;
          break;
        }
        totalScore += bestForTerm;
      }

      if (allHit) {
        exactMatches.push({ item, score: totalScore, snippet: bestSnippet, terms: highlightTerms });
      }
    }

    if (exactMatches.length > 0) {
      exactMatches.sort((a, b) => b.score - a.score);
      return { results: exactMatches, terms: highlightTerms, fuzzyUsed: false };
    }

    // 模糊容错兜底
    const fuzzyMatches = [];
    for (const item of list) {
      const fields = getSearchableFields(item);
      let bestRatio = 0;
      let bestSnippet = null;
      for (const f of fields) {
        const ratio = fuzzyCharRatio(raw, f.text);
        if (ratio > bestRatio) {
          bestRatio = ratio;
          if (!f.inTitle) bestSnippet = { label: f.label, text: f.text, pos: 0, score: ratio };
        }
      }
      if (bestRatio >= 0.68) {
        fuzzyMatches.push({ item, score: bestRatio * 100, snippet: bestSnippet, terms: highlightTerms });
      }
    }
    fuzzyMatches.sort((a, b) => b.score - a.score);
    return { results: fuzzyMatches, terms: highlightTerms, fuzzyUsed: fuzzyMatches.length > 0 };
  }

  function escapeRegExp(s) {
    return String(s || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightText(text, terms) {
    const safe = escapeHtml(text || "");
    if (!terms || terms.length === 0) return safe;
    const valid = terms.filter((t) => t && t.length >= 1).slice(0, 12);
    if (valid.length === 0) return safe;
    try {
      const re = new RegExp(`(${valid.map(escapeRegExp).join("|")})`, "gi");
      return safe.replace(re, "<mark>$1</mark>");
    } catch {
      return safe;
    }
  }

  function buildSnippetHtml(snippet, terms) {
    if (!snippet || !snippet.text) return "";
    const full = String(snippet.text);
    const maxLen = 96;
    let slice = full;
    if (full.length > maxLen) {
      const start = Math.max(0, (snippet.pos || 0) - 24);
      const end = Math.min(full.length, start + maxLen);
      slice = (start > 0 ? "…" : "") + full.slice(start, end) + (end < full.length ? "…" : "");
    }
    return `<div class="search-snippet"><span class="search-snippet-label">命中${escapeHtml(snippet.label)}</span>${highlightText(slice, terms)}</div>`;
  }

  // ==================== 错题本管理（v2.6 瘦身 + v2.8 顶部隐藏 + v3.0 筛选精准放回） ====================
  let lastFilteredChoices = [];
  let bankExpandAll = false;
  let _v26BankFilterExpanded = false;
  let _v26BankToolsExpanded = false;

  function renderV26OptionsListHtml(options, ansSet, terms) {
    if (!Array.isArray(options) || options.length === 0) return "";
    const rows = options
      .map((o) => {
        const isAns = ansSet.has(o.key);
        return `<li class="bank-opt-li${isAns ? " is-ans" : ""}"><span class="bank-opt-key">${escapeHtml(o.key)}</span><span class="bank-opt-txt">${highlightText(o.text, terms)}</span>${isAns ? '<span class="bank-opt-ok" aria-label="正确答案">✓</span>' : ""}</li>`;
      })
      .join("");
    return `<ul class="bank-options-list">${rows}</ul>`;
  }

  function renderBankCardHtml(ctx) {
    const {
      item,
      p,
      typeLabel,
      edInfo,
      hasFig,
      titleHtml,
      snippetHtml,
      detailHtml,
      tagChipsHtml,
      starred,
      isCustom,
      terms,
      isHiddenView
    } = ctx;

    const extraBadges = [];
    if (edInfo) {
      extraBadges.push(`<span class="b-mini-pill ${escapeHtml(edInfo.bankCls || "")}">${escapeHtml(edInfo.short)}</span>`);
    }
    if (item.caution) {
      extraBadges.push(`<span class="b-mini-pill is-warn" title="${escapeHtml(item.caution)}">⚠ 瑕疵</span>`);
    }
    if (hasFig) {
      extraBadges.push(`<span class="b-mini-pill">含图</span>`);
    }

    const mistakeInline = (p.mistakeTags || []).length
      ? `<span class="bank-mistake-inline">${(p.mistakeTags || []).map((mt) => escapeHtml(mt)).join(" · ")}</span>`
      : "";

    const sourceHtml = item.source ? `<span class="bank-detail-source">来源：${escapeHtml(item.source)}</span>` : "";
    const footMetaHtml =
      sourceHtml || tagChipsHtml
        ? `<div class="bank-detail-foot">${sourceHtml}${tagChipsHtml ? `<div class="bank-detail-tags">${tagChipsHtml}</div>` : ""}</div>`
        : "";

    const statBrief = p.correctCount || p.wrongCount
      ? `对 ${p.correctCount} · 错 ${p.wrongCount} · ${formatRelativeNext(p.nextReviewAt)}`
      : `未测 · ${formatRelativeNext(p.nextReviewAt)}`;

    const statusBadgeHtml = isHiddenView
      ? `<span class="b-status is-hidden-item">已隐藏</span>`
      : `<span class="b-status is-${p.status}">${statusLabel(p.status)}</span>`;

    const actsHtml = isHiddenView
      ? `
          <button type="button" class="bank-act-link is-primary" data-act="toggle">${bankExpandAll ? "收起" : "解析 ▾"}</button>
          <button type="button" class="bank-act-link is-restore" data-act="restore" title="将本题单独放回题库并恢复参与自测">↺ 放回题库</button>
        `
      : `
          <button type="button" class="bank-act-link is-primary" data-act="toggle">${bankExpandAll ? "收起" : "解析 ▾"}</button>
          <button type="button" class="bank-act-link" data-act="edit">编辑</button>
          <button type="button" class="bank-act-link is-muted" data-act="delete" title="隐藏或移除此题（可撤销恢复）">${isCustom ? "删除" : "隐藏"}</button>
        `;

    return `
      <article class="bank-item is-v26" data-id="${escapeHtml(item.id)}">
        <div class="bank-card-head">
          <div class="bank-card-eyebrow">
            ${statusBadgeHtml}
            <span class="b-dot" aria-hidden="true">·</span>
            <span class="b-type${item.subtype === "multiple" ? " is-multi" : ""}">${escapeHtml(typeLabel)}</span>
            ${extraBadges.join("")}
            <span class="b-dot" aria-hidden="true">·</span>
            <span class="b-chap" title="${escapeHtml(item.chapter || "未分类")}">${escapeHtml(item.chapter || "未分类")}</span>
          </div>
          <button type="button" class="btn-star-lite${starred ? " is-starred" : ""}" data-act="star" title="${starred ? "取消收藏" : "收藏本题"}" aria-label="${starred ? "取消收藏" : "收藏本题"}">
            <span class="star-icon" aria-hidden="true">${starred ? "★" : "☆"}</span>
          </button>
        </div>

        <h4 class="bank-item-title is-clickable" data-act="toggle-title">${highlightNegationInHtml(titleHtml)}</h4>

        ${snippetHtml}
        ${p.note ? `<div class="bank-note-preview">📝 ${highlightText(p.note, terms)}</div>` : ""}

        <div class="bank-card-foot">
          <div class="bank-card-stat">
            <span>${statBrief}</span>
            ${mistakeInline}
          </div>
          <div class="bank-card-acts">${actsHtml}</div>
        </div>

        <div class="bank-item-detail${bankExpandAll ? "" : " hidden"}">
          ${detailHtml}
          ${footMetaHtml}
        </div>
      </article>
    `;
  }

  function syncBankToolbarUI() {
    const statusSel = document.getElementById("bankStatusFilter");
    const statusVal = statusSel ? statusSel.value : "ALL";
    const qsWrap = document.getElementById("bankQuickStatus");

    const chEl = document.getElementById("bankChapterFilter");
    const subEl = document.getElementById("bankSubtypeFilter");
    const kindEl = document.getElementById("bankKindFilter");

    const applyExtraFilters = (arr) => {
      let out = arr;
      if (chEl && chEl.value !== "ALL") out = out.filter((i) => i.chapter === chEl.value);
      if (subEl && subEl.value !== "ALL") out = out.filter((i) => (i.subtype || "single") === subEl.value);
      if (kindEl && kindEl.value !== "ALL") {
        if (kindEl.value.startsWith("choice:") && typeof itemMatchesSubtypeFilter === "function") {
          const sf = kindEl.value.slice(7);
          out = out.filter((i) => i.kind === "choice" && itemMatchesSubtypeFilter(i, sf));
        } else {
          out = out.filter((i) => i.kind === kindEl.value);
        }
      }
      return out;
    };

    const baseList = applyExtraFilters(getAllItems());
    const counts = { ALL: baseList.length, weak: 0, starred: 0, untested: 0, learning: 0, mastered: 0 };
    baseList.forEach((it) => {
      const st = getProgress(it.id).status || "untested";
      if (counts[st] !== undefined) counts[st] += 1;
      if (isStarred(it.id)) counts.starred += 1;
    });

    const allHidden = getHiddenItems(false);
    const scopedHidden = applyExtraFilters(getHiddenItems(true));

    const labelMap = {
      ALL: "全部",
      weak: "薄弱",
      starred: "★ 收藏",
      hidden: "已隐藏",
      untested: "未测",
      learning: "巩固中",
      mastered: "已掌握"
    };

    const rawKw = ((document.getElementById("bankSearch") && document.getElementById("bankSearch").value) || "").trim();
    if (qsWrap) {
      qsWrap.querySelectorAll("[data-bqs]").forEach((btn) => {
        const key = btn.dataset.bqs;
        if (key === "hidden") {
          const showChip = allHidden.length > 0 || statusVal === "hidden";
          btn.classList.toggle("hidden", !showChip);
          btn.classList.toggle("active", statusVal === "hidden");
          btn.innerHTML = rawKw ? "已隐藏" : `已隐藏<span class="bqs-cnt">${scopedHidden.length}</span>`;
          return;
        }
        btn.classList.toggle("active", key === statusVal);
        const cnt = counts[key] || 0;
        btn.innerHTML = rawKw
          ? `${labelMap[key] || key}`
          : `${labelMap[key] || key}<span class="bqs-cnt">${cnt}</span>`;
      });
    }

    let activeFilterCount = 0;
    if (chEl && chEl.value !== "ALL") activeFilterCount += 1;
    if (subEl && subEl.value !== "ALL") activeFilterCount += 1;
    if (kindEl && kindEl.value !== "ALL") activeFilterCount += 1;
    if (FEATURES.editions && typeof normalizeEditionScope === "function" && normalizeEditionScope(state.editionScope) !== "both") {
      activeFilterCount += 1;
    }

    const fBtn = document.getElementById("btnToggleBankFilters");
    const fBadge = document.getElementById("bankFilterBadge");
    if (fBtn) fBtn.classList.toggle("has-active", activeFilterCount > 0);
    if (fBadge) {
      fBadge.textContent = String(activeFilterCount);
      fBadge.classList.toggle("hidden", activeFilterCount === 0);
    }

    const toggleAllBtn = document.getElementById("btnToggleAllDetails");
    if (toggleAllBtn) {
      toggleAllBtn.textContent = bankExpandAll ? "收起全部解析" : "展开全部解析";
    }
  }

  function renderHiddenEmptyState(wrap) {
    if (!wrap) return;
    const totalHiddenAll = getHiddenItems(false).length;
    if (totalHiddenAll > 0) {
      wrap.innerHTML = `
        <div class="empty-state">
          <h3>当前筛选条件下没有已隐藏题目</h3>
          <p class="muted">本科目共有 <strong>${totalHiddenAll}</strong> 道已隐藏题目，可能位于其他章节、版本或关键词下。</p>
          <button type="button" class="btn btn-primary btn-sm" id="btnShowAllHiddenClearFilters" style="margin-top:10px">查看全部 ${totalHiddenAll} 道已隐藏题目</button>
        </div>
      `;
      const btn = wrap.querySelector("#btnShowAllHiddenClearFilters");
      if (btn) {
        btn.addEventListener("click", () => {
          const sEl = document.getElementById("bankSearch");
          const chEl = document.getElementById("bankChapterFilter");
          const subEl = document.getElementById("bankSubtypeFilter");
          const kindEl = document.getElementById("bankKindFilter");
          if (sEl) sEl.value = "";
          if (chEl) chEl.value = "ALL";
          if (subEl) subEl.value = "ALL";
          if (kindEl) kindEl.value = "ALL";
          if (FEATURES.editions && typeof setEditionScope === "function" && state.editionScope !== "both") {
            setEditionScope("both", true);
          } else {
            renderBankList();
          }
        });
      }
      return;
    }
    wrap.innerHTML = `
      <div class="empty-state">
        <h3>当前没有已隐藏的题目</h3>
        <p class="muted">在刷题页点击顶栏「隐藏」、交卷报告点「隐藏」或在错题本点「隐藏」的题目会收录在这里，随时可单独放回。</p>
        <button type="button" class="btn btn-outline btn-sm" id="btnBackAllFromHidden" style="margin-top:10px">返回全部错题</button>
      </div>
    `;
    const backBtn = wrap.querySelector("#btnBackAllFromHidden");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        const statusSel = document.getElementById("bankStatusFilter");
        if (statusSel) statusSel.value = "ALL";
        renderBankList();
      });
    }
  }

  // 需求 1A：筛选态下优先精准「放回当前筛选的 M 题」，旁附轻量「全部放回」；无筛选态则直接「全部放回题库」
  function mountHiddenTopBar(wrap, matchedEntries) {
    if (!wrap) return;
    const totalHiddenAll = getHiddenItems(false).length;
    const matchedIds = matchedEntries.map((e) => e.item.id);
    const matchedCnt = matchedIds.length;
    const isFiltered = matchedCnt < totalHiddenAll;

    const bar = document.createElement("div");
    bar.className = "bank-hidden-top-bar";
    const descText = isFiltered
      ? `当前筛选命中 <strong>${matchedCnt}</strong> / 共 <strong>${totalHiddenAll}</strong> 道已隐藏题目（可仅放回当前筛选结果）`
      : `当前已隐藏 <strong>${totalHiddenAll}</strong> 道题目（不会在自测中抽到，可逐题放回或全部恢复）`;

    const actsHtml = isFiltered
      ? `
          <button type="button" class="btn btn-primary btn-sm" id="btnRestoreFilteredHiddenTop">放回当前筛选的 ${matchedCnt} 题</button>
          <button type="button" class="btn btn-outline btn-sm" id="btnRestoreAllHiddenTop">全部放回 (${totalHiddenAll})</button>
        `
      : `<button type="button" class="btn btn-primary btn-sm" id="btnRestoreAllHiddenTop">全部放回题库 (${totalHiddenAll})</button>`;

    bar.innerHTML = `
      <div class="bhtb-info">${descText}</div>
      <div class="bhtb-acts">${actsHtml}</div>
    `;
    wrap.prepend(bar);

    const filteredBtn = bar.querySelector("#btnRestoreFilteredHiddenTop");
    if (filteredBtn) {
      filteredBtn.addEventListener("click", () => restoreHiddenItemsByIds(matchedIds));
    }
    const restoreAllBtn = bar.querySelector("#btnRestoreAllHiddenTop");
    if (restoreAllBtn) {
      restoreAllBtn.addEventListener("click", () => restoreAllHiddenItems());
    }
  }

  function renderBankList() {
    const rawKeyword = ((document.getElementById("bankSearch") && document.getElementById("bankSearch").value) || "").trim();
    const kindEl = document.getElementById("bankKindFilter");
    const subtypeEl = document.getElementById("bankSubtypeFilter");
    const chapterEl = document.getElementById("bankChapterFilter");
    const statusEl = document.getElementById("bankStatusFilter");

    const kind = kindEl ? kindEl.value : "ALL";
    const subtype = subtypeEl ? subtypeEl.value : "ALL";
    const chapter = chapterEl ? chapterEl.value : "ALL";
    const status = statusEl ? statusEl.value : "ALL";
    const isHiddenView = status === "hidden";

    const clearBtn = document.getElementById("btnClearSearch");
    if (clearBtn) clearBtn.classList.toggle("hidden", !rawKeyword);

    let list = isHiddenView ? getHiddenItems(true) : getAllItems();
    if (kind !== "ALL") {
      if (kind.startsWith("choice:") && typeof itemMatchesSubtypeFilter === "function") {
        const subFilter = kind.slice(7);
        list = list.filter((i) => i.kind === "choice" && itemMatchesSubtypeFilter(i, subFilter));
      } else {
        list = list.filter((i) => i.kind === kind);
      }
    }
    if (subtype !== "ALL") {
      list = list.filter((i) => (i.subtype || "single") === subtype);
    }
    if (chapter !== "ALL") list = list.filter((i) => i.chapter === chapter);
    if (!isHiddenView) {
      if (status === "starred") list = list.filter((i) => isStarred(i.id));
      else if (status !== "ALL") list = list.filter((i) => getProgress(i.id).status === status);
    }

    const searchRes = runSubjectSearch(list, rawKeyword);
    const entries = searchRes.results;
    lastFilteredChoices = entries
      .map((e) => e.item)
      .filter((i) => !FEATURES.flashcards || i.kind === "choice");

    const countEl = document.getElementById("bankCountLine");
    if (countEl) {
      const sortSuffix = PROFILE.searchSortTag ? `已按${PROFILE.searchSortTag}相关性排序` : "已按相关性排序";
      if (PROFILE.bankUnitStyle === "subparts") {
        const singleCnt = lastFilteredChoices.filter((c) => (c.subtype || "single") === "single").length;
        const caseCnt = lastFilteredChoices.filter((c) => c.subtype === "case").length;
        const multiCnt = lastFilteredChoices.filter((c) => c.subtype === "multiple" || (Array.isArray(c.answer) && c.answer.length > 1)).length;
        const subParts = [`常规单选 ${singleCnt}`];
        if (caseCnt > 0) subParts.push(`${PROFILE.id === "preventive" ? "病例/计算" : "病例"} ${caseCnt}`);
        if (multiCnt > 0) subParts.push(`多选 ${multiCnt}`);
        if (rawKeyword) {
          countEl.textContent = searchRes.fuzzyUsed
            ? `按模糊容错找到 ${entries.length} 条相关记录（${subParts.join(" · ")}）`
            : `找到 ${entries.length} 条匹配记录（${subParts.join(" · ")}，${sortSuffix}）`;
        } else {
          countEl.textContent = `${isHiddenView ? "已隐藏：" : "当前筛选"}共 ${entries.length} 道选择题（${subParts.join(" · ")}）`;
        }
      } else if (rawKeyword) {
        countEl.textContent = searchRes.fuzzyUsed
          ? `按模糊容错找到 ${entries.length} 条相关记录（已按相关性排序）`
          : `找到 ${entries.length} 条匹配记录（${sortSuffix}）`;
      } else {
        const unit = PROFILE.bankUnitStyle === "records" ? "条记录" : "道选择题";
        countEl.textContent = `${isHiddenView ? "已隐藏：" : "当前筛选"}共 ${entries.length} ${unit}`;
      }
    }

    const quizFilteredBtn = document.getElementById("btnQuizFiltered");
    if (quizFilteredBtn) {
      const editionFiltered = FEATURES.editions && typeof normalizeEditionScope === "function" && normalizeEditionScope(state.editionScope) !== "both";
      const showQuizBtn = !isHiddenView && lastFilteredChoices.length > 0 && (
        Boolean(rawKeyword) ||
        chapter !== "ALL" ||
        status !== "ALL" ||
        subtype !== "ALL" ||
        (kind !== "ALL" && kind !== "flashcard") ||
        editionFiltered
      );
      quizFilteredBtn.classList.toggle("hidden", !showQuizBtn);
      quizFilteredBtn.textContent = `刷当前筛选的 ${lastFilteredChoices.length} 道选择题 →`;
    }

    syncBankToolbarUI();
    const wrap = document.getElementById("bankList");
    if (!wrap) return;

    if (entries.length === 0) {
      if (isHiddenView) {
        renderHiddenEmptyState(wrap);
        return;
      }
      wrap.innerHTML = `<div class="empty-state"><h3>没有匹配的错题记录</h3><p class="muted">${escapeHtml(PROFILE.emptySearchHint)}</p></div>`;
      return;
    }

    updateV2BankPaginationState([
      FEATURES.editions ? (state.editionScope || "both") : "",
      rawKeyword,
      chapter,
      subtype,
      kind,
      status
    ].join("|"));
    const _v2TotalEntries = entries.length;
    const _v2ShownEntries = entries.slice(0, _v2BankLimit);

    const fcLabels = PROFILE.flashcardLabels || { bankSec1: "机制", bankSec2: "临床应用", bankSec3: "不良反应", bankSec4: "对比" };

    wrap.innerHTML = _v2ShownEntries
      .map(({ item, snippet, terms }) => {
        const p = getProgress(item.id);
        const isChoice = !FEATURES.flashcards || item.kind === "choice";
        const title = isChoice ? item.stem : `${item.drugName} — ${item.category}`;
        const titleHtml = rawKeyword ? highlightText(title, terms) : escapeHtml(title);
        const snippetHtml = rawKeyword ? buildSnippetHtml(snippet, terms) : "";

        const figs = getItemFigures(item);
        const figHtml = figs.length > 0
          ? figs.map((f) => `<div class="bank-figure-wrap"><img src="${escapeHtml(f.src)}" alt="${escapeHtml(f.caption || "题目配图")}" loading="lazy" /></div>`).join("")
          : "";

        const ansSet = new Set(item.answer || []);
        const optionsPreviewHtml = isChoice && Array.isArray(item.options)
          ? renderV26OptionsListHtml(item.options, ansSet, terms)
          : "";

        const detailHtml = isChoice
          ? `
            ${item.caution ? `<div class="caution-callout" style="margin:4px 0 8px"><strong>⚠ 原卷瑕疵提示：</strong>${escapeHtml(item.caution)}</div>` : ""}
            ${figHtml}
            ${optionsPreviewHtml}
            <div><strong>答案：</strong>${escapeHtml((item.answer || []).join("、"))}</div>
            ${item.editionConflict ? `<div class="conflict-notice" style="margin:6px 0">⚠ ${escapeHtml(item.editionConflict)}</div>` : ""}
            <div style="margin-top:4px"><strong>解析：</strong>${highlightText(item.analysis, terms)}</div>
            ${item.comparison ? `<div style="margin-top:4px"><strong>易混对比：</strong>${highlightText(item.comparison, terms)}</div>` : ""}
            ${item.mnemonic ? `<div style="margin-top:4px"><strong>速记口诀：</strong>${highlightText(item.mnemonic, terms)}</div>` : ""}
          `
          : `
            <div><strong>${escapeHtml(fcLabels.bankSec1)}：</strong>${highlightText(item.mechanism, terms)}</div>
            ${item.indications ? `<div style="margin-top:4px"><strong>${escapeHtml(fcLabels.bankSec2)}：</strong>${highlightText(item.indications, terms)}</div>` : ""}
            <div style="margin-top:4px"><strong>${escapeHtml(fcLabels.bankSec3)}：</strong>${highlightText(item.adverseEffects, terms)}</div>
            ${item.comparison ? `<div style="margin-top:4px"><strong>${escapeHtml(fcLabels.bankSec4)}：</strong>${highlightText(item.comparison, terms)}</div>` : ""}
          `;

        const rawTags = FEATURES.editions && typeof getKnowledgeTags === "function"
          ? getKnowledgeTags(item).slice(0, 3)
          : (item.tags || []).slice(0, 4);
        const tagChipsHtml = rawTags
          .map((t) => `<button type="button" class="tag-chip clickable" data-tag-search="${escapeHtml(t)}" title="点击搜索「${escapeHtml(t)}」"># ${escapeHtml(t)}</button>`)
          .join("");

        const starred = isStarred(item.id);
        const edInfo = isChoice && FEATURES.editions && typeof itemEditionBadgeInfo === "function"
          ? itemEditionBadgeInfo(item)
          : null;
        const typeLabel = isChoice
          ? (FEATURES.editions && typeof itemExamTypeLabel === "function" ? itemExamTypeLabel(item) : subtypeLabel(item.subtype || "single"))
          : "速记卡";

        return renderBankCardHtml({
          item,
          p,
          typeLabel,
          edInfo,
          hasFig: figs.length > 0,
          titleHtml,
          snippetHtml,
          detailHtml,
          tagChipsHtml,
          starred,
          isCustom: state.customItems.some((c) => c.id === item.id),
          terms,
          isHiddenView
        });
      })
      .join("");

    wrap.querySelectorAll(".bank-item").forEach((cardEl) => {
      const id = cardEl.dataset.id;
      const item = entries.find((e) => e.item.id === id)?.item;
      cardEl.querySelector('[data-act="star"]').addEventListener("click", () => {
        toggleStar(id);
        renderBankList();
        renderDashboard();
      });
      const toggleCardDetail = () => {
        const detail = cardEl.querySelector(".bank-item-detail");
        const tBtn = cardEl.querySelector('[data-act="toggle"]');
        if (!detail) return;
        const hidden = detail.classList.toggle("hidden");
        if (tBtn) tBtn.textContent = hidden ? "解析 ▾" : "收起";
      };
      cardEl.querySelector('[data-act="toggle"]').addEventListener("click", toggleCardDetail);
      const titleEl = cardEl.querySelector('[data-act="toggle-title"]');
      if (titleEl) titleEl.addEventListener("click", toggleCardDetail);
      const editBtn = cardEl.querySelector('[data-act="edit"]');
      if (editBtn) editBtn.addEventListener("click", () => openEditorModal(item));
      const delBtn = cardEl.querySelector('[data-act="delete"]');
      if (delBtn) delBtn.addEventListener("click", () => handleV2HideOrDeleteItem(id, item));
      const restoreBtn = cardEl.querySelector('[data-act="restore"]');
      if (restoreBtn) restoreBtn.addEventListener("click", () => restoreSingleHiddenItem(id));
      cardEl.querySelectorAll("[data-tag-search]").forEach((tagBtn) => {
        tagBtn.addEventListener("click", () => {
          const searchInput = document.getElementById("bankSearch");
          searchInput.value = tagBtn.dataset.tagSearch;
          renderBankList();
          searchInput.focus();
        });
      });
    });

    if (isHiddenView) mountHiddenTopBar(wrap, entries);
    appendV2BankFooter(wrap, _v2ShownEntries.length, _v2TotalEntries);
  }

  // ==================== 弹窗：新增与编辑（统一兼容双模式与纯选择题） ====================
  function syncModalKindFields() {
    const kindEl = document.getElementById("formKind");
    if (!kindEl) return;
    const kind = kindEl.value;
    const chFields = document.getElementById("choiceFields");
    const fcFields = document.getElementById("flashcardFields");
    if (chFields) chFields.classList.toggle("hidden", kind !== "choice");
    if (fcFields) fcFields.classList.toggle("hidden", kind !== "flashcard");
  }

  function openEditorModal(item = null) {
    populateChapterSelects();
    document.getElementById("itemForm").reset();
    document.getElementById("editItemId").value = item ? item.id : "";
    const kindEl = document.getElementById("formKind");
    document.getElementById("modalTitle").textContent = item
      ? (kindEl ? "编辑错题 / 速记卡" : "编辑选择题")
      : "录入新错题";

    document.querySelectorAll('#optionEditorList input[type="checkbox"]').forEach((c) => (c.checked = false));
    document.querySelectorAll('#optionEditorList input[type="text"]').forEach((i) => (i.value = ""));

    if (item) {
      if (kindEl) kindEl.value = item.kind || "choice";
      document.getElementById("formChapter").value = item.chapter || (BASE_BANK.chapters && BASE_BANK.chapters[0]) || "";
      document.getElementById("formTags").value = (item.tags || []).join(" ");
      if (!kindEl || item.kind === "choice") {
        document.getElementById("formSubtype").value = item.subtype || "single";
        document.getElementById("formStem").value = item.stem || "";
        document.getElementById("formAnalysis").value = item.analysis || "";
        document.getElementById("formComparison").value = item.comparison || "";
        document.getElementById("formMnemonic").value = item.mnemonic || "";
        const ansSet = new Set(item.answer || []);
        (item.options || []).forEach((o) => {
          const input = document.querySelector(`#optionEditorList input[data-opt="${o.key}"]`);
          const check = document.querySelector(`#optionEditorList input[type="checkbox"][value="${o.key}"]`);
          if (input) input.value = o.text || "";
          if (check) check.checked = ansSet.has(o.key);
        });
      } else {
        document.getElementById("formDrugName").value = item.drugName || "";
        document.getElementById("formCategory").value = item.category || "";
        document.getElementById("formMechanism").value = item.mechanism || "";
        document.getElementById("formIndications").value = item.indications || "";
        document.getElementById("formAdverse").value = item.adverseEffects || "";
        document.getElementById("formReversePrompt").value = item.reversePrompt || "";
        document.getElementById("formFcComparison").value = item.comparison || "";
      }
    }

    syncModalKindFields();
    document.getElementById("editorModal").classList.remove("hidden");
  }

  function closeEditorModal() {
    document.getElementById("editorModal").classList.add("hidden");
  }

  function handleSaveItem(e) {
    e.preventDefault();
    const editId = document.getElementById("editItemId").value.trim();
    const kindEl = document.getElementById("formKind");
    const kind = kindEl ? kindEl.value : "choice";
    const chapter = document.getElementById("formChapter").value.trim();
    if (!chapter) return showToast("请填写或选择题目所属章节");
    const tags = document.getElementById("formTags").value
      .split(/[\s,，、;；]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const existing = editId ? getAllItems(true).find((it) => it.id === editId) : null;
    const nowDate = new Date().toISOString().slice(0, 10);
    let newItem = null;

    if (kind === "choice") {
      const stem = document.getElementById("formStem").value.trim();
      const analysis = document.getElementById("formAnalysis").value.trim();
      const options = [];
      const answer = [];

      ["A", "B", "C", "D", "E"].forEach((k) => {
        const inp = document.querySelector(`#optionEditorList input[data-opt="${k}"]`);
        const chk = document.querySelector(`#optionEditorList input[type="checkbox"][value="${k}"]`);
        const text = inp ? inp.value.trim() : "";
        const checked = Boolean(chk && chk.checked);
        if (text) {
          options.push({ key: k, text });
          if (checked) answer.push(k);
        }
      });

      if (!stem) return showToast("请填写题干内容");
      if (options.length < 2) return showToast("至少填写 2 个有效选项");
      if (answer.length === 0) return showToast("请勾选至少 1 个正确答案");

      let subtype = document.getElementById("formSubtype").value;
      if (answer.length > 1 && subtype === "single") subtype = "multiple";

      newItem = {
        ...(existing && existing.figure ? { figure: existing.figure, figureCaption: existing.figureCaption || "" } : {}),
        ...(existing && existing.figures ? { figures: existing.figures } : {}),
        ...(existing && existing.caution ? { caution: existing.caution } : {}),
        ...(existing && existing.editionConflict ? { editionConflict: existing.editionConflict } : {}),
        ...(existing && Array.isArray(existing.editions) ? { editions: existing.editions } : {}),
        ...(existing && existing.source ? { source: existing.source } : {}),
        id: editId || `q-user-${Date.now()}`,
        kind: "choice",
        subtype,
        chapter,
        tags,
        stem,
        options,
        answer,
        analysis: analysis || "暂无解析",
        comparison: document.getElementById("formComparison").value.trim(),
        mnemonic: document.getElementById("formMnemonic").value.trim(),
        isSample: false,
        createdAt: (existing && existing.createdAt) || nowDate
      };
    } else {
      const drugName = document.getElementById("formDrugName").value.trim();
      const category = document.getElementById("formCategory").value.trim();
      const mechanism = document.getElementById("formMechanism").value.trim();
      const adverseEffects = document.getElementById("formAdverse").value.trim();

      if (!drugName || !mechanism) return showToast("请至少填写名称与核心机制");

      newItem = {
        id: editId || `f-user-${Date.now()}`,
        kind: "flashcard",
        chapter,
        tags,
        drugName,
        category: category || chapter,
        mechanism,
        indications: document.getElementById("formIndications").value.trim(),
        adverseEffects: adverseEffects || "—",
        reversePrompt: document.getElementById("formReversePrompt").value.trim(),
        comparison: document.getElementById("formFcComparison").value.trim(),
        isSample: false,
        createdAt: (existing && existing.createdAt) || nowDate
      };
    }

    state.deletedIds = state.deletedIds.filter((id) => id !== newItem.id);
    const idx = state.customItems.findIndex((i) => i.id === newItem.id);
    if (idx >= 0) state.customItems[idx] = newItem;
    else state.customItems.unshift(newItem);

    saveState();
    closeEditorModal();
    populateChapterSelects();
    renderDashboard();
    if (currentView === "bank") renderBankList();
    if (currentView === "quiz") updateQuizMatchPreview();
    if (currentView === "flashcards" && typeof initFlashcardDeck === "function") initFlashcardDeck();
    showToast(editId ? "已更新题目" : "新错题已入库！");
  }

// ==================== 模块 09：云同步、微信压缩进度口令搬家、买家免口令同步与备份导出 ====================

// ==================== 云同步 v2.2 增强（大小写自动兼容 + 新空间确认 + 全七科共享） ====================
  function normalizeCloudKey(raw) {
    return String(raw || "").replace(/\s+/g, "").toLowerCase();
  }

  function computeCloudSpaceBadge(normKey) {
    const s = String(normKey || "");
    let h = 2166136261;
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0).toString(36).toUpperCase().padStart(4, "0")).slice(-4);
  }

  function readSharedCloudConfig() {
    try {
      const raw = localStorage.getItem(SHARED_CLOUD_KEY_STORAGE);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (obj && obj.key) return obj;
    } catch (_) {}
    return null;
  }

  function writeSharedCloudConfig(normKey, auto) {
    try {
      if (!normKey) {
        localStorage.removeItem(SHARED_CLOUD_KEY_STORAGE);
        return;
      }
      localStorage.setItem(
        SHARED_CLOUD_KEY_STORAGE,
        JSON.stringify({
          key: normKey,
          auto: Boolean(auto),
          badge: computeCloudSpaceBadge(normKey),
          updatedAt: Date.now()
        })
      );
    } catch (_) {}
  }

  function recordSharedCloudMeta(normKey, progCount, favCount, ts) {
    try {
      const raw = localStorage.getItem(SHARED_CLOUD_META_STORAGE);
      const meta = raw ? JSON.parse(raw) : { subjects: {} };
      if (!meta.subjects || typeof meta.subjects !== "object") meta.subjects = {};
      meta.badge = computeCloudSpaceBadge(normKey);
      meta.updatedAt = ts || Date.now();
      meta.subjects[V2_SUBJECT_ID] = {
        count: progCount,
        favCount,
        lastSyncAt: ts || Date.now()
      };
      localStorage.setItem(SHARED_CLOUD_META_STORAGE, JSON.stringify(meta));
    } catch (_) {}
  }

  async function probeCloudSpace(nsKey) {
    if (!CLOUD_SYNC_ENDPOINT) return { ok: false, found: false };
    try {
      const url = CLOUD_SYNC_ENDPOINT + "?key=" + encodeURIComponent(nsKey);
      const resp = await fetch(url, { method: "GET", cache: "no-store" });
      const res = await resp.json();
      if (!resp.ok || !res.ok) return { ok: false, found: false, error: (res && res.error) || ("HTTP " + resp.status) };
      if (!res.found || !res.data) return { ok: true, found: false, count: 0, updatedAt: 0, data: null };
      const cnt = res.data.progress ? Object.keys(res.data.progress).length : 0;
      return { ok: true, found: true, count: cnt, updatedAt: Number(res.data.updatedAt || 0), data: res.data };
    } catch (err) {
      return { ok: false, found: false, error: (err && err.message) || "网络异常" };
    }
  }

  function hydrateSharedCloudKeyOnBoot() {
    if (!CLOUD_SYNC_ENDPOINT) return;
    if (!window.__KAING_IS_OWNER && window.__KAING_BUYER_SYNC_KEY) return;
    // 规范化本科历史残留口令（含前后空格或大写）
    if (state.cloudSync && state.cloudSync.key) {
      const norm = normalizeCloudKey(state.cloudSync.key);
      if (norm && norm !== state.cloudSync.key) {
        state.cloudSync.key = norm;
        saveState({ skipCloud: true });
      }
      if (!readSharedCloudConfig() && norm) {
        writeSharedCloudConfig(norm, state.cloudSync.auto !== false);
      }
      return;
    }
    // 跨 7 科共享：任意一科已开启云同步，切换其他科自动衔接同口令（命名空间自动隔离）
    const shared = readSharedCloudConfig();
    if (shared && shared.key) {
      const norm = normalizeCloudKey(shared.key);
      if (norm.length >= 4) {
        state.cloudSync = {
          key: norm,
          auto: shared.auto !== false,
          lastSyncAt: null
        };
        saveState({ skipCloud: true });
        syncV2DemoLabels();
    hydrateSharedCloudKeyOnBoot();
    updateCloudIndicator();
    if (typeof window.__KAING_FINISH_HYDRATING === "function") window.__KAING_FINISH_HYDRATING();
      }
    }
  }

  function hideCloudInlineConfirms() {
    const newBox = document.getElementById("cloudNewSpaceConfirm");
    const discBox = document.getElementById("cloudDisconnectConfirm");
    if (newBox) newBox.classList.add("hidden");
    if (discBox) discBox.classList.add("hidden");
    _v2PendingNewCloudKey = null;
  }

  async function handleV2CloudSaveClick() {
    if (typeof isBuyerCloudModeV29 === "function" && isBuyerCloudModeV29()) { return syncV29BuyerCloudNow(); }
    if (!CLOUD_SYNC_ENDPOINT) {
      showToast("当前版本请使用「离线同步码」或总门户纯进度备份迁移学习进度");
      return;
    }
    hideCloudInlineConfirms();
    const input = document.getElementById("cloudPassphraseInput");
    const autoToggle = document.getElementById("cloudAutoSyncToggle");
    const rawVal = String(input.value || "").trim();
    const normKey = normalizeCloudKey(rawVal);
    const auto = Boolean(autoToggle && autoToggle.checked);

    if (normKey.length < 4 || normKey.length > 50) {
      showToast("请输入 4~50 位的专属同步口令（自动忽略空格，不区分大小写）");
      return;
    }

    const badge = computeCloudSpaceBadge(normKey);
    const box = document.getElementById("cloudSyncStatusBox");
    const btn = document.getElementById("btnCloudSyncNow");
    if (btn) { btn.disabled = true; btn.textContent = "正在探测云端空间..."; }
    if (box) { box.classList.remove("ok", "err"); box.textContent = "正在校验云端空间（校验码 #" + badge + "）..."; }

    try {
      const probe = await probeCloudSpace(V2_CLOUD_NS + normKey);
      if (!probe.ok) {
        if (box) { box.classList.add("err"); box.textContent = "连接云端失败：" + (probe.error || "请检查网络"); }
        showToast("无法连接云同步服务，请稍后重试");
        return;
      }

      if (probe.found) {
        const prevLocal = Object.keys(state.progress || {}).length;
        state.cloudSync = { ...(state.cloudSync || {}), key: normKey, auto };
        writeSharedCloudConfig(normKey, auto);
        saveState({ skipCloud: true });
        input.value = normKey;
        const ok = await syncWithCloud({ silent: true, passphraseOverride: normKey });
        if (ok) {
          const afterCount = Object.keys(state.progress || {}).length;
          recordSharedCloudMeta(normKey, afterCount, getStarredCount(), Date.now());
          showToast("同步成功（空间 #" + badge + "）：云端 " + probe.count + " 条 + 本地 " + prevLocal + " 条 → 合并 " + afterCount + " 条");
          closeCloudSyncModal();
        }
        return;
      }

      // 规范小写空间为空时：若原输入含大写，自动探测一次旧大写空间以实现零丢失无缝迁移！
      if (rawVal !== normKey) {
        const legacyProbe = await probeCloudSpace(V2_CLOUD_NS + rawVal);
        if (legacyProbe.ok && legacyProbe.found && legacyProbe.data) {
          const { pureItems, favMap } = extractFavoritesFromCustomItems(legacyProbe.data.customItems);
          if (legacyProbe.data.progress && typeof legacyProbe.data.progress === "object") {
            Object.entries(legacyProbe.data.progress).forEach(([id, inc]) => {
              const cur = state.progress[id];
              if (!cur || (inc.lastTestedAt || 0) >= (cur.lastTestedAt || 0)) {
                state.progress[id] = { ...cur, ...inc };
              }
            });
          }
          state.favorites = mergeFavoritesMap(state.favorites, favMap);
          pureItems.forEach((it) => {
            const i = state.customItems.findIndex((x) => x.id === it.id);
            if (i >= 0) state.customItems[i] = it;
            else state.customItems.push(it);
          });
          state.deletedIds = Array.from(new Set([...(state.deletedIds || []), ...(legacyProbe.data.deletedIds || [])]));
          state.cloudSync = { ...(state.cloudSync || {}), key: normKey, auto };
          writeSharedCloudConfig(normKey, auto);
          saveState({ skipCloud: true });
          input.value = normKey;
          const ok = await syncWithCloud({ silent: true, passphraseOverride: normKey });
          if (ok) {
            const afterCount = Object.keys(state.progress || {}).length;
            recordSharedCloudMeta(normKey, afterCount, getStarredCount(), Date.now());
            showToast("已自动从旧大小写空间迁移 " + legacyProbe.count + " 条记录至统一空间 #" + badge + "！");
            closeCloudSyncModal();
          }
          return;
        }
      }

      // 云端确实无记录 -> 站内二次确认，绝不静默误建空空间
      _v2PendingNewCloudKey = normKey;
      _v2PendingCloudAuto = auto;
      const newBox = document.getElementById("cloudNewSpaceConfirm");
      const newText = document.getElementById("cloudNewSpaceText");
      if (newText) {
        newText.innerHTML =
          "未在云端找到该口令（空间校验码 <strong>#" + badge + "</strong>）的历史进度。若你要启用全新的同步空间请点确认；如可能输错口令，请点返回核对。";
      }
      if (newBox) newBox.classList.remove("hidden");
      if (box) {
        box.textContent = "待确认：云端未找到空间 #" + badge + " 的已有记录，请选择创建或返回核对。";
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "保存并立即双向同步"; }
    }
  }

  async function confirmCreateNewCloudSpaceV2() {
    if (!_v2PendingNewCloudKey) return;
    const normKey = _v2PendingNewCloudKey;
    const auto = _v2PendingCloudAuto;
    const badge = computeCloudSpaceBadge(normKey);
    hideCloudInlineConfirms();
    const input = document.getElementById("cloudPassphraseInput");
    if (input) input.value = normKey;
    state.cloudSync = { ...(state.cloudSync || {}), key: normKey, auto };
    writeSharedCloudConfig(normKey, auto);
    saveState({ skipCloud: true });
    const ok = await syncWithCloud({ silent: true, passphraseOverride: normKey });
    if (ok) {
      const afterCount = Object.keys(state.progress || {}).length;
      recordSharedCloudMeta(normKey, afterCount, getStarredCount(), Date.now());
      showToast("已创建新同步空间 #" + badge + "（全七科共用），当前已上传 " + afterCount + " 条进度");
      closeCloudSyncModal();
    }
  }

  function disconnectCloudV2(disconnectAll) {
    hideCloudInlineConfirms();
    state.cloudSync = { key: "", auto: true, lastSyncAt: null };
    saveState({ skipCloud: true });
    if (disconnectAll) {
      writeSharedCloudConfig("", false);
      try { localStorage.removeItem(SHARED_CLOUD_META_STORAGE); } catch (_) {}
    }
    const input = document.getElementById("cloudPassphraseInput");
    if (input) input.value = "";
    updateCloudIndicator();
    showToast(disconnectAll ? "已断开本机全七科云同步（本地与云端记录均保留）" : "已断开本科云同步（本地与云端记录均保留）");
  }

// ==================== 专属口令云同步（手机 <-> 电脑） ====================
  let cloudSyncTimer = null;
  let isCloudSyncing = false;

  function formatTimeHHMM(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function updateCloudIndicator(mode = "idle", detailMsg = "") {
    if (typeof isBuyerCloudModeV29 === "function" && isBuyerCloudModeV29()) { updateV29BuyerCloudIndicator(mode, detailMsg); return; }
    const btn = document.getElementById("btnOpenCloudSync");
    const txt = document.getElementById("cloudBtnText");
    const box = document.getElementById("cloudSyncStatusBox");
    const discBtn = document.getElementById("btnDisconnectCloud");
    const hasKey = Boolean(state.cloudSync && state.cloudSync.key);

    if (btn && txt) {
      btn.classList.remove("is-synced", "is-syncing", "is-error");
      if (!hasKey) {
        txt.textContent = "云同步";
      } else if (mode === "syncing") {
        btn.classList.add("is-syncing");
        txt.textContent = "同步中";
      } else if (mode === "error") {
        btn.classList.add("is-error");
        txt.textContent = "同步异常";
      } else {
        btn.classList.add("is-synced");
        txt.textContent = "已同步";
      }
    }

    if (discBtn) discBtn.classList.toggle("hidden", !hasKey);

    if (box) {
      box.classList.remove("ok", "err");
      if (!hasKey) {
        box.textContent = "当前状态：未开启云同步（纯本地存储，与其他人完全独立）";
      } else if (mode === "syncing") {
        box.textContent = "正在连接云端并智能合并进度...";
      } else if (mode === "error") {
        box.classList.add("err");
        box.textContent = detailMsg || "同步失败：请检查网络连接后重试（你的本地进度仍完整保留）";
      } else {
        box.classList.add("ok");
        const count = Object.keys(state.progress || {}).length;
        const favCount = getStarredCount();
        const t = state.cloudSync.lastSyncAt ? ` · 上次同步 ${formatTimeHHMM(state.cloudSync.lastSyncAt)}` : "";
        const _spBadge = computeCloudSpaceBadge(normalizeCloudKey(state.cloudSync.key));
        box.textContent = detailMsg || `云同步已开启（空间 #${_spBadge} · ${state.cloudSync.auto ? "全七科自动同步" : "手动模式"}）· 已跟踪 ${count} 条进度 · 收藏 ${favCount} 题${t}`;
      }
    }
  }

  function scheduleAutoCloudSync() {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      syncWithCloud({ silent: true });
    }, 1500);
  }

  function extractFavoritesFromCustomItems(items) {
    const pureItems = [];
    let favMap = {};
    (Array.isArray(items) ? items : []).forEach((it) => {
      if (!it || !it.id) return;
      if (it.id === FAVORITES_META_ID) {
        favMap = mergeFavoritesMap(favMap, it.map || it.favorites || {});
      } else if (String(it.id).startsWith(FAVORITE_ITEM_PREFIX)) {
        const qid = String(it.id).slice(FAVORITE_ITEM_PREFIX.length);
        if (qid) {
          favMap = mergeFavoritesMap(favMap, { [qid]: { v: Boolean(it.v), t: Number(it.t || 0) } });
        }
      } else if (it.kind && it.kind !== "meta") {
        pureItems.push(it);
      }
    });
    return { pureItems, favMap };
  }

  function buildFavoriteMetaItems(favMap) {
    const out = [];
    Object.entries(normalizeFavoritesMap(favMap)).forEach(([qid, entry]) => {
      if (!qid || !entry) return;
      out.push({ id: FAVORITE_ITEM_PREFIX + qid, kind: "meta", v: Boolean(entry.v), t: Number(entry.t || 0) });
    });
    return out;
  }

  async function syncWithCloud({ silent = false, passphraseOverride = null } = {}) {
    if (!CLOUD_SYNC_ENDPOINT) {
      if (!silent) showToast("当前版本请使用「进度口令」跨设备迁移学习进度");
      return false;
    }
    const key = normalizeCloudKey(passphraseOverride !== null ? passphraseOverride : (state.cloudSync && state.cloudSync.key) || "");
    if (!key) return false;
    if (key.length < 4 || key.length > 50) {
      if (!silent) showToast("同步口令长度需为 4~50 个字符");
      return false;
    }
    if (isCloudSyncing) return false;

    isCloudSyncing = true;
    updateCloudIndicator("syncing");

    try {
      const scopedKey = CLOUD_SYNC_NAMESPACE + key;
      const pureLocalCustom = (state.customItems || []).filter(
        (it) => it && it.id !== FAVORITES_META_ID && !String(it.id || "").startsWith(FAVORITE_ITEM_PREFIX) && it.kind !== "meta"
      );
      const customWithMeta = [...pureLocalCustom, ...buildFavoriteMetaItems(state.favorites)];

      const resp = await fetch(CLOUD_SYNC_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: scopedKey,
          payload: {
            progress: state.progress || {},
            customItems: customWithMeta,
            deletedIds: state.deletedIds || [],
            updatedAt: Date.now()
          }
        })
      });

      const res = await resp.json();
      if (!resp.ok || !res.ok || !res.data) {
        throw new Error((res && res.error) || `HTTP ${resp.status}`);
      }

      const { pureItems, favMap } = extractFavoritesFromCustomItems(res.data.customItems);
      state.progress = res.data.progress || {};
      state.favorites = mergeFavoritesMap(state.favorites, favMap);
      state.customItems = pureItems;
      state.deletedIds = Array.isArray(res.data.deletedIds) ? res.data.deletedIds : [];
      state.cloudSync = {
        key,
        auto: state.cloudSync ? Boolean(state.cloudSync.auto) : true,
        lastSyncAt: Date.now()
      };
      saveState({ skipCloud: true });
      writeSharedCloudConfig(key, state.cloudSync.auto);
      recordSharedCloudMeta(key, Object.keys(state.progress || {}).length, getStarredCount(), state.cloudSync.lastSyncAt);

      populateChapterSelects();
      renderDashboard();
      if (currentView === "bank") renderBankList();
      if (currentView === "quiz") {
        updateQuizMatchPreview();
        if (quizSession && !document.getElementById("quizArena").classList.contains("hidden")) {
          renderCurrentQuestion();
        }
      }

      updateCloudIndicator("synced");
      if (!silent) {
        showToast(`云端双向同步成功！进度 ${Object.keys(state.progress).length} 条 · 收藏 ${getStarredCount()} 题`);
      }
      return true;
    } catch (err) {
      console.error("[cloudSync] failed:", err);
      updateCloudIndicator("error", `同步失败：${err.message || "网络异常"}（本地进度未受影响）`);
      if (!silent) showToast(`云同步失败：${err.message || "请检查网络"}`);
      return false;
    } finally {
      isCloudSyncing = false;
    }
  }

  function openCloudSyncModal() {
    if (typeof isBuyerCloudModeV29 === "function" && isBuyerCloudModeV29()) { openV29BuyerCloudModal(); return; }
    const _cm = document.getElementById("cloudSyncModal");
    if (_cm) _cm.classList.remove("is-buyer-cloud-mode");
    const _bp = document.getElementById("buyerCloudPanel");
    if (_bp) _bp.classList.add("hidden");
    const input = document.getElementById("cloudPassphraseInput");
    const autoToggle = document.getElementById("cloudAutoSyncToggle");
    input.value = (state.cloudSync && state.cloudSync.key) || "";
    input.type = "password";
    document.getElementById("btnTogglePassVis").textContent = "显示";
    autoToggle.checked = state.cloudSync ? Boolean(state.cloudSync.auto) : true;
    updateCloudIndicator();
    hideCloudInlineConfirms();
    document.getElementById("cloudSyncModal").classList.remove("hidden");
  }

  function closeCloudSyncModal() {
    document.getElementById("cloudSyncModal").classList.add("hidden");
  }

  // ==================== 跨端进度同步码（电脑 <-> 手机） ====================
  const SYNC_PREFIX = `${PROFILE.bankVar.replace(/_BANK$/, "")}_SYNC_V1:`;
  let syncModalMode = "export"; // "export" | "import"

  function encodeUtf8Base64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  function decodeUtf8Base64(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function buildSyncCode() {
    const payload = {
      p: state.progress || {},
      f: state.favorites || {},
      c: (state.customItems || []).filter((it) => it && it.id !== FAVORITES_META_ID && it.kind !== "meta"),
      d: state.deletedIds || []
    };
    return SYNC_PREFIX + encodeUtf8Base64(JSON.stringify(payload));
  }

  function mergeSyncCode(rawText) {
    const cleaned = String(rawText || "").trim();
    if (!cleaned.startsWith(SYNC_PREFIX)) {
      throw new Error(`同步码格式不正确，需以 ${SYNC_PREFIX} 开头`);
    }
    const parsed = JSON.parse(decodeUtf8Base64(cleaned.slice(SYNC_PREFIX.length)));
    let mergedProgress = 0;

    if (parsed.p && typeof parsed.p === "object") {
      Object.entries(parsed.p).forEach(([id, incoming]) => {
        if (!incoming || typeof incoming !== "object") return;
        const cur = state.progress[id];
        if (!cur || (incoming.lastTestedAt || 0) >= (cur.lastTestedAt || 0)) {
          state.progress[id] = {
            ...cur,
            ...incoming,
            note: incoming.note || (cur && cur.note) || "",
            mistakeTags: (incoming.mistakeTags && incoming.mistakeTags.length)
              ? incoming.mistakeTags
              : ((cur && cur.mistakeTags) || [])
          };
          mergedProgress += 1;
        }
      });
    }

    if (parsed.f && typeof parsed.f === "object") {
      state.favorites = mergeFavoritesMap(state.favorites, parsed.f);
    }

    if (Array.isArray(parsed.c)) {
      parsed.c.forEach((it) => {
        if (!it || !it.id || !it.kind) return;
        const idx = state.customItems.findIndex((x) => x.id === it.id);
        if (idx >= 0) state.customItems[idx] = it;
        else state.customItems.push(it);
      });
    }

    if (Array.isArray(parsed.d)) {
      state.deletedIds = Array.from(new Set([...state.deletedIds, ...parsed.d]));
    }

    saveState();
    populateChapterSelects();
    renderDashboard();
    renderBankList();
    return mergedProgress;
  }

  function openSyncModal(mode) {
    if (typeof openV29SyncModal === "function") { openV29SyncModal(mode); return; }
    syncModalMode = mode;
    const title = document.getElementById("syncModalTitle");
    const desc = document.getElementById("syncModalDesc");
    const input = document.getElementById("syncCodeInput");
    const btn = document.getElementById("btnConfirmSyncAction");

    if (mode === "export") {
      const code = buildSyncCode();
      title.textContent = "复制进度同步码";
      desc.textContent = "把下面整段同步码发到微信（如文件传输助手），在另一台设备的「错题本 → 粘贴同步码」粘贴即可同步掌握度与错因笔记。";
      input.value = code;
      input.readOnly = true;
      btn.textContent = "一键复制同步码";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => showToast("已自动复制到剪贴板，发给另一端粘贴即可")).catch(() => {});
      }
    } else {
      title.textContent = "粘贴同步码恢复/合并进度";
      desc.textContent = `粘贴另一台设备生成的 ${SYNC_PREFIX}... 同步码，系统会按最新作答时间智能合并，不会丢掉更新的记录。`;
      input.value = "";
      input.readOnly = false;
      btn.textContent = "立即合并进度";
    }

    document.getElementById("syncModal").classList.remove("hidden");
    setTimeout(() => {
      input.focus();
      if (mode === "export") input.select();
    }, 60);
  }

  function closeSyncModal() {
    document.getElementById("syncModal").classList.add("hidden");
  }

  // ==================== 导入 / 导出 ====================
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportJsonBackup() {
    if (!window.__KAING_IS_OWNER) {
      showToast("当前版本已启用题库保护，请使用「离线同步码」迁移个人做题进度");
      return;
    }
    const payload = {
      exportedAt: new Date().toISOString(),
      version: BASE_BANK.version || "1.0.0",
      items: getAllItems(true),
      progress: state.progress,
      favorites: state.favorites,
      hideSamples: state.hideSamples
    };
    const dateTag = new Date().toISOString().slice(0, 10);
    downloadFile(`${PROFILE.name}备份_${dateTag}.json`, JSON.stringify(payload, null, 2), "application/json");
    showToast("已导出完整 JSON 备份");
  }

  function exportBankJsFile() {
    if (!window.__KAING_IS_OWNER) {
      showToast("当前版本已启用题库保护，完整题库不可直接导出");
      return;
    }
    const bankObj = {
      version: BASE_BANK.version || "1.0.0",
      updatedAt: new Date().toISOString().slice(0, 10),
      chapters: BASE_BANK.chapters,
      mistakeTags: BASE_BANK.mistakeTags,
      items: getAllItems(true),
      ...(Array.isArray(BASE_BANK.contrastCards) ? { contrastCards: BASE_BANK.contrastCards } : {})
    };
    const jsText = `window.${PROFILE.bankVar} = ${JSON.stringify(bankObj, null, 2)};\n`;
    downloadFile("bank.js", jsText, "application/javascript");
    showToast("已导出 bank.js，可直接替换 data/bank.js 持久化题库");
  }

  function handleImportJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        const importedItems = Array.isArray(parsed) ? parsed : parsed.items;
        let added = 0;

        if (Array.isArray(importedItems)) {
          importedItems.forEach((it) => {
            if (!it || !it.id || !it.kind) return;
            state.deletedIds = state.deletedIds.filter((id) => id !== it.id);
            const idx = state.customItems.findIndex((c) => c.id === it.id);
            if (idx >= 0) state.customItems[idx] = it;
            else state.customItems.push(it);
            added += 1;
          });
        }

        if (parsed.progress && typeof parsed.progress === "object") {
          state.progress = { ...state.progress, ...parsed.progress };
        }
        if (parsed.favorites && typeof parsed.favorites === "object") {
          state.favorites = mergeFavoritesMap(state.favorites, parsed.favorites);
        }

        saveState();
        populateChapterSelects();
        renderDashboard();
        renderBankList();
        showToast(`导入成功，共合并 ${added} 条题目与进度`);
      } catch (err) {
        showToast("JSON 解析失败，请确认文件格式正确");
        console.error(err);
      }
    };
    reader.readAsText(file, "utf-8");
  }

// ==================== v2.9 微信压缩进度口令 + 付费买家免口令节流云同步 ====================
  const V29_STATUS_LIST = ["untested", "weak", "learning", "mastered"];
  const V29_BUYER_AUTO_KEY = "kaing_buyer_cloud_auto_v1";
  const V29_BUYER_META_KEY = "kaing_buyer_cloud_meta_v1";
  const V29_SUB_NAMES = {
    pharma: "药理学",
    pathophys: "病理生理学",
    genetics: "医学遗传学",
    anatomy: "断层解剖学",
    xigai: "习概",
    preventive: "预防医学",
    healthlaw: "卫生法规"
  };

  let _v29BuyerSyncTimer = null;
  let _v29BuyerDirty = false;
  let _v29BuyerLastManualAt = 0;
  let _v29BuyerLastSyncAt = 0;
  let _v29ExportCodeCache = "";
  let _v29ExportChunks = [];
  let _v29ImportChunkBuf = { tag: "", total: 0, parts: {} };
  const V29_WX_SAFE_LIMIT = 2800;

  function crc16HexV29(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return ((h >>> 0) & 0xffff).toString(16).toUpperCase().padStart(4, "0");
  }

  function splitIntoWxChunksV29(fullCode) {
    if (!fullCode || fullCode.length <= V29_WX_SAFE_LIMIT) return [fullCode];
    const tag = crc16HexV29(fullCode);
    const bodyMax = V29_WX_SAFE_LIMIT - 22;
    const total = Math.ceil(fullCode.length / bodyMax);
    const parts = [];
    for (let i = 0; i < total; i += 1) {
      const slice = fullCode.slice(i * bodyMax, (i + 1) * bodyMax);
      parts.push(`KAING_P:${i + 1}/${total}:${tag}:${slice}`);
    }
    return parts;
  }

  function renderV29ExportChunkBar(chunks) {
    const bar = document.getElementById("syncChunkBar");
    const input = document.getElementById("syncCodeInput");
    const btn = document.getElementById("btnConfirmSyncAction");
    if (!bar) return;
    if (!Array.isArray(chunks) || chunks.length <= 1) {
      bar.classList.add("hidden");
      bar.innerHTML = "";
      if (btn) btn.textContent = "一键复制进度口令";
      return;
    }
    bar.classList.remove("hidden");
    bar.innerHTML =
      `<div class="v29-chunk-tip">记录较多，已自动拆成 <strong>${chunks.length} 段</strong>（每段 ≤ ${V29_WX_SAFE_LIMIT} 字，防止微信静默截断）。请按顺序逐段复制发给微信「文件传输助手」：</div>` +
      `<div class="v29-chunk-btns">` +
      chunks
        .map(
          (_, idx) =>
            `<button type="button" class="btn btn-outline btn-sm v29-chunk-btn" data-chunk-idx="${idx}">📋 复制第 ${idx + 1}/${chunks.length} 段</button>`
        )
        .join("") +
      `</div>`;
    if (btn) btn.textContent = "复制第 1/" + chunks.length + " 段";
    bar.querySelectorAll("[data-chunk-idx]").forEach((b) => {
      b.addEventListener("click", async () => {
        const idx = Number(b.dataset.chunkIdx);
        const part = chunks[idx];
        if (!part) return;
        if (input) input.value = part;
        const ok = await copyTextReliableV29(part, input);
        b.classList.add("is-copied");
        b.textContent = `✓ 已复制 ${idx + 1}/${chunks.length}`;
        showToast(
          ok
            ? `已复制第 ${idx + 1}/${chunks.length} 段，发给微信后继续复制下一段`
            : `请长按文本框拷贝第 ${idx + 1}/${chunks.length} 段`
        );
      });
    });
  }

  function isWeChatBrowserV29() {
    return /MicroMessenger/i.test((typeof navigator !== "undefined" && navigator.userAgent) || "");
  }

  function isBuyerCloudModeV29() {
    return Boolean(
      !window.__KAING_IS_OWNER &&
      window.__KAING_BUYER_SYNC_KEY &&
      typeof CLOUD_SYNC_ENDPOINT === "string" &&
      CLOUD_SYNC_ENDPOINT
    );
  }

  function getBuyerAutoSyncEnabledV29() {
    try {
      const v = localStorage.getItem(V29_BUYER_AUTO_KEY);
      return v === null ? true : v !== "0";
    } catch (_) {
      return true;
    }
  }

  function setBuyerAutoSyncEnabledV29(on) {
    try {
      localStorage.setItem(V29_BUYER_AUTO_KEY, on ? "1" : "0");
    } catch (_) {}
  }

  function recordBuyerCloudMetaV29(progCount, favCount, ts) {
    try {
      const raw = localStorage.getItem(V29_BUYER_META_KEY);
      const meta = raw ? JSON.parse(raw) : { subjects: {} };
      if (!meta.subjects || typeof meta.subjects !== "object") meta.subjects = {};
      const st = window.__KAING_LICENSE_STATE || {};
      meta.tail = st.tail || "";
      meta.label = st.label || "已开通云同步";
      meta.updatedAt = ts || Date.now();
      meta.subjects[V2_SUBJECT_ID] = {
        count: progCount,
        favCount,
        lastSyncAt: ts || Date.now()
      };
      localStorage.setItem(V29_BUYER_META_KEY, JSON.stringify(meta));
    } catch (_) {}
  }

  // ---------- 二进制与 gzip 编解码工具（支持现代手机/微信 + 老设备无压缩平滑降级） ----------
  function bytesToBase64UrlV29(u8) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < u8.length; i += chunk) {
      bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function base64UrlToBytesV29(b64u) {
    let s = String(b64u || "").replace(/-/g, "+").replace(/_/g, "/").replace(/[^A-Za-z0-9+/=]/g, "");
    if (!s || s.length % 4 === 1) {
      throw new Error("进度口令不完整（可能被微信超长消息自动截断或未全选复制），请回到原设备重新复制发送");
    }
    while (s.length % 4) s += "=";
    let bin;
    try {
      bin = atob(s);
    } catch (_) {
      throw new Error("进度口令不完整或格式受损（可能被微信截断），请回到原设备重新完整复制");
    }
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function gzipTextToB64UrlV29(text) {
    const raw = new TextEncoder().encode(text);
    if (typeof CompressionStream === "function" && typeof Response === "function") {
      try {
        const stream = new Response(raw).body.pipeThrough(new CompressionStream("gzip"));
        const buf = await new Response(stream).arrayBuffer();
        return { compressed: true, data: bytesToBase64UrlV29(new Uint8Array(buf)) };
      } catch (_) {}
    }
    return { compressed: false, data: bytesToBase64UrlV29(raw) };
  }

  async function gunzipB64UrlToTextV29(b64u, compressed) {
    const bytes = base64UrlToBytesV29(b64u);
    if (!compressed) return new TextDecoder().decode(bytes);
    if (typeof DecompressionStream !== "function" || typeof Response !== "function") {
      throw new Error("当前浏览器版本较旧暂不支持解压，请升级微信或换用手机默认浏览器导入");
    }
    const stream = new Response(bytes).body.pipeThrough(new DecompressionStream("gzip"));
    const buf = await new Response(stream).arrayBuffer();
    return new TextDecoder().decode(new Uint8Array(buf));
  }

  // ---------- V3 柱状+时间差分极简打包与还原（较 V2 再瘦身 ~76%，严守 0 题库明文、0 激活码） ----------
  function packCompactSubjectV29() {
    const entries = [];
    Object.entries(state.progress || {}).forEach(([qid, rec]) => {
      if (!rec || typeof rec !== "object") return;
      const stIdx = Math.max(0, V29_STATUS_LIST.indexOf(rec.status || "untested"));
      const streak = Math.max(0, Number(rec.streak || 0) || 0);
      const cc = Math.max(0, Number(rec.correctCount || 0) || 0);
      const wc = Math.max(0, Number(rec.wrongCount || 0) || 0);
      const lastMin = rec.lastTestedAt ? Math.round(Number(rec.lastTestedAt) / 60000) : 0;
      const nextHrs =
        rec.lastTestedAt && rec.nextReviewAt
          ? Math.max(0, Math.round((Number(rec.nextReviewAt) - Number(rec.lastTestedAt)) / 3600000))
          : 0;
      const tags = Array.isArray(rec.mistakeTags) ? rec.mistakeTags.filter(Boolean) : [];
      const note = rec.note ? String(rec.note).trim() : "";
      entries.push({ id: qid, st: stIdx, sk: streak, cc, wc, lm: lastMin, nh: nextHrs, tg: tags, nt: note });
    });
    // 按作答时间排序：相邻题时间差变为极小整数，gzip 压缩率直降 ~76%
    entries.sort((a, b) => a.lm - b.lm);

    const baseMin = entries.length > 0 ? entries[0].lm : Math.floor(Date.now() / 60000);
    const dm = [];
    const tgMap = {};
    const ntMap = {};
    entries.forEach((e, idx) => {
      dm.push(idx === 0 ? 0 : e.lm - entries[idx - 1].lm);
      if (e.tg.length > 0) tgMap[idx] = e.tg;
      if (e.nt) ntMap[idx] = e.nt;
    });

    const fOut = [];
    Object.entries(normalizeFavoritesMap(state.favorites)).forEach(([qid, entry]) => {
      if (!qid || !entry) return;
      if (entry.v || entry.t) {
        fOut.push([qid, entry.v ? 1 : 0, entry.t ? Math.round(Number(entry.t) / 60000) : 0]);
      }
    });

    const dyOut = {};
    Object.entries(state.daily || {}).forEach(([day, val]) => {
      if (!val || typeof val !== "object") return;
      const t = Number(val.total) || 0;
      const c = Number(val.correct) || 0;
      if (t > 0 || c > 0) dyOut[day] = [t, c];
    });

    const pureCustom = (state.customItems || []).filter(
      (it) => it && it.id !== FAVORITES_META_ID && !String(it.id || "").startsWith(FAVORITE_ITEM_PREFIX) && it.kind !== "meta"
    );

    const payload = {
      v: 3,
      s: V2_SUBJECT_ID,
      bm: baseMin,
      i: entries.map((e) => e.id).join("\n"),
      st: entries.map((e) => e.st).join(""),
      sk: entries.map((e) => Math.min(35, e.sk).toString(36)).join(""),
      cc: entries.map((e) => e.cc.toString(36)).join(","),
      wc: entries.map((e) => e.wc.toString(36)).join(","),
      dm: dm.join(","),
      nh: entries.map((e) => e.nh.toString(36)).join(",")
    };
    if (Object.keys(tgMap).length > 0) payload.tg = tgMap;
    if (Object.keys(ntMap).length > 0) payload.nt = ntMap;
    if (fOut.length > 0) payload.f = fOut;
    if (Array.isArray(state.deletedIds) && state.deletedIds.length > 0) payload.d = state.deletedIds;
    if (Object.keys(dyOut).length > 0) payload.dy = dyOut;
    if (pureCustom.length > 0) payload.c = pureCustom;
    return { payload, recordCount: entries.length, favCount: fOut.filter((x) => x[1]).length };
  }

  function unpackV3SubjectDataV29(subData) {
    const out = {};
    if (!subData || typeof subData.i !== "string" || !subData.i) return out;
    const ids = subData.i.split("\n");
    const stStr = String(subData.st || "");
    const skStr = String(subData.sk || "");
    const ccArr = String(subData.cc || "").split(",");
    const wcArr = String(subData.wc || "").split(",");
    const dmArr = String(subData.dm || "").split(",");
    const nhArr = String(subData.nh || "").split(",");
    const tgMap = subData.tg || {};
    const ntMap = subData.nt || {};
    let curMin = Number(subData.bm || 0);

    ids.forEach((qid, idx) => {
      if (!qid) return;
      const dVal = Number(dmArr[idx] || 0);
      curMin = idx === 0 ? curMin + dVal : curMin + dVal;
      const lastTs = curMin > 0 ? curMin * 60000 : null;
      const nh = parseInt(nhArr[idx] || "0", 36) || 0;
      const nextTs = lastTs && nh > 0 ? lastTs + nh * 3600000 : null;
      out[qid] = {
        status: V29_STATUS_LIST[Number(stStr[idx]) || 0] || "untested",
        streak: parseInt(skStr[idx] || "0", 36) || 0,
        correctCount: parseInt(ccArr[idx] || "0", 36) || 0,
        wrongCount: parseInt(wcArr[idx] || "0", 36) || 0,
        lastTestedAt: lastTs,
        nextReviewAt: nextTs,
        mistakeTags: Array.isArray(tgMap[idx]) ? tgMap[idx] : [],
        note: typeof ntMap[idx] === "string" ? ntMap[idx] : ""
      };
    });
    return out;
  }

  function unpackCompactProgressMapV29(subData) {
    if (subData && typeof subData.i === "string") {
      return unpackV3SubjectDataV29(subData);
    }
    const pMap = subData && (subData.p || subData.progress);
    const out = {};
    if (!pMap || typeof pMap !== "object") return out;
    Object.entries(pMap).forEach(([qid, raw]) => {
      if (Array.isArray(raw)) {
        const lastSec = Number(raw[4] || 0);
        const nextSec = Number(raw[5] || 0);
        out[qid] = {
          status: V29_STATUS_LIST[Number(raw[0]) || 0] || "untested",
          streak: Number(raw[1] || 0) || 0,
          correctCount: Number(raw[2] || 0) || 0,
          wrongCount: Number(raw[3] || 0) || 0,
          lastTestedAt: lastSec ? lastSec * 1000 : null,
          nextReviewAt: nextSec ? nextSec * 1000 : null,
          mistakeTags: Array.isArray(raw[6]) ? raw[6] : [],
          note: typeof raw[7] === "string" ? raw[7] : ""
        };
      } else if (raw && typeof raw === "object") {
        out[qid] = raw;
      }
    });
    return out;
  }

  function unpackCompactFavoritesV29(fRaw, isV3 = false) {
    const out = {};
    if (Array.isArray(fRaw)) {
      const mul = isV3 ? 60000 : 1000;
      fRaw.forEach((row) => {
        if (!Array.isArray(row) || !row[0]) return;
        out[row[0]] = { v: Boolean(row[1]), t: Number(row[2] || 0) * mul };
      });
    } else if (fRaw && typeof fRaw === "object") {
      return normalizeFavoritesMap(fRaw);
    }
    return out;
  }

  function unpackCompactDailyV29(dyRaw) {
    const out = {};
    if (!dyRaw || typeof dyRaw !== "object") return out;
    Object.entries(dyRaw).forEach(([day, val]) => {
      if (Array.isArray(val)) {
        out[day] = { total: Number(val[0]) || 0, correct: Number(val[1]) || 0 };
      } else if (val && typeof val === "object") {
        out[day] = { total: Number(val.total) || 0, correct: Number(val.correct) || 0 };
      }
    });
    return out;
  }

  function mergeSubjectPayloadV29(subData) {
    let mergedProgress = 0;
    const isV3 = Boolean(subData && (subData.v === 3 || typeof subData.i === "string"));
    const incProg = unpackCompactProgressMapV29(subData);
    Object.entries(incProg).forEach(([id, incoming]) => {
      if (!incoming || typeof incoming !== "object") return;
      const cur = state.progress[id];
      if (!cur || (Number(incoming.lastTestedAt || 0) >= Number(cur.lastTestedAt || 0))) {
        state.progress[id] = {
          ...cur,
          ...incoming,
          note: (incoming.note && String(incoming.note).trim()) ? incoming.note : ((cur && cur.note) || ""),
          mistakeTags: (Array.isArray(incoming.mistakeTags) && incoming.mistakeTags.length)
            ? incoming.mistakeTags
            : ((cur && cur.mistakeTags) || [])
        };
        mergedProgress += 1;
      }
    });

    const incFav = unpackCompactFavoritesV29(subData.f || subData.favorites, isV3);
    if (Object.keys(incFav).length > 0) {
      state.favorites = mergeFavoritesMap(state.favorites, incFav);
    }

    if (Array.isArray(subData.c)) {
      subData.c.forEach((it) => {
        if (!it || !it.id || !it.kind) return;
        const idx = state.customItems.findIndex((x) => x.id === it.id);
        if (idx >= 0) state.customItems[idx] = it;
        else state.customItems.push(it);
      });
    }

    if (Array.isArray(subData.d || subData.deletedIds)) {
      state.deletedIds = Array.from(new Set([...(state.deletedIds || []), ...(subData.d || subData.deletedIds)]));
    }

    const incDaily = unpackCompactDailyV29(subData.dy || subData.daily);
    if (Object.keys(incDaily).length > 0) {
      if (!state.daily || typeof state.daily !== "object") state.daily = {};
      Object.entries(incDaily).forEach(([day, val]) => {
        const prev = state.daily[day] || { total: 0, correct: 0 };
        state.daily[day] = {
          total: Math.max(Number(prev.total) || 0, Number(val.total) || 0),
          correct: Math.max(Number(prev.correct) || 0, Number(val.correct) || 0)
        };
      });
    }

    saveState();
    populateChapterSelects();
    if (typeof syncEditionControls === "function") syncEditionControls();
    renderDashboard();
    renderBankList();
    if (isBuyerCloudModeV29() && getBuyerAutoSyncEnabledV29()) {
      flushV29BuyerCloudSync(false);
    }
    return mergedProgress;
  }

  async function buildSyncCodeV29() {
    const { payload, recordCount, favCount } = packCompactSubjectV29();
    const jsonStr = JSON.stringify(payload);
    const { compressed, data } = await gzipTextToB64UrlV29(jsonStr);
    const prefix = compressed ? `KAING_S3:${V2_SUBJECT_ID}:` : `KAING_S3P:${V2_SUBJECT_ID}:`;
    const core = prefix + data;
    const fullCode = core + "~" + crc16HexV29(core);
    const chunks = splitIntoWxChunksV29(fullCode);
    return {
      code: fullCode,
      chunks,
      compressed,
      recordCount,
      favCount
    };
  }

  function unwrapIntegrityV29(token) {
    const tildeIdx = token.lastIndexOf("~");
    if (tildeIdx > 0 && /^~[0-9A-F]{4}$/i.test(token.slice(tildeIdx))) {
      const core = token.slice(0, tildeIdx);
      const sum = token.slice(tildeIdx + 1).toUpperCase();
      if (crc16HexV29(core) !== sum) {
        throw new Error("进度口令不完整（可能被微信超长消息截断或漏复制了末尾），请回到原设备重新完整复制");
      }
      return core;
    }
    if (token.startsWith("KAING_S3:") || token.startsWith("KAING_S3P:") || token.startsWith("KAING_ALL_V3:") || token.startsWith("KAING_ALL_V3P:")) {
      throw new Error("进度口令末尾缺失（可能被微信自动截断），请使用原设备的「分段复制」逐段发送再粘贴");
    }
    return token;
  }

  async function mergeSyncCodeV29(rawText) {
    const compactText = String(rawText || "").replace(/\s+/g, "");
    if (!compactText) throw new Error("请先粘贴另一台设备复制的进度口令");

    // 0. 支持微信防截断分片（KAING_P:1/2:ABCD:...），支持一次性全贴或分段续贴（负向前瞻精准切断相邻分片）
    const chunkMatches = Array.from(compactText.matchAll(/KAING_P:(\d+)\/(\d+):([0-9A-F]{4}):((?:(?!KAING_P:)[A-Za-z0-9:_-])+(?:~[0-9A-F]{4})?)/gi));
    let workingText = compactText;
    if (chunkMatches.length > 0) {
      chunkMatches.forEach((m) => {
        const idx = Number(m[1]);
        const total = Number(m[2]);
        const tag = m[3].toUpperCase();
        const slice = m[4];
        if (_v29ImportChunkBuf.tag !== tag || _v29ImportChunkBuf.total !== total) {
          _v29ImportChunkBuf = { tag, total, parts: {} };
        }
        _v29ImportChunkBuf.parts[idx] = slice;
      });
      const gotCount = Object.keys(_v29ImportChunkBuf.parts).length;
      if (gotCount < _v29ImportChunkBuf.total) {
        const missing = [];
        for (let k = 1; k <= _v29ImportChunkBuf.total; k += 1) {
          if (!_v29ImportChunkBuf.parts[k]) missing.push(k);
        }
        return { pending: true, got: gotCount, total: _v29ImportChunkBuf.total, missing };
      }
      let joined = "";
      for (let k = 1; k <= _v29ImportChunkBuf.total; k += 1) {
        joined += _v29ImportChunkBuf.parts[k] || "";
      }
      _v29ImportChunkBuf = { tag: "", total: 0, parts: {} };
      workingText = joined;
    }

    // 自动容错提取（即便用户误连微信聊天的前后说明一起复制也能精准提取口令）
    const tokenMatch = workingText.match(/(KAING_ALL_V[23]P?:[A-Za-z0-9_-]+(?:~[0-9A-F]{4})?|KAING_S[23]P?:[a-z0-9_-]+:[A-Za-z0-9_-]+(?:~[0-9A-F]{4})?|[A-Z]+_SYNC_V1:[A-Za-z0-9+/=_-]+)/i);
    const rawToken = tokenMatch ? tokenMatch[1] : workingText;
    const token = unwrapIntegrityV29(rawToken);

    // 1. 全科总门户压缩口令（V3 / V2，自动抽出本科那份！）
    if (/^KAING_ALL_V[23]P?:/.test(token)) {
      const compressed = !/^KAING_ALL_V[23]P:/.test(token);
      const body = token.slice(token.indexOf(":") + 1);
      let parsed;
      try {
        parsed = JSON.parse(await gunzipB64UrlToTextV29(body, compressed));
      } catch (err) {
        throw new Error((err && err.message && /口令|浏览器/.test(err.message)) ? err.message : "进度口令不完整或被微信截断，请回到原设备重新完整复制（超长时请用分段复制）");
      }
      const subData = parsed && parsed.subs && parsed.subs[V2_SUBJECT_ID];
      if (!subData) {
        throw new Error(`这份全科口令中暂无「${V29_SUB_NAMES[V2_SUBJECT_ID] || "本科目"}」的记录（可去总门户一次性恢复全部科目）`);
      }
      return { pending: false, count: mergeSubjectPayloadV29(subData) };
    }

    // 2. 单科 V3 / V2 压缩/紧凑口令
    if (/^KAING_S[23]P?:/.test(token)) {
      const compressed = !/^KAING_S[23]P:/.test(token);
      const rest = token.slice(token.indexOf(":") + 1);
      const colonIdx = rest.indexOf(":");
      if (colonIdx <= 0) throw new Error("进度口令不完整，请回到原设备重新完整复制");
      const subId = rest.slice(0, colonIdx);
      const body = rest.slice(colonIdx + 1);
      if (subId !== V2_SUBJECT_ID) {
        const targetName = V29_SUB_NAMES[subId] || subId;
        throw new Error(`这是「${targetName}」的进度口令，请切到「${targetName}」或总门户中粘贴恢复`);
      }
      let parsed;
      try {
        parsed = JSON.parse(await gunzipB64UrlToTextV29(body, compressed));
      } catch (err) {
        throw new Error((err && err.message && /口令|浏览器/.test(err.message)) ? err.message : "进度口令不完整或被微信截断，请回到原设备重新完整复制（超长时请用分段复制）");
      }
      return { pending: false, count: mergeSubjectPayloadV29(parsed) };
    }

    // 3. 向后兼容旧版 V1 同步码
    if (token.startsWith(SYNC_PREFIX)) {
      try {
        return { pending: false, count: mergeSyncCode(token) };
      } catch (_) {
        throw new Error("旧版同步码不完整或已被微信截断，请刷新原设备页面生成新版压缩进度口令");
      }
    }

    throw new Error("未识别到有效的进度口令，请确认已完整复制（支持新版压缩口令、分段口令与旧版同步码）");
  }

  function copyTextReliableV29(text, textareaEl) {
    const fallbackCopy = () => {
      try {
        if (textareaEl) {
          textareaEl.focus();
          textareaEl.select();
          textareaEl.setSelectionRange(0, text.length);
        }
        return document.execCommand("copy");
      } catch (_) {
        return false;
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallbackCopy()
      );
    }
    return Promise.resolve(fallbackCopy());
  }

  async function openV29SyncModal(mode = "export") {
    syncModalMode = mode === "import" ? "import" : "export";
    const modal = document.getElementById("syncModal");
    const title = document.getElementById("syncModalTitle");
    const desc = document.getElementById("syncModalDesc");
    const wxHint = document.getElementById("syncWxHint");
    const metaEl = document.getElementById("syncCodeMeta");
    const input = document.getElementById("syncCodeInput");
    const btn = document.getElementById("btnConfirmSyncAction");
    if (!modal || !input || !btn) return;

    document.querySelectorAll("#syncModalTabs .v29-sync-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.syncTab === syncModalMode);
    });

    if (wxHint) {
      if (isWeChatBrowserV29()) {
        wxHint.classList.remove("hidden");
        wxHint.innerHTML = syncModalMode === "export"
          ? "<strong>微信搬家指引：</strong>微信不支持直接下载备份文件。点下方「一键复制进度口令」发给微信「文件传输助手」，然后点右上角 <strong>⋯ → 在浏览器打开</strong>（或去电脑）粘贴即可 5 秒迁移。"
          : "<strong>提示：</strong>微信缓存与手机浏览器互相独立，粘贴口令后本机进度会立即合并。建议平时在系统浏览器打开刷题更稳。";
      } else {
        wxHint.classList.add("hidden");
      }
    }

    if (syncModalMode === "export") {
      title.textContent = "跨端进度搬家（兼容微信）";
      desc.innerHTML =
        '复制下方压缩进度口令发给微信<strong>「文件传输助手」</strong>，在手机默认浏览器或电脑端打开本页点「粘贴口令恢复」即可合并进度。<a href="/" style="color:var(--accent);font-weight:600;text-decoration:underline;">去总门户一次搬家全 7 科 →</a>';
      input.readOnly = true;
      input.placeholder = "正在生成压缩进度口令...";
      input.value = "正在打包压缩本科目学习进度...";
      btn.textContent = "一键复制进度口令";
      btn.disabled = true;
      modal.classList.remove("hidden");

      try {
        const res = await buildSyncCodeV29();
        _v29ExportCodeCache = res.code;
        _v29ExportChunks = res.chunks || [res.code];
        input.value = _v29ExportChunks[0] || res.code;
        btn.disabled = false;
        renderV29ExportChunkBar(_v29ExportChunks);
        if (metaEl) {
          metaEl.classList.remove("hidden");
          metaEl.textContent =
            _v29ExportChunks.length > 1
              ? `极简压缩 · 共 ${res.recordCount} 条进度、${res.favCount} 收藏 · 总计 ${res.code.length} 字（已安全拆分为 ${_v29ExportChunks.length} 段防微信截断）`
              : `${res.compressed ? "已极简压缩" : "兼容编码"} · 共 ${res.recordCount} 条进度、${res.favCount} 收藏 · 仅 ${res.code.length} 字（微信单条直接发，不含题库与激活码）`;
        }
        setTimeout(() => {
          try {
            input.focus();
            input.select();
          } catch (_) {}
        }, 60);
      } catch (err) {
        input.value = buildSyncCode();
        _v29ExportCodeCache = input.value;
        _v29ExportChunks = [input.value];
        renderV29ExportChunkBar(_v29ExportChunks);
        btn.disabled = false;
        if (metaEl) metaEl.classList.add("hidden");
      }
    } else {
      title.textContent = "粘贴进度口令恢复 / 合并";
      desc.textContent = "把在微信或另一台设备复制的进度口令粘贴到下方（支持单条口令、多段口令逐段粘贴及总门户全科口令），与激活码无关，按最新答题时间智能合并。";
      input.readOnly = false;
      input.value = "";
      input.placeholder = "在此粘贴进度口令（如有多段，可一次性全贴或一段一段粘贴）";
      btn.textContent = "立即合并进度";
      btn.disabled = false;
      _v29ImportChunkBuf = { tag: "", total: 0, parts: {} };
      renderV29ExportChunkBar([]);
      if (metaEl) metaEl.classList.add("hidden");
      modal.classList.remove("hidden");
      setTimeout(() => {
        try { input.focus(); } catch (_) {}
      }, 60);
    }
  }

  async function handleV29SyncConfirmClick() {
    const input = document.getElementById("syncCodeInput");
    const metaEl = document.getElementById("syncCodeMeta");
    const btn = document.getElementById("btnConfirmSyncAction");
    if (!input) return;

    if (syncModalMode === "export") {
      const code = (_v29ExportChunks.length > 1 ? _v29ExportChunks[0] : (_v29ExportCodeCache || input.value));
      if (!code) return;
      input.value = code;
      const ok = await copyTextReliableV29(code, input);
      if (ok) {
        showToast(
          _v29ExportChunks.length > 1
            ? `已复制第 1/${_v29ExportChunks.length} 段！发给微信后再点上方按钮复制后续段`
            : "进度口令已复制！发给微信「文件传输助手」再到另一端粘贴即可"
        );
      } else {
        try {
          input.focus();
          input.select();
          input.setSelectionRange(0, code.length);
        } catch (_) {}
        showToast("请长按上方已选中的口令文本，点击「拷贝」即可");
      }
      return;
    }

    if (btn) { btn.disabled = true; btn.textContent = "正在解析合并..."; }
    try {
      const result = await mergeSyncCodeV29(input.value);
      if (result && result.pending) {
        input.value = "";
        if (metaEl) {
          metaEl.classList.remove("hidden");
          metaEl.textContent = `✓ 已暂存 ${result.got}/${result.total} 段！请继续粘贴第 ${result.missing.join("、")} 段再点「立即合并进度」`;
        }
        showToast(`已收到第 ${result.got}/${result.total} 段，请继续粘贴第 ${result.missing[0]} 段`);
        input.focus();
        return;
      }
      const count = typeof result === "number" ? result : (result && result.count) || 0;
      closeSyncModal();
      showToast(`恢复成功！已智能合并 ${count} 条本科目学习进度`);
    } catch (err) {
      showToast((err && err.message) || "进度口令无效，请确认已完整复制后重试");
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "立即合并进度"; }
    }
  }

  // ---------- 付费买家「免口令自动云同步」（25s 防抖 + 交卷/切后台补偿） ----------
  function updateV29BuyerCloudIndicator(mode = "idle", detailMsg = "") {
    const btn = document.getElementById("btnOpenCloudSync");
    const txt = document.getElementById("cloudBtnText");
    const box = document.getElementById("buyerCloudStatusBox");
    const autoOn = getBuyerAutoSyncEnabledV29();

    if (btn) {
      btn.classList.remove("is-synced", "is-syncing", "is-error");
      if (mode === "syncing") {
        btn.classList.add("is-syncing");
        if (txt) txt.textContent = "同步中";
      } else if (mode === "error") {
        btn.classList.add("is-error");
        if (txt) txt.textContent = "云同步";
      } else {
        if (autoOn || _v29BuyerLastSyncAt) btn.classList.add("is-synced");
        if (txt) txt.textContent = "云同步";
      }
    }

    if (box) {
      box.classList.remove("ok", "err");
      const count = Object.keys(state.progress || {}).length;
      const favCount = getStarredCount();
      if (mode === "syncing") {
        box.textContent = "正在与云端双向合并本科目进度...";
      } else if (mode === "error") {
        box.classList.add("err");
        box.textContent = detailMsg || "本次未能连上云端（你的本地刷题记录已完整保留，网络恢复后会自动再试）";
      } else {
        box.classList.add("ok");
        const timeText = _v29BuyerLastSyncAt ? ` · 上次同步 ${formatTimeHHMM(_v29BuyerLastSyncAt)}` : "";
        box.textContent =
          detailMsg ||
          `${autoOn ? "自动云同步运行中" : "手动同步模式"} · 本科已跟踪 ${count} 条进度 · 收藏 ${favCount} 题${timeText}`;
      }
    }
  }

  async function syncBuyerCloudV29({ silent = false, useKeepalive = false } = {}) {
    if (!isBuyerCloudModeV29()) return false;
    if (isCloudSyncing && !useKeepalive) return false;

    const scopedKey = V2_CLOUD_NS + window.__KAING_BUYER_SYNC_KEY;
    const pureLocalCustom = (state.customItems || []).filter(
      (it) => it && it.id !== FAVORITES_META_ID && !String(it.id || "").startsWith(FAVORITE_ITEM_PREFIX) && it.kind !== "meta"
    );
    const customWithMeta = [...pureLocalCustom, ...buildFavoriteMetaItems(state.favorites)];
    const bodyStr = JSON.stringify({
      key: scopedKey,
      payload: {
        progress: state.progress || {},
        customItems: customWithMeta,
        deletedIds: state.deletedIds || [],
        updatedAt: Date.now()
      }
    });

    if (useKeepalive) {
      _v29BuyerDirty = false;
      try {
        fetch(CLOUD_SYNC_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: bodyStr,
          keepalive: true
        }).catch(() => {});
      } catch (_) {}
      return true;
    }

    isCloudSyncing = true;
    updateV29BuyerCloudIndicator("syncing");

    try {
      const resp = await fetch(CLOUD_SYNC_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: bodyStr
      });
      const res = await resp.json();
      if (!resp.ok || !res.ok || !res.data) {
        throw new Error((res && res.error) || `HTTP ${resp.status}`);
      }

      const { pureItems, favMap } = extractFavoritesFromCustomItems(res.data.customItems);
      state.progress = res.data.progress || {};
      state.favorites = mergeFavoritesMap(state.favorites, favMap);
      state.customItems = pureItems;
      state.deletedIds = Array.isArray(res.data.deletedIds) ? res.data.deletedIds : [];
      _v29BuyerDirty = false;
      _v29BuyerLastSyncAt = Date.now();
      saveState({ skipCloud: true });
      recordBuyerCloudMetaV29(Object.keys(state.progress).length, getStarredCount(), _v29BuyerLastSyncAt);

      populateChapterSelects();
      if (typeof syncEditionControls === "function") syncEditionControls();
      renderDashboard();
      if (currentView === "bank") renderBankList();
      if (currentView === "quiz") {
        updateQuizMatchPreview();
        if (quizSession && !document.getElementById("quizArena").classList.contains("hidden")) {
          renderCurrentQuestion();
        }
      }

      updateV29BuyerCloudIndicator("synced");
      if (!silent) {
        showToast(`云端双向同步成功！本科共 ${Object.keys(state.progress).length} 条进度 · 收藏 ${getStarredCount()} 题`);
      }
      return true;
    } catch (err) {
      console.warn("[buyerCloudSync] failed:", err);
      updateV29BuyerCloudIndicator("error");
      if (!silent) showToast("云同步暂未连通，本地进度已安全保存（可稍后再试或用口令搬家）");
      return false;
    } finally {
      isCloudSyncing = false;
    }
  }

  function scheduleV29BuyerCloudSync() {
    if (!isBuyerCloudModeV29() || !getBuyerAutoSyncEnabledV29()) return;
    _v29BuyerDirty = true;
    clearTimeout(_v29BuyerSyncTimer);
    // 买家 25 秒批量防抖，兼顾实时性与免费云函数额度保护
    _v29BuyerSyncTimer = setTimeout(() => {
      if (_v29BuyerDirty) syncBuyerCloudV29({ silent: true });
    }, 25000);
  }

  function flushV29BuyerCloudSync(useKeepalive = false) {
    if (!isBuyerCloudModeV29() || !getBuyerAutoSyncEnabledV29() || !_v29BuyerDirty) return;
    clearTimeout(_v29BuyerSyncTimer);
    syncBuyerCloudV29({ silent: true, useKeepalive });
  }

  function openV29BuyerCloudModal() {
    const modal = document.getElementById("cloudSyncModal");
    if (!modal) return;
    modal.classList.add("is-buyer-cloud-mode");
    const panel = document.getElementById("buyerCloudPanel");
    if (panel) panel.classList.remove("hidden");
    const title = document.getElementById("cloudModalTitle");
    if (title) title.textContent = "专属自动云同步（手机 ↔ 电脑）";

    const st = window.__KAING_LICENSE_STATE || {};
    const bindEl = document.getElementById("buyerCloudBindText");
    if (bindEl) {
      bindEl.innerHTML =
        `已自动绑定当前授权码 <strong>#${st.tail || "已授权"}</strong>（${st.label || "已开通云同步"}）：手机与电脑只要输入同一个激活码就会自动跨端互通，<strong>无需再记额外同步口令</strong>。`;
    }

    const autoChk = document.getElementById("buyerCloudAutoToggle");
    if (autoChk) autoChk.checked = getBuyerAutoSyncEnabledV29();

    const btnNow = document.getElementById("btnCloudSyncNow");
    if (btnNow) {
      btnNow.disabled = false;
      btnNow.textContent = "☁ 立即双向同步";
    }
    updateV29BuyerCloudIndicator();
    modal.classList.remove("hidden");
  }

  async function syncV29BuyerCloudNow() {
    const now = Date.now();
    if (now - _v29BuyerLastManualAt < 3000) {
      showToast("刚刚同步过啦，请稍等 2 秒再点");
      return;
    }
    _v29BuyerLastManualAt = now;
    const btnNow = document.getElementById("btnCloudSyncNow");
    if (btnNow) { btnNow.disabled = true; btnNow.textContent = "正在双向同步..."; }
    try {
      await syncBuyerCloudV29({ silent: false });
    } finally {
      if (btnNow) { btnNow.disabled = false; btnNow.textContent = "☁ 立即双向同步"; }
    }
  }

  let _v29Inited = false;
  function initV29SyncFeatures() {
    if (_v29Inited) return;
    _v29Inited = true;
    window.__KAING_OPEN_SYNC_MODAL = (mode) => openV29SyncModal(mode);

    const tabsWrap = document.getElementById("syncModalTabs");
    if (tabsWrap && !tabsWrap.dataset.v29Bound) {
      tabsWrap.dataset.v29Bound = "1";
      tabsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-sync-tab]");
        if (!btn) return;
        openV29SyncModal(btn.dataset.syncTab);
      });
    }

    const autoChk = document.getElementById("buyerCloudAutoToggle");
    if (autoChk && !autoChk.dataset.v29Bound) {
      autoChk.dataset.v29Bound = "1";
      autoChk.addEventListener("change", () => {
        setBuyerAutoSyncEnabledV29(autoChk.checked);
        updateV29BuyerCloudIndicator();
        showToast(autoChk.checked ? "已开启自动云同步" : "已切为手动云同步（可随时点按钮立即同步）");
      });
    }

    const fbCopy = document.getElementById("btnBuyerFallbackCopy");
    if (fbCopy && !fbCopy.dataset.v29Bound) {
      fbCopy.dataset.v29Bound = "1";
      fbCopy.addEventListener("click", () => {
        closeCloudSyncModal();
        openV29SyncModal("export");
      });
    }

    const fbPaste = document.getElementById("btnBuyerFallbackPaste");
    if (fbPaste && !fbPaste.dataset.v29Bound) {
      fbPaste.dataset.v29Bound = "1";
      fbPaste.addEventListener("click", () => {
        closeCloudSyncModal();
        openV29SyncModal("import");
      });
    }

    if (isBuyerCloudModeV29()) {
      updateV29BuyerCloudIndicator();
      if (getBuyerAutoSyncEnabledV29()) {
        setTimeout(() => syncBuyerCloudV29({ silent: true }), 900);
      }
      if (!window.__KAING_V29_LIFECYCLE_BOUND) {
        window.__KAING_V29_LIFECYCLE_BOUND = true;
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "hidden") flushV29BuyerCloudSync(true);
        });
        window.addEventListener("pagehide", () => flushV29BuyerCloudSync(true));
      }
    }
  }

// ==================== 模块 10：跨科切换抽屉、全事件绑定、快捷键与统一启动入口 ====================
  const SUBJECT_HUB = [{"id":"pharma","name":"药理学错题集","color":"#1d6f6a","online":"/pharma-quiz/","local":"../药理学错题集/index.html"},{"id":"pathophys","name":"病理生理学错题集","color":"#8c3b4a","online":"/pathophys-quiz/","local":"../病理生理学错题集/index.html"},{"id":"genetics","name":"医学遗传学错题集","color":"#4c4694","online":"/genetics-quiz/","local":"../医学遗传学错题集/index.html"},{"id":"anatomy","name":"断层解剖学错题集","color":"#9b4a2c","online":"/anatomy-quiz/","local":"../断层解剖学错题集/index.html"},{"id":"xigai","name":"习概错题集","color":"#a8322d","online":"/xigai-quiz/","local":"../习概错题集/index.html"},{"id":"preventive","name":"预防医学错题集","color":"#2f6b3c","online":"/preventive-quiz/","local":"../预防医学错题集/index.html"},{"id":"healthlaw","name":"卫生法规错题集","color":"#2c5f63","online":"/healthlaw-quiz/","local":"../卫生法规错题集/index.html"}];

  function initSubjectSwitcher(currentId) {
    const switcher = document.getElementById("subjectSwitcher");
    const toggleBtn = document.getElementById("btnToggleSubjects");
    const menu = document.getElementById("subjectMenu");
    if (!switcher || !toggleBtn || !menu) return;

    const isOnline = location.protocol === "http:" || location.protocol === "https:";
    const head = `<a class="subject-link subject-portal-link" href="/" role="menuitem"><span class="subject-link-left"><span class="subject-dot" style="background:var(--text)"></span><span>凯境全 7 科总门户</span></span><span class="subject-tag">一览 ↗</span></a><div class="subject-menu-head">全部 7 科一键直达</div>`;
    const rows = SUBJECT_HUB.map((s) => {
      const href = isOnline ? s.online : s.local;
      const isCur = s.id === currentId;
      return `
        <a class="subject-link${isCur ? " is-current" : ""}" href="${href}" role="menuitem">
          <span class="subject-link-left">
            <span class="subject-dot" style="background:${s.color}"></span>
            <span>${escapeHtml(s.name)}</span>
          </span>
          <span class="subject-tag">${isCur ? "当前" : "前往 ↗"}</span>
        </a>
      `;
    }).join("");
    menu.innerHTML = head + rows;

    const closeMenu = () => {
      menu.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
    };
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.classList.contains("hidden");
      menu.classList.toggle("hidden", !willOpen);
      toggleBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (!switcher.contains(e.target)) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  function bindEvents() {
    const on = (id, ev, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(ev, fn);
    };

    on("brandHome", "click", () => switchView("dashboard"));
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    on("btnToggleTheme", "click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // 病理生理学四源多选组合 & 精细题型专攻
    if (FEATURES.editions) {
      document.querySelectorAll("[data-edition-pills] .edition-pill").forEach((btn) => {
        btn.addEventListener("click", () => toggleEditionKey(btn.dataset.edition));
      });
      document.querySelectorAll("#qtypeQuickBar .qtype-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qt = btn.dataset.qtype;
          const scopedChoices = getAllItems().filter((i) => i.kind === "choice");
          const matchedCnt = scopedChoices.filter((i) => itemMatchesSubtypeFilter(i, qt)).length;
          if (matchedCnt === 0) {
            if (qt === "b" && isOnlyEd3Scope(state.editionScope)) {
              showToast("仅第 3 版不含 B 型配伍题，再叠加「第 2 版」「雨课堂」「人卫测试」或点「全部合并」即可刷");
            } else {
              showToast(`当前版本下暂无「${subtypeFilterLabel(qt)}」题目`);
            }
            return;
          }
          if (quizSession && !quizSession.finished) {
            switchView("quiz");
            showToast("当前有未完成的自测，请先结束本次自测后再切换题型");
            return;
          }
          resetQuizToSetup();
          document.getElementById("quizScope").value = "coverage";
          document.getElementById("quizChapter").value = "ALL";
          document.getElementById("quizSubtype").value = qt;
          switchView("quiz");
          updateQuizMatchPreview();
          showToast(`已筛选「${subtypeFilterLabel(qt)}」（共 ${matchedCnt} 题），可调章节/题量后点击开始`);
        });
      });
      document.querySelectorAll("#quizSubtypePills .qtype-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sel = document.getElementById("quizSubtype");
          if (sel) sel.value = btn.dataset.qtype;
          updateQuizMatchPreview();
        });
      });
    }

    // 总览快捷启动按钮（自动按各科 DOM 适配）
    on("btnQuickSmartReview", "click", () => {
      const s = document.getElementById("quizScope");
      const c = document.getElementById("quizChapter");
      const t = document.getElementById("quizSubtype");
      if (s) s.value = "smart";
      if (c) c.value = "ALL";
      if (t) t.value = "ALL";
      switchView("quiz");
      startQuizSession();
    });

    on("btnQuickWeakDrill", "click", () => {
      const weak = getAllItems().filter((i) => (!FEATURES.flashcards || i.kind === "choice") && getProgress(i.id).status === "weak");
      if (weak.length === 0) {
        showToast("目前还没有标为薄弱的选择题，先做一次智能复测吧！");
        return;
      }
      document.getElementById("quizScope").value = "weak";
      document.getElementById("quizChapter").value = "ALL";
      const t = document.getElementById("quizSubtype");
      if (t) t.value = "ALL";
      switchView("quiz");
      startQuizSession();
    });

    on("btnQuickStarredDrill", "click", () => {
      const starredChoices = getAllItems().filter((i) => (!FEATURES.flashcards || i.kind === "choice") && isStarred(i.id));
      if (starredChoices.length === 0) {
        showToast("还没有收藏任何选择题，答题时点右上角「☆ 收藏」即可加入重点复习！");
        return;
      }
      document.getElementById("quizScope").value = "starred";
      document.getElementById("quizChapter").value = "ALL";
      const t = document.getElementById("quizSubtype");
      if (t) t.value = "ALL";
      switchView("quiz");
      startQuizSession();
    });

    on("btnQuickCaseDrill", "click", () => {
      document.getElementById("quizScope").value = "coverage";
      document.getElementById("quizChapter").value = "ALL";
      const t = document.getElementById("quizSubtype");
      if (t) t.value = "case";
      switchView("quiz");
      startQuizSession();
    });

    on("btnQuickMultiDrill", "click", () => {
      document.getElementById("quizScope").value = "coverage";
      document.getElementById("quizChapter").value = "ALL";
      const t = document.getElementById("quizSubtype");
      if (t) t.value = "multiple";
      switchView("quiz");
      startQuizSession();
    });

    on("btnQuickContrastDeck", "click", () => {
      if (FEATURES.contrast) switchView("contrast");
    });

    // 模式卡片
    document.querySelectorAll(".mode-card").forEach((card) => {
      card.addEventListener("click", () => {
        const mode = card.dataset.launch;
        if (mode === "flashcard") {
          switchView("flashcards");
          return;
        }
        if (mode === "contrast") {
          switchView("contrast");
          return;
        }
        document.getElementById("quizChapter").value = "ALL";
        const t = document.getElementById("quizSubtype");
        if (t) t.value = "ALL";
        if (mode === "smart") document.getElementById("quizScope").value = "smart";
        if (mode === "weak") document.getElementById("quizScope").value = "weak";
        if (mode === "starred") document.getElementById("quizScope").value = "starred";
        if (mode === "random") document.getElementById("quizScope").value = "all";
        switchView("quiz");
        if (getFilteredQuizChoices().length > 0) startQuizSession();
        else showToast("当前模式下暂无题目，已为你切到配置页");
      });
    });

    // 易混对比卡事件
    if (FEATURES.contrast) {
      ["ccCategory", "ccScope"].forEach((id) => on(id, "change", refreshContrastDeck));
      document.querySelectorAll("[data-cc-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ccState.mode = btn.dataset.ccMode;
          document.querySelectorAll("[data-cc-mode]").forEach((b) => b.classList.toggle("active", b === btn));
          renderContrastView();
        });
      });
      on("btnRevealContrast", "click", () => {
        ccState.revealed = true;
        renderContrastView();
      });
      on("btnCcPrev", "click", () => {
        if (!ccState.deck.length) return;
        ccState.index = (ccState.index - 1 + ccState.deck.length) % ccState.deck.length;
        ccState.revealed = false;
        renderContrastView();
      });
      on("btnCcNext", "click", () => {
        if (!ccState.deck.length) return;
        ccState.index = (ccState.index + 1) % ccState.deck.length;
        ccState.revealed = false;
        renderContrastView();
      });
      on("btnDrillRelated", "click", () => {
        if (!ccState.deck.length) return;
        drillRelatedQuestions(ccState.deck[ccState.index]);
      });
      on("ccSheetList", "click", (e) => {
        const btn = e.target.closest("[data-sheet-drill]");
        if (!btn) return;
        e.preventDefault();
        const card = getAllContrastCards().find((c) => c.id === btn.dataset.sheetDrill);
        drillRelatedQuestions(card);
      });
      document.querySelectorAll("[data-cc-rate]").forEach((btn) => {
        btn.addEventListener("click", () => rateContrastCard(btn.dataset.ccRate));
      });
      on("btnPrintContrast", "click", () => {
        ccState.mode = "sheet";
        document.querySelectorAll("[data-cc-mode]").forEach((b) => b.classList.toggle("active", b.dataset.ccMode === "sheet"));
        renderContrastView();
        setTimeout(() => window.print(), 120);
      });
    }

    // 快捷刷卷包（预防医学 / 卫生法规）
    const quickPacksEl = document.getElementById("quizQuickPacks");
    if (quickPacksEl) {
      quickPacksEl.querySelectorAll("[data-pack]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pack = btn.dataset.pack;
          const all = getAllItems();
          let picked = [];
          if (pack === "caution") {
            picked = all.filter((it) => Boolean(it.caution) || (Array.isArray(it.tags) && it.tags.includes("原卷瑕疵")));
          } else if (pack === "highfreq") {
            picked = smartSort(all.filter((it) => Array.isArray(it.tags) && (it.tags.includes("高频考点") || it.tags.includes("高频数字"))));
          } else if (pack === "repeat") {
            picked = smartSort(all.filter((it) => Array.isArray(it.tags) && it.tags.includes("高频复考")));
          } else {
            picked = all
              .filter((it) => String(it.source || "").includes(pack))
              .sort((a, b) => {
                const getNum = (src) => {
                  const re = new RegExp(escapeRegExp(pack) + "\\s*第(\\d+)题");
                  const m = String(src || "").match(re);
                  return m ? parseInt(m[1], 10) : 999;
                };
                return getNum(a.source) - getNum(b.source);
              });
          }
          if (picked.length === 0) {
            showToast(`当前未解锁完整题库或该套卷暂无可用题目（${pack}）`);
            return;
          }
          startQuizSession(picked, { label: btn.textContent.trim() });
          showToast(`已载入「${btn.textContent.trim()}」共 ${picked.length} 题`);
        });
      });
    }

    // 选择题配置与答题操作
    ["quizScope", "quizChapter", "quizSubtype", "quizLimit"].forEach((id) => on(id, "change", updateQuizMatchPreview));
    const examModeCheck = document.getElementById("quizExamMode");
    const examDurWrap = document.getElementById("examDurationWrap");
    if (examModeCheck && examDurWrap) {
      examModeCheck.addEventListener("change", () => {
        examDurWrap.classList.toggle("hidden", !examModeCheck.checked);
        const startBtn = document.getElementById("btnStartQuiz");
        if (startBtn) startBtn.textContent = examModeCheck.checked ? "开始限时模拟考" : "开始自测";
      });
    }
    on("btnFlagQuestion", "click", () => {
      if (!quizSession || quizSession.mode !== "exam") return;
      quizSession.questions[quizSession.index].flagged = !quizSession.questions[quizSession.index].flagged;
      persistQuizSession();
      renderCurrentQuestion();
    });
    on("btnSubmitExamNow", "click", () => gradeAndSubmitExam({ force: false }));
    on("btnStartQuiz", "click", () => startQuizSession());
    on("btnStartRecite", "click", () => {
      const ch = (document.getElementById("quizChapter") && document.getElementById("quizChapter").value) || "ALL";
      const st = (document.getElementById("quizSubtype") && document.getElementById("quizSubtype").value) || "ALL";
      const subText = FEATURES.editions && typeof subtypeFilterLabel === "function"
        ? subtypeFilterLabel(st)
        : (st === "ALL" ? "全部题型" : subtypeLabel(st));
      const label = `${ch === "ALL" ? "全库" : ch} · ${subText}（逐题背题）`;
      startQuizSession(null, { mode: "recite", label, shuffleOptions: false });
    });
    on("btnOpenAnswerSheet", "click", openAnswerSheetModal);
    on("btnCloseAnswerSheet", "click", closeAnswerSheetModal);
    on("answerSheetModal", "click", (e) => { if (e.target.id === "answerSheetModal") closeAnswerSheetModal(); });
    on("btnBackToSummary", "click", showQuizSummary);
    on("btnPrevQuestion", "click", prevQuizQuestion);
    on("btnSubmitAnswer", "click", submitCurrentAnswer);
    on("btnNextQuestion", "click", nextQuizQuestion);
    on("btnExpNextQuestion", "click", nextQuizQuestion);
    on("btnExpPrevQuestion", "click", prevQuizQuestion);
    on("btnHideQuestion", "click", hideCurrentQuizQuestion);

    const instantJudgeEl = document.getElementById("quizInstantJudge");
    if (instantJudgeEl) {
      instantJudgeEl.checked = isInstantJudgeEnabled();
      instantJudgeEl.addEventListener("change", () => {
        setInstantJudgeEnabled(instantJudgeEl.checked);
        showToast(instantJudgeEl.checked ? "已开启「单选即点即判」极速刷题（多选与模考仍需手动确认）" : "已关闭即点即判，恢复手动确认提交");
      });
    }
    on("btnToggleStar", "click", () => {
      if (!quizSession) return;
      const q = quizSession.questions[quizSession.index].item;
      toggleStar(q.id);
      renderCurrentQuestion();
    });
    on("btnQuitQuiz", "click", () => {
      if (quizSession && quizSession.mode === "exam") {
        if (confirm("退出当前模拟考并清除本次未交卷记录吗？")) {
          clearSavedQuizSession();
          resetQuizToSetup();
        }
        return;
      }
      if (quizSession && quizSession.mode === "recite") {
        clearSavedQuizSession();
        resetQuizToSetup();
        showToast("已退出背题模式");
        return;
      }
      if (quizSession && quizSession.questions.some((q) => q.submitted)) {
        quizSession.finished = true;
        clearSavedQuizSession();
        showQuizSummary();
      } else {
        clearSavedQuizSession();
        resetQuizToSetup();
      }
    });
    on("btnBackToQuizSetup", "click", resetQuizToSetup);
    on("btnSummaryToHome", "click", () => {
      resetQuizToSetup();
      switchView("dashboard");
    });

    // 手机端答题卡片左右滑动切题
    const qCardEl = document.getElementById("questionCard");
    if (qCardEl) {
      let sx = 0;
      let sy = 0;
      qCardEl.addEventListener("touchstart", (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });
      qCardEl.addEventListener("touchend", (e) => {
        if (!quizSession || !e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) < 68 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
        if (dx > 0 && quizSession.index > 0) prevQuizQuestion();
        else if (dx < 0 && (quizSession.mode === "exam" || quizSession.mode === "recite" || quizSession.mode === "review" || quizSession.questions[quizSession.index].submitted)) {
          nextQuizQuestion();
        }
      }, { passive: true });
    }

    // 速记卡事件
    if (FEATURES.flashcards) {
      on("fcChapter", "change", initFlashcardDeck);
      on("fcScope", "change", initFlashcardDeck);
      document.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          fcDirection = btn.dataset.direction;
          fcFlipped = false;
          renderCurrentFlashcard();
        });
      });
      on("btnRevealCard", "click", revealFlashcard);
      document.querySelectorAll(".rating-btns button").forEach((btn) => {
        btn.addEventListener("click", () => rateFlashcard(btn.dataset.rate));
      });
    }

    // 错题本筛选、工具与抽屉
    let searchDebounce = null;
    on("bankSearch", "input", () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(renderBankList, 100);
    });
    on("btnClearSearch", "click", () => {
      const input = document.getElementById("bankSearch");
      input.value = "";
      renderBankList();
      input.focus();
    });
    on("btnQuizFiltered", "click", () => {
      if (lastFilteredChoices.length === 0) return;
      switchView("quiz");
      startQuizSession(lastFilteredChoices);
    });
    on("btnToggleAllDetails", "click", () => {
      bankExpandAll = !bankExpandAll;
      const btn = document.getElementById("btnToggleAllDetails");
      if (btn) btn.textContent = bankExpandAll ? "收起全部解析" : "展开全部解析";
      document.querySelectorAll("#bankList .bank-item").forEach((cardEl) => {
        const detail = cardEl.querySelector(".bank-item-detail");
        const tBtn = cardEl.querySelector('[data-act="toggle"]');
        if (detail) detail.classList.toggle("hidden", !bankExpandAll);
        if (tBtn) tBtn.textContent = bankExpandAll ? "收起" : "解析 ▾";
      });
    });
    ["bankKindFilter", "bankSubtypeFilter", "bankChapterFilter", "bankStatusFilter"].forEach((id) => on(id, "change", renderBankList));

    // 高频状态直达条（含动态「已隐藏 N」）
    const qsWrap = document.getElementById("bankQuickStatus");
    if (qsWrap) {
      qsWrap.querySelectorAll("[data-bqs]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const statusSel = document.getElementById("bankStatusFilter");
          if (statusSel) statusSel.value = btn.dataset.bqs;
          renderBankList();
        });
      });
    }
    const fBtn = document.getElementById("btnToggleBankFilters");
    const fDrawer = document.getElementById("bankFiltersDrawer");
    if (fBtn && fDrawer) {
      fBtn.addEventListener("click", () => {
        _v26BankFilterExpanded = !_v26BankFilterExpanded;
        fDrawer.classList.toggle("is-open", _v26BankFilterExpanded);
        fBtn.setAttribute("aria-expanded", String(_v26BankFilterExpanded));
        fBtn.classList.toggle("is-open", _v26BankFilterExpanded);
      });
    }
    const tBtn = document.getElementById("btnToggleBankTools");
    const tDrawer = document.getElementById("bankToolsDrawer");
    if (tBtn && tDrawer) {
      tBtn.addEventListener("click", () => {
        _v26BankToolsExpanded = !_v26BankToolsExpanded;
        tDrawer.classList.toggle("hidden", !_v26BankToolsExpanded);
        tBtn.setAttribute("aria-expanded", String(_v26BankToolsExpanded));
        tBtn.classList.toggle("is-open", _v26BankToolsExpanded);
      });
    }

    // 交卷报告「↑ 顶部」轻浮钮
    const topFab = document.getElementById("btnSummaryBackTop");
    if (topFab) {
      topFab.addEventListener("click", () => {
        const sumEl = document.getElementById("quizSummary");
        if (sumEl) sumEl.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      });
      const updateFabVis = () => {
        const sumEl = document.getElementById("quizSummary");
        const quizView = document.getElementById("view-quiz");
        const visible = Boolean(
          sumEl && quizView && quizView.classList.contains("active") && !sumEl.classList.contains("hidden") && window.scrollY > 360
        );
        topFab.classList.toggle("hidden", !visible);
      };
      window.addEventListener("scroll", updateFabVis, { passive: true });
      window._v26UpdateFabVis = updateFabVis;
    }

    // 云同步与微信压缩进度口令弹窗
    on("btnOpenCloudSync", "click", openCloudSyncModal);
    on("btnBankCloudSync", "click", openCloudSyncModal);
    on("btnCloseCloudModal", "click", closeCloudSyncModal);
    on("btnCancelCloudModal", "click", closeCloudSyncModal);
    on("cloudSyncModal", "click", (e) => { if (e.target.id === "cloudSyncModal") closeCloudSyncModal(); });
    on("btnTogglePassVis", "click", (e) => {
      const input = document.getElementById("cloudPassphraseInput");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      e.target.textContent = show ? "隐藏" : "显示";
    });
    on("btnCloudSyncNow", "click", handleV2CloudSaveClick);
    on("btnDisconnectCloud", "click", () => {
      const box = document.getElementById("cloudDisconnectConfirm");
      const newBox = document.getElementById("cloudNewSpaceConfirm");
      if (newBox) newBox.classList.add("hidden");
      if (box) box.classList.toggle("hidden");
    });
    on("btnCancelNewCloudSpace", "click", hideCloudInlineConfirms);
    on("btnConfirmNewCloudSpace", "click", confirmCreateNewCloudSpaceV2);
    on("btnCancelDisconnectCloud", "click", hideCloudInlineConfirms);
    on("btnConfirmDisconnectOne", "click", () => disconnectCloudV2(false));
    on("btnConfirmDisconnectAll", "click", () => disconnectCloudV2(true));

    on("btnCopySyncCode", "click", () => openSyncModal("export"));
    on("btnPasteSyncCode", "click", () => openSyncModal("import"));
    on("btnCloseSyncModal", "click", closeSyncModal);
    on("btnCancelSyncModal", "click", closeSyncModal);
    on("syncModal", "click", (e) => { if (e.target.id === "syncModal") closeSyncModal(); });
    on("btnConfirmSyncAction", "click", () => handleV29SyncConfirmClick());

    on("btnExportJson", "click", exportJsonBackup);
    on("btnExportBankJs", "click", exportBankJsFile);
    on("inputImportJson", "change", (e) => {
      handleImportJson(e.target.files[0]);
      e.target.value = "";
    });
    on("btnResetAllProgress", "click", () => {
      if (!confirm("确定清空本机所有刷题记录、掌握度和复习计划吗？（题库本身不会删除）")) return;
      state.progress = {};
      state.daily = {};
      saveState({ skipCloud: true });
      renderDashboard();
      renderBankList();
      showToast("已重置本机学习进度");
    });

    // 新增与编辑题目弹窗
    on("btnOpenAddModal", "click", () => openEditorModal(null));
    on("btnCloseModal", "click", closeEditorModal);
    on("btnCancelModal", "click", closeEditorModal);
    on("editorModal", "click", (e) => { if (e.target.id === "editorModal") closeEditorModal(); });
    on("formKind", "change", syncModalKindFields);
    on("itemForm", "submit", handleSaveItem);

    // 键盘快捷键
    document.addEventListener("keydown", (e) => {
      const modalOpen = !document.getElementById("editorModal").classList.contains("hidden");
      const syncOpen = !document.getElementById("syncModal").classList.contains("hidden");
      const cloudOpen = !document.getElementById("cloudSyncModal").classList.contains("hidden");
      const sheetOpen = document.getElementById("answerSheetModal") && !document.getElementById("answerSheetModal").classList.contains("hidden");
      if (modalOpen || syncOpen || cloudOpen || sheetOpen) {
        if (e.key === "Escape") {
          closeEditorModal();
          closeSyncModal();
          closeCloudSyncModal();
          closeAnswerSheetModal();
        }
        return;
      }

      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;

      if (currentView === "quiz" && quizSession && !document.getElementById("quizArena").classList.contains("hidden")) {
        const qState = quizSession.questions[quizSession.index];
        const isRecite = quizSession.mode === "recite";
        const isReview = quizSession.mode === "review";
        const isExam = quizSession.mode === "exam";
        const isLocked = isRecite || isReview || (!isExam && qState.submitted);
        const isMulti = qState.item.subtype === "multiple" || (qState.item.answer && qState.item.answer.length > 1);
        const upperKey = String(e.key || "").toUpperCase();
        const optIdx = ["1", "2", "3", "4", "5"].includes(e.key)
          ? parseInt(e.key, 10) - 1
          : ["A", "B", "C", "D", "E"].indexOf(upperKey);
        if (optIdx >= 0 && !isLocked && !e.ctrlKey && !e.metaKey && !e.altKey) {
          if (qState.renderedOptions[optIdx]) {
            e.preventDefault();
            toggleQuizOption(qState.renderedOptions[optIdx].origKey, isMulti);
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (isRecite || isReview || isExam) nextQuizQuestion();
          else if (!qState.submitted && qState.selectedOrigKeys.length > 0) submitCurrentAnswer();
          else if (qState.submitted) nextQuizQuestion();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          prevQuizQuestion();
        } else if (e.key === "ArrowRight" && (isRecite || isReview || isExam || qState.submitted)) {
          e.preventDefault();
          nextQuizQuestion();
        } else if (e.key === "s" || e.key === "S") {
          e.preventDefault();
          toggleStar(qState.item.id);
          renderCurrentQuestion();
        }
      } else if (FEATURES.flashcards && currentView === "flashcards" && fcDeck.length > 0) {
        if (e.key === " " && !fcFlipped) {
          e.preventDefault();
          revealFlashcard();
        } else if (fcFlipped && e.key === "1") {
          e.preventDefault();
          rateFlashcard("wrong");
        } else if (fcFlipped && e.key === "2") {
          e.preventDefault();
          rateFlashcard("hard");
        } else if (fcFlipped && e.key === "3") {
          e.preventDefault();
          rateFlashcard("correct");
        }
      } else if (FEATURES.contrast && currentView === "contrast" && ccState.mode === "flip" && ccState.deck.length > 0) {
        if (e.key === " " && !ccState.revealed) {
          e.preventDefault();
          ccState.revealed = true;
          renderContrastView();
        } else if (ccState.revealed && e.key === "1") {
          e.preventDefault();
          rateContrastCard("wrong");
        } else if (ccState.revealed && e.key === "2") {
          e.preventDefault();
          rateContrastCard("hard");
        } else if (ccState.revealed && e.key === "3") {
          e.preventDefault();
          rateContrastCard("correct");
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          ccState.index = (ccState.index - 1 + ccState.deck.length) % ccState.deck.length;
          ccState.revealed = false;
          renderContrastView();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          ccState.index = (ccState.index + 1) % ccState.deck.length;
          ccState.revealed = false;
          renderContrastView();
        }
      }
    });
  }

  // ==================== 统一启动入口 ====================
  function init() {
    applyTheme(state.theme);
    initSubjectSwitcher(PROFILE.id);
    populateChapterSelects();
    if (FEATURES.contrast && typeof populateContrastCategories === "function") {
      populateContrastCategories();
    }
    bindEvents();
    document.body.dataset.view = typeof currentView !== "undefined" ? currentView : "dashboard";
    if (typeof initV29SyncFeatures === "function") initV29SyncFeatures();
    renderDashboard();
    renderResumeBanners();
    updateQuizMatchPreview();
    updateCloudIndicator();
    if (state.cloudSync && state.cloudSync.key && state.cloudSync.auto) {
      syncWithCloud({ silent: true });
    }
  }

  init();
})();
