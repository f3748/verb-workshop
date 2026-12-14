"use strict";

(() => {
  const lessons = window.PHOENIX_LESSONS || [];
  const ruleWork = window.PHOENIX_RULE_GROUPS;
  const tileMotion = window.PHOENIX_TILE_MOTION;
  const byId = new Map(lessons.map(lesson => [lesson.id, lesson]));
  const main = document.querySelector("main");
  const kinds = {
    sound: { name: "读音", scene: "记者编辑桌", action: "听录音，改手稿" },
    history: { name: "词源", scene: "旧词档案室", action: "翻旧卡，找来路" },
    rules: { name: "规则", scene: "字母排版台", action: "动字母，找规律" }
  };
  const topics = { same: "原样拼写", shared: "相同改法", contrast: "相似词尾的不同改法", individual: "特殊拼法" };
  const spellingCheckpoints = { sound: "手稿校对完成", history: "词卡追踪完成", rules: "词卡对照完成" };
  const assets = {
    home: "./学习室/场景/夜间工坊.webp",
    map: "./词源-demo/素材/旧词卡路线图.webp",
    mouse: "./读音-demo/dist/assets/mouse.webp",
    sheep: "./读音-demo/dist/assets/sheep.webp",
    read: "./读音-demo/dist/assets/read-pair.wav",
    hear: "./读音-demo/dist/assets/hear-pair.wav"
  };
  const storageKey = "phoenix-verb-room-v1";
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const english = value => `<span lang="en">${escape(value)}</span>`;
  const getWords = lesson => lesson.rounds.flatMap(round => round.groups.flatMap(group => group.words));
  const wordIndex = new Map(lessons.flatMap(lesson => getWords(lesson).map(word => [word.base, { word, lesson }])));
  const reviewLimit = 4;
  const reviewIntervals = [1, 3, 7, 14];
  const normalize = text => text.trim().toLowerCase();
  const cleanState = () => ({ completed: {}, sessions: {}, pending: {}, last: null, reviewSchedule: {} });
  const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);

  let state = readState();
  let displayedDay = localDay();
  let activeAudio = null;
  let reviewRun = null;
  let recentCompletion = null;
  let catalogOrigin = null;

  function readState() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey));
      if (isRecord(data)) {
        // Recover individual stale entries without losing other completed lessons.
        for (const key of ["completed", "sessions", "pending"]) {
          if (!isRecord(data[key])) data[key] = {};
        }
        for (const [id, session] of Object.entries(data.sessions)) {
          const lesson = byId.get(id);
          if (!lesson || !isRecord(session) || (session.revision || 1) !== (lesson.revision || 1) ||
              !["intro", "activity", "explain", "spell", "recap"].includes(session.stage)) {
            delete data.sessions[id];
            continue;
          }
          if (!isRecord(session.spelling)) session.spelling = {};
          if (!isRecord(session.rounds)) session.rounds = {};
          if (!Number.isInteger(session.round) || !lesson.rounds[session.round]) session.round = 0;
        }
        if (data.last && !data.sessions[data.last]) data.last = null;
        if (!isRecord(data.reviewSchedule)) data.reviewSchedule = isRecord(data.ruleSchedule) ? data.ruleSchedule : {};
        if (!Array.isArray(data.flightRuns)) delete data.flightRuns;
        for (const [base, plan] of Object.entries(data.reviewSchedule)) {
          if (!Number.isFinite(plan?.due)) delete data.reviewSchedule[base];
          else if (!Number.isInteger(plan.level) || plan.level < 0 || plan.level >= reviewIntervals.length) plan.level = 0;
        }
        delete data.ruleSchedule;
        delete data.ruleRound;
        for (const lesson of lessons) {
          if (!data.completed[lesson.id]) continue;
          for (const word of getWords(lesson)) {
            data.reviewSchedule[word.base] ??= { level: 0, due: localDay(), last: 0 };
          }
        }
        return data;
      }
    } catch {
      // Local progress can still be used for the current visit.
    }
    return cleanState();
  }

  function save(write = true) {
    try {
      if (write) localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // The same lesson remains resumable until the tab is closed.
    }
    const counter = document.querySelector("#review-count");
    const pending = reviewQueue().length;
    counter.textContent = pending;
    counter.hidden = pending === 0;
    counter.closest("a").hidden = pending === 0 && readRoute().page !== "review";
  }

  function getSession(id) {
    return state.sessions[id] ??= { revision: byId.get(id).revision || 1, stage: "intro", revealed: false, round: 0, rounds: {}, spelling: {} };
  }

  function getRound(session) {
    return session.rounds[session.round] ??= {
      solved: [], letters: [], edits: [], token: null, clues: [], feedback: "", error: false, done: false
    };
  }

  function heading(title, subtitle = "") {
    return `<div class="page-heading"><h1 tabindex="-1">${escape(title)}</h1>${subtitle ? `<p>${escape(subtitle)}</p>` : ""}</div>`;
  }

  function primaryLink(text, route) {
    return `<a class="primary" href="#${route}">${escape(text)} <span aria-hidden="true">→</span></a>`;
  }

  function button(text, action, style = "primary", attributes = "") {
    return `<button type="button" class="${style}" data-action="${action}"${action === "audio" ? ' aria-pressed="false"' : ""} ${attributes}>${escape(text)}</button>`;
  }

  function readRoute() {
    const [page, arg, sub] = location.hash.slice(1).split("?")[0].split("/");
    if ((page === "lesson" || page === "finished") && byId.has(arg)) return { page: "lesson", arg };
    if (page === "library") return { page, arg: Object.hasOwn(kinds, arg) ? arg : "sound", sub: Object.hasOwn(topics, sub) ? sub : "" };
    if (page === "review" || page === "rule-round") return { page: "review" };
    return { page: "home" };
  }

  function completedCount(group = lessons) {
    return group.filter(lesson => state.completed[lesson.id]).length;
  }

  function courseProgress() {
    const finished = completedCount();
    return `<div class="course-progress"><div><span>全部课程</span><strong>已学 ${finished} / ${lessons.length} 节</strong></div>
      <progress aria-label="全部课程进度" value="${finished}" max="${lessons.length}"></progress></div>`;
  }

  function recommended(after = null) {
    if (!after) {
      const resumed = byId.get(state.last);
      if (resumed && state.sessions[resumed.id]) return resumed;
    }
    const index = lessons.findIndex(lesson => lesson.id === after);
    return [...lessons.slice(index + 1), ...lessons.slice(0, index + 1)]
      .find(lesson => lesson.id !== after && !state.completed[lesson.id]) || null;
  }

  function home() {
    const lesson = recommended();
    const started = lesson && state.sessions[lesson.id];
    const finished = completedCount();
    const batch = reviewBatch();
    const activity = started ? "接着上次" : finished ? "下一节" : "第一节";
    const title = batch.length ? `再拼 ${batch.length} 个词` : lesson ? lesson.title : "课程已学完";
    const headline = !batch.length && lesson?.id === "report"
      ? escape(title).replace("桌子底下", "桌子底下<br>") : escape(title);
    const task = batch.length ? english(batch.map(word => word.base).join(" · ")) :
      lesson ? {sound: "听录音，帮小记者改对过去式。", history: "翻开旧词卡，找出过去式的来历。", rules: "对照词卡，找规律，拼出过去式。"}[lesson.kind] :
        "所有课程都可以回看。";
    const nextLesson = lesson ? primaryLink(started ? "继续学习" : "开始学习", `lesson/${lesson.id}`)
      : primaryLink("回看课程", "library");
    const call = batch.length ? primaryLink("去复习", "review") : nextLesson;
    return `<section class="hero" aria-labelledby="home-heading">
      <div class="hero-copy">
        <div class="hero-index">${batch.length ? "今日复习" : !lesson ? "动词过去式" : `${kinds[lesson.kind].name} · ${activity}`}</div>
        <h1 tabindex="-1" id="home-heading">${headline}</h1>
        <p>${task}</p>
        <div class="hero-actions">${call}${batch.length && lesson ? ` <a class="hero-browse" href="#lesson/${lesson.id}">${started ? "继续上节课" : "去学新课"}</a>` : ""}</div>
        ${courseProgress()}
      </div><div class="hero-art" aria-hidden="true"><img src="${assets.home}" alt=""><span class="lamp-glow"></span></div></section>
      <section class="home-rooms" aria-labelledby="home-rooms"><h2 id="home-rooms">选课</h2>${rooms()}</section>`;
  }

  function scene(kind, cover = kinds[kind].scene) {
    return `./学习室/场景/${escape(cover)}.webp`;
  }

  function rooms(selected) {
    return `<nav class="routes ${selected ? "room-tabs" : "room-doors"}" aria-label="课程分类">${Object.entries(kinds).map(([key, kind]) => {
      const group = lessons.filter(lesson => lesson.kind === key);
      const done = completedCount(group);
      const count = done === group.length ? "✓ 已学完" : done ? `已学 ${done} / ${group.length} 节` : `${group.length} 节`;
      return `<a class="route-card ${key}" href="#library/${key}"${selected === key ? ' aria-current="page"' : ""}>
        <img src="${scene(key)}" alt=""><span class="room-label"><strong>${kind.name}</strong>${selected ? "" : `<small>${kind.action}</small>`}</span>
        <span class="room-count">${count}</span>${selected ? "" : '<i aria-hidden="true">→</i>'}</a>`;
    }).join("")}</nav>`;
  }

  // The letters on the type blocks are clues from each activity, never an answer key.
  const prints = {
    "vowel-o": ["i", "blue"], ake: ["-ake", "red"], "ee-short": ["ee", "green"],
    same: ["=", "blue"], "vowel-a": ["a", "green"], ew: ["-ow", "red"],
    "vowel-u": ["u", "blue"], "ending-t": ["-t", "red"], "gh-tails": ["…t", "green"],
    ould: ["can", "blue"], prefix: ["for-", "green"], "held-told": ["old", "red"],
    "ear-ore": ["-ear", "red"], "ind-ound": ["-ind", "blue"], "short-o": ["oo", "green"],
    do: ["do", "brown"], have: ["have", "brown"], lie: ["lie", "brown"], see: ["see", "brown"]
  };

  function lessonCard(lesson) {
    const words = getWords(lesson);
    const status = state.sessions[lesson.id] ? "继续" : state.completed[lesson.id] ? "回看" : "";
    const [letters, color] = prints[lesson.id] || [words[0].base, "blue"];
    const art = lesson.kind === "rules"
      ? `<span class="lesson-card-face type-cover" data-ink="${color}" aria-hidden="true"><b lang="en">${escape(letters)}</b></span>`
      : `<span class="lesson-card-face"><img src="${scene(lesson.kind, lesson.cover)}" alt=""></span>`;
    const sample = words.slice(0, 3).map(word => word.base).join(" · ");
    return `<a class="lesson-card has-cover ${lesson.kind}" href="#lesson/${lesson.id}"${status ? ` data-status="${status}"` : ""}>
      ${art}<div class="lesson-card-copy"><h2>${escape(lesson.title)}</h2>
        <p class="word-sample">${english(sample)}${words.length > 3 ? ` <small>等 ${words.length} 词</small>` : ""}</p></div>
      <span class="card-action">${status === "回看" ? '<span aria-hidden="true">✓</span> 回看' : `${status} <span aria-hidden="true">→</span>`}</span></a>`;
  }

  function catalog(kind, topic) {
    const filtered = lessons.filter(lesson => lesson.kind === kind && (kind !== "rules" || !topic || lesson.topics.includes(topic)));
    const filter = kind === "rules" ? `<nav class="rule-topics" aria-label="按拼法选课">
      ${Object.entries({ "": "全部", ...topics }).map(([key, name]) =>
        `<a href="#library/rules${key ? `/${key}` : ""}"${key === topic ? ' aria-current="page"' : ""}>${name}</a>`).join("")}
      </nav><label class="rule-filter">拼法
      <select id="rule-filter"><option value="">全部</option>${Object.entries(topics).map(([key, name]) =>
        `<option value="${key}"${key === topic ? " selected" : ""}>${name}</option>`).join("")}</select></label>` : "";
    return `<div class="catalog-heading">${heading("选课")}${courseProgress()}</div>` + rooms(kind) +
      `<section class="catalog-pick" aria-label="${kinds[kind].name}课程">
      <div class="catalog-controls">${filter}${kind === "rules" && topic ? `<p class="catalog-count">本组已学 ${completedCount(filtered)} / ${filtered.length} 节</p>` : ""}</div>
      <div class="lesson-list">${filtered.map(lessonCard).join("")}</div></section>`;
  }

  function pastText(word) {
    return word.past.join(" / ");
  }

  function pair(word) {
    return `<span class="pair" lang="en">${escape(word.base)} <span class="split-arrow" aria-hidden="true">→</span><span class="sr-only" lang="zh-CN">的过去式</span> ${escape(pastText(word))}</span>`;
  }

  function audioPath(name) {
    return assets[name] || `./学习室/音频/${name}.m4a`;
  }

  function playAudio(path, button) {
    if (activeAudio?.path === path) {
      stopAudio();
      return;
    }
    stopAudio();
    const [first, ...remaining] = path.split("|");
    const audio = new Audio(first);
    activeAudio = { audio, path, button, previous: button.textContent };
    button.textContent = "停止播放";
    button.setAttribute("aria-pressed", "true");
    function play() {
      audio.play().catch(error => {
        if (activeAudio?.audio !== audio || error.name === "AbortError") return;
        const control = activeAudio.button;
        stopAudio();
        const message = document.createElement("span");
        message.className = "label";
        message.setAttribute("role", "status");
        message.textContent = "录音无法播放";
        control.after(message);
      });
    }
    audio.addEventListener("ended", () => {
      if (activeAudio?.audio !== audio) return;
      if (remaining.length) {
        audio.src = remaining.shift();
        play();
      } else {
        stopAudio();
        const route = readRoute();
        const lesson = byId.get(route.arg);
        const session = state.sessions[route.arg];
        if (route.page === "lesson" && lesson?.kind === "sound" && session?.stage === "activity") {
          soundStories.audioEnded(lesson, session, path);
        }
      }
    });
    play();
  }

  function stopAudio() {
    if (!activeAudio) return;
    const { audio, button, previous } = activeAudio;
    activeAudio = null;
    audio.pause();
    button.textContent = previous;
    button.setAttribute("aria-pressed", "false");
  }

  function feedback(view) {
    return `<p class="feedback" role="status"${view.error ? " data-error" : ""}>${escape(view.feedback)}</p>`;
  }


  function groupWork(session, plan) {
    const view = session.groupWork ??= { round: 0, revealed: false, solved: [], selected: [], reduced: false, feedback: "", error: false };
    // The last single-card round now lives on the same board as the two sorted groups.
    if (view.round === 1 && plan.rounds.length === 1 && plan.rounds[0].groups[2]?.followUp) {
      const solved = view.solved.includes(0) ? [0, 1, 2] : [0, 1];
      Object.assign(view, { round: 0, solved, selected: [], feedback: "", error: false, flash: [] });
    }
    return view;
  }

  function ruleIntro(lesson, session) {
    const plan = ruleWork[lesson.id];
    const view = groupWork(session, plan);
    if (plan.compact) return ruleActivity(lesson, session);
    const round = plan.rounds[view.round];
    const words = new Map(getWords(lesson).map(word => [word.base, word]));
    const examples = plan.examples || round.groups.map(group => group.words[0]);
    const text = { sort: "找能一起变的词", demonstrate: "看看字块怎么动", shorten: "先试共同的一步", sleeve: "去拉出短词卡" }[round.mode];
    const mark = lesson.id === "held-told" && view.revealed ? text => tileMotion.tailWord(text, "old") : english;
    return `<div class="lesson-scene"><img src="${scene(lesson.kind, lesson.cover)}" alt="">
      <div class="scene-copy">${heading(lesson.title, plan.opening || lesson.intro)}</div></div>
      <section class="paper rule-opening" aria-labelledby="opening-title">
        <h2 id="opening-title">${view.revealed ? "把两种词形并排看" : "先看这几张词卡"}</h2>
        <table class="opening-examples"><thead><tr><th scope="col">原形</th><th scope="col">过去式</th></tr></thead>
          <tbody>${examples.map(base => `<tr><td>${mark(base)}</td>
            <td>${view.revealed ? mark(pastText(words.get(base))) : '<span class="label">待翻开</span>'}</td></tr>`).join("")}</tbody></table>
        ${view.revealed && plan.notice ? `<p class="opening-question">${escape(plan.notice)}</p>` : ""}
        <div class="actions">${view.revealed ? button(text, "activity") : button("翻看过去式", "rule-reveal")}</div>
      </section>`;
  }

  function visibleSamples(group) {
    return group.sample || group.words.slice(0, 2);
  }

  function roundBoard(round) {
    const columns = round.groups.map((group, index) => visibleSamples(group).map(base => ({base, index})));
    return Array.from({ length: Math.max(...columns.map(items => items.length)) }, (_, row) =>
      columns.map(items => items[row]).filter(Boolean)).flat();
  }

  function groupCard(word, options = {}) {
    const { complete = false, action, selected = false, working = word.base, showTarget = true, hideGloss = false,
      sharedTail, contrastTail, retainedTail, motionKey = word.base } = options;
    const props = action ? `type="button" data-action="${action}" data-value="${word.base}" aria-pressed="${selected}"` : "";
    const tag = action ? "button" : "div";
    const target = pastText(word);
    const result = complete ? target : working;
    return `<${tag} class="group-word${complete ? " is-complete" : ""}" ${props} data-base="${word.base}" data-motion-word="${motionKey}" data-motion-base="${word.base}">
      ${hideGloss ? "" : `<span class="label">${escape(word.gloss)}</span>`}
      <span class="group-glyphs word">${tileMotion.glyphs(word.base, result, {sharedTail, contrastTail, retainedTail})}</span>
      ${showTarget ? `<span class="group-target">${complete ? `原形 ${english(word.base)}` : `目标 ${english(target)}`}</span>` : ""}
    </${tag}>`;
  }

  function groupOutcomes(round, view, words) {
    const ready = round.groups.flatMap((group, index) => {
      if (!view.solved.includes(index)) return [];
      const bases = group.words.filter(base => !visibleSamples(group).includes(base));
      return bases.length ? [`<section class="group-outcome">
        <h2>${escape(group.label)}</h2><div class="pairs">${bases.map(base => pair(words.get(base))).join("")}</div>
      </section>`] : [];
    });
    return ready.length ? `<div class="group-outcomes" aria-live="polite">${ready.join("")}</div>` : "";
  }

  function sortBoard(round, view, words, lesson) {
    const card = (base, index) => {
      const complete = view.solved.includes(index);
      return groupCard(words.get(base), {complete, action: complete ? null : "rule-card", selected: view.selected.includes(base)});
    };
    const done = view.solved.length === round.groups.length;
    const sortByTail = lesson.id === "vowel-o";
    const cards = sortByTail && done ? `<div class="moved-columns">${round.groups.map((group, index) => `<section>
      <h2>${escape(group.label)}</h2><div class="group-board">${visibleSamples(group).map(base => card(base, index)).join("")}</div>
    </section>`).join("")}</div>` : `<div class="group-board group-sort${sortByTail ? " sort-by-tail" : ""}">${roundBoard(round)
      .filter(({index}) => !round.groups[index].followUp).map(({base, index}) => card(base, index)).join("")}</div>`;
    const tools = round.groups.map((group, index) => view.solved.includes(index) || group.followUp ? "" : button(group.label, "rule-apply",
      "secondary", `data-value="${index}"${view.selected.length === visibleSamples(group).length ? "" : " disabled"}`)).join("");
    const extra = round.groups.findIndex(group => group.followUp);
    const contrast = round.contrast ? `<section class="motion-contrast">
      <h2>同样的 <span lang="en">-ight</span></h2><div class="group-board">${round.contrast.map(base => {
        const index = round.groups.findIndex(group => group.words.includes(base));
        const complete = view.solved.includes(index);
        return groupCard(words.get(base), { complete, showTarget: complete, hideGloss: true, motionKey: `contrast-${base}` });
      }).join("")}</div>
      ${done ? `<div class="motion-endings" aria-label="词尾 ought 和 aught 只有 o 和 a 不同">
        <span lang="en">-<mark>o</mark>ught</span><span lang="en">-<mark>a</mark>ught</span></div>` : ""}
    </section>` : "";
    let followUp = "";
    if (extra !== -1 && !tools) {
      const complete = view.solved.includes(extra);
      const base = round.groups[extra].words[0];
      followUp = `<div class="group-follow-up">${round.contrast ? "" : groupCard(words.get(base), { complete, showTarget: complete })}
        ${complete ? "" : button(round.followUpAction, "rule-follow-up")}</div>`;
    }
    return `${cards}${tools ? `<div class="group-tools" role="group" aria-label="改法">${tools}</div>` : ""}
      ${feedback(view)}${groupOutcomes(round, view, words)}${contrast}${followUp}`;
  }

  function demonstrateBoard(round, view, words) {
    const done = view.solved.length === round.groups.length;
    const renderWord = base => groupCard(words.get(base), { complete: done, showTarget: done,
      sharedTail: round.sharedTail, contrastTail: round.contrast?.includes(base) ? round.contrastTail : "",
      retainedTail: base === "choose" || base === "freeze" ? "e" : "" });
    const mainWords = round.groups.flatMap(group => group.words).filter(base => !round.contrast?.includes(base));
    const cards = mainWords.length ? `<div class="group-board motion-demo${round.sharedTail ? " tail-alignment" : ""}">${mainWords.map(renderWord).join("")}</div>` : "";
    const contrast = round.contrast ? `<div class="group-board motion-contrast tail-alignment">${round.contrast.map(renderWord).join("")}</div>` : "";
    const reference = done && round.reference ? `<aside class="motion-reference"><h2>同样是 <span lang="en">-ear</span></h2>${round.reference.map(([base, past]) =>
      `<p>${english(base)} <span aria-hidden="true">→</span> ${tileMotion.glyphs(base, past)}</p>`).join("")}</aside>` : "";
    return `${cards}${contrast}${reference}${done ? "" : `<div class="actions">${button(round.action || "翻动字块", "rule-demo")}</div>`}`;
  }

  function shortenBoard(round, view, words) {
    const done = view.solved.length === round.groups.length;
    const cards = roundBoard({...round, groups: round.groups.map(group => ({...group, sample: group.words}))}).map(({base, index}) => {
      const word = words.get(base);
      const working = view.reduced ? base.replace("ee", "e") : base;
      return groupCard(word, {complete: done, working, action: view.reduced && !done ? "rule-card" : null,
        selected: view.selected.includes(base), retainedTail: index === 0 && base === "meet" && view.reduced ? "t" : ""});
    }).join("");
    const control = view.reduced ? button("给选中的词添 t", "rule-short-t", "primary", view.selected.length ? "" : "disabled")
      : button("每个词去掉一块 e", "rule-short-e");
    return `<div class="group-board group-short">${cards}</div>
      ${done ? "" : `<div class="actions">${control}</div>`}${feedback(view)}`;
  }

  function sleeveBoard(round, view, words) {
    return `<div class="sleeve-board">${round.groups.map((group, index) => {
      const [short, long] = group.words.map(base => words.get(base)).sort((a, b) => a.base.length - b.base.length);
      const prefix = long.base.slice(0, -short.base.length);
      const done = view.solved.includes(index);
      const piece = done ? `<strong class="sleeve-core" lang="en">${escape(pastText(short))}</strong>`
        : button(short.base, "rule-sleeve", "sleeve-core", `lang="en" data-value="${index}" aria-label="拉出 ${short.base}"`);
      return `<section class="sleeve-pocket"><h2 class="label">短词 ${pair(short)}</h2>
        <div class="sleeve-line"><span lang="en">${escape(prefix)}</span><span class="sleeve-slot" data-sleeve="${index}">${piece}</span></div>
        ${done ? `<div class="pairs">${pair(long)}</div>` : ""}
      </section>`;
    }).join("")}</div>`;
  }

  function ruleActivity(lesson, session) {
    const plan = ruleWork[lesson.id];
    const view = groupWork(session, plan);
    const round = plan.rounds[view.round];
    const words = new Map(getWords(lesson).map(word => [word.base, word]));
    const done = view.solved.length === round.groups.length;
    const final = view.round === plan.rounds.length - 1;
    const boards = { sort: sortBoard, demonstrate: demonstrateBoard, shorten: shortenBoard, sleeve: sleeveBoard };
    const titles = { sort: "找能一起变的词", demonstrate: "看看字块怎么动", shorten: "先试共同的一步", sleeve: "拉出长词里的短词" };
    const reduced = round.mode === "shorten" && view.reduced && !done;
    const readyFollowUp = round.groups.some(group => group.followUp) && !done && view.solved.length === round.groups.length - 1;
    const title = plan.compact ? lesson.title : done ? "变好了" : reduced ? "哪几张还差一块？" : readyFollowUp ? "再看最后一张卡" : titles[round.mode];
    const description = plan.compact ? (done ? "" : plan.opening) : done ? round.takeaway : reduced ? "比一比现在和目标，选出还需要一起加 t 的词。"
      : readyFollowUp ? (round.contrast ? "再看看 light 和 fight 的过去式，哪张卡留着 gh？" : "再来一张 run。这回原来的元音是 u。") : round.lead;
    return `<div class="activity-banner"><img src="${scene(lesson.kind, lesson.cover)}" alt="">
      ${heading(title, description)}</div>
      <section class="workbench rule-group-work${plan.compact ? " compact-rule" : ""}" data-mode="${round.mode}">
        ${plan.rounds.length > 1 ? `<p class="label rule-count">第 ${view.round + 1} / ${plan.rounds.length} 组</p>` : ""}
        ${boards[round.mode](round, view, words, lesson)}
        ${done && plan.compact ? `<p class="rule-motion-summary" role="status">${escape(plan.rule)}</p>` : ""}
        ${done ? `<div class="actions">${plan.compact ? button("收起词卡，自己拼", "rule-spell")
          : button(final ? "把改法摆在一起看" : "看下一组词", "rule-next")}</div>` : ""}
      </section>`;
  }

  function equalCards(selected, bases) {
    return selected.length === bases.length && bases.every(base => selected.includes(base));
  }

  function animateSleeve(index, original) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const slot = main.querySelector(`[data-sleeve="${index}"]`);
    if (!slot) return;
    const old = document.createElement("span");
    old.className = "sleeve-core sleeve-departing";
    old.setAttribute("aria-hidden", "true");
    old.textContent = original;
    slot.append(old);
    const out = "translate(24px, -16px) rotate(-6deg)";
    const leave = old.animate([{ transform: "none" }, { transform: out, opacity: 1, offset: .8 }, { transform: out, opacity: 0 }], {
      duration: 260, easing: "ease-in-out"
    });
    leave.onfinish = leave.oncancel = () => old.remove();
    slot.firstElementChild.animate([{ transform: out, opacity: 0 }, { transform: out, opacity: 1, offset: .2 }, { transform: "none", opacity: 1 }], {
      duration: 330, delay: 230, easing: "ease-out", fill: "backwards"
    });
  }

  function ruleActivityAction(lesson, session, action, value) {
    const plan = ruleWork[lesson.id];
    const view = groupWork(session, plan);
    const round = plan.rounds[view.round];
    const done = view.solved.length === round.groups.length;
    if (done) {
      if (action !== "rule-next" || plan.compact) return;
      if (view.round + 1 === plan.rounds.length) session.stage = "explain";
      else Object.assign(view, { round: view.round + 1, solved: [], selected: [], reduced: false, feedback: "", error: false });
      render({ top: true, focusHeading: true });
      return;
    }
    const followUp = round.groups.findIndex(group => group.followUp);
    let solved = [];
    let basesInMotion = [];
    view.feedback = "";
    view.error = false;
    if (action === "rule-card") {
      if (view.selected.includes(value)) view.selected = view.selected.filter(base => base !== value);
      else {
        const limit = round.mode === "shorten" ? round.groups[1].words.length : Math.max(...round.groups.map(group => visibleSamples(group).length));
        if (view.selected.length < limit) view.selected.push(value);
        else {
          view.feedback = "可以再点一张已选卡，换一个搭档。";
          view.error = true;
        }
      }
    } else if (action === "rule-apply") {
      const index = Number(value);
      const group = round.groups[index];
      if (!group || group.followUp || view.solved.includes(index)) return;
      if (!equalCards(view.selected, visibleSamples(group))) {
        view.feedback = "对照卡上的目标过去式，再看看选中的词能不能一起这样改。";
        view.error = true;
      } else solved = [index];
    } else if (action === "rule-follow-up") {
      if (followUp === -1 || view.solved.length !== round.groups.length - 1 || view.solved.includes(followUp)) return;
      solved = [followUp];
    } else if (action === "rule-demo") {
      solved = round.groups.map((_, index) => index);
    } else if (action === "rule-short-e") {
      basesInMotion = round.groups.flatMap(group => group.words);
      view.reduced = true;
    } else if (action === "rule-short-t") {
      if (!equalCards(view.selected, round.groups[1].words)) {
        view.feedback = "比一比现在和目标。已经一样的卡可以先放下。";
        view.error = true;
      } else solved = [0, 1];
    } else if (action === "rule-sleeve") {
      solved = [Number(value)];
    } else return;

    if (solved.length) {
      basesInMotion = solved.flatMap(index => round.groups[index].words);
      view.solved.push(...solved);
      view.selected = [];
    }
    const complete = view.solved.length === round.groups.length;
    if (complete && lesson.id === "vowel-o") basesInMotion = round.groups.flatMap(group => group.words);
    const motion = basesInMotion.length ? tileMotion.capture(main, basesInMotion) : null;
    const readyFollowUp = followUp !== -1 && !complete && view.solved.length === round.groups.length - 1;
    render(complete ? { focusAction: plan.compact ? "rule-spell" : "rule-next" }
      : readyFollowUp ? { focusAction: "rule-follow-up" } : { keepFocus: true });
    tileMotion.play(main, basesInMotion, motion);
    if (action === "rule-sleeve") animateSleeve(value, round.groups[value].words[0]);
  }


  function archiveCaseIndex(round, view) {
    return view.archiveCase ?? Math.min(view.traced?.length || 0, round.cases.length - 1);
  }

  function archive(lesson, round, view) {
    const index = archiveCaseIndex(round, view);
    const active = round.cases[index];
    const complete = view.traced?.includes(index);
    const modernForms = active.target.split(" / ");
    return `<div class="activity-banner"><img src="${scene(lesson.kind, lesson.cover)}" alt="">
      ${heading(active.label, active.lead)}</div>
      <section class="archive-case" aria-label="旧词档案" data-case="${index}">
        <div class="archive-route">
          <div class="archive-clues">${active.sources.map((item, clue) => {
            const key = `${index}:${clue}`;
            if (!complete && !view.clues.includes(key)) return `<button class="source-card archive-card" type="button" data-action="trace" data-value="${key}">
              <small>${escape(item.label)}</small><strong class="archive-unopened">翻开旧卡 <span aria-hidden="true">↗</span></strong></button>`;
            return `<article class="source-card archive-card archive-open">
              <small>${escape(item.label)}</small>
              <div class="archive-words" lang="en">${item.base ? `<strong>${escape(item.base)}</strong><span aria-hidden="true">→</span>` : ""}
                ${item.word.split(" / ").map(form => `<strong${item.transfer ? " data-archive-source" : ""}>${escape(form)}</strong>`).join("")}</div>
              <p>${escape(item.note)}</p></article>`;
          }).join("")}</div>
          <img src="${assets.map}" alt="">
          <div class="source-card archive-modern${complete ? " archive-filled" : ""}">
            <small>今天</small><strong class="archive-modern-base" lang="en">${escape(active.modern)}</strong>
            <span class="archive-slot-label">${modernForms.length > 1 ? "两个过去式" : "过去式"}</span>
            <div class="archive-slots">${modernForms.map((form, slot) => `<span data-archive-target${complete ? ' lang="en"' : ` aria-label="待填的过去式 ${slot + 1}"`}>${complete ? escape(form) : "?"}</span>`).join("")}</div>
          </div>
        </div>
        ${complete ? `<p class="archive-note" role="status">${escape(active.note)}</p>` : ""}
        ${view.done ? `<div class="pairs archive-found">${round.cases.slice(0, index).map(entry => pair({base: entry.modern, past: [entry.target]})).join("")}</div>` : ""}
        ${complete ? `<div class="actions">${view.done ? button("收起词卡，自己拼", "next-round") : button("看看 be 的旧卡", "archive-next")}</div>` : ""}
      </section>`;
  }

  function currentActivity(lesson, session) {
    if (lesson.kind === "sound") return soundStories.activity(lesson, session);
    const round = lesson.rounds[session.round];
    return archive(lesson, round, getRound(session));
  }

  function spellForm(word, position, total, offerAnswer = false) {
    return `<form class="paper spell-form" data-spell="${word.base}" novalidate>
      <p class="label">${position} / ${total} · ${escape(word.gloss)}</p>
      <h2 class="word" lang="en">${escape(word.base)}</h2>
      <div class="spell-line">${word.past.map((_, index) => `<label class="spell-field">${word.past.length === 1 ? '<span class="sr-only">过去式</span>' : `过去式 ${index + 1}`}
        <input name="answer" type="text" lang="en" spellcheck="false" maxlength="25" autocapitalize="none" autocomplete="off" enterkeyhint="done" aria-describedby="spell-feedback"></label>`).join("")}
        <button type="submit" class="primary">核对</button>
      </div>
      <p class="feedback spell-feedback" id="spell-feedback" role="status"></p>
      ${button("看答案", "reveal-spelling", "underlink", offerAnswer ? "" : 'hidden')}
    </form>`;
  }

  function spelling(lesson, session) {
    const words = getWords(lesson);
    const pending = words.find(word => !session.spelling[word.base]?.done);
    if (!pending) return recap(lesson);
    const solved = words.filter(word => session.spelling[word.base]?.done).length;
    return `<section class="spelling-scene">
      <div class="closed-desk">
        <img src="${scene(lesson.kind, lesson.cover)}" alt="">
        <div class="spelling-checkpoint"><span aria-hidden="true">✓</span>${spellingCheckpoints[lesson.kind]}</div>
        ${heading(pending.past.length > 1 ? "写出两个过去式" : "写出过去式", `凭记忆拼出本节的 ${words.length} 组词。`)}
      </div>
      ${spellForm(pending, solved + 1, words.length, session.spelling[pending.base]?.wrong)}
    </section>`;
  }

  function recapGroups(lesson) {
    const groups = new Map();
    const entries = lesson.rounds.flatMap(round => round.groups);
    for (const group of entries) {
      const combined = groups.get(group.label) ?? { label: group.label, notes: new Set(), words: [] };
      if (group.note) combined.notes.add(group.note);
      combined.words.push(...group.words);
      groups.set(group.label, combined);
    }
    return `<div class="recap-grid">${[...groups.values()].map(group => `<section class="recap-group"><h2>${escape(group.label)}</h2>
      ${group.notes.size ? `<p>${escape([...group.notes].join(" "))}</p>` : ""}<div class="pairs">${group.words.map(word => pair(word)).join("")}</div></section>`).join("")}</div>`;
  }

  function explainRules(lesson) {
    return heading("拼写规则") + ruleGuide.render(lesson, { showTitle: false }) +
      `<div class="actions">${button("收起词卡，自己拼", "rule-spell")}</div>`;
  }

  function recap(lesson) {
    const record = state.completed[lesson.id];
    const justFinished = recentCompletion?.id === lesson.id;
    const milestones = justFinished ? recentCompletion.milestones : [];
    if (justFinished) recentCompletion = null;
    const rules = ruleWork[lesson.id];
    const title = milestones[0] || "本节学完了";
    const additional = milestones.slice(1);
    const cover = `<div class="recap-cover${milestones.length ? " course-milestone" : ""}"><img src="${scene(lesson.kind, lesson.cover)}" alt="">
      <div>${heading(title, lesson.title)}${courseProgress()}
        ${additional.length ? `<ul class="milestone-list">${additional.map(item => `<li>${escape(item)}</li>`).join("")}</ul>` : ""}
      </div>
      <span class="recap-seal" aria-hidden="true">✓</span></div>`;
    return (milestones.length ? `<div class="milestone-scene">${cover}${milestoneConfetti()}</div>` : cover) +
      (record ? recapActions(lesson, record, justFinished, milestones.length > 0) : "") +
      (rules ? `<details class="rule-reference"><summary>回看规则</summary>${ruleGuide.render(lesson, { showTitle: false })}</details>` :
        recapGroups(lesson) + (lesson.references ? `<details><summary>词源出处</summary>${lesson.references.map(source => `<p><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(source.label)}</a></p>`).join("")}</details>` : ""));
  }

  function completionMilestones(lesson) {
    const reached = [];
    const finished = completedCount();
    if (finished === lessons.length) reached.push("全部课程学完了");
    else if (finished % 5 === 0) reached.push(`累计学完 ${finished} 节`);
    const category = lessons.filter(item => item.kind === lesson.kind);
    if (completedCount(category) === category.length) reached.push(`${kinds[lesson.kind].name}课全部学完`);
    if (lesson.kind === "rules") {
      for (const topic of lesson.topics) {
        const group = category.filter(item => item.topics.includes(topic));
        if (completedCount(group) === group.length) reached.push(`「${topics[topic]}」学完了`);
      }
    }
    return reached;
  }

  function milestoneConfetti() {
    const colors = ["#ffc357", "#eaa451", "#fff4d0", "#40a892", "#eb765a", "#5a9bb9"];
    const bursts = [-1, 1].map((side, burst) => {
      const pieces = Array.from({ length: 36 }, (_, index) => {
        const color = colors[(index + Math.floor(index / 6) + burst) % colors.length];
        const size = 6 + (index * 7) % 8;
        const travel = side * -1 * (9 + (index * 17 + burst * 13) % 43);
        const lift = 38 + (index * 29 + burst * 19) % 168;
        const spin = side * (205 + (index * 71) % 480);
        const duration = 1740 + (index * 131) % 760;
        const delay = burst * 105 + (index * 41) % 198;
        return `<i style="--paper:${color};--size:${size}px;--travel:${travel};--lift:-${lift}px;--spin:${spin}deg;--duration:${duration}ms;--delay:${delay}ms"></i>`;
      });
      return `<span class="confetti-burst"><span class="confetti-flash"></span>${pieces.join("")}</span>`;
    });
    return `<span class="milestone-confetti" aria-hidden="true">${bursts.join("")}</span>`;
  }

  function lessonScreen(lesson) {
    let session = state.sessions[lesson.id];
    if (session?.stage === "recap" ||
        (session?.stage === "spell" && getWords(lesson).every(word => session.spelling[word.base]?.done))) {
      recordLesson(lesson, session);
      session = null;
    }
    if (!session && !state.completed[lesson.id]) session = getSession(lesson.id);
    const rules = Boolean(ruleWork[lesson.id]);
    const board = lessonBoards.get(lesson.id);
    if (session) {
      state.last = lesson.id;
      if (rules && !board && session.stage === "activity" && !session.groupWork) session.stage = "intro";
      if (lesson.kind === "history" && session.stage === "intro") session.stage = "activity";
    }
    const stage = session?.stage || "recap";
    const compact = board ? !board.separateRule : ruleWork[lesson.id]?.compact;
    const oneBoard = board && board.prefix !== "junction-";
    const phases = compact ? { activity: "看变化", spell: "自己拼", recap: "完成" }
      : oneBoard ? { activity: "一起变", explain: "看规则", spell: "自己拼", recap: "完成" }
      : rules ? { intro: "看词卡", activity: "一起变", explain: "看规则", spell: "自己拼", recap: "完成" }
      : lesson.kind === "history" ? { activity: "追词卡", spell: "自己拼", recap: "梳理" }
      : { intro: "引入", activity: "动手", spell: "自己拼", recap: "梳理" };
    const screens = { intro: rules ? ruleIntro : soundStories.intro, activity: rules ? ruleActivity : currentActivity, explain: explainRules, spell: spelling, recap };
    const progressStage = ((compact || oneBoard) && stage === "intro") || (compact && stage === "explain") ? "activity" : stage;
    const index = Object.keys(phases).indexOf(progressStage);
    const back = catalogOrigin?.id === lesson.id ? catalogOrigin.hash : `#library/${lesson.kind}`;
    return `<article class="lesson-wrap ${lesson.kind} stage-${stage}">
      <div class="lesson-toolbar"><a class="underlink" href="${escape(back)}">← 选课</a>
        <span class="lesson-progress">
          <span class="label">${phases[progressStage]} · ${index + 1}/${Object.keys(phases).length}</span>
          <span class="progress-marks" aria-label="第 ${index + 1} / ${Object.keys(phases).length} 步" role="img">${Object.keys(phases).map((_, step) => `<span${step <= index ? " data-reached" : ""}${step === index ? " data-current" : ""}></span>`).join("")}</span>
        </span></div>
      ${board && (stage === "intro" || stage === "activity") ? board.controller.board(lesson, session) : screens[stage](lesson, session)}
    </article>`;
  }

  function flightLink(words, from) {
    const local = location.protocol === "file:";
    const game = local ? "./过去式拦截.html" : "https://f3748.github.io/past-tense-intercept/";
    const edition = local && location.pathname.endsWith(encodeURIComponent("打开课程.html")) ? "&edition=offline" : "";
    const link = game + "#practice=" + words.map(word => word.base).join(",") + "&from=" + from + edition;
    return `<a class="flight-ticket" href="${escape(link)}">
      <img alt="" src="./学习室/场景/拦截机.webp">
      <span><small>过去式拦截</small>用${words.length === 1 ? "这个词" : `这 ${words.length} 个词`}飞一局</span>
      <span class="flight-arrow" aria-hidden="true">↗</span></a>`;
  }

  function mixedBatch(lesson) {
    const byNeed = (a, b) => Number(Boolean(state.pending[b.base])) - Number(Boolean(state.pending[a.base])) ||
      (state.reviewSchedule[a.base]?.due ?? 0) - (state.reviewSchedule[b.base]?.due ?? 0) ||
      (state.reviewSchedule[a.base]?.last ?? 0) - (state.reviewSchedule[b.base]?.last ?? 0);
    const recent = getWords(lesson).sort(byNeed).slice(0, 2);
    const older = lessons.filter(item => item.id !== lesson.id && state.completed[item.id])
      .flatMap(getWords).sort(byNeed);
    if (!older.length) return [];
    // Give two earlier lessons a chance to come back, even when one has many words due.
    const first = older[0];
    const other = older.find(word => wordIndex.get(word.base).lesson !== wordIndex.get(first.base).lesson);
    return [...new Set([first, recent[0], other || older[1], recent[1], ...older].filter(Boolean))].slice(0, reviewLimit);
  }

  function recapActions(lesson, record, justFinished, milestone) {
    const words = getWords(lesson);
    const flight = location.hash.includes("?") ? recordFlightResult(lesson) : null;
    const needsPractice = reviewWords(lesson.id);
    const mixed = milestone ? mixedBatch(lesson) : [];
    const next = recommended(lesson.id);
    const nextLink = next ? `<a class="underlink" href="#lesson/${next.id}">学下一节</a>` : "";
    const action = milestone || !next ? primaryLink("回首页", "home") : primaryLink("学下一节", `lesson/${next.id}`);
    return `<section class="recap-end" aria-label="学习结果">
      <p>${flight ? "飞行中独立拼对" : justFinished ? "本节独立拼对" : "上次独立拼对"} <b class="finish-count">${flight ? flight.cleared : record.first} / ${flight ? flight.bases.length : words.length}</b> 组
        ${needsPractice.length ? ` · ${needsPractice.length} 组待复习` : ""}</p>
      ${flight?.reclaimed.length ? `<p>你用 ${english(flight.reclaimed.join("、"))} 夺回了护盾！再独立拼一次吧。</p>` : ""}
      ${needsPractice.length ? `<div class="recap-retry">${reviewList(needsPractice)}
        ${button(needsPractice.length === 1 ? "再拼这个词" : `再拼这 ${needsPractice.length} 个词`, "review-lesson", "secondary")}</div>` : ""}
      <div class="practice-options"><div class="actions">
        ${action}${milestone ? nextLink : next ? '<a class="underlink" href="#home">回首页</a>' : ""}
        ${!justFinished ? button("重学本节", "restart", "underlink") : ""}</div>
        ${flightLink(words, "lesson/" + lesson.id)}</div>
      ${mixed.length ? `<div class="mixed-practice">
        ${button("新旧词混练", "review-mixed", "secondary")}
        ${english(mixed.map(word => word.base).join(" · "))}</div>` : ""}</section>`;
  }

  function localDay(time = Date.now()) {
    return Math.floor((time - new Date(time).getTimezoneOffset() * 60000) / 86400000);
  }

  function reviewWords(filter) {
    return lessons.flatMap(lesson => filter && filter !== lesson.id ? [] : getWords(lesson).filter(word => state.pending[word.base]));
  }

  function reviewQueue() {
    const today = localDay();
    const due = Object.entries(state.reviewSchedule).filter(([, plan]) => plan.due <= today)
      .map(([base]) => wordIndex.get(base)?.word).filter(Boolean);
    return [...new Set([...reviewWords(), ...due])].sort((a, b) => {
      const aPlan = state.reviewSchedule[a.base];
      const bPlan = state.reviewSchedule[b.base];
      return Number(Boolean(state.pending[b.base])) - Number(Boolean(state.pending[a.base])) ||
        (aPlan?.due ?? 0) - (bPlan?.due ?? 0) || (aPlan?.last ?? 0) - (bPlan?.last ?? 0);
    });
  }

  function recordFlightResult(lesson = null) {
    const params = new URLSearchParams(location.hash.split("?")[1]);
    const run = params.get("run");
    if (!run) return;
    try { history.replaceState(null, "", lesson ? "#lesson/" + lesson.id : "#review"); } catch {}
    const previous = state.flightRuns ??= [];
    if (previous.includes(run) || run.length > 100) return;
    const clean = new Set((params.get("clean") || "").split(","));
    const retry = new Set((params.get("retry") || "").split(","));
    const reclaimed = new Set((params.get("recovered") || "").split(","));
    const scope = lesson ? getWords(lesson) : reviewQueue();
    const batch = scope.filter(word => state.completed[wordIndex.get(word.base).lesson.id] &&
      (clean.has(word.base) || retry.has(word.base))).slice(0, lesson ? scope.length : reviewLimit);
    if (!batch.length) return;
    const runResult = makeReviewRun(batch, lesson?.id);
    runResult.flight = true;
    for (const {base} of batch) recordReviewAnswer(runResult, base, !retry.has(base));
    runResult.reclaimed = runResult.missed.filter(base => reclaimed.has(base));
    previous.push(run);
    if (previous.length > 30) previous.shift();
    return runResult;
  }

  function reviewBatch(queue = reviewQueue()) {
    const batch = queue.slice(0, reviewLimit);
    const recall = queue.find(word => !state.pending[word.base]);
    if (recall && batch.every(word => state.pending[word.base])) batch[batch.length - 1] = recall;
    return batch;
  }

  function makeReviewRun(words, lesson = null) {
    return { lesson, bases: words.map(word => word.base), index: 0, cleared: 0, recovered: 0, missed: [], attempt: null };
  }

  function reviewList(words, upcoming = false) {
    return `<ul class="${upcoming ? "upcoming-words" : "review-words"}" aria-label="${upcoming ? "其余待复习的词" : "待复习的词"}">${words.map(word => `<li>
      <strong lang="en">${escape(word.base)}</strong><span>${escape(word.gloss)}</span></li>`).join("")}</ul>`;
  }

  function reviewRound(run) {
    const word = wordIndex.get(run.bases[run.index])?.word;
    if (word) {
      const instruction = word.past.length > 1 ? "写出两个过去式" : "写出过去式";
      return `<section class="study-review is-spelling">${heading(instruction)}
        ${spellForm(word, run.index + 1, run.bases.length, run.attempt?.wrong)}</section>`;
    }
    const remaining = run.missed.map(base => wordIndex.get(base).word);
    const extra = run.lesson ? 0 : reviewQueue().filter(word => !run.bases.includes(word.base)).length;
    const result = `独立拼对 ${run.cleared} / ${run.bases.length} 组。` + (extra ? `另有 ${extra} 组待复习。` : "");
    const title = run.flight
      ? `<div class="flight-result">${heading("飞行复习结果", result)}
          <img src="./学习室/场景/拦截机.webp" alt=""></div>`
      : heading("复习完成", result);
    return title +
      (run.flight && run.reclaimed.length ? `<p class="review-gain">你用 ${english(run.reclaimed.join("、"))} 夺回了护盾！趁还记得，再独立拼一次。</p>` : "") +
      (run.recovered ? `<p class="review-gain">${run.recovered} 组上次需要帮助，这次独立拼对了。</p>` : "") +
      (remaining.length ? `<section class="paper review-ledger"><h2>还要再练</h2>${reviewList(remaining)}
        <div class="actions">${button(remaining.length === 1 ? "再拼一次" : "再拼这些词", "review-again")}</div></section>` : "") +
      `<div class="actions">${run.lesson ? primaryLink("回本节梳理", `lesson/${run.lesson}`) : remaining.length ? '<a class="underlink" href="#home">回首页</a>' : primaryLink("回首页", "home")}
        ${extra ? button("查看待复习的词", "review-list", "underlink") : ""}</div>`;
  }

  function review() {
    if (location.hash.startsWith("#review?")) reviewRun = recordFlightResult() || reviewRun;
    if (reviewRun) return reviewRound(reviewRun);
    const queue = reviewQueue();
    const batch = reviewBatch(queue);
    const description = batch.length ? `这次复习 ${batch.length} 个词` : "今天没有到期的词。";
    const later = queue.filter(word => !batch.includes(word));
    return `<section class="study-review">${heading("复习", description)}
      <div class="paper review-ledger">${batch.length ? `${reviewList(batch)}
        <div class="practice-options">${button("直接拼写", "start-review")}${flightLink(batch, "review")}</div>
        ${later.length ? `<details class="upcoming"><summary>其余 ${later.length} 个待复习的词</summary>${reviewList(later, true)}</details>` : ""}` :
        primaryLink("回首页", "home")}</div></section>`;
  }

  function render(options = {}) {
    displayedDay = localDay();
    const route = readRoute();
    const previous = options.keepFocus ? document.activeElement : null;
    const key = previous?.dataset.action;
    const value = previous?.dataset.value;
    const audio = previous?.dataset.audio;
    let html;
    if (route.page === "lesson") html = lessonScreen(byId.get(route.arg));
    else if (route.page === "library") html = catalog(route.arg, route.sub);
    else if (route.page === "review") html = review();
    else html = home();
    main.innerHTML = html;
    // Resume a checked word as it was, including any help the student received.
    if (route.page === "lesson" && main.querySelector(".spell-form")) {
      const item = currentSpelling();
      if (item?.attempt.correct || item?.attempt.assisted) showSpellingResult(item);
    }
    document.querySelector(".site-header").hidden = route.page === "lesson";
    if (activeAudio) {
      const nextButton = [...main.querySelectorAll("[data-audio]")].find(el => el.dataset.audio === activeAudio.path);
      if (nextButton) {
        activeAudio.button = nextButton;
        activeAudio.previous = nextButton.textContent;
        nextButton.textContent = "停止播放";
        nextButton.setAttribute("aria-pressed", "true");
      } else stopAudio();
    }
    for (const link of document.querySelectorAll("[data-nav]")) {
      if (link.dataset.nav === route.page) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    save(!options.syncOnly);
    if (options.focusAction) {
      main.querySelector(`[data-action="${options.focusAction}"]`)?.focus({ preventScroll: true });
    } else if (key) {
      const replacement = [...main.querySelectorAll("[data-action]")].find(el => el.dataset.action === key && el.dataset.value === value && el.dataset.audio === audio && !el.disabled);
      (replacement || main.querySelector('[data-action="next-round"], .operations button:not(:disabled), .keybank button:not(:disabled), [data-action="trace"]:not(:disabled), [data-action="rule-card"], [data-action="rule-apply"]:not(:disabled), [data-action="rule-sleeve"], [data-action="story-start"]'))?.focus({ preventScroll: true });
    } else if (options.focusHeading) {
      main.querySelector("h1")?.focus({ preventScroll: true });
    }
    if (options.top) window.scrollTo(0, 0);
  }

  function flyArchiveCards() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const destinations = main.querySelectorAll("[data-archive-target]");
    main.querySelectorAll("[data-archive-source]").forEach((source, index) => {
      const destination = destinations[index];
      const from = source.getBoundingClientRect();
      const to = destination.getBoundingClientRect();
      if (to.top > innerHeight || from.bottom < 0) return;
      const tag = document.createElement("span");
      tag.className = "flying-tag";
      tag.setAttribute("aria-hidden", "true");
      tag.lang = "en";
      tag.textContent = source.textContent;
      tag.style.left = `${from.left}px`;
      tag.style.top = `${from.top}px`;
      document.body.append(tag);
      const travel = `translate(${to.left - from.left + 8}px, ${to.top - from.top + 8}px)`;
      const timing = { duration: 590, delay: index * 70, easing: "ease-in-out", fill: "both" };
      const flight = tag.animate([{ opacity: 1 }, { opacity: .95, transform: travel, offset: .81 }, { opacity: 0, transform: travel }], timing);
      destination.animate([{ color: "transparent" }, { color: "transparent", offset: .84 }, { color: getComputedStyle(destination).color }],
        { ...timing, fill: "backwards" });
      flight.onfinish = () => tag.remove();
      flight.oncancel = () => tag.remove();
    });
  }

  function archiveAction(round, view, action, value) {
    const index = archiveCaseIndex(round, view);
    const active = round.cases[index];
    if (action === "archive-next" && view.traced?.includes(index) && !view.done) {
      view.archiveCase = index + 1;
      render({ top: true, focusHeading: true });
      return;
    }
    if (action !== "trace" || view.traced?.includes(index) || view.clues.includes(value)) return;
    if (!active.sources.some((_, clue) => `${index}:${clue}` === value)) return;
    view.clues.push(value);
    if (!active.sources.every((_, clue) => view.clues.includes(`${index}:${clue}`))) {
      render({ focusAction: "trace" });
      return;
    }
    view.archiveCase = index;
    (view.traced ??= []).push(index);
    view.done = view.traced.length === round.cases.length;
    render({ focusAction: view.done ? "next-round" : "archive-next" });
    flyArchiveCards();
  }

  function activityAction(lesson, session, action, value) {
    if (ruleWork[lesson.id]) {
      ruleActivityAction(lesson, session, action, value);
      return;
    }
    if (action === "next-round") {
      if (lesson.kind === "history" && !getRound(session).done) return;
      session.stage = "spell";
      stopAudio();
      render({ top: true, focusHeading: true });
      main.querySelector(".spell-form input")?.focus({ preventScroll: true });
      return;
    }
    if (lesson.kind === "sound") {
      soundStories.action(lesson, session, action, value);
      return;
    }
    archiveAction(lesson.rounds[session.round], getRound(session), action, value);
  }

  function currentSpelling() {
    const route = readRoute();
    if (route.page === "review" && reviewRun) {
      const word = wordIndex.get(reviewRun.bases[reviewRun.index])?.word;
      return { word, attempt: (reviewRun.attempt ??= {}), practice: true, run: reviewRun };
    }
    if (route.page !== "lesson") return null;
    const lesson = byId.get(route.arg);
    const session = getSession(lesson.id);
    const word = getWords(lesson).find(item => !session.spelling[item.base]?.done);
    if (!word) return null;
    return { word, attempt: (session.spelling[word.base] ??= {}), lesson, session };
  }

  function resolveSpelling(item, assisted) {
    item.attempt.assisted = assisted;
    item.attempt.correct = !assisted;
    showSpellingResult(item);
    // The answer counts now, even if the student leaves before tapping Next.
    if (item.practice) recordReviewAnswer(item.run, item.word.base, !assisted && !item.attempt.wrong);
    save();
  }

  function showSpellingResult(item) {
    const { word, attempt } = item;
    const form = main.querySelector("form");
    const fields = [...form.querySelectorAll("input")];
    const message = form.querySelector(".spell-feedback");
    message.removeAttribute("data-error");
    form.dataset.resolved = attempt.assisted ? "assisted" : "correct";
    if (attempt.assisted) {
      message.textContent = `答案是 ${pastText(word)}。下次会再练这个词。`;
    } else if (attempt.wrong) {
      message.textContent = "拼对了。这组会留在复习里。";
    } else message.textContent = "独立拼对了。";
    fields.forEach((field, index) => {
      field.value = word.past[index];
      field.readOnly = true;
      field.removeAttribute("aria-invalid");
    });
    form.querySelector('[type="submit"]').hidden = true;
    form.querySelector('[data-action="reveal-spelling"]').hidden = true;
    const lastWord = !item.practice && getWords(item.lesson).every(other => other === word || item.session.spelling[other.base]?.done);
    const lastReview = item.practice && item.run.index + 1 === item.run.bases.length;
    const actionText = lastReview ? "看复习结果" : lastWord ? "看本节结果" : "下一个词";
    form.insertAdjacentHTML("beforeend", `<div class="actions">${button(actionText, "next-spelling")}</div>`);
    form.querySelector('[data-action="next-spelling"]').focus({ preventScroll: true });
  }

  function recordReviewAnswer(run, base, independent) {
    const neededHelp = Boolean(state.pending[base]);
    scheduleReview(base, independent, neededHelp);
    if (independent) {
      delete state.pending[base];
      run.cleared++;
      if (neededHelp) run.recovered++;
    } else run.missed.push(base);
    run.index++;
    run.attempt = null;
  }

  function advanceSpelling() {
    if (readRoute().page === "lesson") {
      const item = currentSpelling();
      if (!item?.word) return;
      item.attempt.done = true;
      if (getWords(item.lesson).every(word => item.session.spelling[word.base]?.done)) {
        recordLesson(item.lesson, item.session);
      }
    }
    render({ top: true, focusHeading: true });
    main.querySelector("form input")?.focus({ preventScroll: true });
  }

  function scheduleReview(base, independent, neededHelp) {
    const lesson = wordIndex.get(base).lesson;
    const now = Date.now();
    const today = localDay(now);
    if (!independent) {
      state.pending[base] = lesson.id;
      state.reviewSchedule[base] = { level: 0, due: today, last: now };
      return;
    }
    const previous = state.reviewSchedule[base];
    const level = previous?.level ?? 0;
    const afterDelay = previous && previous.due <= today && localDay(previous.last) < today && !neededHelp;
    const nextLevel = afterDelay ? Math.min(level + 1, reviewIntervals.length - 1) : level;
    const due = previous?.due > today ? previous.due : today + reviewIntervals[nextLevel];
    state.reviewSchedule[base] = { level: nextLevel, due, last: now };
  }

  function recordLesson(lesson, session) {
    const firstCompletion = !state.completed[lesson.id];
    const words = getWords(lesson);
    const passed = words.filter(word => session.spelling[word.base]?.correct && !session.spelling[word.base]?.wrong);
    const clean = new Set(passed.map(word => word.base));
    for (const word of words) {
      scheduleReview(word.base, clean.has(word.base), Boolean(state.pending[word.base]));
      if (clean.has(word.base)) delete state.pending[word.base];
    }
    state.completed[lesson.id] = { first: passed.length };
    recentCompletion = { id: lesson.id, milestones: firstCompletion ? completionMilestones(lesson) : [] };
    delete state.sessions[lesson.id];
    if (state.last === lesson.id) state.last = null;
  }

  function startReview(lesson = null, batch = reviewBatch(lesson ? reviewWords(lesson) : reviewQueue())) {
    if (!batch.length) return;
    reviewRun = makeReviewRun(batch, lesson);
    if (readRoute().page !== "review") location.hash = "review";
    else {
      render({ top: true, focusHeading: true });
      main.querySelector("form input")?.focus({ preventScroll: true });
    }
  }

  function showReviewList() {
    reviewRun = null;
    render({ top: true, focusHeading: true });
  }

  document.querySelector('[data-nav="review"]').addEventListener("click", event => {
    if (readRoute().page !== "review" || !reviewRun || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showReviewList();
  });

  main.addEventListener("click", event => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    const { action, value, audio } = control.dataset;
    if (action === "audio") {
      playAudio(audio, control);
      return;
    }
    if (action === "review-list") return showReviewList();
    if (action === "next-spelling") return advanceSpelling();
    if (action === "reveal-spelling") {
      const item = currentSpelling();
      if (!item?.word) return;
      resolveSpelling(item, true);
      return;
    }
    const route = readRoute();
    const lesson = byId.get(route.arg);
    if (action === "start-review" || action === "review-lesson") startReview(action === "review-lesson" ? lesson.id : null);
    else if (action === "review-mixed") startReview(lesson.id, mixedBatch(lesson));
    else if (action === "review-again") startReview(reviewRun.lesson, reviewRun.missed.map(base => wordIndex.get(base).word));
    else if (action === "restart") {
      delete state.sessions[lesson.id];
      getSession(lesson.id);
      stopAudio();
      if (location.hash === `#lesson/${lesson.id}`) render({ top: true, focusHeading: true });
      else {
        save();
        location.hash = `lesson/${lesson.id}`;
      }
    } else if (route.page === "lesson" && state.sessions[lesson.id]) {
      const session = state.sessions[lesson.id];
      const board = lessonBoards.get(lesson.id);
      if (board && action.startsWith(board.prefix)) {
        board.controller.action(session, action, value, lesson);
        return;
      }
      const plan = ruleWork[lesson.id];
      if (action === "rule-reveal" && session.stage === "intro" && plan) {
        groupWork(session, plan).revealed = true;
        render({ focusAction: "activity" });
      } else if (action === "rule-demo" && session.stage === "intro" && plan?.compact) {
        session.stage = "activity";
        ruleActivityAction(lesson, session, action, value);
      } else if (action === "activity" && session.stage === "intro") {
        session.stage = "activity";
        stopAudio();
        render({ top: true, focusHeading: true });
      } else if (action === "rule-spell" && (session.stage === "explain" || (session.stage === "activity" && plan?.compact))) {
        session.stage = "spell";
        render({ top: true, focusHeading: true });
        main.querySelector("form input")?.focus({ preventScroll: true });
      } else if (session.stage === "activity") activityAction(lesson, session, action, value);
    }
  });

  main.addEventListener("change", event => {
    if (event.target.id !== "rule-filter") return;
    const topic = event.target.value;
    location.hash = `library/rules${topic ? `/${topic}` : ""}`;
  });

  main.addEventListener("input", event => {
    if (!event.target.matches(".spell-form input")) return;
    event.target.removeAttribute("aria-invalid");
    // Keep the helpful spelling clue visible while the student tries again.
    if (!event.target.form.querySelector('[aria-invalid="true"]')) {
      event.target.form.querySelector(".spell-feedback").removeAttribute("data-error");
    }
  });

  main.addEventListener("submit", event => {
    if (!event.target.matches(".spell-form")) return;
    event.preventDefault();
    const item = currentSpelling();
    if (!item?.word) return;
    const fields = [...event.target.querySelectorAll("input")];
    if (fields.some(field => field.readOnly)) return;
    const answers = fields.map(field => normalize(field.value));
    const message = event.target.querySelector(".spell-feedback");
    if (answers.some(answer => !answer)) {
      message.textContent = "填好后核对，卡住了可以看答案。";
      message.setAttribute("data-error", "");
      event.target.querySelector('[data-action="reveal-spelling"]').hidden = false;
      fields[answers.indexOf("")].focus();
      return;
    }
    // Accept either order for two forms, but count each correct spelling only once.
    const remaining = [...item.word.past];
    const retry = fields.filter((field, index) => {
      const match = remaining.indexOf(answers[index]);
      if (match < 0) return true;
      remaining.splice(match, 1);
      field.removeAttribute("aria-invalid");
      return false;
    });
    if (!retry.length) {
      resolveSpelling(item, false);
      return;
    }
    if (item.practice && !item.attempt.wrong) scheduleReview(item.word.base, false);
    item.attempt.wrong = true;
    save();
    const lessonId = item.lesson?.id || wordIndex.get(item.word.base)?.lesson.id;
    message.textContent = item.word.hint || ruleGuide.hint(lessonId, item.word.base) || "再想想刚才的改法。";
    event.target.querySelector('[data-action="reveal-spelling"]').hidden = false;
    message.setAttribute("data-error", "");
    for (const field of retry) field.setAttribute("aria-invalid", "true");
    retry[0].focus();
    retry[0].select();
  });

  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    main.focus();
  });

  // A background tab or back/forward cache may predate the last flight.
  // Re-read before the next action, without writing a stale page back.
  function syncProgress() {
    const next = readState();
    if (JSON.stringify(state) === JSON.stringify(next)) return;
    const route = readRoute();
    const keepSession = route.page === "lesson" &&
      JSON.stringify(next.sessions[route.arg]) === JSON.stringify(state.sessions[route.arg]) &&
      state.sessions[route.arg];
    // Opening an unrelated lesson in a second tab should not erase a half-typed word.
    const keepReview = route.page === "review" && reviewRun && main.querySelector(".spell-form") &&
      reviewRun.bases.every(base => next.pending[base] === state.pending[base] &&
        JSON.stringify(next.reviewSchedule[base]) === JSON.stringify(state.reviewSchedule[base]));
    state = next;
    if (keepSession || keepReview) {
      if (keepSession) state.sessions[route.arg] = keepSession;
      save(false);
      return;
    }
    reviewRun = null;
    recentCompletion = null;
    stopAudio();
    render({ syncOnly: true });
  }
  window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) syncProgress();
  });
  function refreshDueWords() {
    if (document.hidden || displayedDay === localDay()) return;
    // Keep the active spelling field intact when a tablet wakes up the next day.
    if (reviewRun || readRoute().page === "lesson") save(false);
    else render({ syncOnly: true });
  }
  window.addEventListener("focus", refreshDueWords);
  document.addEventListener("visibilitychange", refreshDueWords);
  window.addEventListener("pageshow", event => {
    if (event.persisted) syncProgress();
    refreshDueWords();
  });
  window.addEventListener("hashchange", event => {
    const route = readRoute();
    const previousHash = new URL(event.oldURL).hash;
    const returning = route.page === "library" && catalogOrigin && catalogOrigin.hash === location.hash &&
      previousHash === `#lesson/${catalogOrigin.id}`;
    const previousCard = route.page === "lesson" && main.querySelector(`.lesson-card[href="#lesson/${route.arg}"]`);
    if (previousCard) {
      catalogOrigin = { id: route.arg, hash: previousHash, top: previousCard.getBoundingClientRect().top };
    } else if (!returning) catalogOrigin = null;
    stopAudio();
    if (readRoute().page !== "review") reviewRun = null;
    render({ top: true, focusHeading: !returning });
    if (returning) {
      const card = main.querySelector(`.lesson-card[href="#lesson/${catalogOrigin.id}"]`);
      if (card) {
        const desiredTop = Math.max(12, Math.min(catalogOrigin.top, innerHeight - card.offsetHeight - 12));
        window.scrollBy(0, card.getBoundingClientRect().top - desiredTop);
        card.focus({ preventScroll: true });
      }
      catalogOrigin = null;
    }
  });

  const soundStories = window.PHOENIX_STORIES.create({main, escape, english, button, heading, scene, audioPath, pair, getRound, stopAudio, render, assets});
  const ruleGuide = window.PHOENIX_RULE_GUIDE.create({ escape, getWords, pair, ruleWork });
  const boardContext = {main, escape, button, heading, scene, render, getWords, pastText, ruleWork, tileMotion, ruleSummary: ruleGuide.render};
  const lessonBoards = new Map([
    { ids: ["ake"], module: window.PHOENIX_JUNCTION, prefix: "junction-", separateRule: true },
    { ids: ["ee-short", "same", "prefix", "do", "have", "lie", "see"], module: window.PHOENIX_PRINT_BOARD, prefix: "press-" },
    { ids: ["gh-tails", "vowel-u"], module: window.PHOENIX_CONTRAST_BOARD, prefix: "contrast-", separateRule: true },
    { ids: ["ew", "ould", "ear-ore", "ind-ound", "short-o"], module: window.PHOENIX_FAMILY_BOARD, prefix: "family-" },
    { ids: ["vowel-o", "vowel-a", "ending-t", "held-told"], module: window.PHOENIX_SORT_BENCH, prefix: "bench-", separateRule: true }
  ].flatMap(({ids, module, prefix, separateRule}) => {
    const board = { controller: module.create(boardContext), prefix, separateRule };
    return ids.map(id => [id, board]);
  }));
  render();
})();
