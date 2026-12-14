"use strict";

window.PHOENIX_STORIES = {
  create({ main, escape, button, heading, scene, audioPath, pair, getRound, stopAudio, render, assets }) {
    const stories = {
      report: {
        draftTitle: "小记者的手稿",
        draftLead: "小记者把昨晚听到动静的经过写进了手稿。先读一读，再看看画师按这份稿子画出了什么。",
        pictureTitle: "桌子底下怎么会有一群羊？",
        pictureLead: "画师是照手稿画的。听听小记者的原话，看看桌子底下到底发生了什么。",
        transcript: "昨天我读到一张纸条，上面写着「往桌子底下看」。接着我听到一点动静，就领朋友到桌旁。",
        clues: {
          red: "录音里听着像 red。小记者说的是「读了一张纸条」。这里要写 read 的过去式。",
          herd: "录音里听着像 herd。画师把它当成了「一群」，小记者说的是「听见了」。",
          lead: "小记者接着说「我领朋友走过去」。录音里这个词和过去式 read 押韵。"
        }
      },
      "mouth-echo": {
        draftTitle: "小记者的买票手稿",
        draftLead: "画师读完手稿，说要给放映员搬几本书。看看他打算怎么画。",
        pictureTitle: "放映员够得着开关吗？",
        pictureLead: "录音里真的提到小虫了吗？",
        transcript: "我说「请给我一张票」，然后付了钱。售票员告诉我，电影可能会晚一点开场。",
        clues: {
          "sed,": "小记者说的是「我说『请给我一张票』」。录音里听着像 sed，这里要写 say 的过去式。",
          pade: "小记者说自己付了钱。那个词和 made 押韵，写的是 pay 的过去式。",
          mite: "mite（小螨虫）和 might（可能）读音一样。售票员说的是电影「可能」晚点开场，这里写 might。"
        }
      }
    };
    const desk = "./读音-demo/dist/assets/desk.webp";
    let animatedCorrection = "";

    function manuscript(round, view, editable = false) {
      return `<article class="reporter-draft" aria-label="小记者手稿">${round.manuscript.map((line, row) => {
        const content = line.map((token, col) => {
          const fixed = view?.edits.includes(token);
          const id = `${row}:${col}`;
          const [prefix, text, suffix] = token.match(/^([^a-z]*)([a-z]+)(.*)$/i)?.slice(1) || ["", token, ""];
          const word = fixed ? round.corrections[token].past : text;
          if (!editable) return `${escape(prefix)}${escape(word)}${escape(suffix)}`;
          return `<span class="reporter-token">${escape(prefix)}<button type="button" data-action="story-token" data-value="${id}"
            aria-pressed="${view.storyTokenId === id}"${fixed ? " data-corrected" : ""}>${escape(word)}</button>${escape(suffix)}</span>`;
        }).join(" ");
        return `<p lang="en">${content}</p>`;
      }).join("")}</article>`;
    }

    function intro(lesson) {
      const story = stories[lesson.id];
      return `<section class="reporter-stage reporter-draft-stage">
        ${heading(story.draftTitle, story.draftLead)}
        ${manuscript(lesson.rounds[0])}
        <div class="actions">${button("看画师的配图", "activity")}</div>
      </section>`;
    }

    function picture(lesson, view) {
      const effect = animatedCorrection;
      animatedCorrection = "";
      if (lesson.id === "mouth-echo") {
        const resolved = view.edits.includes("mite");
        const image = resolved ? scene(lesson.kind, lesson.cover) : scene("sound", "小螨虫当放映员");
        const alt = resolved ? "影院售票窗，窗台上放着一张票" : "一只小螨虫站在一摞书上，费劲地去够放映机的开关";
        return `<figure class="reporter-picture reporter-cinema">
          <div class="reporter-cinema-window${resolved ? "" : " reporter-cinema-sketch"}${effect === "mite" ? " reporter-cinema-change" : ""}">
            <img src="${image}" alt="${alt}">
            ${resolved ? '<div class="reporter-showtime"><span>售票窗留言</span><strong>可能晚一点开场</strong></div>' : ""}
          </div>
          <figcaption>${resolved ? "画师把垫高的书一本本搬了回去。" : "再垫一本，应该够得着了。"}</figcaption>
        </figure>`;
      }
      const redFixed = view.edits.includes("red");
      const sheepFixed = view.edits.includes("herd");
      const caption = sheepFixed ? "原来是桌子底下的发条老鼠在响。" : "画师：这几只羊得挤一挤。";
      return `<figure class="reporter-picture reporter-desk">
        <div class="reporter-desk-art" role="img" aria-label="${sheepFixed ? "桌子底下的发条老鼠" : "画师画的桌子和一群羊"}">
          <img class="reporter-desk-image" src="${desk}" alt="">
          ${!redFixed || effect === "red" ? `<span class="reporter-red-mark${redFixed ? " reporter-erased" : ""}" aria-hidden="true"></span>` : ""}
          ${!sheepFixed || effect === "herd" ? `<img class="reporter-flock${sheepFixed ? " reporter-erased" : ""}" src="${assets.sheep}" alt="">` : ""}
          ${sheepFixed ? `<img class="reporter-mouse${effect === "herd" ? " reporter-reveal" : ""}" src="${assets.mouse}" alt="">` : ""}
        </div>
        <figcaption>${escape(caption)}</figcaption>
      </figure>`;
    }

    function audioButton(label, path, style = "secondary") {
      return button(label, "audio", style, `data-audio="${escape(audioPath(path))}"`);
    }

    function comparison(round) {
      if (round.proof.tickets) {
        const [aid, ight] = round.groups;
        return `${heading("声音和拼法一起看")}
          <div class="reporter-comparison">
            <section class="reporter-comparison-set">
              <h2>都把 <span lang="en">-ay</span> 换成 <span lang="en">-aid</span></h2>
              <div class="reporter-rhymes">${aid.words.map((word, index) => `<article class="reporter-form">
                ${pair(word)}<p>${escape(round.proof.tickets[index].rhyme)}</p>
              </article>`).join("")}</div>
              ${audioButton("听两组押韵词", "said-paid-contrast")}
            </section>
            <section class="reporter-comparison-set">
              <h2>把 <span lang="en">-ay</span> 换成 <span lang="en">-ight</span></h2>
              <article class="reporter-form">${pair(ight.words[0])}
                <p><span lang="en">might</span> 表示「可能」，和 <span lang="en">mite</span>（小螨虫）同音。</p>
              </article>
              ${audioButton("听 may 和 might", "may-pair", "underlink")}
            </section>
          </div><div class="actions">${button("收起手稿，自己拼", "next-round")}</div>`;
      }
      const clips = {read: "read", lead: "lead-pair", hear: "hear"};
      const forms = round.groups.flatMap(group => group.words.map(word => {
        const note = word.base === "hear" ? "heard 听起来像 herd，拼写时在 hear 后添 d。" : group.note;
        const clip = clips[word.base];
        return `<article class="reporter-form">
          ${pair(word)}
          <p>${escape(note)}</p>
          ${clip ? audioButton("听两种读音", clip, "underlink") : ""}
        </article>`;
      }));
      return `${heading("声音和拼法一起看", round.proof.note)}
        <div class="reporter-forms">${forms.join("")}</div>
        <div class="actions">${button("收起手稿，自己拼", "next-round")}</div>`;
    }

    function refreshCinema(view) {
      if (view.cinemaMite) return;
      view.cinemaMite = true;
      view.edits = [...new Set(view.edits.map(token => token === "maid" ? "mite" : token))];
      if (view.storyToken === "maid") view.storyToken = "mite";
      if (view.storyStage === "edit" && !view.edits.length) {
        delete view.storyStage;
        view.storyToken = null;
        view.storyTokenId = null;
        view.storyFeedback = "";
        view.storyTranscript = false;
      }
    }

    function activity(lesson, session) {
      const round = lesson.rounds[0];
      const view = getRound(session);
      if (lesson.id === "mouth-echo") refreshCinema(view);
      if (view.storyStage === "compare") return `<section class="reporter-stage">${comparison(round)}</section>`;
      const story = stories[lesson.id];
      const editing = view.storyStage === "edit" || view.done;
      const clue = view.storyToken && Object.hasOwn(round.corrections, view.storyToken)
        ? round.corrections[view.storyToken] : null;
      const targetOpen = editing && !view.done && clue && !view.edits.includes(view.storyToken);
      const title = view.done ? "手稿改好了" : editing ? "照录音校对手稿" : story.pictureTitle;
      const copy = view.done ? "" : editing ? "点手稿里的词核对，找出被声音带偏的三处拼法。" : story.pictureLead;
      return `<section class="reporter-stage" data-story-phase="${editing ? "edit" : "picture"}">
        ${heading(title, copy)}
        <div class="reporter-spread">
          ${picture(lesson, view)}
          <div class="reporter-writing">
            ${manuscript(round, view, editing && !view.done)}
            ${editing ? `
              ${!view.done ? `<div class="reporter-tools">${audioButton("重听录音", round.audio)}
                <span class="label">已改 ${view.edits.length} / ${Object.keys(round.corrections).length} 处</span></div>` : ""}
              <p class="reporter-status" role="status">${escape(view.storyFeedback || "")}</p>
              ${targetOpen ? `<section class="reporter-finding" aria-label="对照原话">
                <p>${escape(story.clues[view.storyToken] || clue.prompt)}</p>
                <div class="actions">${button(`改成 ${clue.past}`, "story-correct")}
                  ${clue.audio ? audioButton("重听这一句", clue.audio, "underlink") : ""}</div>
              </section>` : ""}
              ${view.done ? `<div class="actions">${button("看看词怎么变", "story-comparison")}</div>` : ""}`
            : `<div class="reporter-tools">
                ${audioButton("听录音", round.audio, view.storyReady ? "secondary" : "primary")}
                ${button(view.storyTranscript ? "收起录音大意" : "看录音大意", "story-transcript", "underlink",
                  `aria-expanded="${Boolean(view.storyTranscript)}" aria-controls="reporter-transcript"`)}
              </div>
              <p class="reporter-transcript" id="reporter-transcript"${view.storyTranscript ? "" : " hidden"}>${escape(story.transcript)}</p>
              ${view.storyReady ? `<div class="actions">${button("开始校对", "story-start")}</div>` : ""}`}
          </div>
        </div>
      </section>`;
    }

    function action(lesson, session, name, value) {
      const view = getRound(session);
      const round = lesson.rounds[0];
      if (name === "story-transcript" && !view.storyStage && !view.done) {
        view.storyTranscript = !view.storyTranscript;
        if (view.storyTranscript) view.storyReady = true;
        render({ keepFocus: true });
        return;
      }
      if (name === "story-start" && view.storyReady && !view.storyStage && !view.done) {
        stopAudio();
        view.storyStage = "edit";
        render({ focusHeading: true, top: true });
        return;
      }
      if (name === "story-comparison" && view.done && view.storyStage !== "compare") {
        stopAudio();
        view.storyStage = "compare";
        render({ focusHeading: true, top: true });
        return;
      }
      if (view.storyStage !== "edit" || view.done) return;
      if (name === "story-token") {
        const [row, col] = value.split(":").map(Number);
        const token = round.manuscript[row]?.[col];
        if (!token) return;
        const correction = Object.hasOwn(round.corrections, token);
        view.storyToken = correction && !view.edits.includes(token) ? token : null;
        view.storyTokenId = value;
        view.storyFeedback = view.edits.includes(token) ? "这处已经校对好了。" : correction ? "" : "这处可以照原稿保留。";
        render(view.storyToken ? { focusAction: "story-correct" } : { keepFocus: true });
        if (view.storyToken) main.querySelector(".reporter-finding")?.scrollIntoView({ block: "nearest" });
        return;
      }
      if (name === "story-correct" && view.storyToken) {
        const token = view.storyToken;
        const replacement = round.corrections[token];
        view.edits.push(token);
        view.done = view.edits.length === Object.keys(round.corrections).length;
        view.storyToken = null;
        view.storyFeedback = `已改成 ${replacement.past}。`;
        animatedCorrection = token;
        render(view.done ? { focusAction: "story-comparison" } : {});
        if (!view.done) main.querySelector(`[data-action="story-token"][data-value="${view.storyTokenId}"]`)?.focus({ preventScroll: true });
        if (token === round.drawing.trigger) {
          main.querySelector(".reporter-picture")?.scrollIntoView({ block: "nearest" });
        }
      }
    }

    function audioEnded(lesson, session, path) {
      const view = getRound(session);
      if (view.storyStage || view.done || view.storyReady || path !== audioPath(lesson.rounds[0].audio)) return;
      view.storyReady = true;
      render({ keepFocus: true });
    }

    return { intro, activity, action, audioEnded };
  }
};
