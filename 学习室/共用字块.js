"use strict";

window.PHOENIX_FAMILY_BOARD = {
  create({ main, escape, button, heading, scene, render, getWords, pastText, ruleSummary }) {
    const boards = {
      ew: {
        label: "词尾模具",
        alignLength: 5,
        cards: [
          ["grow", "gr", "ow", ""], ["blow", "bl", "ow", ""], ["know", "kn", "ow", ""],
          ["throw", "thr", "ow", ""], ["draw", "dr", "aw", ""], ["fly", "fl", "y", ""]
        ],
        samples: ["grow"],
        steps: [{
          prompt: "grow 的试印是 grew。也要装上 -ew 时，哪种原词尾只取下一块字母？",
          choices: [["ow", "取 -ow"], ["aw", "取 -aw"], ["y", "取 -y"]], answer: "y",
          hint: "数数三个词尾中的字母。哪一个只有一格？", reveal: ["fly"]
        }, {
          prompt: "fly 的一块 y 换成了两块 ew。剩下的 -ow 和 -aw 也来用这套模具。",
          choices: [["press", "给剩下四张印 -ew"]], answer: "press", reveal: ["blow", "know", "throw", "draw"]
        }]
      },
      ould: {
        label: "共用词尾",
        alignLength: 6,
        cards: [["can", "c", "an", ""], ["will", "w", "ill", ""], ["shall", "sh", "all", ""]],
        samples: ["can", "will"],
        steps: [{
          prompt: "前两张都印上了 -ould。第三张试印是 should。它开头留下了 shall 的哪一段？",
          choices: [["s", "留下 s"], ["sh", "留下 sh"], ["sha", "留下 sha"]], answer: "sh",
          hint: "盖住 should 后面的 ould，看看前面还剩什么。", reveal: ["shall"]
        }]
      },
      "ear-ore": {
        label: "两种词尾改法",
        alignLength: 5,
        cards: [["wear", "w", "ear", ""], ["bear", "b", "ear", ""], ["swear", "sw", "ear", ""],
          ["hear", "hear", "", "", "d"]],
        samples: ["wear", "hear"],
        steps: [{
          prompt: "四张原形都有 -ear。bear 和 swear 的试印都以 -ore 结尾。它们要和哪张样卡共用一套改法？",
          choices: [["wear", "照 wear，把 -ear 换成 -ore"], ["hear", "照 hear，在 -ear 后添 d"]], answer: "wear",
          hint: "对照 wore 和 heard 的末尾，哪张印出了 -ore？", reveal: ["bear", "swear"]
        }]
      },
      "ind-ound": {
        label: "加宽字槽",
        cards: [["find", "f", "i", "nd"], ["bind", "b", "i", "nd"]],
        samples: ["find"],
        steps: [{
          prompt: "found 比 find 多一格。给 bind 也留出两格放 ou，应该先取走哪一块？",
          choices: [["b", "取 b"], ["i", "取 i"], ["nd", "取 nd"]], answer: "i",
          hint: "比一比 find 和 found，中间哪一块给 ou 让了位置？", reveal: ["bind"]
        }]
      },
      "short-o": {
        label: "校对字数",
        cards: [["shoot", "sh", "oo", "t"], ["choose", "ch", "oo", "se"],
          ["freeze", "fr", "ee", "ze"], ["steal", "st", "ea", "l", "e"]],
        samples: [],
        steps: [{
          prompt: "先把四张卡中间的两个元音字母都换成一个 o。再数一数，哪张还没填满校样？",
          choices: [["press", "把中间压成 o"]], answer: "press", reveal: ["shoot", "choose", "freeze", "steal"]
        }, {
          prompt: "每张卡的校样都标了需要的格数。选一张还有空格的卡，把 e 放进去。",
          choices: [["shoot", "给 shoot 补 e"], ["choose", "给 choose 补 e"], ["freeze", "给 freeze 补 e"], ["steal", "给 steal 补 e"]],
          answer: "steal", hint: "对照校样格数，已经填满的三张先放一边。", reveal: ["steal"]
        }]
      }
    };

    function stateFor(session, definition) {
      if (session.familyBoard) return session.familyBoard;
      const previousFinished = session.stage === "activity" && session.groupWork?.solved?.length > 0;
      return session.familyBoard = { step: previousFinished ? definition.steps.length : 0, feedback: "" };
    }

    function tile(text, style = "") {
      return [...text].map(char => `<span class="family-tile${style ? ` ${style}` : ""}">${escape(char)}</span>`).join("");
    }

    function cardMarkup([base, start, old, end, added = ""], past, definition, view, lessonId) {
      const wordReady = definition.samples.includes(base) || definition.steps.slice(0, view.step).some(step => step.reveal.includes(base));
      const counting = lessonId === "short-o";
      const awaitingLastTile = counting && added && view.step === 1;
      const replacement = past.slice(start.length, past.length - end.length - added.length);
      const keptStart = base === "hear" ? tile("h") + tile("ear", "family-kept") : tile(start);
      const original = keptStart + tile(old, "family-old") + tile(end);
      const changed = keptStart + tile(replacement, "family-new") + tile(end) + (awaitingLastTile
        ? '<span class="family-tile family-gap"></span>' : tile(added, "family-new family-added"));
      const count = counting ? `<span class="family-copy-length">校样 ${past.length} 格</span>` : "";
      const label = awaitingLastTile ? `已填 ${past.length - 1} 格，还差一格` : past;
      const hint = base === "hear" ? '<span class="family-copy-length">旧稿</span>' : count;
      return `<div class="family-card" data-family-word="${escape(base)}"${awaitingLastTile ? " data-family-gap" : ""}>
        <dt><span class="family-tiles" role="img" lang="en" aria-label="${escape(base)}">${original}</span>${hint}</dt>
        <dd>${wordReady ? `<span class="family-tiles family-result" role="img" lang="${awaitingLastTile ? 'zh-CN' : 'en'}" aria-label="${escape(label)}">${changed}</span>`
          : '<span class="family-unset" aria-label="待改">—</span>'}</dd>
      </div>`;
    }

    function board(lesson, session) {
      const definition = boards[lesson.id];
      const view = stateFor(session, definition);
      const step = definition.steps[view.step];
      const words = new Map(getWords(lesson).map(word => [word.base, pastText(word)]));
      if (lesson.id === "ear-ore") words.set("hear", "heard");
      const rows = definition.cards.map(card => cardMarkup(card, words.get(card[0]), definition, view, lesson.id));
      return `<div class="activity-banner family-banner"><img src="${scene(lesson.kind, lesson.cover)}" alt="">${heading(lesson.title)}</div>
        <section class="family-workbench" aria-label="${escape(definition.label)}"${definition.alignLength ? ` data-family-align="${definition.alignLength}"` : ""}>
          ${step ? `<p class="family-prompt" id="family-instruction">${escape(step.prompt)}</p>` : ""}
          <div class="family-columns" aria-hidden="true"><span>原形</span><span>过去式</span></div>
          <dl class="family-cards">${rows.join("")}</dl>
          <p class="family-feedback" role="status">${escape(view.feedback)}</p>
          ${step ? `<div class="family-choices" role="group" aria-labelledby="family-instruction">
            ${step.choices.map(([value, label]) => button(label, "family-move", "family-choice", `data-value="${escape(value)}"`)).join("")}</div>`
            : `${ruleSummary(lesson)}<div class="actions">${button("收起词卡，自己拼", "family-spell")}</div>`}
        </section>`;
    }

    function action(session, name, value, lesson) {
      const definition = boards[lesson.id];
      if (!definition || !["intro", "activity"].includes(session.stage)) return;
      const view = stateFor(session, definition);
      const step = definition.steps[view.step];
      if (name === "family-spell" && !step) {
        session.stage = "spell";
        render({ top: true, focusHeading: true });
        main.querySelector(".spell-form input")?.focus({ preventScroll: true });
        return;
      }
      if (name !== "family-move" || !step?.choices.some(([choice]) => choice === value)) return;
      if (value !== step.answer) {
        view.feedback = step.hint;
        render({ keepFocus: true });
        return;
      }
      view.step++;
      view.feedback = "";
      session.stage = "activity";
      render({ focusAction: view.step === definition.steps.length ? "family-spell" : "family-move" });
      for (const word of step.reveal) {
        main.querySelector(`[data-family-word="${word}"]`)?.setAttribute("data-family-moved", "");
      }
    }

    return { board, action };
  }
};
