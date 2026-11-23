"use strict";

window.PHOENIX_TILE_MOTION = (() => {
  function align(from, to) {
    const length = Array.from({ length: from.length + 1 }, () => new Array(to.length + 1).fill(0));
    for (let i = from.length - 1; i >= 0; i--) {
      for (let j = to.length - 1; j >= 0; j--) {
        length[i][j] = from[i] === to[j] ? 1 + length[i + 1][j + 1] : Math.max(length[i + 1][j], length[i][j + 1]);
      }
    }
    const retained = new Map();
    for (let i = 0, j = 0; i < from.length && j < to.length;) {
      if (from[i] === to[j]) retained.set(j++, i++);
      else if (length[i + 1][j] >= length[i][j + 1]) i++;
      else j++;
    }
    return retained;
  }

  function sourceIndices(base, result, sharedTail) {
    if (base === "eat" && result === "ate") return new Map([[0, 1], [1, 2], [2, 0]]);
    if (sharedTail && result.endsWith(sharedTail) && result !== base) {
      const prefix = result.slice(0, -sharedTail.length);
      return align(base.slice(0, prefix.length), prefix);
    }
    return align(base, result);
  }

  function glyphs(base, result, options = {}) {
    const { sharedTail = "", contrastTail = "", retainedTail = "" } = options;
    const retained = sourceIndices(base, result, sharedTail);
    // A shared ending is printed as one group, even when the original used one of its letters.
    const joined = sharedTail && base !== result && result.endsWith(sharedTail) ? sharedTail.length : 0;
    const contents = [...result].map((letter, index) => {
      const source = retained.get(index);
      const fresh = source === undefined;
      const classes = ["motion-glyph"];
      const compressedO = (base === "shoot" || base === "choose") && result !== base && letter === "o";
      if (fresh || compressedO || (base === "eat" && result === "ate" && source === 0)) classes.push("changed");
      if (contrastTail && result.endsWith(contrastTail) && index >= result.length - contrastTail.length) classes.push("matching-tail");
      if (retainedTail && result.endsWith(retainedTail) && index >= result.length - retainedTail.length && !fresh) classes.push("retained-tail");
      if (base === "steal" && result === "stole" && letter === "e") classes.push("last-e");
      return `<span class="${classes.join(" ")}" data-tile="${fresh ? `new-${index}` : `old-${source}`}" aria-hidden="true">${letter}</span>`;
    });
    const tiles = joined ? `${contents.slice(0, -joined).join("")}<span class="shared-tail" aria-hidden="true">${contents.slice(-joined).join("")}</span>` : contents.join("");
    return `<span class="letter-row motion-row" lang="en" role="img" aria-label="${result}">${tiles}</span>`;
  }

  function tailWord(word, tail) {
    const tailStart = word.endsWith(tail) ? word.length - tail.length : word.length;
    return `<span lang="en">${word.slice(0, tailStart)}${tailStart < word.length ? `<mark class="old-tail">${tail}</mark>` : ""}</span>`;
  }

  function entries(root, bases) {
    const cards = Array.from(root.querySelectorAll("[data-motion-word]")).filter(card => bases.includes(card.dataset.motionBase));
    return new Map(cards.map(card => [card.dataset.motionWord, Array.from(card.querySelectorAll("[data-tile]"))]));
  }

  function capture(root, bases) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
    return new Map(Array.from(entries(root, bases), ([word, tiles]) => [word, new Map(tiles.map(tile => [tile.dataset.tile, {
      bounds: tile.getBoundingClientRect(),
      text: tile.textContent
    }]))]));
  }

  function play(root, bases, before) {
    if (!before) return;
    for (const [word, tiles] of entries(root, bases)) {
      const prior = before.get(word);
      if (!prior) continue;
      const result = new Set();
      for (const tile of tiles) {
        const key = tile.dataset.tile;
        result.add(key);
        const original = prior.get(key);
        const after = tile.getBoundingClientRect();
        if (original) {
          const x = original.bounds.left - after.left;
          const y = original.bounds.top - after.top;
          if (Math.abs(x) + Math.abs(y) > 3) tile.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }], {
            duration: 450, easing: "cubic-bezier(.2,.7,.25,1)"
          });
        } else {
          tile.animate([{ opacity: 0, transform: "translateY(-16px) scale(.85)" }, { opacity: 1, transform: "none" }], {
            duration: 330, delay: tile.matches(".last-e") ? 400 : 130, easing: "ease-out", fill: "backwards"
          });
        }
      }
      for (const [key, { bounds, text }] of prior) {
        if (result.has(key) || !bounds.width || bounds.top > innerHeight || bounds.bottom < 0) continue;
        const loose = document.createElement("span");
        loose.className = "discarded-tile";
        loose.setAttribute("aria-hidden", "true");
        loose.textContent = text;
        loose.style.left = `${bounds.left}px`;
        loose.style.top = `${bounds.top}px`;
        root.append(loose);
        const motion = loose.animate([
          { opacity: 1 }, { opacity: 0, transform: "translate(13px, -18px) rotate(14deg)" }
        ], { duration: 280, easing: "ease-out" });
        motion.onfinish = motion.oncancel = () => loose.remove();
      }
    }
  }

  return { glyphs, tailWord, capture, play };
})();
