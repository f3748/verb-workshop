"use strict";

window.PHOENIX_JUNCTION = {
  create({ main, escape, button, heading, scene, render, getWords, pastText }) {
    const gates = [
      { id: "oke", ending: "-oke", words: ["wake", "awake", "break", "speak"] },
      { id: "ook", ending: "-ook", words: ["shake", "take"] },
      { id: "made", ending: "made", words: ["make"] }
    ];
    const routes = { awake: "oke", take: "ook" };

    function turn(session) {
      if (session.junction) return session.junction;
      const old = session.groupWork;
      const advanced = session.stage === "activity";
      return session.junction = {
        open: advanced,
        arrived: Object.keys(routes).filter((_, index) => old?.round > 0 || old?.solved?.includes(index)),
        finished: advanced && old?.round === 1 && old.solved?.length === 2
      };
    }

    function typeset(word, ending) {
      return `<span lang="en">${escape(word.slice(0, -ending.length))}<b>${escape(ending)}</b></span>`;
    }

    function rackCard(base, ending, word, view) {
      const stem = typeset(base, ending);
      if (!view.open || !Object.hasOwn(routes, base) || view.arrived.includes(base)) {
        return `<span class="junction-card" data-junction-source="${base}">${stem}</span>`;
      }
      return `<button type="button" class="junction-card junction-pick" data-action="junction-pick" data-value="${base}"
        data-junction-source="${base}" aria-pressed="${view.selected === base}">
        ${stem}<small>过去式 <span lang="en">${escape(pastText(word))}</span></small>
      </button>`;
    }

    function board(lesson, session) {
      const view = turn(session);
      const words = new Map(getWords(lesson).map(word => [word.base, word]));
      const ready = view.arrived.length === Object.keys(routes).length;
      const waiting = Object.keys(routes).filter(base => !view.arrived.includes(base));
      const candidates = view.open ? ["wake", "shake", "awake", "take", ...(ready ? ["make"] : [])] : ["wake", "shake"];
      const source = (bases, ending) => bases.map(base => rackCard(base, ending, words.get(base), view)).join("");
      const instruction = view.finished
        ? "原来不同的 -ake 和 -eak，可以在同一个 -oke 出口碰面。"
        : ready ? "又来了三张词卡。两种原词尾，最后会停在哪儿？"
        : view.open ? `选 ${waiting.join(" 或 ")}，看它的过去式，送到词尾相同的出口。`
        : "wake 和 shake 都带着 -ake。翻到过去式，它们会走同一条路吗？";
      const status = view.feedback || (view.selected ? `给 ${view.selected} 选一个出口。` : "");
      return `<div class="activity-banner junction-banner"><img src="${scene(lesson.kind, lesson.cover)}" alt="">
        ${heading(lesson.title)}</div>
        <section class="junction-board" aria-label="词卡道岔">
          <p class="junction-instruction">${escape(instruction)}</p>
          <div class="junction-rack">
            <div class="junction-source"><h2>原形 <span lang="en">-ake</span></h2><div>${source(candidates, "ake")}</div></div>
            ${ready ? `<div class="junction-source"><h2>原形 <span lang="en">-eak</span></h2><div>${source(["break", "speak"], "eak")}</div></div>` : ""}
          </div>
          <div class="junction-lines" aria-label="过去式出口">
          <h2 class="junction-lines-label">过去式出口</h2>
          ${(ready ? gates : gates.slice(0, 2)).map(({id, ending, words: bases}) => {
            const arrivals = bases.filter((base, index) => view.open &&
              ((id !== "made" && index === 0) || view.arrived.includes(base) || view.finished));
            return `<div class="junction-lane" data-gate="${id}">
              <div class="junction-track" aria-hidden="true"></div>
              <div class="junction-platform">
                <h2>${view.open && (id !== "made" || view.finished) ? `<span lang="en">${ending}</span>` : "待开通"}</h2>
                <ul class="junction-arrivals">${arrivals.map(base => {
                  const past = pastText(words.get(base));
                  return `<li data-junction-arrival="${base}"><span lang="en">${escape(base)}</span><span aria-hidden="true">→</span>
                    <strong>${id === "made" ? '<span lang="en">ma<b>d</b>e</span>' : typeset(past, id)}</strong></li>`;
                }).join("")}</ul>
                ${view.open && !ready ? button(`送往 ${ending}`, "junction-send", "junction-send",
                  `data-value="${id}"${view.selected ? "" : " disabled"}`) : ""}
              </div>
            </div>`;
          }).join("")}
          </div>
          <p class="junction-feedback" role="status"${view.error ? " data-error" : ""}>${escape(status)}</p>
          ${!view.open ? `<div class="actions">${button("翻到过去式", "junction-start")}</div>`
            : ready ? `<div class="actions">${view.finished ? button("看拼写规则", "junction-rules")
              : button("让剩下三张进站", "junction-finish")}</div>` : ""}
        </section>`;
    }

    function animate(words, before) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (const [index, base] of words.entries()) {
        const arrival = main.querySelector(`[data-junction-arrival="${base}"]`);
        const from = before[index];
        if (!arrival || !from?.width) continue;
        const to = arrival.getBoundingClientRect();
        if (from.bottom < 0 || to.top > innerHeight) continue;
        const ghost = document.createElement("span");
        ghost.className = "junction-traveler";
        ghost.textContent = base;
        ghost.setAttribute("aria-hidden", "true");
        ghost.style.cssText = `left:${from.left}px;top:${from.top}px`;
        arrival.closest(".junction-board").append(ghost);
        const travel = `translate(${to.left - from.left}px, ${to.top - from.top}px)`;
        const delay = index * 130;
        const duration = 470;
        const motion = ghost.animate([
          { transform: "translate(0, 0)", opacity: 1 }, { transform: travel, opacity: .95, offset: .85 }, { transform: travel, opacity: 0 }
        ], { duration, delay, fill: "backwards", easing: "ease-in-out" });
        motion.onfinish = motion.oncancel = () => ghost.remove();
        arrival.animate([{ opacity: .22, transform: "translateX(-5px)" }, { opacity: 1, transform: "none" }],
          { duration: 230, delay: duration + delay - 85, fill: "backwards" });
      }
    }

    function action(session, name, value) {
      const view = turn(session);
      if (name === "junction-rules" && view.finished && session.stage === "activity") {
        session.stage = "explain";
        render({ top: true, focusHeading: true });
        return;
      }
      const ready = view.arrived.length === Object.keys(routes).length;
      let movers = [];
      let focusAction;
      view.feedback = "";
      view.error = false;
      if (name === "junction-start" && !view.open && session.stage === "intro") {
        view.open = true;
        session.stage = "activity";
        focusAction = "junction-pick";
        movers = ["wake", "shake"];
      } else if (session.stage !== "activity") return;
      else if (name === "junction-pick" && Object.hasOwn(routes, value) && !view.arrived.includes(value)) {
        view.selected = view.selected === value ? null : value;
      } else if (name === "junction-send" && Object.hasOwn(routes, view.selected)) {
        if (routes[view.selected] === value) {
          movers = [view.selected];
          view.arrived.push(view.selected);
          view.selected = null;
          focusAction = view.arrived.length === Object.keys(routes).length ? "junction-finish" : "junction-pick";
        } else {
          view.feedback = `看看 ${view.selected} 卡上过去式的最后三个字母。`;
          view.error = true;
        }
      } else if (name === "junction-finish" && ready && !view.finished) {
        view.finished = true;
        movers = ["make", "break", "speak"];
        focusAction = "junction-rules";
      } else return;
      const before = movers.map(base => main.querySelector(`[data-junction-source="${base}"]`)?.getBoundingClientRect());
      render(focusAction ? { focusAction } : { keepFocus: true });
      animate(movers, before);
    }

    return { board, action };
  }
};
