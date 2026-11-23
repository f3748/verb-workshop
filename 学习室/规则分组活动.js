"use strict";

window.PHOENIX_RULE_GROUPS = {
  "vowel-o": {
    opening: "hide 和 ride 都以 -ide 结尾。排版台要印它们的过去式。翻开样卡，看看两张卡动的是同一块吗？",
    notice: "hide 少了末尾的 e，ride 则把 i 换成 o。给它们各找一个能用同样办法改的搭档。",
    rule: "同样的 -ide 或 -ite，也可能有两种改法。hide、bite 去掉末尾的 e。ride、write 和同组的另外五个词把 i 换成 o。",
    examples: ["hide", "ride"],
    rounds: [{
      mode: "sort",
      lead: "每张卡下方印着要改成的过去式。先点两张改法一样的卡，再点它们共用的改法。",
      groups: [
        { label: "去掉末尾的 e", words: ["hide", "bite"] },
        { label: "把 i 换成 o", words: ["drive", "rise", "arise", "shine", "win", "ride", "write"], sample: ["ride", "write"] }
      ],
      takeaway: "同样的 -ide 或 -ite，可以有两种过去式改法。"
    }]
  },
  ake: {
    opening: "wake 和 shake 进站时都带着 -ake。先翻到过去式，看看它们会从哪个出口出去。",
    notice: "woke 和 shook 都保留了开头，后来接上的词尾却不一样。",
    rule: "-ake 在这一课分三路。wake、awake 把 a 换成 o，shake、take 把 -ake 换成 -ook，make 只把 k 换成 d。break、speak 的 -eak 也能换成 -oke。",
    examples: ["wake", "shake"],
    rounds: [{
      mode: "sort",
      lead: "这四张原形都有 -ake。照着过去式，把能走同一条道的词送到一起。",
      groups: [
        { label: "把 a 换成 o", words: ["wake", "awake"] },
        { label: "把 -ake 换成 -ook", words: ["shake", "take"] }
      ]
    }, {
      mode: "demonstrate",
      lead: "再看看另外两条路。break 和 speak 的原形从 -eak 出发，它们的过去式能跟哪组会合？",
      action: "看它们走哪条路",
      groups: [
        { label: "只把 k 换成 d", words: ["make"] },
        { label: "把 -eak 换成 -oke", words: ["break", "speak"] }
      ],
      takeaway: "broke 和 spoke 跟 woke 都以 -oke 结尾。它们出发时的词尾不同。"
    }]
  },
  "ee-short": {
    opening: "feed 和 feel 都带着两个 e。翻到过去式，看看能不能用同一次操作改好这两张卡。",
    notice: "fed 和 felt 都少了一个 e。felt 末尾还多一块 t。",
    rule: "这几组词都先把 ee 缩成 e。bleed、feed、meet 只改这一步，feel、keep、sleep、sweep 还要添 t。meet 的 t 原形里就有。",
    examples: ["feed", "feel"],
    rounds: [{
      mode: "shorten",
      lead: "先从每张卡抽走一个 e。再对照卡上的过去式，找出还缺一块 t 的卡。",
      groups: [
        { label: "去掉一个 e 就完成", words: ["bleed", "feed", "meet"] },
        { label: "末尾再添 t", words: ["feel", "keep", "sleep", "sweep"] }
      ],
      takeaway: "meet 原来就有 t。变成 met 时只去掉一个 e。"
    }]
  },
  same: {
    opening: "beat 和 eat 只差一个开头的 b。翻到过去式，看看是哪张卡的 e 换了位置。",
    notice: "beat 的字母原样留下。eat 的 e 从开头挪到了最后。",
    rule: "这节有十个词照原形写。eat 保留三个字母，只把开头的 e 移到末尾。",
    examples: ["beat", "eat"],
    rounds: [{
      mode: "sort",
      lead: "先对照过去式，找出可以原样印刷的两张卡。最后单独把 eat 的 e 挪到末尾。",
      groups: [
        { label: "原样写", words: ["beat", "bet", "let", "set", "cut", "put", "shut", "cost", "hit", "hurt"], sample: ["beat", "cut"] },
        { label: "把开头的 e 移到末尾", words: ["eat"] }
      ]
    }]
  },
  "vowel-a": {
    opening: "排版台刚印好 sing 和 swim 的过去式。翻开样卡，看看字母 a 挤走了哪一块。",
    notice: "sing 和 swim 都把 i 换成 a。接下来还有别的字母要把位置让给 a。",
    rule: "这节的词都只换一个元音字母。不管原来是 i、o 还是 u，换进去的都是 a，其余字母照写。",
    examples: ["sing", "swim"],
    rounds: [{
      mode: "sort",
      lead: "对照卡上的过去式，把让出位置的字母相同的两张卡一起改。",
      followUpAction: "再用一次 a",
      groups: [
        { label: "把 i 换成 a", words: ["begin", "drink", "give", "ring", "sing", "sit", "swim"], sample: ["ring", "swim"] },
        { label: "把 o 换成 a", words: ["come", "become"] },
        { label: "把 u 换成 a", words: ["run"], followUp: true }
      ],
      takeaway: "i、o、u 都有让位的时候。这一课换进去的都是 a。"
    }]
  },
  ew: {
    opening: "grow、draw、fly 末尾的字母各不相同。看看它们能不能印上同一个过去式词尾。",
    rule: "六个过去式都以 -ew 结尾。先看原来是 -ow、-aw 还是 -y，再从那一段换起。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      sharedTail: "ew",
      action: "给六张卡换词尾",
      groups: [
        { label: "把 -ow 换成 -ew", words: ["blow", "grow", "know", "throw"] },
        { label: "把 -aw 换成 -ew", words: ["draw"] },
        { label: "把末尾的 y 换成 -ew", words: ["fly"] }
      ]
    }]
  },
  "vowel-u": {
    opening: "stick 和 strike 看起来像，却得动不同的字母。把它们换成过去式，看看两个词尾还能不能对上。",
    rule: "dig、stick 把 i 换成 u，hang 把 a 换成 u。strike 把 -ike 换成 -uck。stuck 和 struck 都以 -uck 结尾。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      contrast: ["stick", "strike"],
      contrastTail: "uck",
      action: "把四张卡改成过去式",
      groups: [
        { label: "只把 i 换成 u", words: ["dig", "stick"] },
        { label: "只把 a 换成 u", words: ["hang"] },
        { label: "把 -ike 换成 -uck", words: ["strike"] }
      ],
      takeaway: "stuck 和 struck 都以 -uck 结尾。它们保留的开头分别是 st 和 str。"
    }]
  },
  "ending-t": {
    opening: "bend 和 deal 的过去式都以 t 收尾。翻过来对齐词尾，看看两块 t 分别怎么来的。",
    notice: "bent 的 t 顶掉了 d，dealt 的 t 站到了原形后面。",
    rule: "末尾同样有 t，改法有几种。bend 这一组用 t 换 d，deal、mean 在原形后面直接加 t。leave、lose 各改掉原来的末尾。",
    examples: ["bend", "deal"],
    rounds: [{
      mode: "sort",
      lead: "对照卡上的过去式，找出能用同一种办法把 t 放到最后的两张卡。",
      groups: [
        { label: "把末尾的 d 换成 t", words: ["bend", "build", "lend", "send", "spend"], sample: ["bend", "send"] },
        { label: "保留原形，添一个 t", words: ["deal", "mean"] }
      ]
    }, {
      mode: "demonstrate",
      lead: "leave 和 lose 也会以 t 结尾。把两张卡并排改，留意各自有几块字母让出位置。",
      action: "把两张卡并排改",
      groups: [
        { label: "保留 le，把 -ave 换成 -ft", words: ["leave"] },
        { label: "保留 los，把 e 换成 t", words: ["lose"] }
      ]
    }]
  },
  "gh-tails": {
    opening: "fight 和 light 都以 -ight 结尾。翻开过去式，看看它们还会不会用相同的词尾。",
    notice: "fought 留住了 gh，lit 去掉了 gh。先看看还能给 fight 找来哪些搭档。",
    rule: "buy、bring、fight、think 保留各自的开头，接 -ought。catch、teach 接 -aught。light 去掉 gh，写成 lit。",
    examples: ["fight", "light"],
    rounds: [{
      mode: "sort",
      lead: "先把下方四张卡按过去式词尾配对，再回来看 light 和 fight 的不同。",
      contrast: ["fight", "light"],
      followUpAction: "抽走 light 的 gh",
      groups: [
        { label: "保留开头，接 -ought", words: ["buy", "bring", "fight", "think"], sample: ["fight", "think"] },
        { label: "保留开头，接 -aught", words: ["catch", "teach"] },
        { label: "抽走 gh，保留 l、i、t", words: ["light"], followUp: true }
      ],
      takeaway: "fought 的 gh 留着，lit 的 gh 抽走了。其余两组的 -ought 和 -aught 只差开头的 o、a。"
    }]
  },
  ould: {
    opening: "can、will、shall 的开头各不相同。换成过去式时，它们的后半截能用同一段字母吗？",
    rule: "could、would、should 各保留原形开头的 c、w、sh，后面都接 -ould。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      sharedTail: "ould",
      action: "接上共用的词尾",
      groups: [{ label: "保留 c、w 或 sh，再接 -ould", words: ["can", "will", "shall"] }]
    }]
  },
  prefix: {
    opening: "forget 里藏着 get。先把短词的过去式翻出来，看看它会怎样带着长词一起变。",
    notice: "get 的过去式是 got。到板上拉出 forget 里的 get，试试会变成什么。",
    rule: "开头照原样，短词用过去式。forget 的 get 换成 got，understand 的 stand 换成 stood。",
    examples: ["get"],
    rounds: [{
      mode: "sleeve",
      lead: "抽出长词里藏着的短词。换成它的过去式，再放回去。开头留在原位。",
      groups: [
        { label: "把 get 换成 got", words: ["get", "forget"] },
        { label: "把 stand 换成 stood", words: ["stand", "understand"] }
      ],
      takeaway: "for 和 under 都原样保留。长词跟着里面的短词一起变。"
    }]
  },
  "held-told": {
    opening: "hold 带着 -old 入场。翻开两张过去式卡，看看这段字母最后出现在哪张卡上。",
    notice: "hold 的 -old 在原形里，sold 的 -old 在过去式里。",
    rule: "sell、tell 把 -ell 换成 -old。hold、fall 只换中间的元音，分别把 o、a 换成 e。",
    examples: ["hold", "sell"],
    rounds: [{
      mode: "sort",
      lead: "对照每张卡上的过去式，找出能一起换词尾的两张卡，再处理只换中间元音的两张。",
      groups: [
        { label: "把 -ell 换成 -old", words: ["sell", "tell"] },
        { label: "把中间的元音换成 e", words: ["hold", "fall"] }
      ],
      takeaway: "hold 和 fall 最后两块字母都留在原处。"
    }]
  },
  "ear-ore": {
    opening: "bear、wear、swear 都带着 -ear。改完它们，再看这一段相同的字母在另一张旧稿里是怎么改的。",
    rule: "bear、wear、swear 的 -ear 都换成 -ore，开头 b、w、sw 照写。旧稿里的 hear 则保留 -ear，在末尾添 d。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      reference: [["hear", "heard"]],
      sharedTail: "ore",
      action: "一起换词尾",
      groups: [{ label: "把 -ear 换成 -ore", words: ["bear", "wear", "swear"] }]
    }]
  },
  "ind-ound": {
    opening: "bind 和 find 的过去式都多一块字母。动一下中间的字块，看看新字母从哪儿来。",
    rule: "bind、find 的 i 都换成 ou，nd 照写。两个过去式都以 -ound 结尾。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      action: "一起换中间",
      groups: [{ label: "把 i 换成 ou，保留 nd", words: ["bind", "find"] }]
    }]
  },
  "short-o": {
    opening: "这四张卡的中间都要变成一个 o。看看是哪一张改好中间后，词尾还会多出一块。",
    rule: "shoot、choose 把 oo 缩成 o。freeze 把 ee 换成 o，末尾 ze 留下。steal 把 ea 换成 o，再补一个 e。chose、froze 的 e 原来就在词尾。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      action: "把四张卡改成过去式",
      groups: [
        { label: "把 oo 压成一个 o", words: ["shoot", "choose"] },
        { label: "把 ee 换成 o，保留末尾 ze", words: ["freeze"] },
        { label: "把 ea 换成 o，末尾添 e", words: ["steal"] }
      ],
      takeaway: "stole 结尾多了一个 e。choose 和 freeze 本来就以 e 结尾。"
    }]
  },
  do: {
    opening: "do 只有两块字母。换到过去式，看看开头的 d 会多出哪一个搭档。",
    rule: "do 变成 did。开头的 d 不动，o 换成 i，末尾再添一个 d。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      action: "把 do 改成过去式",
      groups: [{ label: "o 换成 i，末尾添 d", words: ["do"] }]
    }]
  },
  have: {
    opening: "have 的过去式比原形短一格。看看哪两块字母缩成了一块。",
    rule: "have 变成 had。前面的 ha 不动，ve 缩成 d。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      action: "把 have 改成过去式",
      groups: [{ label: "把 ve 换成 d", words: ["have"] }]
    }]
  },
  lie: {
    opening: "这里的 lie 是「躺下」。它的过去式也有三块，看看后两块换成了什么。",
    rule: "表示「躺下」的 lie 变成 lay。l 照写，ie 换成 ay。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      action: "把 lie 改成过去式",
      groups: [{ label: "把 ie 换成 ay", words: ["lie"] }]
    }]
  },
  see: {
    opening: "see 的两块 e 一模一样。翻到过去式，两块会换成一样的字母吗？",
    rule: "see 变成 saw。s 照写，两个 e 分别换成 a 和 w。",
    compact: true,
    rounds: [{
      mode: "demonstrate",
      action: "把 see 改成过去式",
      groups: [{ label: "把 ee 换成 aw", words: ["see"] }]
    }]
  }
};
