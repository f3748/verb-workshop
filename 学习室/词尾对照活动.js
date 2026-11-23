"use strict";

window.PHOENIX_CONTRAST_BOARD = {
  create({main, escape, button, heading, scene, render, getWords, pastText}) {
    const motion = window.PHOENIX_TILE_MOTION;
    const ghShapes = {
      fight: [["f", "i", "gh", "t"], ["f", "ou", "gh", "t"]],
      light: [["l", "i", "gh", "t"], ["l", "i", "t"]]
    };
    const uShapes = {
      dig: [["d", "i", "g"], ["d", "u", "g"]],
      hang: [["h", "a", "ng"], ["h", "u", "ng"]],
      stick: [["st", "i", "ck"], ["st", "u", "ck"]],
      strike: [["str", "ike"], ["str", "uck"]]
    };

    function progress(lesson, session) {
      if (session.tailContrast) return session.tailContrast;
      const solved = session.groupWork?.solved ?? [];
      const gh = lesson.id === "gh-tails";
      const retainedPress = gh && solved.includes(1);
      const finished = gh ? retainedPress && solved.includes(0) && solved.includes(2) : solved.length === 3;
      return session.tailContrast = {step: finished ? 2 : 0, selected: [], retainedPress};
    }

    function tile(part, active) {
      return `<span class="contrast-tile${active ? " tile-match" : ""}" data-tile="${part}" aria-hidden="true">${part}</span>`;
    }

    function letterCard(word, shape, options) {
      const {done, target, sample, group, selected, segmentAction, marked = []} = options;
      const parts = shape[done ? 1 : 0];
      const letters = parts.map(part => {
        if (segmentAction?.parts.includes(part)) {
          return button(part, segmentAction.name, "contrast-tile tile-control", `lang="en" data-tile="${part}"
            data-value="${segmentAction.byWord ? word.base : part}" aria-label="从 ${word.base} 取出 ${part}"`);
        }
        return tile(part, marked.includes(part));
      }).join("");
      const card = `<span class="contrast-card-title"><span lang="en">${escape(word.base)}</span><span>${escape(word.gloss)}</span></span>
        <span class="contrast-tiles" lang="en">${letters}</span>
        <span class="contrast-proof">${sample ? "样卡" : done ? "过去式" : "印样"} <b lang="en">${escape(target)}</b></span>`;
      const attributes = `data-motion-word="contrast-${word.base}" data-motion-base="${word.base}"`;
      return group ? `<button class="contrast-card contrast-pick" type="button" data-action="contrast-pick-u"
        data-value="${word.base}" aria-pressed="${selected}" aria-label="${escape(word.base)}，过去式印样 ${escape(target)}" ${attributes}>${card}</button>`
        : `<div class="contrast-card" ${attributes}${done ? " data-done" : ""}>${card}</div>`;
    }

    function ghTable(words, view) {
      const finished = view.step === 2;
      const examples = ["fight", "light"].map(base => letterCard(words.get(base), ghShapes[base], {
        done: view.step > 0,
        target: pastText(words.get(base)),
        marked: base === "fight" && view.step > 0 ? ["gh"] : [],
        segmentAction: view.step === 0 ? {name: "contrast-lift-gh", parts: ["gh"], byWord: true} : null
      })).join("");
      const family = (ending, bases) => {
        const letters = `<span lang="en">-<b>${ending[0]}</b>${ending.slice(1)}</span>`;
        const control = finished ? `<div class="contrast-plate">${letters}</div>`
          : `<button class="contrast-plate tile-control" type="button" data-action="contrast-press-gh"
              data-value="${ending}" aria-label="选 -${ending} 印版">${letters}</button>`;
        const pairs = bases.map(base => {
          const word = words.get(base);
          const showPast = finished || base === "fight";
          return `<li lang="en"${showPast ? ' class="contrast-printed"' : ""}><span>${escape(base)}</span>
            ${showPast ? `<span aria-hidden="true">→</span><strong>${escape(pastText(word))}</strong>` : ""}</li>`;
        }).join("");
        return `<div class="contrast-family">${control}<ul>${pairs}</ul></div>`;
      };
      return `<div class="contrast-pair">${examples}</div>
        ${view.step > 0 ? `<div class="contrast-press">
          ${finished ? "" : `<p class="contrast-stamp-proof" lang="en"><span lang="zh-CN">印样</span> catch <span aria-hidden="true">→</span> <strong>${escape(pastText(words.get("catch")))}</strong></p>`}
          <div class="contrast-families">${family("ought", ["fight", "buy", "bring", "think"])}${family("aught", ["catch", "teach"])}</div>
        </div>` : ""}`;
    }

    function uTable(words, view) {
      return `<div class="contrast-u-cards">${Object.entries(uShapes).map(([base, shape]) => {
        const sample = base === "dig";
        const done = sample || (view.step > 0 && base !== "strike") || view.step === 2;
        const marked = view.step === 2 && base === "stick" ? ["u", "ck"] : done ? [base === "strike" ? "uck" : "u"] : [];
        return letterCard(words.get(base), shape, {
          sample, done, target: pastText(words.get(base)), marked,
          group: view.step === 0 && !sample,
          selected: view.selected.includes(base),
          segmentAction: view.step === 1 && base === "strike" ? {name: "contrast-lift-u", parts: shape[0]} : null
        });
      }).join("")}</div>
        ${view.step === 0 ? `<div class="actions">${button("只换一格成 u", "contrast-press-u", "primary", view.selected.length === 2 ? "" : "disabled")}</div>` : ""}`;
    }

    function board(lesson, session) {
      const view = progress(lesson, session);
      const words = new Map(getWords(lesson).map(word => [word.base, word]));
      const gh = lesson.id === "gh-tails";
      const prompts = gh ? [
        "fight 和 light 都带着 gh。对照印样，点一下过去式里消失的那块 gh。",
        "fight 印成 fought，另外三张也能用 -ought。对照 caught 的印样，给 catch 和 teach 选共用的印版。",
        "light 的 gh 单独取走。另两组的过去式都有 -ught，前面接的是 o 或 a。"
      ] : [
        "dig 只换了一格，就印成 dug。对照印样，找出另外两张只要换一格成 u 的卡。",
        "stick 一格就改好了。再对照 struck，点一下 strike 需要整段换掉的地方。",
        "stick 只换 i，strike 换了一整段。它们用不同的改法印出了同一个结尾 -uck。"
      ];
      return `<div class="activity-banner"><img src="${scene(lesson.kind, lesson.cover)}" alt="">${heading(lesson.title)}</div>
        <section class="contrast-board" aria-labelledby="contrast-prompt">
          <p id="contrast-prompt">${escape(prompts[view.step])}</p>
          ${gh ? ghTable(words, view) : uTable(words, view)}
          <p class="contrast-feedback" role="status"${view.error ? ' data-error' : ""}>${escape(view.feedback ?? "")}</p>
          ${view.step === 2 ? `<div class="actions">${button("看拼写规则", "contrast-rules")}</div>` : ""}
        </section>`;
    }

    function action(session, name, value, lesson) {
      if (session.stage !== "intro" && session.stage !== "activity") return;
      const view = progress(lesson, session);
      const gh = lesson.id === "gh-tails";
      const mistake = message => Object.assign(view, {error: true, feedback: message});
      let movers = [];
      let focusAction;
      view.feedback = "";
      view.error = false;
      if (name === "contrast-rules" && view.step === 2) {
        session.stage = "explain";
        render({top: true, focusHeading: true});
        return;
      } else if (gh && name === "contrast-lift-gh" && view.step === 0 && Object.hasOwn(ghShapes, value)) {
        if (value === "fight") mistake("fought 的印样还留着 gh。另一张卡需要拿走这块字母。");
        else {
          view.step = view.retainedPress ? 2 : 1;
          movers = ["fight", "light"];
          focusAction = view.retainedPress ? "contrast-rules" : "contrast-press-gh";
        }
      } else if (gh && name === "contrast-press-gh" && view.step === 1) {
        if (value === "aught") { view.step = 2; focusAction = "contrast-rules"; }
        else mistake("caught 的词尾第一格是 a。再看一眼两块印版。");
      } else if (!gh && name === "contrast-pick-u" && view.step === 0 && value !== "dig" && Object.hasOwn(uShapes, value)) {
        if (view.selected.includes(value)) view.selected = view.selected.filter(base => base !== value);
        else if (view.selected.length < 2) view.selected.push(value);
        else mistake("再点一下已选的卡就可以换掉它。");
      } else if (!gh && name === "contrast-press-u" && view.step === 0 && view.selected.length === 2) {
        if (view.selected.includes("strike")) mistake("strike 只换 i 会印出 struke。印样是 struck，还有哪些字母要动？");
        else { view.step = 1; movers = ["hang", "stick"]; focusAction = "contrast-lift-u"; }
      } else if (!gh && name === "contrast-lift-u" && view.step === 1) {
        if (value === "ike") { view.step = 2; movers = ["strike"]; focusAction = "contrast-rules"; }
        else mistake("struck 和 strike 的开头都是 str。再找需要换掉的那一段。");
      } else return;
      session.stage = "activity";
      const before = movers.length ? motion.capture(main, movers) : null;
      render(focusAction ? {focusAction} : {keepFocus: true});
      motion.play(main, movers, before);
      if (name === "contrast-press-gh" && view.step === 2 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        main.querySelectorAll(".contrast-printed strong").forEach((word, index) => {
          word.animate([{opacity: .25, transform: "translateY(-8px)"}, {opacity: 1, transform: "none"}], {
            duration: 300, delay: index * 45, fill: "backwards"
          });
        });
      }
    }

    return {board, action};
  }
};
