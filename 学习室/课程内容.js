window.PHOENIX_LESSONS = [
  {
    "id": "report",
    "kind": "sound",
    "topics": [],
    "title": "桌子底下怎么会有一群羊？",
    "intro": "小记者的稿子里怎么会有一群羊？听他的录音，找出拼错的词。",
    "discovery": "",
    "examples": [],
    "rounds": [
      {
        "groups": [
          {
            "label": "声音变了，字母照写",
            "note": "过去式听起来像 red，拼法照旧。",
            "words": [
              {
                "base": "read",
                "past": [
                  "read"
                ],
                "gloss": "读",
                "hint": "想想便条上的「读」。读音像 red，原来的四个字母全留下。"
              }
            ]
          },
          {
            "label": "-ead 的另一种改法",
            "note": "去掉 a，led 和过去式 read 押韵。",
            "words": [
              {
                "base": "lead",
                "past": [
                  "led"
                ],
                "gloss": "带领",
                "hint": "和 read 的拼法比一比。这里要从 lead 拿走一个字母。"
              }
            ]
          },
          {
            "label": "把听见的声音写全",
            "note": "hear 后面添 d。",
            "words": [
              {
                "base": "hear",
                "past": [
                  "heard"
                ],
                "gloss": "听见",
                "hint": "先写全 hear，再想想末尾多了哪个字母。"
              }
            ]
          }
        ],
        "mode": "manuscript",
        "audio": "report-full",
        "manuscript": [
          [
            "Yesterday",
            "I",
            "red",
            "a",
            "note."
          ],
          [
            "It",
            "said,",
            "“Look",
            "under",
            "the",
            "desk.”"
          ],
          [
            "Then",
            "I",
            "herd",
            "a",
            "noise."
          ],
          [
            "I",
            "lead",
            "my",
            "friend",
            "to",
            "the",
            "desk."
          ]
        ],
        "corrections": {
          "red": {
            "base": "read",
            "past": "read",
            "choices": [
              "red",
              "read",
              "reed"
            ],
            "hint": "录音里像 red。这里写的是「读了一张便条」。过去式保留 read 的四个字母。"
          },
          "lead": {
            "base": "lead",
            "past": "led",
            "choices": [
              "lead",
              "led",
              "ledd"
            ],
            "hint": "录音里这个词和刚才的 read 押韵。lead 的过去式去掉 a。"
          },
          "herd": {
            "base": "hear",
            "past": "heard",
            "choices": [
              "herd",
              "heard",
              "heared"
            ],
            "hint": "小记者听见的是一声响。先写全 hear，再接上 d。"
          }
        },
        "pairs": [
          {
            "label": "read 的原形和过去式",
            "audio": "read"
          },
          {
            "label": "lead 的原形和过去式",
            "audio": "lead-pair"
          }
        ],
        "drawing": {
          "trigger": "herd",
          "before": {
            "asset": "sheep",
            "alt": "一群羊",
            "caption": "照这份稿子，报纸就要画上一群羊了。"
          },
          "after": {
            "asset": "mouse",
            "alt": "一只小老鼠",
            "caption": "桌底传来的是一声响。"
          }
        },
        "proof": {
          "bases": [
            "read",
            "lead"
          ],
          "title": "read 和 led 押韵",
          "note": "read 保留 a，lead 去掉 a。"
        }
      }
    ],
    "revision": 2
  },
  {
    "id": "archive",
    "kind": "history",
    "topics": [],
    "title": "两张对不上字母的过去式词卡",
    "intro": "go 和 be 的过去式，怎么跟原形差这么多？",
    "rounds": [
      {
        "groups": [
          {
            "label": "go → went",
            "note": "went 原来是 wend 的过去式。",
            "words": [
              {
                "base": "go",
                "past": [
                  "went"
                ],
                "gloss": "去",
                "hint": "想想刚才移动的四个字母。第二个字母是 e。"
              }
            ]
          },
          {
            "label": "be → was / were",
            "note": "was 和 were 来自古英语 wesan 的过去式。",
            "words": [
              {
                "base": "be",
                "past": [
                  "was",
                  "were"
                ],
                "gloss": "是／在（写出两种过去式）",
                "hint": "今天要写两个完整词。一个中间是 a，另一个包含两个 e。"
              }
            ]
          }
        ],
        "mode": "archive",
        "cases": [
          {
            "label": "go 原来的过去式去哪儿了？",
            "lead": "翻开两张旧卡。一张写着「去」原来的过去式，另一张藏着接替它的词。",
            "modern": "go",
            "target": "went",
            "note": "原来表示「去」的过去式是 ēode。后来，wend 的过去式 went 接了它的位置。今天写 go → went。",
            "sources": [
              {
                "label": "古英语的「去」",
                "base": "gān",
                "word": "ēode",
                "note": "早先表示「去」的词，过去式是 ēode。"
              },
              {
                "label": "另一个动词「行进」",
                "base": "wend",
                "word": "went",
                "note": "went 当时是 wend 的过去式。",
                "transfer": true
              }
            ]
          },
          {
            "label": "be 的两个过去式从哪儿来？",
            "lead": "再翻两张卡，看看今天的原形和过去式各自像哪一边。",
            "modern": "be",
            "target": "was / were",
            "note": "be 的原形和过去式来自不同的旧词形。今天的两个过去式是 was 和 were。",
            "sources": [
              {
                "label": "古英语原形",
                "word": "bēon",
                "note": "这张是现代原形 be 的来路。"
              },
              {
                "label": "古英语 wesan 的过去式",
                "word": "wæs / wǣron",
                "note": "这一支留下了今天的 was 和 were。",
                "transfer": true
              }
            ]
          }
        ]
      }
    ],
    "references": [
      {
        "label": "牛津大学出版社 · How come the past of “go” is “went”?",
        "url": "https://blog.oup.com/2013/01/why-is-the-past-tense-of-go-went-suppletion/"
      },
      {
        "label": "剑桥大学出版社 · The Cambridge Old English Reader",
        "url": "https://assets.cambridge.org/97811070/55308/excerpt/9781107055308_excerpt.pdf"
      }
    ],
    "revision": 2
  },
  {
    "id": "vowel-o",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "同样的词尾，会一起变吗？",
    "intro": "hide 和 ride 都以 -ide 结尾。看看过去式哪里不同。",
    "discovery": "hide 去掉 e。ride、drive、win 都把 i 换成 o。",
    "examples": [
      "hide",
      "ride",
      "drive",
      "win"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 i 换成 o",
            "note": "只换 i，其他字母照旧。",
            "words": [
              {
                "base": "drive",
                "past": [
                  "drove"
                ],
                "gloss": "驾驶"
              },
              {
                "base": "rise",
                "past": [
                  "rose"
                ],
                "gloss": "升起"
              },
              {
                "base": "arise",
                "past": [
                  "arose"
                ],
                "gloss": "出现"
              },
              {
                "base": "shine",
                "past": [
                  "shone"
                ],
                "gloss": "发光"
              },
              {
                "base": "win",
                "past": [
                  "won"
                ],
                "gloss": "赢"
              },
              {
                "base": "ride",
                "past": [
                  "rode"
                ],
                "gloss": "骑"
              },
              {
                "base": "write",
                "past": [
                  "wrote"
                ],
                "gloss": "写"
              }
            ]
          },
          {
            "label": "去掉末尾 e",
            "note": "保留 i，去掉最后的 e。",
            "words": [
              {
                "base": "hide",
                "past": [
                  "hid"
                ],
                "gloss": "躲藏"
              },
              {
                "base": "bite",
                "past": [
                  "bit"
                ],
                "gloss": "咬"
              }
            ]
          }
        ],
        "mode": "press",
        "rows": [
          {
            "label": "原形都是 -ide",
            "bases": [
              "hide",
              "ride"
            ]
          },
          {
            "label": "原形都是 -ite",
            "bases": [
              "bite",
              "write"
            ]
          },
          {
            "label": "词尾不同，也有 i",
            "bases": [
              "drive",
              "rise",
              "arise",
              "shine",
              "win"
            ]
          }
        ]
      }
    ],
    "revision": 2
  },
  {
    "id": "ake",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "同一个道岔，三个出口",
    "intro": "wake、shake、make 都以 -ake 结尾。翻面后会走同一条路吗？",
    "discovery": "wake 和 break 的原形结尾不同，过去式却都写 -oke。",
    "examples": [
      "wake",
      "shake",
      "make",
      "break"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "改成 -oke",
            "note": "-ake 或 -eak 都能变成 -oke。",
            "words": [
              {
                "base": "wake",
                "past": [
                  "woke"
                ],
                "gloss": "醒来"
              },
              {
                "base": "awake",
                "past": [
                  "awoke"
                ],
                "gloss": "醒来"
              },
              {
                "base": "break",
                "past": [
                  "broke"
                ],
                "gloss": "打破"
              },
              {
                "base": "speak",
                "past": [
                  "spoke"
                ],
                "gloss": "说话"
              }
            ]
          },
          {
            "label": "改成 -ook",
            "note": "-ake 换成 -ook。",
            "words": [
              {
                "base": "shake",
                "past": [
                  "shook"
                ],
                "gloss": "摇动"
              },
              {
                "base": "take",
                "past": [
                  "took"
                ],
                "gloss": "拿走",
                "hint": "想想和 shake 同路的出口。t 后面有两个 o。"
              }
            ]
          },
          {
            "label": "改成 made",
            "note": "只把 k 换成 d。",
            "words": [
              {
                "base": "make",
                "past": [
                  "made"
                ],
                "gloss": "制作"
              }
            ]
          }
        ],
        "mode": "route",
        "rows": [
          {
            "label": "从 -ake 进站",
            "bases": [
              "wake",
              "awake",
              "shake",
              "take",
              "make"
            ]
          },
          {
            "label": "从 -eak 进站",
            "bases": [
              "break",
              "speak"
            ]
          }
        ]
      }
    ],
    "revision": 2
  },
  {
    "id": "ee-short",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "少一个 e，哪几张还差一步？",
    "intro": "feed、feel 都有两个 e。两个词变过去式时，都只少一个 e 吗？",
    "discovery": "fed 少一个 e。felt 少一个 e，再加 t。",
    "examples": [
      "feed",
      "feel"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "ee 缩成 e 就停",
            "note": "bled、fed、met 去掉一个 e 就够了。",
            "words": [
              {
                "base": "bleed",
                "past": [
                  "bled"
                ],
                "gloss": "流血"
              },
              {
                "base": "feed",
                "past": [
                  "fed"
                ],
                "gloss": "喂养"
              },
              {
                "base": "meet",
                "past": [
                  "met"
                ],
                "gloss": "遇见"
              }
            ]
          },
          {
            "label": "在末尾添 t",
            "note": "先去掉一个 e，再添 t。",
            "words": [
              {
                "base": "feel",
                "past": [
                  "felt"
                ],
                "gloss": "感觉"
              },
              {
                "base": "keep",
                "past": [
                  "kept"
                ],
                "gloss": "保留"
              },
              {
                "base": "sleep",
                "past": [
                  "slept"
                ],
                "gloss": "睡觉"
              },
              {
                "base": "sweep",
                "past": [
                  "swept"
                ],
                "gloss": "清扫"
              }
            ]
          }
        ],
        "mode": "shorten"
      }
    ]
  },
  {
    "id": "same",
    "kind": "rules",
    "topics": [
      "same",
      "contrast"
    ],
    "title": "翻到背面，字母还在原处吗？",
    "intro": "beat 和 eat 只差一个 b。翻到过去式看看。",
    "discovery": "beat 的字母照旧。eat 把 e 移到末尾。",
    "examples": [
      "beat",
      "eat"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "原样拼",
            "note": "",
            "words": [
              {
                "base": "beat",
                "past": [
                  "beat"
                ],
                "gloss": "打败"
              }
            ]
          },
          {
            "label": "把开头 e 移到最后",
            "note": "eat 把 e 移到最后。",
            "words": [
              {
                "base": "eat",
                "past": [
                  "ate"
                ],
                "gloss": "吃",
                "hint": "三个字母一个也没少。回想哪一个换到了最后。"
              }
            ]
          }
        ],
        "mode": "press",
        "rows": [
          {
            "label": "原形共用 -eat",
            "bases": [
              "beat",
              "eat"
            ]
          }
        ]
      },
      {
        "groups": [
          {
            "label": "原样拼",
            "note": "",
            "words": [
              {
                "base": "bet",
                "past": [
                  "bet"
                ],
                "gloss": "打赌"
              },
              {
                "base": "let",
                "past": [
                  "let"
                ],
                "gloss": "让"
              },
              {
                "base": "set",
                "past": [
                  "set"
                ],
                "gloss": "放置"
              },
              {
                "base": "cut",
                "past": [
                  "cut"
                ],
                "gloss": "切"
              },
              {
                "base": "put",
                "past": [
                  "put"
                ],
                "gloss": "放"
              },
              {
                "base": "shut",
                "past": [
                  "shut"
                ],
                "gloss": "关上"
              },
              {
                "base": "cost",
                "past": [
                  "cost"
                ],
                "gloss": "花费"
              },
              {
                "base": "hit",
                "past": [
                  "hit"
                ],
                "gloss": "打中"
              },
              {
                "base": "hurt",
                "past": [
                  "hurt"
                ],
                "gloss": "使受伤"
              }
            ]
          }
        ]
      }
    ],
    "revision": 2
  },
  {
    "id": "vowel-a",
    "kind": "rules",
    "topics": [
      "shared"
    ],
    "title": "一块字母，改几个词？",
    "intro": "sing 和 sit 的 i，变过去式时会换成什么？",
    "discovery": "两个 i 都换成 a。",
    "examples": [
      "sing",
      "sit"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "i → a",
            "note": "只换 i，词的其余字母照旧。",
            "words": [
              {
                "base": "begin",
                "past": [
                  "began"
                ],
                "gloss": "开始"
              },
              {
                "base": "drink",
                "past": [
                  "drank"
                ],
                "gloss": "喝"
              },
              {
                "base": "give",
                "past": [
                  "gave"
                ],
                "gloss": "给"
              },
              {
                "base": "ring",
                "past": [
                  "rang"
                ],
                "gloss": "响／打电话"
              },
              {
                "base": "sing",
                "past": [
                  "sang"
                ],
                "gloss": "唱"
              },
              {
                "base": "sit",
                "past": [
                  "sat"
                ],
                "gloss": "坐"
              },
              {
                "base": "swim",
                "past": [
                  "swam"
                ],
                "gloss": "游泳"
              }
            ]
          }
        ]
      },
      {
        "groups": [
          {
            "label": "u → a",
            "note": "",
            "words": [
              {
                "base": "run",
                "past": [
                  "ran"
                ],
                "gloss": "跑"
              }
            ]
          },
          {
            "label": "o → a",
            "note": "come 和 become 都只换 o。",
            "words": [
              {
                "base": "come",
                "past": [
                  "came"
                ],
                "gloss": "来"
              },
              {
                "base": "become",
                "past": [
                  "became"
                ],
                "gloss": "变成"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ew",
    "kind": "rules",
    "topics": [
      "shared"
    ],
    "title": "六张词卡，能接上同一个词尾吗？",
    "intro": "grow 和 draw 结尾不同。翻面后呢？",
    "discovery": "grew 和 drew 都以 -ew 结尾。",
    "examples": [
      "grow",
      "draw"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 -ow 换成 -ew",
            "note": "保留各自开头的字母。",
            "words": [
              {
                "base": "blow",
                "past": [
                  "blew"
                ],
                "gloss": "吹"
              },
              {
                "base": "grow",
                "past": [
                  "grew"
                ],
                "gloss": "生长"
              },
              {
                "base": "know",
                "past": [
                  "knew"
                ],
                "gloss": "知道"
              },
              {
                "base": "throw",
                "past": [
                  "threw"
                ],
                "gloss": "扔"
              }
            ]
          },
          {
            "label": "把 -aw 换成 -ew",
            "note": "",
            "words": [
              {
                "base": "draw",
                "past": [
                  "drew"
                ],
                "gloss": "画"
              }
            ]
          },
          {
            "label": "把 -y 换成 -ew",
            "note": "",
            "words": [
              {
                "base": "fly",
                "past": [
                  "flew"
                ],
                "gloss": "飞"
              }
            ]
          }
        ],
        "mode": "press",
        "rows": [
          {
            "label": "进站时写 -ow",
            "bases": [
              "blow",
              "grow",
              "know",
              "throw"
            ]
          },
          {
            "label": "来自 -aw 或 -y",
            "bases": [
              "draw",
              "fly"
            ]
          }
        ]
      }
    ],
    "revision": 2
  },
  {
    "id": "mouth-echo",
    "kind": "sound",
    "topics": [],
    "title": "今晚的放映员够得着开关吗？",
    "intro": "画师看完小记者的买票手稿，给放映员垫了几本书。听听录音，看看他看错了哪个词。",
    "discovery": "",
    "examples": [],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 -ay 换成 -aid",
            "note": "said 和 red 押韵，paid 和 made 押韵。",
            "words": [
              {
                "base": "say",
                "past": [
                  "said"
                ],
                "gloss": "说",
                "hint": "录音里的元音像 red。拼写时，say 的 -ay 换成 -aid。"
              },
              {
                "base": "pay",
                "past": [
                  "paid"
                ],
                "gloss": "付钱",
                "hint": "pay 保留开头的 p，尾巴和 said 写的一样。"
              }
            ]
          },
          {
            "label": "把 -ay 换成 -ight",
            "note": "might 表示「可能」，和 mite（小螨虫）同音。保留开头 m，写全 -ight。",
            "words": [
              {
                "base": "may",
                "past": [
                  "might"
                ],
                "gloss": "可能／可以",
                "hint": "这里表示「可能」。留住 m，再想想 -ight 的完整拼法。"
              }
            ]
          }
        ],
        "mode": "manuscript",
        "audio": "ticket-report",
        "manuscript": [
          [
            "I",
            "sed,",
            "“One",
            "ticket,",
            "please.”"
          ],
          [
            "I",
            "pade",
            "for",
            "it."
          ],
          [
            "They",
            "told",
            "me",
            "the",
            "show",
            "mite",
            "start",
            "late."
          ]
        ],
        "corrections": {
          "sed,": {
            "base": "say",
            "past": "said",
            "choices": [
              "sed",
              "said",
              "sayed"
            ],
            "audio": "ticket-say",
            "prompt": "小记者是在说「请给我一张票」。这个词来自 say。",
            "hint": "录音里听着像 sed，写出来要保留 -aid，整词是 said。"
          },
          "pade": {
            "base": "pay",
            "past": "paid",
            "choices": [
              "pade",
              "pay",
              "paid"
            ],
            "audio": "ticket-pay",
            "prompt": "他说自己付了钱。听听录音里 pay 变成了什么。",
            "hint": "它听着和 made 押韵，可这里写的是 pay 变来的 paid。尾巴和 said 一样。"
          },
          "mite": {
            "base": "may",
            "past": "might",
            "choices": [
              "mite",
              "mit",
              "might"
            ],
            "audio": "ticket-may",
            "prompt": "录音里的这个词和 mite 同音。售票员说的是电影「可能」晚开场，这里该写哪个词？",
            "hint": "把 may 的 -ay 换成 -ight，拼成 might。它在这里表示「可能」。"
          }
        },
        "drawing": {
          "trigger": "mite",
          "before": {
            "cover": "影院售票窗",
            "alt": "黄昏中的影院售票窗，窗台上放着一张票",
            "caption": "小记者在售票窗记下了一段录音。"
          },
          "after": {
            "cover": "影院售票窗",
            "alt": "黄昏中的影院售票窗，窗台上放着一张票",
            "caption": "售票员说电影可能晚一点开场。"
          }
        },
        "proof": {
          "title": "拼法和读音",
          "note": "said 和 paid 都写 -aid，读音不同。might 和 mite 同音，写法和意思不同。",
          "tickets": [
            {
              "base": "say",
              "tail": "aid",
              "rhyme": "和 red 押韵",
              "audio": "say-pair"
            },
            {
              "base": "pay",
              "tail": "aid",
              "rhyme": "和 made 押韵",
              "audio": "pay-pair"
            },
            {
              "base": "may",
              "tail": "ight",
              "rhyme": "和 mite 同音，意思是「可能」",
              "audio": "may-pair"
            }
          ]
        }
      }
    ],
    "revision": 3,
    "cover": "影院售票窗"
  },
  {
    "id": "vowel-u",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "填进 u，就都改好了吗？",
    "intro": "dig 和 strike 的过去式，都用到了 u。",
    "discovery": "dig 只换 i；strike 要改掉后半截。",
    "examples": [
      "dig",
      "strike"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "改成 u，保留其他字母",
            "note": "dig 的 i、hang 的 a，各换成 u。",
            "words": [
              {
                "base": "dig",
                "past": [
                  "dug"
                ],
                "gloss": "挖"
              },
              {
                "base": "hang",
                "past": [
                  "hung"
                ],
                "gloss": "悬挂"
              }
            ]
          }
        ]
      },
      {
        "groups": [
          {
            "label": "把后半段拼作 -uck",
            "note": "stuck 保留 st，struck 保留 str。",
            "words": [
              {
                "base": "stick",
                "past": [
                  "stuck"
                ],
                "gloss": "粘／卡住"
              },
              {
                "base": "strike",
                "past": [
                  "struck"
                ],
                "gloss": "打击",
                "hint": "str 三个开头字母留着，后接 -uck。"
              }
            ]
          }
        ],
        "mode": "route"
      }
    ]
  },
  {
    "id": "ending-t",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "把 t 拼到词尾，有几条路？",
    "intro": "bend 和 deal 的过去式都以 t 结尾。那块 t 从哪儿来的？",
    "discovery": "bend 把 d 换成 t。deal 直接添 t。",
    "examples": [
      "bend",
      "deal"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把末尾 d 换成 t",
            "note": "built 保留 buil，只把 d 换成 t。",
            "words": [
              {
                "base": "bend",
                "past": [
                  "bent"
                ],
                "gloss": "弯曲"
              },
              {
                "base": "build",
                "past": [
                  "built"
                ],
                "gloss": "建造",
                "hint": "保持 buil。只换掉最末尾的 d。"
              },
              {
                "base": "lend",
                "past": [
                  "lent"
                ],
                "gloss": "借出"
              },
              {
                "base": "send",
                "past": [
                  "sent"
                ],
                "gloss": "寄送"
              },
              {
                "base": "spend",
                "past": [
                  "spent"
                ],
                "gloss": "花费"
              }
            ]
          }
        ]
      },
      {
        "groups": [
          {
            "label": "保留原形，直接添 t",
            "note": "",
            "words": [
              {
                "base": "deal",
                "past": [
                  "dealt"
                ],
                "gloss": "处理"
              },
              {
                "base": "mean",
                "past": [
                  "meant"
                ],
                "gloss": "意思是"
              }
            ]
          },
          {
            "label": "改写末尾，再看完整拼法",
            "note": "leave 保留 le，再接 ft。lose 保留 los，再接 t。",
            "words": [
              {
                "base": "leave",
                "past": [
                  "left"
                ],
                "gloss": "离开",
                "hint": "在 le 后面接 ft。"
              },
              {
                "base": "lose",
                "past": [
                  "lost"
                ],
                "gloss": "丢失",
                "hint": "los 照写，只换最末尾的 e。"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gh-tails",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "哪些字母藏在 t 前面？",
    "intro": "fight 和 light 都有 gh。翻到过去式，哪一个还留着它？",
    "discovery": "fought 和 caught 有 gh，lit 没有。",
    "examples": [
      "fight",
      "light",
      "catch"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "接 -ought",
            "note": "分别保留 b、br、f、th。",
            "words": [
              {
                "base": "buy",
                "past": [
                  "bought"
                ],
                "gloss": "买"
              },
              {
                "base": "bring",
                "past": [
                  "brought"
                ],
                "gloss": "带来"
              },
              {
                "base": "fight",
                "past": [
                  "fought"
                ],
                "gloss": "打斗"
              },
              {
                "base": "think",
                "past": [
                  "thought"
                ],
                "gloss": "想"
              }
            ]
          },
          {
            "label": "接 -aught",
            "note": "分别保留 c、t。",
            "words": [
              {
                "base": "catch",
                "past": [
                  "caught"
                ],
                "gloss": "抓住"
              },
              {
                "base": "teach",
                "past": [
                  "taught"
                ],
                "gloss": "教"
              }
            ]
          },
          {
            "label": "去掉 gh，变成 -it",
            "note": "只拿走 gh。",
            "words": [
              {
                "base": "light",
                "past": [
                  "lit"
                ],
                "gloss": "点亮",
                "hint": "l、i、t 是留下的三个字母。"
              }
            ]
          }
        ],
        "mode": "press",
        "rows": [
          {
            "label": "原形都是 -ight",
            "bases": [
              "fight",
              "light"
            ]
          },
          {
            "label": "可以接 -ought",
            "bases": [
              "buy",
              "bring",
              "think"
            ]
          },
          {
            "label": "可以接 -aught",
            "bases": [
              "catch",
              "teach"
            ]
          }
        ]
      }
    ],
    "revision": 2
  },
  {
    "id": "ould",
    "kind": "rules",
    "topics": [
      "shared"
    ],
    "title": "三张词卡，能共用哪一段？",
    "intro": "can 和 will 的过去式，有一段字母完全相同。",
    "discovery": "could 和 would 都写 -ould。",
    "examples": [
      "can",
      "will"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "接上 -ould",
            "note": "保留 c、w 或 sh，再接 -ould。",
            "words": [
              {
                "base": "can",
                "past": [
                  "could"
                ],
                "gloss": "能"
              },
              {
                "base": "will",
                "past": [
                  "would"
                ],
                "gloss": "将会"
              },
              {
                "base": "shall",
                "past": [
                  "should"
                ],
                "gloss": "将／应当",
                "hint": "开头的 sh 全留下，再接 -ould。"
              }
            ]
          }
        ],
        "mode": "route"
      }
    ]
  },
  {
    "id": "prefix",
    "kind": "rules",
    "topics": [
      "shared"
    ],
    "title": "拉开长词，里面藏了哪张短卡？",
    "intro": "把 forget 和 understand 拆开看，里面各藏了哪个短词？",
    "discovery": "找到 get 和 stand。变的时候，开头那段原样保留。",
    "examples": [
      "forget",
      "understand"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "短卡把 get 变成 got",
            "note": "for + got。",
            "words": [
              {
                "base": "get",
                "past": [
                  "got"
                ],
                "gloss": "得到"
              },
              {
                "base": "forget",
                "past": [
                  "forgot"
                ],
                "gloss": "忘记"
              }
            ]
          }
        ],
        "windows": [
          {
            "prefix": "for",
            "before": "get",
            "after": "got",
            "word": "forget"
          }
        ]
      },
      {
        "groups": [
          {
            "label": "短卡把 stand 变成 stood",
            "note": "under + stood。",
            "words": [
              {
                "base": "stand",
                "past": [
                  "stood"
                ],
                "gloss": "站立"
              },
              {
                "base": "understand",
                "past": [
                  "understood"
                ],
                "gloss": "理解",
                "hint": "在 under 后面写 stand 的完整过去式。"
              }
            ]
          }
        ],
        "windows": [
          {
            "prefix": "under",
            "before": "stand",
            "after": "stood",
            "word": "understand"
          }
        ]
      }
    ]
  },
  {
    "id": "held-told",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "old 留在哪一边？",
    "intro": "hold 和 sell，哪张卡翻面后会留下 -old？",
    "discovery": "hold 变 held，sell 变 sold。",
    "examples": [
      "hold",
      "sell"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 -ell 换成 -old",
            "note": "",
            "words": [
              {
                "base": "sell",
                "past": [
                  "sold"
                ],
                "gloss": "卖"
              },
              {
                "base": "tell",
                "past": [
                  "told"
                ],
                "gloss": "告诉"
              }
            ]
          }
        ]
      },
      {
        "groups": [
          {
            "label": "中间那个元音字母换 e",
            "note": "held 保留 ld，fell 保留 ll。",
            "words": [
              {
                "base": "hold",
                "past": [
                  "held"
                ],
                "gloss": "握住"
              },
              {
                "base": "fall",
                "past": [
                  "fell"
                ],
                "gloss": "落下"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ear-ore",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "三张 -ear，翻面有共同结尾吗？",
    "intro": "bear 和 wear 翻面后，结尾还一样吗？",
    "discovery": "两张卡都把 -ear 换成 -ore。",
    "examples": [
      "bear",
      "wear"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 -ear 换成 -ore",
            "note": "保留 b、w 或 sw。",
            "words": [
              {
                "base": "bear",
                "past": [
                  "bore"
                ],
                "gloss": "承受"
              },
              {
                "base": "wear",
                "past": [
                  "wore"
                ],
                "gloss": "穿戴"
              },
              {
                "base": "swear",
                "past": [
                  "swore"
                ],
                "gloss": "发誓",
                "hint": "开头的 sw 两个字母要都在。"
              }
            ]
          }
        ],
        "mode": "route",
        "reference": {
          "base": "hear",
          "past": [
            "heard"
          ],
          "note": "对照小记者手稿的这张词卡。它也写 -ear，但保留原形后接 d。",
          "audio": "hear"
        }
      }
    ]
  },
  {
    "id": "ind-ound",
    "kind": "rules",
    "topics": [
      "shared"
    ],
    "title": "给 bind 和 find 换一条字带",
    "intro": "bind 和 find 都以 -ind 结尾。先翻开 find。",
    "discovery": "find 的 f 留着，-ind 换成 -ound。",
    "examples": [
      "find"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 -ind 换成 -ound",
            "note": "i 换成 ou，nd 照写。",
            "words": [
              {
                "base": "bind",
                "past": [
                  "bound"
                ],
                "gloss": "捆绑"
              },
              {
                "base": "find",
                "past": [
                  "found"
                ],
                "gloss": "找到"
              }
            ]
          }
        ],
        "mode": "route"
      }
    ]
  },
  {
    "id": "short-o",
    "kind": "rules",
    "topics": [
      "shared",
      "contrast"
    ],
    "title": "一对元音字母，变成一块 o",
    "intro": "shoot 和 freeze 的过去式，中间都只剩一个 o。",
    "discovery": "shoot 的 oo 缩成 o，freeze 把 ee 换成 o。",
    "examples": [
      "freeze",
      "shoot"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 oo 缩成 o",
            "note": "choose 末尾的 se 照写。",
            "words": [
              {
                "base": "shoot",
                "past": [
                  "shot"
                ],
                "gloss": "射击"
              },
              {
                "base": "choose",
                "past": [
                  "chose"
                ],
                "gloss": "选择"
              }
            ]
          }
        ]
      },
      {
        "groups": [
          {
            "label": "把 ee 换成 o，留下末尾 ze",
            "note": "",
            "words": [
              {
                "base": "freeze",
                "past": [
                  "froze"
                ],
                "gloss": "结冰"
              }
            ]
          },
          {
            "label": "把 ea 换成 o，再把 e 写到末尾",
            "note": "stole 的 e 要写在最后。",
            "words": [
              {
                "base": "steal",
                "past": [
                  "stole"
                ],
                "gloss": "偷",
                "hint": "st 和 l 留下，换中间的字母以后还要在末尾写 e。"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "do",
    "kind": "rules",
    "topics": [
      "individual"
    ],
    "title": "do 翻面以后有几个 d？",
    "intro": "翻开 do，数一数过去式里有几个 d。",
    "discovery": "两个 d，中间夹着 i。",
    "examples": [
      "do"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "两块 d 夹住 i",
            "note": "",
            "words": [
              {
                "base": "do",
                "past": [
                  "did"
                ],
                "gloss": "做",
                "hint": "第一和最后是一样的字母，中间想一想要写什么。"
              }
            ]
          }
        ],
        "mode": "build",
        "bank": "iodde"
      }
    ]
  },
  {
    "id": "have",
    "kind": "rules",
    "topics": [
      "individual"
    ],
    "title": "把 have 的后半截折起来",
    "intro": "have 翻过来，哪两个开头字母留下来了？",
    "discovery": "ha 留着，后面接 d。",
    "examples": [
      "have"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "留下 ha，接 d",
            "note": "",
            "words": [
              {
                "base": "have",
                "past": [
                  "had"
                ],
                "gloss": "有",
                "hint": "ha 照写。回想过去式最后那张字块。"
              }
            ]
          }
        ],
        "mode": "build",
        "bank": "vdahe"
      }
    ]
  },
  {
    "id": "lie",
    "kind": "rules",
    "topics": [
      "individual"
    ],
    "title": "lie 的最后两块去哪儿了？",
    "intro": "这里的 lie 是「躺下」。翻面看哪块字母留在原处。",
    "discovery": "l 留着，-ie 换成 -ay。",
    "examples": [
      "lie"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 -ie 换成 -ay",
            "note": "",
            "words": [
              {
                "base": "lie",
                "past": [
                  "lay"
                ],
                "gloss": "躺下",
                "hint": "l 还在，后面接新的两个字母。"
              }
            ]
          }
        ],
        "mode": "build",
        "bank": "yialec"
      }
    ]
  },
  {
    "id": "see",
    "kind": "rules",
    "topics": [
      "individual"
    ],
    "title": "see 留在过去式的第一块",
    "intro": "翻过 see，看看两个 e 去了哪里。",
    "discovery": "s 留着，-ee 换成 -aw。",
    "examples": [
      "see"
    ],
    "rounds": [
      {
        "groups": [
          {
            "label": "把 -ee 换成 -aw",
            "note": "",
            "words": [
              {
                "base": "see",
                "past": [
                  "saw"
                ],
                "gloss": "看见",
                "hint": "第一块不动。想想那两块全新的字母。"
              }
            ]
          }
        ],
        "mode": "build",
        "bank": "awesed"
      }
    ]
  }
];
