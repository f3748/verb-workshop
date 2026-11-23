"use strict";

window.PHOENIX_PRINT_BOARD = {
  create({ main, escape, button, heading, scene, render, getWords, pastText, ruleWork, tileMotion, ruleSummary }) {
    const stampWords = ["beat", "eat", "cut"];
    const shortWords = ["feed", "feel", "meet", "keep", "bleed", "sleep", "sweep"];
    const miniWords = {
      do: { fixed: "d", old: "o", instruction: "开头的 d 卡在架子上。翻动 o，看看后面会长出什么。" },
      have: { fixed: "ha", old: "ve", instruction: "卡住前面的 ha，把 ve 推进排版机，看看它会缩成几块。" },
      lie: { fixed: "l", old: "ie", instruction: "这里的 lie 是「躺下」。扶住开头的 l，翻过末尾两块。" },
      see: { fixed: "s", old: "ee", instruction: "see 有两块一模一样的 e。一起翻过来，看看两块还像不像。" }
    };

    function getView(lesson, session) {
      if (session.printBoard) return session.printBoard;
      const old = session.groupWork;
      const solved = old?.solved ?? [];
      const count = ruleWork[lesson.id].rounds[0].groups.length;
      return session.printBoard = {
        done: solved.length === count,
        squeezed: Boolean(old?.reduced),
        proofed: lesson.id === "same" && solved.includes(0),
        eatMoved: lesson.id === "same" && solved.includes(1),
        sleeves: lesson.id === "prefix" ? solved.slice() : [],
        feedback: ""
      };
    }

    function wordsByBase(lesson) {
      return new Map(getWords(lesson).map(word => [word.base, word]));
    }

    function proofCard(word, current, options = {}) {
      const { action, ready = false, checked = false, knownTail = "" } = options;
      const tag = action ? "button" : "div";
      return `<${tag} class="press-proof${ready ? " is-inked" : ""}" data-motion-word="${word.base}"
        data-motion-base="${word.base}"${action ? ` type="button" data-action="${action}" data-value="${word.base}"` : ""}>
        <span class="press-word">${tileMotion.glyphs(word.base, current, {retainedTail: knownTail})}</span>
        <small>${checked ? "已印" : ready ? "原形" : "要印"} <b lang="en">${escape(ready && !checked ? word.base : pastText(word))}</b></small>
      </${tag}>`;
    }

    function shortened(view, words) {
      const desc = view.done ? "七张都印好了。看一看本来就有的 t，和后来添上的 t。"
        : view.squeezed ? "都拿掉了一个 e。对照要印的过去式，点一张还差 t 的卡，同组会一起补上。"
          : "七张卡都有两个 e。先用同一台排版机，每张抽走一个 e。看看谁还要再改。";
      const cards = shortWords.map(base => {
        const word = words.get(base);
        const squeezed = base.replace("ee", "e");
        const past = pastText(word);
        const current = view.done ? past : view.squeezed ? squeezed : base;
        return proofCard(word, current, {
          action: view.squeezed && !view.done ? "press-add-t" : "",
          ready: view.done || (view.squeezed && squeezed === past),
          checked: view.squeezed && !view.done && squeezed === past,
          knownTail: base === "meet" && view.squeezed ? "t" : ""
        });
      }).join("");
      return { desc, body: `<div class="press-grid press-short">${cards}</div>`,
        control: view.squeezed ? "" : button("每张抽走一个 e", "press-squeeze") };
    }

    function stamp(view, words) {
      const desc = view.done ? "有十张卡只换了时间，字母原样印下去。eat 刚才只搬动了一块。"
        : view.proofed ? "beat 和 cut 原样印好了。eat 还对不上。点一块字母，把它搬到词尾试试。"
          : "beat 和 eat 只差一个开头的 b。先试着原样印一遍，看看哪张仍然对不上。";
      const cards = stampWords.map(base => {
        const word = words.get(base);
        if (base !== "eat" || !view.proofed || view.done || view.eatMoved) {
          const ready = view.done || (base === "eat" ? view.eatMoved : view.proofed);
          return proofCard(word, ready ? pastText(word) : base, {ready});
        }
        return `<div class="press-proof is-waiting" data-motion-word="eat" data-motion-base="eat">
          <div class="press-word press-loose" role="group" aria-label="把 eat 的一块字母移到词尾">${Array.from(base, (letter, index) =>
            button(letter, "press-move", "press-letter", `lang="en" data-tile="old-${index}" data-value="${letter}" aria-label="把 ${letter} 搬到词尾"`)).join("")}
          <span class="press-empty" aria-hidden="true"></span></div>
          <small>要印 <b lang="en">${pastText(word)}</b></small>
        </div>`;
      }).join("");
      const rest = view.done ? `<div class="press-stamps"><span>原样印下去</span>${Array.from(words.keys())
        .filter(base => !stampWords.includes(base)).map(base => `<span lang="en">${escape(base)}</span>`).join("")}</div>` : "";
      return { desc, body: `<div class="press-grid press-stamp-grid">${cards}</div>${rest}`,
        control: view.proofed ? "" : button("试着原样印一遍", "press-stamp") };
    }

    function pockets(view, words) {
      const desc = view.done ? "for 和 under 都卡在原位。短词换好了，整个长词就跟着变了。"
        : "看看两张短词的样卡。点长词里能拉出来换掉的那一段。";
      const cards = [["for", "get"], ["under", "stand"]].map(([prefix, core], index) => {
        const past = pastText(words.get(core));
        const done = view.sleeves.includes(index);
        return `<section class="press-pocket" data-press-pocket="${index}">
          <h2 class="press-sample"><span>短词样卡</span> <strong lang="en">${core} → ${past}</strong></h2>
          <div class="press-composite" lang="en">
          ${done ? `<span class="press-fixed">${prefix}</span><span class="press-sliding">${past}</span>`
            : button(prefix, "press-pull", "press-fixed", `data-value="${index}:start" aria-label="拉出 ${prefix}"`) +
              button(core, "press-pull", "press-sliding", `data-value="${index}:end" aria-label="拉出 ${core}"`)}
          </div>
          <small>${done ? `原形 <b lang="en">${prefix + core}</b>` : escape(words.get(prefix + core).gloss)}</small>
        </section>`;
      }).join("");
      return { desc, body: `<div class="press-pockets">${cards}</div>`, control: "" };
    }

    function mini(lesson, view, words) {
      const base = lesson.id;
      const planned = miniWords[base];
      const word = words.get(base);
      const past = pastText(word);
      const changed = past.slice(planned.fixed.length);
      const moveTiles = value => Array.from(value, letter => `<span class="press-mini-tile">${letter}</span>`).join("");
      const body = `<div class="press-mini${view.done ? " is-inked" : ""}"><span class="press-meaning">${escape(word.gloss)}</span>
        <div class="press-composite"><span class="press-fixed" lang="en">${planned.fixed}</span>
        ${view.done ? `<span class="press-sliding press-mini-result" lang="en" aria-label="${changed}">${moveTiles(changed)}</span>`
          : `<button type="button" data-action="press-mini" class="press-sliding" lang="en" aria-label="翻动 ${planned.old}">${moveTiles(planned.old)}</button>`}</div>
        ${view.done ? `<small>原形 <b lang="en">${base}</b></small>` : ""}</div>`;
      return { desc: view.done ? "" : planned.instruction, body, control: "" };
    }

    function board(lesson, session) {
      const view = getView(lesson, session);
      const words = wordsByBase(lesson);
      const layout = lesson.id === "ee-short" ? shortened(view, words)
        : lesson.id === "same" ? stamp(view, words)
        : lesson.id === "prefix" ? pockets(view, words) : mini(lesson, view, words);
      return `<div class="activity-banner"><img src="${scene(lesson.kind, lesson.cover)}" alt="">
        ${heading(lesson.title)}</div>
        <section class="press-table" aria-label="排版台">
          ${layout.desc ? `<p class="press-guidance">${escape(layout.desc)}</p>` : ""}
          ${layout.body}
          ${view.feedback ? `<p class="press-feedback" role="status">${escape(view.feedback)}</p>` : ""}
          ${view.done ? ruleSummary(lesson) : ""}
          ${layout.control || view.done ? `<div class="actions">${view.done ? button("收起词卡，自己拼", "press-spell") : layout.control}</div>` : ""}
        </section>`;
    }

    function animatePocket(index, oldText) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const end = main.querySelector(`[data-press-pocket="${index}"] .press-sliding`);
      if (!end) return;
      const start = end.cloneNode(false);
      start.className = "press-sliding press-sliding-copy";
      start.textContent = oldText;
      start.setAttribute("aria-hidden", "true");
      start.style.left = `${end.offsetLeft}px`;
      start.style.top = `${end.offsetTop}px`;
      end.after(start);
      const exit = start.animate([{transform:"none"}, {transform:"translateX(14px) translateY(-12px)", opacity:0}], {
        duration:250, easing:"ease-in"
      });
      exit.onfinish = exit.oncancel = () => start.remove();
      end.animate([{transform:"translate(14px,-12px)", opacity:0}, {transform:"none", opacity:1}], {
        duration:300, delay:190, fill:"backwards", easing:"ease-out"
      });
    }

    function action(session, name, value, lesson) {
      if (!["intro", "activity"].includes(session.stage)) return;
      const view = getView(lesson, session);
      if (name === "press-spell" && view.done) {
        session.stage = "spell";
        render({ top: true, focusHeading: true });
        main.querySelector(".spell-form input")?.focus({ preventScroll: true });
        return;
      }
      if (view.done) return;
      const words = wordsByBase(lesson);
      view.feedback = "";
      let movers = [];
      let focus;
      let pocket;
      if (name === "press-squeeze" && lesson.id === "ee-short" && !view.squeezed) {
        view.squeezed = true;
        movers = shortWords;
        focus = "press-add-t";
      } else if (name === "press-add-t" && lesson.id === "ee-short" && view.squeezed && words.has(value)) {
        const past = pastText(words.get(value));
        if (value.replace("ee", "e") === past) view.feedback = `${past} 已经印对了。看看哪张卡的目标还比它现在多一个 t。`;
        else {
          view.done = true;
          movers = shortWords.filter(base => base.replace("ee", "e") !== pastText(words.get(base)));
        }
      } else if (name === "press-stamp" && lesson.id === "same" && !view.proofed) {
        view.proofed = true;
        view.done = Boolean(view.eatMoved);
        if (!view.done) focus = "press-move";
      } else if (name === "press-move" && lesson.id === "same" && view.proofed && "eat".includes(value)) {
        if (value === "e") {
          view.done = true;
          movers = ["eat"];
        } else view.feedback = `${value} 移到最后会变成 ${"eat".replace(value, "") + value}。对照要印的 ate，再选一块。`;
      } else if (name === "press-pull" && lesson.id === "prefix" && /^[01]:(start|end)$/.test(value)) {
        const [position, part] = value.split(":");
        const index = Number(position);
        if (view.sleeves.includes(index)) return;
        const [prefix, core] = index === 0 ? ["for", "get"] : ["under", "stand"];
        if (part === "start") view.feedback = `样卡上的短词是 ${core}。${prefix} 可以留在原位。`;
        else {
          view.sleeves.push(index);
          view.done = view.sleeves.length === 2;
          pocket = { index, core };
          focus = "press-pull";
        }
      } else if (name === "press-mini" && Object.hasOwn(miniWords, lesson.id)) view.done = true;
      else return;
      session.stage = "activity";
      const before = movers.length ? tileMotion.capture(main, movers) : null;
      render(view.done ? { focusAction: "press-spell" } : focus ? { focusAction: focus } : { keepFocus: true });
      tileMotion.play(main, movers, before);
      if (pocket) animatePocket(pocket.index, pocket.core);
      if (name === "press-mini" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        main.querySelector(".press-mini-result")?.animate([
          {transform:"perspective(250px) rotateX(-85deg)", opacity:.15}, {transform:"none", opacity:1}
        ], {duration:390, easing:"ease-out"});
      }
    }

    return { board, action };
  }
};
