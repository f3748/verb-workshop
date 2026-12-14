"use strict";

window.PHOENIX_SORT_BENCH = {
  create({ main, escape, button, heading, scene, render, getWords, pastText }) {
    const motion = window.PHOENIX_TILE_MOTION;
    const tailTools = [
      ["remove", "摘掉最后的 e"],
      ["replace", "把 i 换成 o"]
    ];
    const oldTools = [
      ["middle", "只换中间的元音"],
      ["tail", "整段换成 -old"]
    ];
    const benches = {
      "vowel-o": {
        samples: ["hide", "ride"],
        start: "hide 和 ride 都带着 -ide。看看印过之后，哪块字母动了。",
        reveal: "试印两张 -ide 样卡",
        prompt: "bite 和 write 也有一样的词尾。对照目标，给每张卡选一个改法。",
        finish: "-ide 的两张走了不同的路，-ite 的两张也是。看看哪些词能用同一个改法。",
        tasks: [
          { base: "bite", answer: "remove", choices: tailTools, group: 0, cue: "从 bite 到 bit，少了哪一块？", done: "跟 hide 一样，末尾的 e 下来了。" },
          { base: "write", answer: "replace", choices: tailTools, group: 1, cue: "从 write 到 wrote，末尾的 e 还在。再看看中间。", done: "跟 ride 一样，i 换成了 o。" }
        ],
        related: [["也把 i 换成 o", ["drive", "rise", "arise", "shine", "win"]]]
      },
      "vowel-a": {
        samples: ["sing", "swim"],
        start: "sing 和 swim 都有一块 i。把同一个 a 印上去，看看哪一块让位。",
        reveal: "试印两张样卡",
        prompt: "这块 a 还能用三次。对照目标，在每张卡上点出给它让位的字母。",
        stamp: "a",
        finish: "三种不同的元音都给 a 让了位。看看同样改法还能带动哪些卡。",
        tasks: [
          { base: "ring", answer: "1", slots: "all", group: 0, cue: "对照 ring 和 rang，只有一个位置变了。", done: "i 把位置让给 a。" },
          { base: "come", answer: "1", slots: "all", group: 1, cue: "came 的 e 留在最后。a 应该换掉谁？", done: "这次是 o。末尾的 e 留着。" },
          { base: "run", answer: "1", slots: "all", group: 2, cue: "ran 还保留开头的 r 和末尾的 n。", done: "u 也能把位置让给 a。" }
        ],
        related: [["跟 ring 一样，把 i 换成 a", ["begin", "drink", "give", "sit"]], ["跟 come 一样，把 o 换成 a", ["become"]]]
      },
      "ending-t": {
        samples: ["bend", "deal"],
        start: "bend 和 deal 的过去式都以 t 结尾。看看这块 t 是换来的，还是添上的。",
        reveal: "试印两张带 t 的样卡",
        prompt: "把 send 和 mean 变成过去式。点最后一个字母就把它换成 t，点「+」就在末尾添 t。",
        stamp: "t",
        follow: "leave 和 lose 的过去式也以 t 结尾。对照目标，选出每张卡要换掉的词尾。",
        finish: "同样以 t 结尾，有的换一块，有的添一块，也有的要重排一截。",
        tasks: [
          { base: "send", answer: "3", slots: "last", group: 0, cue: "sent 和 send 一样长。看看 t 应该接到哪里。", done: "t 顶掉 d，词卡长度不变。" },
          { base: "mean", answer: "append", slots: "last", group: 1, cue: "meant 里完整保留了 mean。给 t 腾个新位置。", done: "这个 t 接在原来的 n 后面。" },
          { base: "leave", answer: "ave", choices: [["ave", "换掉 -ave"], ["ve", "换掉 -ve"]], round: 1, group: 0,
            cue: "left 的开头是 le。看这两块字母后面要换掉哪一段。", done: "le 保留，-ave 换成 -ft。" },
          { base: "lose", answer: "e", choices: [["se", "换掉 -se"], ["e", "换掉 -e"]], round: 1, group: 1,
            cue: "lost 里还看得见 los。往后数，哪块要换？", done: "los 保留，只把 e 换成 t。" }
        ],
        related: [["跟 send 一样，把 d 换成 t", ["build", "lend", "spend"]]]
      },
      "held-told": {
        samples: ["hold", "sell"],
        markedTail: "old",
        start: "hold 原来带着 -old。试印两张样卡，看看翻到过去式以后，在哪张还能找到它。",
        reveal: "追一下 -old",
        prompt: "再来两张。看目标里哪些字母原样留下，决定要换一个元音还是整段词尾。",
        finish: "hold 原来带着 -old，sell 和 tell 印完才有 -old。fall 和 hold 都只换中间的元音。",
        tasks: [
          { base: "fall", answer: "middle", choices: oldTools, group: 1, cue: "fell 最后还是 ll。再看看最中间的一块。", done: "跟 hold 一样，只把中间的元音换成 e。" },
          { base: "tell", answer: "tail", choices: oldTools, tail: "old", group: 0, cue: "told 末尾是 -old，看看 tell 要换下多长一段。", done: "跟 sell 一样，-ell 整段换成 -old。" }
        ]
      }
    };

    function getView(session, lesson, bench) {
      if (session.sortBench) return session.sortBench;
      const old = session.groupWork;
      const solved = bench.tasks.filter(task => {
        if (!old) return false;
        // Older copies had run in its own round.
        if (lesson.id === "vowel-a" && old.round === 1 && task.base === "run") return old.solved?.includes(0);
        const round = task.round || 0;
        return old.round > round || (old.round === round && old.solved?.includes(task.group));
      }).map(task => task.base);
      return session.sortBench = {
        open: session.stage === "activity" || Boolean(old?.revealed),
        solved
      };
    }

    function motionData(base) {
      return `data-motion-word="${base}" data-motion-base="${base}"`;
    }

    function sampleCard(word, open, tail) {
      const base = word.base;
      const past = pastText(word);
      const original = tail ? motion.tailWord(base, tail) : `<span lang="en">${escape(base)}</span>`;
      return `<article class="sort-bench-sample">
        <div><span class="sort-bench-label">原形</span> ${original}</div>
        <span class="sort-bench-arrow" aria-hidden="true">→</span>
        <div><span class="sort-bench-label">${open ? "过去式" : "待试印"}</span>
          <div class="sort-bench-proof" ${motionData(base)}>
            ${open ? motion.glyphs(base, past, { sharedTail: tail }) : motion.glyphs(base, base)}
          </div>
        </div>
      </article>`;
    }

    function wordSlots(task) {
      const { base, slots } = task;
      const tail = base.length - 1;
      const tiles = [...base].map((letter, index) => {
        const movable = slots === "all" || index === tail;
        const tile = `data-tile="old-${index}"`;
        return movable ? button(letter, "bench-slot", "sort-bench-slot",
          `data-value="${base}:${index}" ${tile} lang="en" aria-label="${base} 第 ${index + 1} 个字母 ${letter}"`)
          : `<span ${tile} class="sort-bench-slot sort-bench-fixed" aria-hidden="true">${letter}</span>`;
      }).join("");
      const empty = slots === "last" ? button("+", "bench-slot", "sort-bench-slot sort-bench-empty",
        `data-value="${base}:append" aria-label="在 ${base} 末尾添一块 t"`) : "";
      return `<div class="sort-bench-slots" lang="en" role="group" aria-label="${base}">${tiles}${empty}</div>`;
    }

    function taskCard(task, view, word) {
      const { base, choices, slots, done } = task;
      const solved = view.solved.includes(base);
      const past = pastText(word);
      const original = solved || !slots ? motion.glyphs(base, solved ? past : base, { sharedTail: task.tail }) : wordSlots(task);
      return `<article class="sort-bench-task${solved ? " is-done" : ""}" data-bench-task="${base}">
        <h2><span lang="en">${base}</span><span class="sort-bench-gloss">${escape(word.gloss)}</span></h2>
        <div class="sort-bench-type" ${motionData(base)}>${original}</div>
        ${solved ? `<p class="sort-bench-done">${done}</p>` : `<p class="sort-bench-target">目标 <strong lang="en">${escape(past)}</strong></p>
          ${choices ? `<div class="sort-bench-tools" role="group" aria-label="给 ${base} 选改法">${choices.map(([key, label]) => button(label,
            "bench-apply", "sort-bench-tool", `data-value="${base}:${key}" aria-label="${base} ${label}"`)).join("")}</div>` : ""}`}
        ${view.feedbackFor === base ? `<p class="sort-bench-feedback" role="status" data-error>${task.cue}</p>` : ""}
      </article>`;
    }

    function visibleTasks(bench, view) {
      if (bench.follow && !bench.tasks.filter(task => !task.round).every(task => view.solved.includes(task.base))) {
        return bench.tasks.filter(task => !task.round);
      }
      return bench.tasks;
    }

    function board(lesson, session) {
      const bench = benches[lesson.id];
      const view = getView(session, lesson, bench);
      const words = new Map(getWords(lesson).map(word => [word.base, word]));
      const available = visibleTasks(bench, view);
      const done = view.solved.length === bench.tasks.length;
      const remaining = available.filter(task => !view.solved.includes(task.base));
      const prompt = done ? bench.finish : !view.open ? bench.start
        : bench.follow && available.length === bench.tasks.length ? bench.follow
        : lesson.id === "vowel-a" && view.solved.length
          ? `还剩 ${remaining.length} 张卡。对照目标，点出要换成 a 的字母。` : bench.prompt;
      return `<div class="activity-banner sort-bench-banner"><img src="${scene(lesson.kind, lesson.cover)}" alt="">${heading(lesson.title)}</div>
        <section class="sort-bench" aria-label="字母排版台">
          <p class="sort-bench-prompt">${prompt}</p>
          <div class="sort-bench-samples">
            ${bench.samples.map(base => sampleCard(words.get(base), view.open, bench.markedTail)).join("")}
          </div>
          ${view.open ? `<div class="sort-bench-works">
            ${bench.stamp && !done && (!bench.follow || available.length < bench.tasks.length)
              ? `<span class="sort-bench-stamp" lang="en" aria-label="待放入的字母 ${bench.stamp}">${bench.stamp}</span>` : ""}
            <div class="sort-bench-tasks">${available.map(task => taskCard(task, view, words.get(task.base))).join("")}</div>
          </div>` : `<div class="actions">${button(bench.reveal, "bench-open")}</div>`}
          ${done ? `${bench.related ? `<div class="sort-bench-related">${bench.related.map(([label, bases]) => `<div>
            <h2>${label}</h2><p>${bases.map(base => `<span lang="en">${base} <span aria-hidden="true">→</span> ${escape(pastText(words.get(base)))}</span>`).join("")}</p>
          </div>`).join("")}</div>` : ""}
            <div class="actions">${button("看拼写规则", "bench-explain")}</div>` : ""}
        </section>`;
    }

    function action(session, name, value, lesson) {
      const bench = benches[lesson.id];
      if (session.stage !== "intro" && session.stage !== "activity") return;
      const view = getView(session, lesson, bench);
      if (name === "bench-explain" && view.solved.length === bench.tasks.length) {
        session.stage = "explain";
        render({ top: true, focusHeading: true });
        return;
      }
      const available = visibleTasks(bench, view);
      let movers = [];
      let stamp;
      if (name === "bench-open" && !view.open) {
        view.open = true;
        session.stage = "activity";
        movers = bench.samples;
      } else if (view.open && (name === "bench-apply" || name === "bench-slot")) {
        const [base, choice] = value.split(":");
        const task = available.find(item => item.base === base);
        if (!task || view.solved.includes(base)) return;
        if (choice !== task.answer) {
          view.feedbackFor = base;
          render({ keepFocus: true });
          return;
        }
        view.solved.push(base);
        movers = [base];
        if (task.slots) stamp = main.querySelector(".sort-bench-stamp")?.getBoundingClientRect();
        session.stage = "activity";
      } else return;

      const prior = motion.capture(main, movers);
      const next = visibleTasks(bench, view).find(task => !view.solved.includes(task.base));
      view.feedbackFor = null;
      const focusAction = next ? next.slots ? "bench-slot" : "bench-apply" : "bench-explain";
      render({ focusAction });
      motion.play(main, movers, prior);
      if (prior && stamp) {
        const changed = main.querySelector(`[data-bench-task="${movers[0]}"] .motion-glyph.changed`);
        if (changed) {
          changed.getAnimations().forEach(animation => animation.cancel());
          const slot = changed.getBoundingClientRect();
          changed.animate([
            { transform: `translate(${stamp.left - slot.left}px, ${stamp.top - slot.top}px)` },
            { transform: "none" }
          ], { duration: 430, easing: "cubic-bezier(.25,.75,.27,1)" });
        }
      }
    }

    return { board, action };
  }
};
