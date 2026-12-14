"use strict";

window.PHOENIX_RULE_GUIDE = (() => {
  const guides = {
    "vowel-o": {
      reminder: "原形同样以 -ide 结尾，hide 要删 e，ride 要换 i。bite 和 write 的 -ite 也分两种改法。",
      rows: [
        { title: "删掉末尾的 e", instruction: "前面的字母照写，去掉末尾的 e。", examples: [["hid[e]", "hid[]"], ["bit[e]", "bit[]"]] },
        { title: "把 i 换成 o", instruction: "只换 i，其他字母照写。原形末尾有 e，就把 e 留下来。", examples: [["r[i]de", "r[o]de"], ["wr[i]te", "wr[o]te"]] }
      ]
    },
    ake: {
      reminder: "原形带 -ake 的词在这节有三种改法。woke 和 broke 同样以 -oke 结尾，wake 只换一个字母，break 要换整个词尾。",
      rows: [
        { title: "把词尾里的 a 换成 o", instruction: "只换 -ake 里的 a。awake 开头的 a 和末尾的 ke 都照写。", examples: [["w[a]ke", "w[o]ke"], ["aw[a]ke", "aw[o]ke"]] },
        { title: "把 -ake 换成 -ook", instruction: "留下开头的 sh 或 t，接上 ook。", examples: [["sh[ake]", "sh[ook]"]] },
        { title: "把 k 换成 d", instruction: "make 只换 k，ma 和末尾的 e 都照写。", examples: [["ma[k]e", "ma[d]e"]] },
        { title: "把 -eak 换成 -oke", instruction: "留下开头的 br 或 sp，接上 oke。", examples: [["br[eak]", "br[oke]"]] }
      ]
    },
    "ee-short": {
      reminder: "met 的 t 原来就在 meet 里。felt 的 t 是把 ee 缩短以后再添的。",
      rows: [
        { title: "ee 缩成 e 就完成", instruction: "去掉一个 e，前后字母都照写。", examples: [["m[ee]t", "m[e]t"]] },
        { title: "ee 缩成 e，再添 t", instruction: "先去掉一个 e，再把 t 接在整个词的末尾。", examples: [["f[ee]l", "f[e]l[]", "f[e]l[t]"]] }
      ]
    },
    same: {
      reminder: "beat 和 eat 的原形只差一个 b。写过去式时，beat 原样写，eat 的 e 要挪到末尾。",
      rows: [
        { title: "按原形照写", instruction: "整词照写，每个字母和它的位置都保留。", examples: [["beat", "beat"]] },
        { title: "把开头的 e 移到末尾", instruction: "a 和 t 仍然按原来的顺序写，把 e 接在它们后面。", examples: [["[e]at", "at[e]"]] }
      ]
    },
    "vowel-a": {
      reminder: "ring 的 i 换成 a，rise 的 i 换成 o。见到同一个元音字母，先认清是哪一个词。",
      rows: [
        { title: "把 i 换成 a", instruction: "只换 i。像 give 这样的词，末尾的 e 仍然照写。", examples: [["g[i]ve", "g[a]ve"]] },
        { title: "把 o 换成 a", instruction: "把 come 或 become 里的 o 换掉，其他字母照写。", examples: [["bec[o]me", "bec[a]me"]] },
        { title: "把 u 换成 a", instruction: "run 中间的 u 换成 a，r 和 n 照写。", examples: [["r[u]n", "r[a]n"]] }
      ]
    },
    "vowel-u": {
      reminder: "stuck 和 struck 都以 -uck 结尾。stick 只把 i 换成 u，strike 则把整个 -ike 换成 -uck。",
      rows: [
        { title: "把 i 换成 u", instruction: "dig 和 stick 都只换 i，其他字母照写。", examples: [["st[i]ck", "st[u]ck"]] },
        { title: "把 a 换成 u", instruction: "hang 只换 a，开头的 h 和末尾的 ng 照写。", examples: [["h[a]ng", "h[u]ng"]] },
        { title: "把 -ike 换成 -uck", instruction: "留下开头的 str，接上 uck。", examples: [["str[ike]", "str[uck]"]] }
      ]
    },
    "ending-t": {
      reminder: "sent 和 meant 都以 t 结尾。send 把原来的 d 换成 t，mean 在原形后多写一个 t。",
      rows: [
        { title: "把末尾的 d 换成 t", instruction: "前面的字母照写，把最后一个 d 换成 t。", examples: [["sen[d]", "sen[t]"]] },
        { title: "原形后直接添 t", instruction: "整个原形照写，再接上 t。", examples: [["mean[]", "mean[t]"]] },
        { title: "把 -ave 换成 -ft", instruction: "leave 留下前面的 le，后面拼 ft。", examples: [["le[ave]", "le[ft]"]] },
        { title: "把末尾的 e 换成 t", instruction: "lose 留下前面的 los，只换最后一个字母。", examples: [["los[e]", "los[t]"]] }
      ]
    },
    "gh-tails": {
      reminder: "fight 和 light 都以 -ight 结尾。变成过去式以后，fought 里有 gh，lit 里去掉了 gh。",
      rows: [
        { title: "保留开头，接 -ought", instruction: "留下 buy 的 b、bring 的 br、fight 的 f、think 的 th，再接 ought。", examples: [["f[ight]", "f[ought]"], ["th[ink]", "th[ought]"]] },
        { title: "保留开头，接 -aught", instruction: "留下 catch 的 c、teach 的 t，再接 aught。两组词尾的第一个字母分别是 o 和 a。", examples: [["c[atch]", "c[aught]"]] },
        { title: "只去掉 gh", instruction: "light 只去掉中间的 gh，l、i 和结尾的 t 都照写。", examples: [["li[gh]t", "li[]t"]] }
      ]
    },
    "ew": {
      "reminder": "这六个词的过去式都用 -ew，原形里要换掉的词尾有三种。",
      "rows": [
        { "title": "把 -ow 换成 -ew", "instruction": "保留词首，把最后的 ow 两个字母换成 ew。", "examples": [["gr[ow]", "gr[ew]"]] },
        { "title": "把 -aw 换成 -ew", "instruction": "保留 dr，把最后的 aw 换成 ew。", "examples": [["dr[aw]", "dr[ew]"]] },
        { "title": "把 y 换成 -ew", "instruction": "保留 fl，去掉末尾的 y，换上 e 和 w 两个字母。", "examples": [["fl[y]", "fl[ew]"]] }
      ]
    },
    "ould": {
      "rows": [
        { "title": "保留开头，接 -ould", "instruction": "can 留 c，will 留 w，shall 留 sh。把剩下的 an、ill、all 分别换成 ould。", "examples": [["c[an]", "c[ould]"], ["sh[all]", "sh[ould]"]] }
      ]
    },
    "prefix": {
      "reminder": "这两对词可以把长词拆开拼。找到里面的短词，换成它的过去式，再接回原来的开头。",
      "rows": [
        { "title": "get 变 got，for 照写", "instruction": "把 get 中的 e 换成 o，得到 got。拼 forget 的过去式时，把 for 接在 got 前面。", "examples": [["g[e]t", "g[o]t"], ["forg[e]t", "forg[o]t"]] },
        { "title": "stand 变 stood，under 照写", "instruction": "把 stand 的 an 换成 oo，保留 st 和末尾的 d。拼 understand 的过去式时，把 under 接在 stood 前面。", "examples": [["st[an]d", "st[oo]d"], ["underst[an]d", "underst[oo]d"]] }
      ]
    },
    "held-told": {
      "reminder": "hold 在原形里带 -old，sell 和 tell 在变成过去式后才带 -old。",
      "rows": [
        { "title": "把 -ell 换成 -old", "instruction": "sell 保留 s，tell 保留 t，把剩下的 ell 整段换成 old。", "examples": [["s[ell]", "s[old]"]] },
        { "title": "只把中间一个字母换成 e", "instruction": "hold 把 o 换成 e，留下 ld。fall 把 a 换成 e，留下 ll。", "examples": [["h[o]ld", "h[e]ld"], ["f[a]ll", "f[e]ll"]] }
      ]
    },
    "ear-ore": {
      "reminder": "这组的三个词把 -ear 换成 -ore。遇到 hear 时，记它自己的拼法。",
      "rows": [
        { "title": "把 -ear 换成 -ore", "instruction": "bear 留 b，wear 留 w，swear 留 sw，后面都接 ore。", "examples": [["sw[ear]", "sw[ore]"]] }
      ],
      "contrast": { "text": "对照词 hear 保留原形，末尾只添一个 d。", "examples": [["hear[]", "hear[d]"]] }
    },
    "ind-ound": {
      "rows": [
        { "title": "把 i 换成 ou", "instruction": "bind 和 find 的开头 b、f 与末尾 nd 都照写。中间的一个 i 换成 o 和 u 两个字母。", "examples": [["f[i]nd", "f[ou]nd"]] }
      ]
    },
    "short-o": {
      "reminder": "中间都换成一个 o。chose、froze 末尾的 e 原来就有，stole 的 e 要最后补上。",
      "rows": [
        { "title": "把 oo 换成 o", "instruction": "shoot 留 sh 和 t，choose 留 ch 和 se。两者中间的 oo 都换成一个 o。", "examples": [["sh[oo]t", "sh[o]t"], ["ch[oo]se", "ch[o]se"]] },
        { "title": "把 ee 换成 o", "instruction": "freeze 保留开头的 fr 和末尾的 ze，只把中间的 ee 换成 o。", "examples": [["fr[ee]ze", "fr[o]ze"]] },
        { "title": "把 ea 换成 o，再在末尾添 e", "instruction": "steal 先把中间的 ea 换成 o，留下 st 和 l。然后在 l 后面添一个 e。", "examples": [["st[ea]l", "st[o]l[]", "stol[e]"]] }
      ]
    },
    "do": {
      "rows": [
        { "title": "把 o 换成 i，再在末尾添 d", "instruction": "开头的 d 照写。过去式的首尾都是 d，中间是 i。", "examples": [["d[o][]", "d[i][d]"]] }
      ]
    },
    "have": {
      "rows": [
        { "title": "把 ve 换成 d", "instruction": "前两个字母 ha 照写。去掉末尾的 ve，接一个 d。", "examples": [["ha[ve]", "ha[d]"]] }
      ]
    },
    "lie": {
      "rows": [
        { "title": "把 ie 换成 ay", "instruction": "这里的 lie 指「躺下」。开头的 l 照写，末尾的 ie 换成 ay。", "examples": [["l[ie]", "l[ay]"]] }
      ]
    },
    "see": {
      "rows": [
        { "title": "把 ee 换成 aw", "instruction": "开头的 s 照写。两个 e 的位置依次写 a、w。", "examples": [["s[ee]", "s[aw]"]] }
      ]
    }
  };

  function create({ escape, getWords, pair, ruleWork }) {
    function exampleWord(form, first) {
      const parts = form.split(/(\[[a-z]*\])/);
      const label = form.replace(/[\[\]]/g, "");
      const html = parts.map(part => {
        if (!part.startsWith("[")) return escape(part);
        const letters = part.slice(1, -1);
        return letters ? `<mark class="${first ? "rule-old" : "rule-new"}">${escape(letters)}</mark>`
          : '<span class="rule-empty" aria-hidden="true"></span>';
      }).join("");
      return `<span class="rule-word" lang="en" role="img" aria-label="${escape(label)}">${html}</span>`;
    }

    function examplesMarkup(examples) {
      return `<div class="rule-examples">${examples.map(steps => `<div class="rule-walkthrough">${steps.map((form, index) => {
        const arrow = index ? '<span class="rule-arrow" aria-hidden="true">→</span><span class="sr-only">变成</span>' : "";
        const intermediate = index > 0 && index < steps.length - 1;
        return `${arrow}<span class="rule-example-part">${exampleWord(form, index === 0)}
          ${intermediate ? "<small>中间一步</small>" : ""}</span>`;
      }).join("")}</div>`).join("")}</div>`;
    }

    function render(lesson, { showTitle = true } = {}) {
      const guide = guides[lesson.id];
      if (!guide) return "";
      const words = new Map(getWords(lesson).map(word => [word.base, word]));
      const groups = ruleWork[lesson.id].rounds.flatMap(round => round.groups);
      const tag = showTitle ? "h3" : "h2";
      const rows = guide.rows.map(({ title, instruction, examples }, index) => {
        const shown = new Set(examples.map(([base]) => base.replace(/[\[\]]/g, "")));
        const others = groups[index].words.filter(base => !shown.has(base));
        return `<section class="rule-step">
          <${tag}>${escape(title)}</${tag}>
          <p>${escape(instruction)}</p>
          ${examplesMarkup(examples)}
          ${others.length ? `<div class="rule-siblings"><span>同组</span>${others.map(base => pair(words.get(base))).join("")}</div>` : ""}
        </section>`;
      }).join("");
      return `<section class="rule-guide" aria-label="拼写规则">
        ${showTitle ? "<h2>拼写规则</h2>" : ""}
        ${guide.reminder ? `<p class="rule-reminder">${escape(guide.reminder)}</p>` : ""}
        <div class="rule-steps">${rows}</div>
        ${guide.contrast ? `<div class="rule-contrast"><p>${escape(guide.contrast.text)}</p>
          ${examplesMarkup(guide.contrast.examples)}</div>` : ""}
      </section>`;
    }

    function hint(lessonId, base) {
      const guide = guides[lessonId];
      if (!guide) return "";
      const groups = ruleWork[lessonId].rounds.flatMap(round => round.groups);
      const index = groups.findIndex(group => group.words.includes(base));
      return guide.rows[index]?.title || "";
    }

    return { render, hint };
  }

  return { create };
})();
