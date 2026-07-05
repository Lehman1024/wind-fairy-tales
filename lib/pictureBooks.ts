/**
 * Picture-book scene metadata for stories that have curated illustration sequences.
 *
 * @author Lehman+AI
 * @blog https://www.lehman.top
 * @since 2026/06/21 09:03
 */

import type { StorySource } from "./stories";

type PictureBookLanguage = "en" | "zh";

export type PictureBookTextRange = {
  paragraphIndex: number;
  paragraphEnd?: number;
  sentenceStart?: number;
  sentenceEnd?: number;
};

export type PictureBookScene = {
  imageSrc: string;
  textRanges?: PictureBookTextRange[];
  alt: {
    en: string;
    zh: string;
  };
  caption: {
    en: string;
    zh: string;
  };
  textRangesByLanguage?: Partial<Record<PictureBookLanguage, PictureBookTextRange[]>>;
};

export type PictureBook = {
  scenes: PictureBookScene[];
};

const pictureBooks: Record<string, PictureBook> = {
  "grimm/the_golden_key": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_golden_key/scene-01.webp",
        textRanges: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }],
        alt: {
          en: "A chibi boy pulls a sled of firewood through a snowy forest at sunset.",
          zh: "大头卡通小男孩在雪林黄昏中拖着装满木柴的雪橇。"
        },
        caption: {
          en: "Deep winter covered the ground with snow, and a poor little boy had to go into the forest to gather firewood.",
          zh: "隆冬时节，大地被厚厚的雪盖住，一个贫苦的小男孩不得不走进森林，拖着雪橇去拾柴。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_golden_key/scene-02.webp",
        textRanges: [{ paragraphIndex: 0, sentenceStart: 2, sentenceEnd: 6 }],
        alt: {
          en: "The boy warms himself by a small fire and discovers a glowing golden key.",
          zh: "小男孩在小火堆旁取暖，惊喜地发现一把发光的金钥匙。"
        },
        caption: {
          en: "He was so cold that he made a little fire. As he brushed away the snow, a tiny golden key sparkled in the ground.",
          zh: "他冻得厉害，便生起一小堆火。清开雪地时，一把小小的金钥匙在土里闪闪发亮。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_golden_key/scene-03.webp",
        textRanges: [{ paragraphIndex: 0, sentenceStart: 6 }],
        alt: {
          en: "The boy turns the golden key in a small iron chest buried in the snow.",
          zh: "小男孩把金钥匙插进雪地里半埋着的小铁箱。"
        },
        caption: {
          en: "Where there was a key, there must be a lock. He dug until he found an iron chest, turned the key, and everyone waited to see what wonder might be inside.",
          zh: "有钥匙的地方，一定也有锁。他挖出一只铁箱，转动钥匙，而故事把秘密留在箱盖即将开启的那一刻。"
        }
      }
    ]
  },
  "grimm/the_wolf_and_the_seven_little_goats": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_seven_little_goats/scene-01.webp",
        textRanges: [{ paragraphIndex: 0 }],
        alt: {
          en: "A mother goat lovingly warns seven little goats inside a cozy cottage.",
          zh: "山羊妈妈在温暖小屋里叮嘱七只小山羊。"
        },
        caption: {
          en: "Before leaving for the forest, the mother goat warned her seven little ones to beware of the wolf's rough voice and dark paws.",
          zh: "山羊妈妈去森林前，认真叮嘱七个孩子：要提防粗嗓门、黑爪子的狼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_seven_little_goats/scene-02.webp",
        textRanges: [{ paragraphIndex: 1 }],
        alt: {
          en: "A sly wolf with black paws knocks while the little goats peek from the cottage.",
          zh: "黑爪子的狼敲门，小山羊们从屋里警惕地偷看。"
        },
        caption: {
          en: "Soon the wolf came knocking and pretending to be their mother, but the little goats heard his hoarse voice and saw his black paws.",
          zh: "没过多久，狼假装成妈妈来敲门。小山羊们听出粗哑的声音，又看见黑爪子，便没有开门。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_seven_little_goats/scene-03.webp",
        textRanges: [{ paragraphIndex: 2 }],
        alt: {
          en: "The wolf shows flour-whitened paws at the cottage window.",
          zh: "狼把沾了面粉的白爪子伸到窗前。"
        },
        caption: {
          en: "The wolf softened his voice and covered his paws with white flour. This time, the little goats were fooled by the disguise.",
          zh: "狼让声音变细，又把爪子弄得雪白。这一次，小山羊们被伪装骗住了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_seven_little_goats/scene-04.webp",
        textRanges: [{ paragraphIndex: 3 }],
        alt: {
          en: "The little goats hide around the cottage while the wolf searches for them.",
          zh: "狼进屋搜找，小山羊们慌张地躲在屋子各处。"
        },
        caption: {
          en: "When the wolf stepped inside, the frightened little goats hid everywhere. Only the youngest, tucked inside the clock case, stayed unseen.",
          zh: "狼一进屋，小山羊们吓得四处躲藏。只有最小的一只藏进钟箱里，没有被发现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_seven_little_goats/scene-05.webp",
        textRanges: [{ paragraphIndex: 4 }],
        alt: {
          en: "The mother goat and youngest kid find the sleeping wolf in a sunny meadow.",
          zh: "山羊妈妈和最小的小山羊在草地上发现熟睡的狼。"
        },
        caption: {
          en: "The mother returned, found the youngest kid, and followed him to the meadow. There the wolf slept under a tree, and hope stirred again.",
          zh: "山羊妈妈回来后找到了最小的孩子，并跟着他来到草地。狼正在树下呼呼大睡，希望也悄悄回来了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_seven_little_goats/scene-06.webp",
        textRanges: [
          { paragraphIndex: 5 },
          { paragraphIndex: 6 },
          { paragraphIndex: 7 },
          { paragraphIndex: 8 },
          { paragraphIndex: 9 },
          { paragraphIndex: 10 }
        ],
        alt: {
          en: "The mother goat and seven little goats dance together by a brook.",
          zh: "山羊妈妈和七只小山羊在溪边开心地围成圈跳舞。"
        },
        caption: {
          en: "At last the seven little goats were together again. They danced with their mother beside the brook, happy and safe.",
          zh: "最后，七只小山羊又团聚了。它们和妈妈在小溪边欢快地跳舞，平安又快乐。"
        }
      }
    ]
  },
  "grimm/the_frog_king_or_iron_henry": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-01.webp",
        textRanges: [
          { paragraphIndex: 0 },
          { paragraphIndex: 1 },
          { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 3 }
        ],
        alt: {
          en: "A chibi princess loses her golden ball beside a deep forest well.",
          zh: "小公主在森林深井旁弄丢了金球。"
        },
        caption: {
          en: "The princess plays with her golden ball by the old forest well, and the ball slips into the deep water.",
          zh: "小公主在老椴树下的水潭边玩金球，金球却滚进了深水里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-02.webp",
        textRanges: [
          { paragraphIndex: 2, sentenceStart: 3 },
          { paragraphIndex: 3 },
          { paragraphIndex: 4 },
          { paragraphIndex: 5 },
          { paragraphIndex: 6 },
          { paragraphIndex: 7 }
        ],
        alt: {
          en: "A crying chibi princess bargains with a friendly frog at the well.",
          zh: "哭泣的小公主在水潭边和青蛙约定条件。"
        },
        caption: {
          en: "The frog appears from the well and asks for friendship in return for the golden ball.",
          zh: "青蛙从水里探出头来，请小公主答应做朋友，才愿意捞回金球。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-03.webp",
        textRanges: [
          { paragraphIndex: 8 },
          { paragraphIndex: 9 },
          { paragraphIndex: 10 }
        ],
        alt: {
          en: "The frog returns the golden ball while the princess runs away.",
          zh: "青蛙捞回金球，小公主却拿起金球跑回宫殿。"
        },
        caption: {
          en: "The frog brings back the golden ball, but the princess forgets her promise and runs home.",
          zh: "青蛙把金球送回草地，小公主却忘了约定，飞快跑回家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-04.webp",
        textRanges: [
          { paragraphIndex: 11 },
          { paragraphIndex: 12 },
          { paragraphIndex: 13 },
          { paragraphIndex: 14 },
          { paragraphIndex: 15 },
          { paragraphIndex: 16 },
          { paragraphIndex: 17 },
          { paragraphIndex: 18 },
          { paragraphIndex: 19 },
          { paragraphIndex: 20 },
          { paragraphIndex: 21 },
          { paragraphIndex: 22 },
          { paragraphIndex: 23 },
          { paragraphIndex: 24 }
        ],
        alt: {
          en: "The frog knocks at the palace door while the princess and king react.",
          zh: "青蛙敲响宫殿大门，国王提醒小公主守信。"
        },
        caption: {
          en: "The frog comes to the palace, and the king tells the princess she must keep her word.",
          zh: "青蛙来到宫殿门前，国王告诉小公主不能言而无信。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-05.webp",
        textRanges: [
          { paragraphIndex: 25 },
          { paragraphIndex: 26 },
          { paragraphIndex: 27 }
        ],
        alt: {
          en: "The frog eats beside the reluctant princess at the royal table.",
          zh: "青蛙坐上餐桌，小公主勉强履行约定。"
        },
        caption: {
          en: "The frog joins the princess at the table and asks to rest in her room.",
          zh: "青蛙和小公主同桌吃饭，又请求到她的小卧室休息。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-06.webp",
        textRanges: [
          { paragraphIndex: 28 },
          { paragraphIndex: 29 },
          { paragraphIndex: 30 },
          { paragraphIndex: 31, sentenceStart: 0, sentenceEnd: 3 }
        ],
        alt: {
          en: "The frog magically transforms into a prince in the princess's bedroom.",
          zh: "青蛙在小公主卧室里被魔法变成王子。"
        },
        caption: {
          en: "Anger, magic, and a broken spell turn the frog into a smiling prince.",
          zh: "怒气与魔法交织，青蛙身上的咒语被解除，变成了王子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-07.webp",
        textRanges: [
          { paragraphIndex: 31, sentenceStart: 3 }
        ],
        alt: {
          en: "A golden carriage arrives with faithful Iron Henry behind it.",
          zh: "金色马车来到宫殿，忠实的亨利站在车后。"
        },
        caption: {
          en: "The carriage comes for the prince, and faithful Iron Henry waits with iron bands around his heart.",
          zh: "王子的马车来到门前，忠实的亨利带着胸口的铁箍等候主人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_frog_king_or_iron_henry/scene-08.webp",
        textRanges: [{ paragraphIndex: 32 }],
        alt: {
          en: "Iron Henry's chest bands snap open with joy behind the royal carriage.",
          zh: "马车行进时，忠实的亨利胸前铁箍因喜悦而崩开。"
        },
        caption: {
          en: "On the road home, Iron Henry's heart grows light, and the iron bands snap open one by one.",
          zh: "回国路上，亨利因主人重获幸福而欣喜，胸口的铁箍一个个崩开。"
        }
      }
    ]
  },
  "grimm/cat_and_mouse_in_partnership": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/cat_and_mouse_in_partnership/scene-01.webp",
        textRanges: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 6 }],
        alt: {
          en: "A chibi cat and mouse prepare a jar of lard for winter.",
          zh: "猫和老鼠准备一罐过冬用的猪油。"
        },
        caption: {
          en: "The cat and mouse agree to live together and hide a jar of lard for winter.",
          zh: "猫和老鼠同意一起生活，并把猪油罐藏起来准备过冬。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/cat_and_mouse_in_partnership/scene-02.webp",
        textRanges: [{ paragraphIndex: 0, sentenceStart: 6 }],
        alt: {
          en: "The chibi cat secretly eats the top layer from the lard jar.",
          zh: "猫偷偷去教堂吃掉猪油罐的顶层。"
        },
        caption: {
          en: "The cat invents an excuse, slips to the church, and eats the top layer of lard.",
          zh: "猫编出借口溜进教堂，把猪油顶层舔得精光。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/cat_and_mouse_in_partnership/scene-03.webp",
        textRanges: [{ paragraphIndex: 1 }],
        alt: {
          en: "The chibi cat secretly eats half of the hidden lard.",
          zh: "猫第二次偷吃，把猪油吃掉一半。"
        },
        caption: {
          en: "The cat returns with another excuse and eats half of the jar.",
          zh: "猫再次找借口离开，把猪油吃掉了一半。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/cat_and_mouse_in_partnership/scene-04.webp",
        textRanges: [
          { paragraphIndex: 2 },
          { paragraphIndex: 3 }
        ],
        alt: {
          en: "The chibi cat eats the hidden lard completely empty.",
          zh: "猫第三次偷吃，把猪油罐吃得精光。"
        },
        caption: {
          en: "The cat goes a third time and leaves the jar completely empty.",
          zh: "猫第三次溜去教堂，把剩下的猪油全部吃完。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/cat_and_mouse_in_partnership/scene-05.webp",
        textRanges: [{ paragraphIndex: 4 }],
        alt: {
          en: "The mouse discovers the empty jar while the cat looms nearby.",
          zh: "老鼠发现空猪油罐，猫在旁边露出危险的表情。"
        },
        caption: {
          en: "In winter, the mouse discovers the empty jar and understands the cat's betrayal.",
          zh: "冬天到来，老鼠发现猪油罐空了，也明白了猫的欺骗。"
        }
      }
    ]
  },
  "grimm/our_ladys_child": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 10 }]
        },
        alt: {
          en: "A poor woodcutter family gives their chibi little daughter to a radiant motherly lady in the forest.",
          zh: "贫穷樵夫一家在森林里把大头小女孩交给光芒温柔的圣母。"
        },
        caption: {
          en: "A poor woodcutter entrusts his little daughter to the radiant lady, who carries the child toward heaven.",
          zh: "贫穷的樵夫把女儿交给圣母玛利亚，孩子从此被带往天堂。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 10, sentenceEnd: 25 }]
        },
        alt: {
          en: "The chibi girl receives keys in a bright heavenly garden surrounded by angels and golden doors.",
          zh: "大头小女孩在明亮的天堂花园里接过钥匙，四周是小天使和金色大门。"
        },
        caption: {
          en: "The child grows in heaven, receives the keys to thirteen doors, and is warned not to open the last one.",
          zh: "孩子在天堂长大，接过十三扇门的钥匙，也听见了不能打开最后一扇门的叮嘱。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 15 },
            { paragraphIndex: 1 }
          ],
          zh: [
            { paragraphIndex: 0, sentenceStart: 25 },
            { paragraphIndex: 1 }
          ]
        },
        alt: {
          en: "The chibi girl opens the forbidden golden door and stares at her glowing golden finger in shock.",
          zh: "大头小女孩打开禁门，被金光照亮，震惊地看着变成金色的手指。"
        },
        caption: {
          en: "Curiosity overcomes her; the forbidden door opens, her finger turns gold, and her denial leads to exile.",
          zh: "好奇心战胜了承诺，禁门打开，手指变成金色，而她的否认让她失去了天堂。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-04.webp",
        textRanges: [{ paragraphIndex: 2 }],
        alt: {
          en: "The silent chibi girl sits beside a hollow tree in a lonely autumn wilderness.",
          zh: "不能说话的大头女孩坐在秋天荒野的空心树旁，神情又冷又孤单。"
        },
        caption: {
          en: "She wakes on earth without a voice, trapped by thorns and living for years inside a hollow tree.",
          zh: "她在人间醒来后失去声音，被荆棘困住，只能在空心树里一年年生活。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-05.webp",
        textRanges: [{ paragraphIndex: 3 }],
        alt: {
          en: "A chibi king discovers the silent maiden with long golden hair beside the hollow tree.",
          zh: "大头国王在空心树旁发现长发垂地、无法说话的姑娘。"
        },
        caption: {
          en: "A king finds the silent maiden in the forest, takes her to the palace, and soon loves her enough to marry her.",
          zh: "国王在森林中发现沉默的姑娘，把她带回王宫，并真心爱上了她。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-06.webp",
        textRanges: [
          { paragraphIndex: 4 },
          { paragraphIndex: 5 }
        ],
        alt: {
          en: "The chibi queen weeps in the nursery as the radiant lady safely carries away two babies.",
          zh: "大头王后在育婴房里哭泣，圣母温柔地带走两个婴儿。"
        },
        caption: {
          en: "Twice the queen refuses to confess, and twice her newborn sons are carried away while the palace grows suspicious.",
          zh: "王后两次拒绝承认真相，两个新生儿也两次被带走，王宫里开始流言四起。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-07.webp",
        textRanges: [{ paragraphIndex: 6 }],
        alt: {
          en: "The chibi queen sees her two smiling sons in heaven while the radiant lady asks for the truth.",
          zh: "大头王后在天堂看见两个微笑的儿子，圣母最后一次询问真相。"
        },
        caption: {
          en: "The queen is shown her two sons in heaven, but her heart stays stubborn and the third child is taken too.",
          zh: "王后在天堂看见两个儿子，却仍旧固执否认，第三个孩子也被带走了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/our_ladys_child/scene-08.webp",
        textRanges: [{ paragraphIndex: 7 }],
        alt: {
          en: "Rain extinguishes the trial fire as the chibi queen confesses and her three children return.",
          zh: "大雨浇灭审判的火焰，大头王后承认真相，三个孩子回到她身边。"
        },
        caption: {
          en: "At the trial fire, the queen finally confesses; rain falls, her children return, and forgiveness restores her voice.",
          zh: "火刑台前，王后终于承认真相；大雨落下，孩子归来，宽恕也让她恢复了声音。"
        }
      }
    ]
  },
  "grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-01.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0 },
            { paragraphIndex: 1 }
          ],
          zh: [{ paragraphIndex: 0, paragraphEnd: 6 }]
        },
        alt: {
          en: "The chibi younger son sits by the hearth, puzzled by everyone talking about fear.",
          zh: "大头小儿子坐在炉火旁，困惑地听大家谈论害怕。"
        },
        caption: {
          en: "The younger son cannot understand why others shudder and decides that fear must be an art worth learning.",
          zh: "小儿子不明白大家为什么害怕，反倒认真觉得害怕也是一门该学的本事。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 6, paragraphEnd: 15 }]
        },
        alt: {
          en: "The chibi youth climbs the midnight church tower toward a white sheet ghost.",
          zh: "大头少年半夜爬上教堂钟楼，前方站着白布假鬼。"
        },
        caption: {
          en: "The sexton promises to teach him fear and hides in the bell tower as a ghostly figure.",
          zh: "执事答应教他害怕，便半夜装成鬼影躲在钟楼里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 15 },
            { paragraphIndex: 3 }
          ],
          zh: [{ paragraphIndex: 15, paragraphEnd: 26 }]
        },
        alt: {
          en: "The fearless chibi youth pushes the white ghost down the bell tower stairs.",
          zh: "不害怕的大头少年把白布假鬼推下钟楼楼梯。"
        },
        caption: {
          en: "The fake ghost will not answer, so the boy pushes it aside and is sent away from home for the trouble.",
          zh: "假鬼不说话也不走开，小伙子便把它推下去，最终被父亲赶出家门。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 26, paragraphEnd: 29 }]
        },
        alt: {
          en: "The chibi youth walks away with a pouch while a traveler points to distant gallows.",
          zh: "大头少年带着钱袋上路，旅人指向远处的绞架。"
        },
        caption: {
          en: "With fifty thalers in his pocket, he follows advice to spend a night below the gallows.",
          zh: "他带着五十个银币离家上路，并听从旅人的建议去绞架下过夜。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 6 }],
          zh: [{ paragraphIndex: 29, paragraphEnd: 34 }]
        },
        alt: {
          en: "The chibi youth warms seven ragged puppet-like figures around a campfire below the gallows.",
          zh: "大头少年在绞架下生火，替七个玩偶般的吊着的人取暖。"
        },
        caption: {
          en: "He tries to warm the seven silent figures, grows annoyed, hangs them back, and still does not shudder.",
          zh: "他想替那七个人取暖，见他们毫无反应又挂回去，仍旧一点也不会害怕。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 21 }],
          zh: [{ paragraphIndex: 34, paragraphEnd: 50 }]
        },
        alt: {
          en: "At a cozy inn, the chibi youth hears about the haunted castle on the hill.",
          zh: "在温暖旅店里，大头少年听说远处山丘上的魔宫。"
        },
        caption: {
          en: "A waggoner brings him to an inn, where the host tells him about the haunted castle and the king's reward.",
          zh: "车夫把他带到旅店，店主告诉他魔宫、国王悬赏和公主的事情。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 5, sentenceStart: 21 },
            { paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 4 }
          ],
          zh: [{ paragraphIndex: 50, paragraphEnd: 54 }]
        },
        alt: {
          en: "The chibi youth sits by the haunted castle fire with a lathe, workbench, and cutting-board.",
          zh: "大头少年坐在魔宫火堆旁，身边放着车床、工作台和砧板。"
        },
        caption: {
          en: "The king allows him three lifeless things, and the boy settles into the haunted castle for the first night.",
          zh: "国王允许他带三样没有生命的东西，于是小伙子在魔宫里开始第一夜。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 4, sentenceEnd: 18 }],
          zh: [{ paragraphIndex: 54, paragraphEnd: 60 }]
        },
        alt: {
          en: "Two huge black chibi cats offer cards while the youth inspects their long claws.",
          zh: "两只黑色大猫想打牌，大头少年却认真检查它们的长爪子。"
        },
        caption: {
          en: "Two black cats come to play cards, but he is far more interested in trimming their dangerous claws.",
          zh: "两只黑猫来邀他打牌，他却一本正经地要先看看并修理它们的爪子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 18 }],
          zh: [{ paragraphIndex: 60, paragraphEnd: 64 }]
        },
        alt: {
          en: "Black cats and dogs with glowing chains swarm around a magical rolling bed.",
          zh: "黑猫黑狗拖着发光链子涌来，魔法大床在房间里飞奔。"
        },
        caption: {
          en: "More beasts swarm from every corner, and a bed races wildly through the castle without teaching him fear.",
          zh: "更多黑猫黑狗从角落涌出，大床也疯狂滚动，可他还是没有学会害怕。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7 }],
          zh: [{ paragraphIndex: 64, paragraphEnd: 71 }]
        },
        alt: {
          en: "Morning light finds the chibi youth alive by the fire while the king and innkeeper stare.",
          zh: "清晨的大头少年在火边醒来，国王和店主震惊地看着他。"
        },
        caption: {
          en: "The king and innkeeper are amazed to find him alive, but he says the first night went well.",
          zh: "国王和店主惊讶他还活着，他却只说第一夜过得很好。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8 }],
          zh: [{ paragraphIndex: 71, paragraphEnd: 82 }]
        },
        alt: {
          en: "The chibi youth plays nine-pins with toy-like bones and skulls on the second castle night.",
          zh: "第二夜，大头少年和怪人们用玩具般的骨头骷髅玩撞柱游戏。"
        },
        caption: {
          en: "On the second night, half-men tumble down the chimney and a bone nine-pins game becomes his entertainment.",
          zh: "第二夜，半截人从烟囱落下，骷髅和骨头却成了他开心玩耍的道具。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9 }],
          zh: [{ paragraphIndex: 82, paragraphEnd: 84 }]
        },
        alt: {
          en: "Six chibi coffin bearers bring a stage-like coffin while the youth tries to warm the dead man.",
          zh: "第三夜，大头少年又坐在魔宫里念叨着想学会害怕。"
        },
        caption: {
          en: "The English source gives the third night one more coffin trick, but even a dead cousin cannot make him shudder.",
          zh: "第三夜又开始了；中文译文直接进入最终夜，他依旧只想着学会害怕。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-13.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 10, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 84, paragraphEnd: 89 }]
        },
        alt: {
          en: "A huge white-bearded chibi old man challenges the fearless youth in the haunted castle.",
          zh: "巨大的白胡子老人向不害怕的大头少年发起较量。"
        },
        caption: {
          en: "A terrible old man appears, threatens him, and leads him away to prove whose strength is greater.",
          zh: "可怕的白胡子老人出现，威胁小伙子，并要和他比一比谁更有力气。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-14.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 10, sentenceStart: 10, sentenceEnd: 22 }],
          zh: [{ paragraphIndex: 89, paragraphEnd: 96 }]
        },
        alt: {
          en: "The chibi youth traps the old man's white beard in a split anvil at the forge.",
          zh: "大头少年在铁匠炉旁劈开铁砧，卡住老人的白胡子。"
        },
        caption: {
          en: "At the forge, the boy wins by trapping the old man's beard, and the spirit reveals three chests of gold.",
          zh: "在铁匠炉旁，小伙子用铁砧夹住老人的胡子，逼他交出三箱黄金。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-15.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 10, sentenceStart: 22 },
            { paragraphIndex: 11, sentenceStart: 0, sentenceEnd: 5 }
          ],
          zh: [{ paragraphIndex: 96, paragraphEnd: 102 }]
        },
        alt: {
          en: "The chibi youth marries the princess beside treasure chests, still wondering about fear.",
          zh: "大头少年和公主举行婚礼，身边有宝箱，他却还惦记着害怕。"
        },
        caption: {
          en: "The castle is freed, the wedding is celebrated, and his wife finally grows tired of hearing him ask for fear.",
          zh: "魔宫解除咒语后举行婚礼，可他仍不停念叨想学害怕，妻子终于烦恼起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_story_of_the_youth_who_went_forth_to_learn_what_fear_was/scene-16.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 102 }]
        },
        alt: {
          en: "Cold water and tiny fish splash over the chibi husband, who finally shudders in bed.",
          zh: "冷水和小鱼泼到床上，大头丈夫终于夸张地吓得发抖。"
        },
        caption: {
          en: "A bucket of cold water and little fish finally make him shout that he knows what shuddering is.",
          zh: "一桶冷水和乱跳的小鱼终于让他大叫起来：这下他知道害怕是什么了。"
        }
      }
    ]
  },
  "grimm/faithful_john": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "An old chibi king entrusts the young prince to Faithful John in a warm castle bedroom.",
          zh: "老国王在温暖的城堡卧室里把年轻王子托付给忠实的约翰。"
        },
        caption: {
          en: "The old king asks Faithful John to guide his young son and protect him from the dangerous portrait room.",
          zh: "老国王临终前嘱托忠实的约翰，要照顾年轻王子，并守住那间有危险画像的房间。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 1, paragraphEnd: 4 }]
        },
        alt: {
          en: "Faithful John guides the young chibi king through the palace but blocks the forbidden door.",
          zh: "忠实的约翰带年轻国王巡视宫殿，却拦在禁门前。"
        },
        caption: {
          en: "After the funeral, John shows the young king his inheritance, but the king insists on opening the one locked room.",
          zh: "葬礼之后，约翰带年轻国王看遍宫殿，唯独那扇门越不打开，国王越想知道里面有什么。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 4, paragraphEnd: 6 }]
        },
        alt: {
          en: "The young chibi king sees the golden princess portrait and faints while Faithful John catches him.",
          zh: "年轻国王看见金屋公主的画像后昏倒，忠实的约翰急忙扶住他。"
        },
        caption: {
          en: "The portrait shines so beautifully that the young king falls in love at once and begs Faithful John to help him.",
          zh: "画像里的金屋公主美得像会发光，年轻国王一见就爱上了她，请约翰帮助自己。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 6, paragraphEnd: 8 }]
        },
        alt: {
          en: "Faithful John and the young king prepare a ship full of golden vessels and animal treasures.",
          zh: "忠实的约翰和年轻国王准备了一船金器与金色小动物珍宝。"
        },
        caption: {
          en: "John turns the king's gold into marvelous treasures, and the two sail away disguised as merchants.",
          zh: "约翰把国王的黄金做成各式珍宝，两人换上商人衣服，扬帆去寻找金屋公主。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 8, paragraphEnd: 10 }]
        },
        alt: {
          en: "Faithful John shows golden wares to a maid at the palace well while the princess looks on.",
          zh: "忠实的约翰在宫殿水井旁向侍女展示金器，公主也被吸引过来。"
        },
        caption: {
          en: "At the golden palace, John uses the treasures to stir the princess's curiosity until she asks to see the ship.",
          zh: "在金屋宫殿里，约翰用精巧金器引起了公主的好奇，终于让她想亲自到船上看看。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 10, paragraphEnd: 12 }]
        },
        alt: {
          en: "The princess realizes the ship has sailed while the young king reveals his royal identity.",
          zh: "公主发现船已驶离岸边，年轻国王温柔地表明自己的真实身份。"
        },
        caption: {
          en: "The princess is frightened when the shore vanishes behind them, but the young king explains his love and wins her heart.",
          zh: "公主发现船已远离岸边时大吃一惊，年轻国王真诚地说明来意，她也渐渐倾心于他。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6 }],
          zh: [{ paragraphIndex: 12 }]
        },
        alt: {
          en: "Faithful John listens to three ravens above the ship as tiny prophecy images shimmer in the clouds.",
          zh: "忠实的约翰在船头听见三只渡鸦预言，云里浮现出危险的象征。"
        },
        caption: {
          en: "Three ravens reveal the horse, the burning garment, and the queen's collapse; John chooses silence and loyalty.",
          zh: "三只渡鸦说出红棕马、燃烧礼服和王后昏倒的预言，约翰明白自己必须沉默地守护主人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 13 }]
        },
        alt: {
          en: "Faithful John stops the chestnut horse at the harbor while the king and princess stare in surprise.",
          zh: "忠实的约翰在港口拦下红棕马，国王和公主惊讶地看着他。"
        },
        caption: {
          en: "When the chestnut horse appears, John acts before anyone understands why, and the first danger is turned aside.",
          zh: "红棕马出现时，约翰抢先行动，虽然众人不明白原因，第一场危险却被挡住了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7, sentenceStart: 4, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 14 }]
        },
        alt: {
          en: "Faithful John throws the dangerous wedding garment into a palace fireplace.",
          zh: "忠实的约翰把危险的婚礼礼服扔进宫殿壁炉。"
        },
        caption: {
          en: "Inside the palace, John burns the shining garment before the young king can touch it.",
          zh: "进宫后，约翰又在年轻国王碰到礼服前，把那件闪光的衣服投入火中。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7, sentenceStart: 8, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 15 }]
        },
        alt: {
          en: "Faithful John catches the pale queen during the wedding dance while the young king looks shocked.",
          zh: "婚礼舞会上王后脸色苍白倒下，忠实的约翰及时扶住她。"
        },
        caption: {
          en: "At the wedding dance, the queen collapses and John saves her, but the king misunderstands what he sees.",
          zh: "婚礼舞会上，王后突然晕倒，约翰及时救下她，却被年轻国王误会。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7, sentenceStart: 11 }],
          zh: [
            { paragraphIndex: 16 },
            { paragraphIndex: 17, sentenceStart: 0, sentenceEnd: 6 }
          ]
        },
        alt: {
          en: "Faithful John explains the raven prophecy and turns into a gray stone statue.",
          zh: "忠实的约翰说明渡鸦的预言后，变成了一座灰色石像。"
        },
        caption: {
          en: "At the last moment, John tells the truth; the king begs forgiveness, but faithful John becomes stone.",
          zh: "最后一刻，约翰说出真相，国王急忙请求原谅，可忠实的约翰已经变成了石像。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [
            { paragraphIndex: 17, sentenceStart: 6 },
            { paragraphIndex: 18, sentenceStart: 0, sentenceEnd: 6 }
          ]
        },
        alt: {
          en: "The king mourns beside Faithful John's stone statue while two twin boys play safely nearby.",
          zh: "国王在忠实约翰的石像旁悲伤叹息，两个双胞胎男孩在旁边安全玩耍。"
        },
        caption: {
          en: "The king keeps the statue beside his bed, and one day it speaks while his twin sons play nearby.",
          zh: "国王把石像放在床边日日悼念；有一天，双胞胎儿子在旁玩耍时，石像开口说话了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-13.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, sentenceStart: 7, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 18, sentenceStart: 6 }]
        },
        alt: {
          en: "Golden magic revives Faithful John's stone statue while the twin boys stand safe behind the king.",
          zh: "金色魔法让忠实约翰的石像复活，两个男孩安然站在国王身后。"
        },
        caption: {
          en: "The king proves the depth of his loyalty, and Faithful John returns alive while the children remain safe.",
          zh: "国王显出愿意回报忠诚的真心，忠实的约翰在光中复活，孩子们也平安无事。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/faithful_john/scene-14.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, sentenceStart: 11 }],
          zh: [{ paragraphIndex: 19 }]
        },
        alt: {
          en: "Faithful John and the twin boys step from the wardrobe as the royal family reunites joyfully.",
          zh: "忠实的约翰和双胞胎男孩从衣橱里走出，王室一家欣喜团圆。"
        },
        caption: {
          en: "The queen accepts the truth, John and the children emerge from hiding, and happiness returns to the palace.",
          zh: "王后接受了真相，约翰和孩子们从衣橱里出来，幸福重新回到了宫殿。"
        }
      }
    ]
  },
  "grimm/the_good_bargain": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_good_bargain/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "A silly chibi peasant throws seven silver coins into a pond while frogs croak from lily pads.",
          zh: "糊涂农夫把七枚银币扔进池塘，让一群青蛙自己去数。"
        },
        caption: {
          en: "The peasant sells his cow for seven coins, argues with the frogs' croaking, and tosses the money into the pond.",
          zh: "农夫卖牛得了七枚银币，却和青蛙的叫声较起真来，最后把钱全扔进池塘。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_good_bargain/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2 }
          ],
          zh: [{ paragraphIndex: 2, paragraphEnd: 4 }]
        },
        alt: {
          en: "The peasant leaves wrapped meat parcels with a large friendly greyhound at the town gate.",
          zh: "农夫在城门口把包好的肉交给一只大狼犬保管。"
        },
        caption: {
          en: "He leaves the meat with the barking dogs and decides the largest dog will be responsible for payment.",
          zh: "他把肉留给一群汪汪叫的狗，还认真地认为那只大狼犬会替大家付账。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_good_bargain/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "A butcher waves a broom as the peasant complains before a laughing princess and the king.",
          zh: "屠夫挥着扫帚赶人，农夫转到王宫诉苦，把公主逗得哈哈大笑。"
        },
        caption: {
          en: "When the butcher will not pay, the peasant tells the king everything so earnestly that the princess bursts out laughing.",
          zh: "屠夫不肯认账，农夫便去见国王，把事情讲得一本正经，公主听得大笑起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_good_bargain/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "The peasant panics at the king's marriage reward while the princess laughs beside a coin chest.",
          zh: "国王要把公主嫁给农夫，农夫慌忙拒绝，旁边放着新的钱币奖赏。"
        },
        caption: {
          en: "The king offers the princess as a reward, but the peasant refuses so bluntly that the reward becomes counted money instead.",
          zh: "国王原想把公主嫁给他，农夫却直白拒绝，国王只好改成数给他一笔钱。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_good_bargain/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 16 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 20 }]
        },
        alt: {
          en: "A sentry and money changer receive harmless counted slapstick taps in the palace hall.",
          zh: "卫兵和换钱商人在宫殿里收到按数点算的滑稽惩罚。"
        },
        caption: {
          en: "The sentry and money changer claim the peasant's reward, but the king counts out a slapstick lesson instead.",
          zh: "卫兵和换钱商人都来讨赏，结果国王按他们要的份额，数给他们一场滑稽教训。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_good_bargain/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 16 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 20 }]
        },
        alt: {
          en: "The peasant fills his pockets in the treasury and counts coins while a money changer listens at the inn.",
          zh: "农夫在宝库里装满口袋，又在酒馆数钱，换钱商人在门后偷听。"
        },
        caption: {
          en: "The king lets him take treasure, but the money changer follows and hears the peasant grumbling over his coins.",
          zh: "国王让农夫自己去宝库取钱，换钱商人又悄悄跟上，听见他在酒馆里嘀咕。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_good_bargain/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 6 },
            { paragraphIndex: 7 },
            { paragraphIndex: 8 }
          ],
          zh: [{ paragraphIndex: 7, paragraphEnd: 11 }]
        },
        alt: {
          en: "The peasant turns the borrowed-coat accusation around and walks home with full coin pockets.",
          zh: "农夫借外套反转了指控，穿着新外套、装着钱高高兴兴回家。"
        },
        caption: {
          en: "With the borrowed coat as proof of another trick, the peasant escapes court with the good coat and good money.",
          zh: "借来的外套反倒成了新的把柄，农夫顺利离开王宫，带着外套和钱回家。"
        }
      }
    ]
  },
  "grimm/the_wonderful_musician": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_wonderful_musician/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [
            { paragraphIndex: 0 },
            { paragraphIndex: 1 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 6 }
          ]
        },
        alt: {
          en: "A chibi musician plays his fiddle on a sunny forest path while a curious wolf steps from the bushes.",
          zh: "大头乐师在阳光森林小路上拉小提琴，一只好奇的狼从树丛里走出来。"
        },
        caption: {
          en: "The lonely musician plays in the forest and soon draws a wolf who wants to learn the fiddle.",
          zh: "乐师在森林里觉得无聊，拉起小提琴，很快引来一只想学琴的狼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wonderful_musician/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 9 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 6 }]
        },
        alt: {
          en: "The wolf's front paws are stuck in a hollow oak cleft while the chibi musician walks away cheerfully.",
          zh: "狼的前爪卡在空心橡树裂缝里，大头乐师笑眯眯地走开。"
        },
        caption: {
          en: "The lesson leads to a hollow oak, where the wolf follows instructions and gets stuck in the cleft.",
          zh: "这堂课一路来到空心老橡树下，狼照着吩咐伸出前爪，结果被卡在树缝里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wonderful_musician/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 3 }]
        },
        alt: {
          en: "A surprised fox hangs between two springy hazel branches while the chibi musician plays nearby.",
          zh: "惊讶的狐狸被两边弹起的榛树枝悬在空中，大头乐师在旁边拉琴。"
        },
        caption: {
          en: "The next companion is a fox, who eagerly accepts the lesson and ends up dangling between two hazel branches.",
          zh: "第二个伙伴是狐狸，它兴冲冲来学琴，却被两边弹起的榛树枝挂在了空中。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wonderful_musician/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "A little hare sits beside an aspen tree wrapped in a spiral cord while the chibi musician leaves.",
          zh: "小野兔坐在缠满绳圈的白杨树旁，大头乐师带着小提琴离开。"
        },
        caption: {
          en: "The hare runs around the aspen until the cord winds tight around the trunk, and the musician continues onward.",
          zh: "野兔绕着白杨树跑了一圈又一圈，绳子缠满树干，乐师又继续往前走。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wonderful_musician/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4 }
          ],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 }
          ]
        },
        alt: {
          en: "A kind chibi woodcutter with a downward axe protects the musician as the wolf, fox, and hare back away.",
          zh: "善良的大头樵夫手持朝下的斧头保护乐师，狼、狐狸和野兔惊讶地退开。"
        },
        caption: {
          en: "The animals free one another and chase the musician, but the woodcutter stands between them and sends them running.",
          zh: "狼、狐狸和野兔互相解救后追来，幸好樵夫站到乐师身前，把它们吓回森林。"
        }
      }
    ]
  },
  "grimm/the_twelve_brothers": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A worried chibi queen holds a key while the king shows a room with twelve small wooden coffins.",
          zh: "忧心的大头王后拿着钥匙，国王指向放着十二口小木棺的密室。"
        },
        caption: {
          en: "The king orders twelve small coffins prepared, and the queen keeps the dreadful secret in a locked room.",
          zh: "国王命人准备十二口小木棺，王后只能把这个可怕秘密锁进密室。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2 }
          ],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The queen comforts Benjamin as the twelve chibi princes quietly leave the castle toward the forest.",
          zh: "王后安慰便雅明，十二位大头王子悄悄离开城堡走向森林。"
        },
        caption: {
          en: "Benjamin learns the secret, and the queen tells the brothers to watch the tower flag before fleeing.",
          zh: "便雅明知道秘密后，王后嘱咐兄弟们看高塔旗号，再赶紧逃往森林。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4 }
          ],
          zh: [
            { paragraphIndex: 2 },
            { paragraphIndex: 3 }
          ]
        },
        alt: {
          en: "The twelve chibi brothers gather around a tiny enchanted hut while a red flag flies on the distant tower.",
          zh: "十二位大头兄弟围在小小的魔法屋旁，远处高塔升起红旗。"
        },
        caption: {
          en: "The red flag rises, so the brothers go deeper into the forest and make a bewitched hut their home.",
          zh: "红旗升起后，兄弟们深入森林，在一座被施了魔法的小屋里住下来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "The chibi princess with a golden star holds twelve small shirts while her mother opens the secret room.",
          zh: "额头有金星的大头公主抱着十二件小衬衣，王后打开密室。"
        },
        caption: {
          en: "The princess discovers the shirts and coffins, hears the whole story, and decides to seek her brothers.",
          zh: "公主发现衬衣和密室，听完往事后决定亲自去寻找十二个哥哥。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 6 },
            { paragraphIndex: 7 },
            { paragraphIndex: 8 }
          ],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 },
            { paragraphIndex: 7 }
          ]
        },
        alt: {
          en: "The princess shows twelve shirts to Benjamin inside the forest hut while a wooden tub waits nearby.",
          zh: "公主在森林小屋里把十二件衬衣给便雅明看，旁边放着一只木桶。"
        },
        caption: {
          en: "The princess reaches the hut, finds Benjamin, and hides beneath a tub until the older brothers return.",
          zh: "公主来到小屋找到便雅明，又先藏到木桶下面，等待其他哥哥回来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 9 },
            { paragraphIndex: 10 }
          ],
          zh: [
            { paragraphIndex: 8 },
            { paragraphIndex: 9 }
          ]
        },
        alt: {
          en: "Benjamin reveals the princess, and the twelve chibi brothers joyfully embrace their sister in the hut.",
          zh: "便雅明揭开木桶，十二位大头哥哥在小屋里欢喜地拥抱妹妹。"
        },
        caption: {
          en: "The brothers welcome their sister with love, and life in the little forest hut becomes peaceful.",
          zh: "哥哥们真心接纳了妹妹，从此森林小屋里的日子变得温暖和睦。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 11 },
            { paragraphIndex: 12 }
          ],
          zh: [
            { paragraphIndex: 10 },
            { paragraphIndex: 11 },
            { paragraphIndex: 12 }
          ]
        },
        alt: {
          en: "The princess holds twelve white lilies as twelve ravens fly above the vanishing hut and an old woman appears.",
          zh: "公主抱着十二朵白百合，十二只乌鸦飞过消失的小屋，老太婆出现在旁边。"
        },
        caption: {
          en: "When she plucks the lilies, the brothers become ravens, and the old woman explains the hard path to free them.",
          zh: "她摘下百合花，哥哥们变成乌鸦；老太婆告诉她，解救他们必须经历七年沉默。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 13, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 13, sentenceStart: 0, sentenceEnd: 10 }]
        },
        alt: {
          en: "The silent chibi princess spins in a high tree while a young king and greyhound discover her below.",
          zh: "沉默的大头公主坐在高树上纺纱，年轻国王和大狼犬在树下发现了她。"
        },
        caption: {
          en: "She begins seven silent years in a tree, where a hunting king finds her and brings her home as his bride.",
          zh: "她在树上开始七年沉默，打猎的年轻国王发现了她，并把她接回王宫成婚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-09.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 13, sentenceStart: 6 },
            { paragraphIndex: 14, sentenceStart: 0, sentenceEnd: 2 }
          ],
          zh: [
            { paragraphIndex: 13, sentenceStart: 10 },
            { paragraphIndex: 14, sentenceStart: 0, sentenceEnd: 2 }
          ]
        },
        alt: {
          en: "The silent queen stands bravely in a castle courtyard while the king watches sadly and his mother accuses her.",
          zh: "沉默的王后勇敢站在城堡庭院里，国王难过地看着，国王母亲在一旁指责。"
        },
        caption: {
          en: "Years later, the king's mother slanders the silent queen until a courtyard fire is prepared.",
          zh: "几年后，国王母亲不断诬陷沉默的王后，庭院里的火堆也被点了起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_brothers/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 14, sentenceStart: 2 }],
          zh: [{ paragraphIndex: 14, sentenceStart: 2 }]
        },
        alt: {
          en: "Twelve ravens transform back into chibi brothers as the queen speaks and the family reunites at dawn.",
          zh: "十二只乌鸦变回大头哥哥们，王后终于开口说话，全家在黎明中团聚。"
        },
        caption: {
          en: "At the final moment, the seven years end, the brothers return, the fire is put out, and the queen tells the truth.",
          zh: "最后一刻，七年期限结束，哥哥们归来扑灭火焰，王后终于说出真相。"
        }
      }
    ]
  },
  "grimm/the_pack_of_ragamuffins": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_pack_of_ragamuffins/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A chibi rooster refuses to pull a nutshell carriage while a hen sits inside among scattered walnuts.",
          zh: "大头公鸡拒绝拉核桃壳小车，母鸡坐在车里，周围散落着核桃。"
        },
        caption: {
          en: "After feasting on nuts, the cock and hen build a nutshell carriage and immediately quarrel over who must pull it.",
          zh: "公鸡和母鸡吃饱核桃后做了一辆核桃壳小车，却马上为谁来拉车吵了起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pack_of_ragamuffins/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }]
        },
        alt: {
          en: "A chibi duck pulls the nutshell carriage while the rooster drives and the hen rides inside.",
          zh: "大头鸭子拉着核桃壳小车，公鸡坐在车夫位子上，母鸡坐在车里。"
        },
        caption: {
          en: "The duck confronts them at the nut hill, loses the slapstick argument, and becomes the carriage puller.",
          zh: "鸭子在核桃山上拦住它们，闹了一场滑稽争执后，只好替它们拉车。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pack_of_ragamuffins/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5, sentenceEnd: 14 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 6, sentenceEnd: 16 }]
        },
        alt: {
          en: "A tiny pin and sewing needle ask to ride in the carriage as the group reaches a glowing inn.",
          zh: "小小的大头针和缝衣针请求搭车，一行人来到灯光温暖的旅店前。"
        },
        caption: {
          en: "The pin and needle climb aboard, and the odd company talks the innkeeper into giving them a room.",
          zh: "大头针和缝衣针也搭上车，这群奇怪的客人说动店主，让他们住了一晚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pack_of_ragamuffins/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 14, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 16, sentenceEnd: 22 }]
        },
        alt: {
          en: "The rooster and hen sneak from the inn at dawn while the duck swims happily down a stream outside.",
          zh: "公鸡和母鸡清晨偷偷溜出旅店，鸭子在门外的小溪里高兴地游走。"
        },
        caption: {
          en: "At dawn, the cock and hen eat the egg, leave little tricks behind, and escape while the duck swims away.",
          zh: "天刚亮，公鸡和母鸡吃掉鸡蛋、留下小小恶作剧，然后溜走；鸭子也顺水游开。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pack_of_ragamuffins/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 17 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 22 }]
        },
        alt: {
          en: "A chibi innkeeper jumps from a chair as the pin, eggshell, and hidden needle spring their tricks.",
          zh: "大头店主从椅子上跳起来，大头针、蛋壳和藏着的缝衣针接连捣乱。"
        },
        caption: {
          en: "The innkeeper finds every trick at once and vows never again to lodge such mischievous ragamuffins.",
          zh: "店主接连中了恶作剧，气得发誓再也不接待这样调皮的二流子。"
        }
      }
    ]
  },
  "grimm/the_brother_and_sister": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [
            { paragraphIndex: 0 },
            { paragraphIndex: 1 }
          ]
        },
        alt: {
          en: "A chibi brother and sister leave a cottage in the rain and walk toward a forest path.",
          zh: "大头卡通姐弟在雨中离开小屋，牵手走向森林小路。"
        },
        caption: {
          en: "The brother and sister leave their harsh home, cross fields in the rain, and sleep inside a hollow tree.",
          zh: "小弟弟和小姐姐离开艰难的家，在雨中穿过田野，夜里躲进空心大树休息。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, paragraphEnd: 8 }],
          zh: [{ paragraphIndex: 2, paragraphEnd: 5 }]
        },
        alt: {
          en: "The sister pulls her thirsty brother away from two enchanted brooks with tiger and wolf reflections.",
          zh: "小姐姐拉住口渴的小弟弟，远离映着老虎和狼影子的两条魔法小溪。"
        },
        caption: {
          en: "The sister hears the brooks warning that anyone who drinks will become a tiger or a wolf.",
          zh: "小姐姐听见小溪发出警告：喝下溪水的人会变成老虎或狼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 8 },
            { paragraphIndex: 9 },
            { paragraphIndex: 10 },
            { paragraphIndex: 11, sentenceStart: 0, sentenceEnd: 3 }
          ],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 },
            { paragraphIndex: 7 }
          ]
        },
        alt: {
          en: "The sister ties her golden sash around the neck of her brother after he becomes a gentle fawn.",
          zh: "弟弟变成温顺的小鹿后，小姐姐把金色带子系在它的脖子上。"
        },
        caption: {
          en: "At the third brook, the brother drinks and becomes a fawn, so his sister promises never to leave him.",
          zh: "在第三条小溪边，弟弟喝水后变成小鹿，小姐姐答应永远陪着它。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, sentenceStart: 3 }],
          zh: [{ paragraphIndex: 8 }]
        },
        alt: {
          en: "The sister makes a moss bed for the fawn inside a tiny forest cottage.",
          zh: "小姐姐在森林小屋里为小鹿铺青苔床，并把青草递给它。"
        },
        caption: {
          en: "Deep in the forest, they find an empty cottage and make a quiet home with moss, berries, nuts, and grass.",
          zh: "他们在森林深处找到一座空小屋，用青苔、浆果、坚果和嫩草过起安静生活。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 12 },
            { paragraphIndex: 13 },
            { paragraphIndex: 14 }
          ],
          zh: [
            { paragraphIndex: 9 },
            { paragraphIndex: 10 }
          ]
        },
        alt: {
          en: "The golden-collared fawn knocks at the cottage door after the king's first hunt.",
          zh: "第一次围猎后，戴着金项圈的小鹿在小屋门前敲门。"
        },
        caption: {
          en: "The fawn longs to join the hunt, then returns safely at night with the secret words for his sister.",
          zh: "小鹿忍不住跑去看围猎，夜里又用约好的暗语平安回到姐姐身边。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 15 },
            { paragraphIndex: 16 },
            { paragraphIndex: 17, sentenceStart: 0, sentenceEnd: 3 }
          ],
          zh: [
            { paragraphIndex: 11 },
            { paragraphIndex: 12 },
            { paragraphIndex: 13, sentenceStart: 0, sentenceEnd: 2 }
          ]
        },
        alt: {
          en: "The sister tends the fawn's small hurt hoof while a hunter watches from behind a tree.",
          zh: "小姐姐照料小鹿受伤的脚，一位猎人从树后悄悄观察。"
        },
        caption: {
          en: "On the second hunt, the fawn is lightly hurt, and a hunter follows him home to learn the secret knock.",
          zh: "第二次围猎时，小鹿的脚受了轻伤，一位猎人跟到小屋前听见了暗语。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 17, sentenceStart: 3 },
            { paragraphIndex: 18 },
            { paragraphIndex: 19 },
            { paragraphIndex: 20 },
            { paragraphIndex: 21 },
            { paragraphIndex: 22 }
          ],
          zh: [
            { paragraphIndex: 13, sentenceStart: 2 },
            { paragraphIndex: 14 }
          ]
        },
        alt: {
          en: "A kind chibi king uses the secret knock at the forest cottage and meets the sister and fawn.",
          zh: "温和的大头国王来到森林小屋，用暗语敲门，见到了小姐姐和小鹿。"
        },
        caption: {
          en: "The king reaches the cottage, promises that the fawn may stay with the sister, and takes them to the castle.",
          zh: "国王来到小屋，答应小鹿可以永远陪着姐姐，并带他们去了王宫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 23 }],
          zh: [{ paragraphIndex: 15, paragraphEnd: 18 }]
        },
        alt: {
          en: "The queen pets the fawn in a sunny castle garden while the jealous stepmother watches from an archway.",
          zh: "王后在阳光下的王宫花园抚摸小鹿，嫉妒的继母从拱门后窥看。"
        },
        caption: {
          en: "The sister becomes queen, the fawn plays in the garden, and the jealous stepmother begins to plot.",
          zh: "小姐姐成了王后，小鹿在花园里奔跑，而嫉妒的继母又开始盘算坏主意。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-09.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 24 },
            { paragraphIndex: 25 }
          ],
          zh: [{ paragraphIndex: 18, paragraphEnd: 22 }]
        },
        alt: {
          en: "The disguised witch leads the tired queen toward a steamy bath room while a false queen lies behind curtains.",
          zh: "伪装成使女的巫婆把疲惫的王后带向蒸汽弥漫的浴室，假王后躺在帘幕后。"
        },
        caption: {
          en: "After the baby is born, the witch tricks the queen and hides her own daughter in the royal bed.",
          zh: "王后生下孩子后，巫婆设下圈套，又把自己的女儿藏进王后的床里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 26, paragraphEnd: 31 }],
          zh: [{ paragraphIndex: 22, paragraphEnd: 26 }]
        },
        alt: {
          en: "The true queen visits the nursery at midnight, holding her baby and stroking the fawn.",
          zh: "真正的王后半夜来到婴儿室，抱着孩子并轻轻抚摸小鹿。"
        },
        caption: {
          en: "At midnight, the true queen silently cares for her child and fawn, then speaks her sorrowful verse.",
          zh: "半夜里，真正的王后悄悄照顾孩子和小鹿，并说出忧伤的告别诗句。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 31, paragraphEnd: 39 }],
          zh: [{ paragraphIndex: 26, paragraphEnd: 33 }]
        },
        alt: {
          en: "The king recognizes the true queen in the nursery as warm golden magic restores her life.",
          zh: "国王在婴儿室认出真正的王后，温暖的金色魔法让她恢复生命。"
        },
        caption: {
          en: "The king keeps watch, recognizes his true wife, and the queen returns to life and reveals the witch's trap.",
          zh: "国王亲自守夜，终于认出真正的妻子；王后恢复生命，并说出巫婆的圈套。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_brother_and_sister/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 39 }],
          zh: [{ paragraphIndex: 33 }]
        },
        alt: {
          en: "The sister hugs her restored brother in the sunny castle garden while the king smiles nearby.",
          zh: "阳光下的王宫花园里，姐姐拥抱恢复人形的弟弟，国王在旁边微笑。"
        },
        caption: {
          en: "Justice is settled away from view, the spell breaks, and the brother and sister are happily reunited.",
          zh: "正义在画面外得到解决，魔法解除，姐弟终于幸福团圆。"
        }
      }
    ]
  },
  "grimm/rapunzel": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 5 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 22 }]
        },
        alt: {
          en: "A chibi husband is caught by Mother Gothel in a walled rampion garden while his wife watches from a cottage window.",
          zh: "大头卡通丈夫在围墙花园里采莴苣时被葛朵巫婆发现，妻子从小窗边担心地看着。"
        },
        caption: {
          en: "The couple longs for a child, the wife longs for rampion, and the husband is caught in the witch's garden.",
          zh: "夫妻盼望孩子，妻子又渴望花园里的莴苣，丈夫翻进女巫花园时被当场发现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 22 }]
        },
        alt: {
          en: "Mother Gothel gently holds baby Rapunzel while the worried parents stand beside the cradle.",
          zh: "葛朵巫婆抱着婴儿莴苣姑娘，忧心的父母站在摇篮旁。"
        },
        caption: {
          en: "When the baby is born, the witch names her Rapunzel and takes her away under the old promise.",
          zh: "孩子出生后，女巫给她取名莴苣，并按照旧约定把她带走。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, paragraphEnd: 10 }],
          zh: [{ paragraphIndex: 1, paragraphEnd: 5 }]
        },
        alt: {
          en: "Rapunzel lowers her long golden braid from a high doorless tower while Mother Gothel waits below.",
          zh: "莴苣姑娘从无门高塔的小窗放下长长的金发，葛朵巫婆在塔下等待。"
        },
        caption: {
          en: "Rapunzel grows beautiful and lonely in a forest tower, where her golden hair becomes the witch's way inside.",
          zh: "莴苣姑娘在森林高塔里长大，美丽又孤单，金色长发成了女巫进塔的通道。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 10 },
            { paragraphIndex: 11 },
            { paragraphIndex: 12 },
            { paragraphIndex: 13, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 },
            { paragraphIndex: 7 },
            { paragraphIndex: 8, sentenceStart: 0, sentenceEnd: 2 }
          ]
        },
        alt: {
          en: "A chibi prince hides behind a forest tree and watches Mother Gothel use Rapunzel's golden braid at the tower.",
          zh: "大头王子藏在森林树后，看见葛朵巫婆借着莴苣姑娘的金发上塔。"
        },
        caption: {
          en: "The prince hears Rapunzel singing, searches for the tower door, and discovers the secret of the golden braid.",
          zh: "王子听见莴苣姑娘歌唱，找不到塔门，却发现了金发通道的秘密。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 13, sentenceStart: 1 },
            { paragraphIndex: 14 },
            { paragraphIndex: 15 },
            { paragraphIndex: 16 },
            { paragraphIndex: 17 }
          ],
          zh: [
            { paragraphIndex: 8, sentenceStart: 2 },
            { paragraphIndex: 9 },
            { paragraphIndex: 10 },
            { paragraphIndex: 11 },
            { paragraphIndex: 12, sentenceStart: 0, sentenceEnd: 8 }
          ]
        },
        alt: {
          en: "The prince kneels kindly in Rapunzel's tower room while she holds silk threads for an escape ladder.",
          zh: "王子在莴苣姑娘的塔屋里温和地单膝跪下，她手中拿着准备编梯子的丝线。"
        },
        caption: {
          en: "The prince climbs to Rapunzel, wins her trust, and they plan a silk ladder so she can leave the tower.",
          zh: "王子爬上高塔，取得莴苣姑娘的信任，他们约定用丝线编梯子逃离。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 18 },
            { paragraphIndex: 19 }
          ],
          zh: [{ paragraphIndex: 12, sentenceStart: 8 }]
        },
        alt: {
          en: "Mother Gothel holds Rapunzel's cut golden braid while Rapunzel sits safely in the tower room.",
          zh: "葛朵巫婆拿着剪下的金色辫子，莴苣姑娘安全地坐在塔屋里。"
        },
        caption: {
          en: "Rapunzel accidentally reveals the visits, and the witch cuts the braid and sends her away to a lonely place.",
          zh: "莴苣姑娘无意中说漏秘密，女巫剪下辫子，把她送到孤独的荒野。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 20, paragraphEnd: 25 }],
          zh: [
            { paragraphIndex: 13 },
            { paragraphIndex: 14 },
            { paragraphIndex: 15 },
            { paragraphIndex: 16, sentenceStart: 0, sentenceEnd: 10 }
          ]
        },
        alt: {
          en: "The prince is tricked by Mother Gothel at the tower, then walks sadly through the forest with bandaged eyes.",
          zh: "王子在塔边被葛朵巫婆骗住，后来蒙着眼睛悲伤地走过森林。"
        },
        caption: {
          en: "The witch tricks the prince with the cut braid, and he wanders through the forest after his sorrowful fall.",
          zh: "女巫用剪下的辫子骗过王子，王子经历悲伤的坠落后在森林里漂泊。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/rapunzel/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 25 }],
          zh: [{ paragraphIndex: 16, sentenceStart: 10 }]
        },
        alt: {
          en: "Rapunzel embraces the prince in a sunny meadow with their twins as golden healing light restores him.",
          zh: "莴苣姑娘和王子在阳光草地上重逢，双胞胎在身旁，金色光芒带来治愈。"
        },
        caption: {
          en: "Years later, Rapunzel's tears restore the prince's sight, and the family returns to the kingdom in joy.",
          zh: "多年后，莴苣姑娘的眼泪让王子重见光明，一家人高高兴兴回到王国。"
        }
      }
    ]
  },
  "grimm/the_three_little_men_in_the_wood": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 3 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A chibi father and daughter test a boot full of water while the widow and her daughter watch nearby.",
          zh: "大头父女测试装水的靴子，寡妇和她的女儿在旁边等着结果。"
        },
        caption: {
          en: "The widow sends a marriage promise, and the father uses the boot test before deciding to wed again.",
          zh: "寡妇托女孩传来婚约，父亲用靴子盛水的办法决定是否再婚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, paragraphEnd: 7 }],
          zh: [{ paragraphIndex: 1, paragraphEnd: 3 }]
        },
        alt: {
          en: "The stern stepmother sends the kind girl into a snowy forest wearing a thin paper frock.",
          zh: "严厉的继母让善良女孩穿着薄纸衣，提篮走进大雪森林。"
        },
        caption: {
          en: "The stepmother grows cruel and sends the girl into winter with a paper frock, a basket, and hard bread.",
          zh: "继母越来越刻薄，让女孩穿着纸衣、拿着篮子和硬面包去冬天的森林。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 7 },
            { paragraphIndex: 8 }
          ],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "The kind girl shares her small bread with three tiny men beside a warm cottage oven.",
          zh: "善良女孩坐在温暖炉边，把小面包分给三个小矮人。"
        },
        caption: {
          en: "In the snowy wood, the girl greets the three little men politely and shares her small meal with them.",
          zh: "在雪林里，女孩礼貌地问候三个小矮人，并把自己很少的食物分给他们。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 9 },
            { paragraphIndex: 10 }
          ],
          zh: [
            { paragraphIndex: 3, sentenceStart: 9 },
            { paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 6 }
          ]
        },
        alt: {
          en: "The kind girl finds bright red strawberries under the snow as golden coins sparkle from her words.",
          zh: "善良女孩在雪下找到红草莓，开口说话时金子闪闪落下。"
        },
        caption: {
          en: "After sweeping the snow, she finds strawberries, receives blessings, and returns home with gold in her words.",
          zh: "她扫开积雪后发现草莓，得到祝福，回家说话时便有金子落下。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, paragraphEnd: 16 }],
          zh: [
            { paragraphIndex: 4, sentenceStart: 6 },
            { paragraphIndex: 5 }
          ]
        },
        alt: {
          en: "The proud stepsister refuses the three little men's request while cute toads hop near her in the snow.",
          zh: "骄傲的继姐拒绝三个小矮人的请求，雪地里有可爱的小癞蛤蟆跳出来。"
        },
        caption: {
          en: "The jealous stepsister goes to the same cottage, refuses kindness, and comes home with toads in her words.",
          zh: "嫉妒的继姐也去小屋，却不肯善待别人，回家后一开口就跳出癞蛤蟆。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 16, paragraphEnd: 20 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 13 }]
        },
        alt: {
          en: "The king stops his golden coach beside the frozen river where the kind girl rinses yarn.",
          zh: "国王的金色马车停在冰河边，善良女孩正在河洞旁漂洗线团。"
        },
        caption: {
          en: "Sent to the frozen river, the good girl is found by the king, who invites her into his coach.",
          zh: "善良女孩被派到冰河边洗线团，国王看见她后请她上了马车。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 20 },
            { paragraphIndex: 21 }
          ],
          zh: [{ paragraphIndex: 6, sentenceStart: 13 }]
        },
        alt: {
          en: "The stepmother draws bed curtains around the false queen while the baby sleeps safely nearby.",
          zh: "继母拉上假王后的床帘，小宝宝在旁边的摇篮里安全睡着。"
        },
        caption: {
          en: "After the queen has a baby, the stepmother hides the false queen in bed while the danger stays offscreen.",
          zh: "王后生下孩子后，继母让假王后躺在床上，危险则留在画面之外。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-08.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 22, paragraphEnd: 33 },
            { paragraphIndex: 33, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [
            { paragraphIndex: 7, paragraphEnd: 17 },
            { paragraphIndex: 17, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "A kitchen-boy watches a glowing white duck queen arrive at night and care for the sleeping baby.",
          zh: "小帮工夜里看见发光的白鸭王后到来，并温柔照顾熟睡的婴儿。"
        },
        caption: {
          en: "At night, the kitchen-boy sees the duck-shaped queen ask about the king and baby, then care for the child.",
          zh: "夜里，小帮工看见鸭形王后问起国王和宝宝，又悄悄照顾孩子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-09.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 33, sentenceStart: 1 },
            { paragraphIndex: 34, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [{ paragraphIndex: 17, sentenceStart: 1, sentenceEnd: 5 }]
        },
        alt: {
          en: "The king waves a ceremonial sword above the glowing duck as golden magic restores the true queen.",
          zh: "国王在发光的鸭子上方挥动仪式宝剑，金色魔法让真正的王后复原。"
        },
        caption: {
          en: "The kitchen-boy tells the king, and three safe ceremonial sword waves restore the true queen.",
          zh: "小帮工告诉国王，国王按指示安全地挥剑三次，真正的王后便恢复了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_men_in_the_wood/scene-10.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 34, sentenceStart: 1 },
            { paragraphIndex: 35 }
          ],
          zh: [{ paragraphIndex: 17, sentenceStart: 5 }]
        },
        alt: {
          en: "The king, true queen, baby, and kitchen-boy stand safely in a bright chapel while the guilty pair leave in the background.",
          zh: "明亮礼拜堂里，国王、真正的王后、宝宝和小帮工平安站在一起，有罪的两人从远处离开。"
        },
        caption: {
          en: "At the baptism, the king reveals the truth; justice happens offscreen while the family is safe.",
          zh: "洗礼之后，国王揭开真相；正义在画面外完成，一家人平安团圆。"
        }
      }
    ]
  },
  "grimm/the_three_spinners": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_three_spinners/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 5 }]
        },
        alt: {
          en: "A chibi queen enters a cottage where a worried girl sits beside a spinning wheel and her mother gestures nervously.",
          zh: "大头王后走进小屋，忧心的女孩坐在纺车旁，母亲紧张地解释。"
        },
        caption: {
          en: "The mother hides the truth about her daughter's laziness, and the queen takes the girl to spin at the castle.",
          zh: "母亲不好意思说女儿懒惰，便让王后误以为女孩爱纺纱，王后把女孩带进王宫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_spinners/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, paragraphEnd: 5 }],
          zh: [{ paragraphIndex: 5, paragraphEnd: 8 }]
        },
        alt: {
          en: "The worried girl sits among three castle rooms of flax while three friendly spinners wave from the window.",
          zh: "女孩坐在堆满亚麻的王宫库房里发愁，三位友好的纺线女从窗外招手。"
        },
        caption: {
          en: "Faced with three rooms of flax, the girl weeps until three unusual spinners offer help for a wedding promise.",
          zh: "面对三间亚麻库房，女孩急得哭起来，三位奇特纺线女提出以婚礼邀请换取帮助。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_spinners/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 }
          ],
          zh: [{ paragraphIndex: 8, paragraphEnd: 11 }]
        },
        alt: {
          en: "Three chibi spinners secretly work beside piles of golden yarn while the girl shows the queen the finished flax.",
          zh: "三位大头纺线女悄悄忙着纺纱，女孩把堆成小山的纱线展示给王后。"
        },
        caption: {
          en: "The three spinners finish every room of flax, and the queen happily arranges the wedding.",
          zh: "三位纺线女把所有亚麻都纺完，王后看到空库房和纱线小山后安排了婚礼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_spinners/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 7 },
            { paragraphIndex: 8 }
          ],
          zh: [{ paragraphIndex: 11, paragraphEnd: 14 }]
        },
        alt: {
          en: "The bride welcomes the three unusual spinners to the royal wedding table as the prince and queen look surprised.",
          zh: "新娘在王宫婚宴上欢迎三位奇特纺线女入席，王子和王后惊讶地看着。"
        },
        caption: {
          en: "Remembering her promise, the bride invites the three spinners as cousins and welcomes them at the feast.",
          zh: "新娘记得自己的诺言，邀请三位纺线女作为表姐参加婚宴。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_spinners/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9, paragraphEnd: 14 }],
          zh: [{ paragraphIndex: 14, paragraphEnd: 22 }]
        },
        alt: {
          en: "The prince listens to the three spinners explain their broad foot, long lip, and broad thumb beside a spinning wheel.",
          zh: "王子在纺车旁听三位纺线女解释宽脚、长嘴唇和宽拇指的来历。"
        },
        caption: {
          en: "After hearing what spinning did to the cousins, the prince declares that his bride will never spin again.",
          zh: "王子听完三位表姐的解释后，宣布美丽的新娘今后再也不用碰纺车。"
        }
      }
    ]
  },
  "grimm/the_three_snake-leaves": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_three_snake-leaves/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A brave chibi youth leaves his father and rallies tiny banner-bearers before a distant castle.",
          zh: "勇敢的大头青年告别父亲，在远处城堡前鼓舞举旗的小伙伴们。"
        },
        caption: {
          en: "The poor son leaves home, serves the king bravely, and rises to the highest place in the kingdom.",
          zh: "穷人的儿子离家谋生，勇敢地为国王效力，并成为王国里最显赫的人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_snake-leaves/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 8 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The princess, young hero, and old king stand in a garlanded castle hall with a solemn promise scroll.",
          zh: "公主、年轻英雄和老国王站在花环装饰的城堡大厅里，面前展开庄重的誓言卷轴。"
        },
        caption: {
          en: "The princess explains her strange vow, the youth accepts it, and the castle celebrates their wedding.",
          zh: "公主说出古怪的誓言，年轻人接受了承诺，城堡里随后举行了盛大的婚礼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_snake-leaves/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 2 }
          ],
          zh: [
            { paragraphIndex: 2 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 3 }
          ]
        },
        alt: {
          en: "The young king sits sadly in a candlelit royal vault while the queen sleeps behind soft curtains.",
          zh: "年轻国王悲伤地坐在烛光下的王室陵墓里，王后安静地睡在柔软帷幕后。"
        },
        caption: {
          en: "When the queen falls ill, the young king keeps his vow and is shut in the vault with candles, bread, and wine.",
          zh: "王后病倒后，年轻国王遵守誓言，带着蜡烛、面包和酒被关进陵墓。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_snake-leaves/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 2 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 3 }]
        },
        alt: {
          en: "A friendly green snake and three glowing leaves fill the vault with golden magic as the queen wakes.",
          zh: "友善的绿色小蛇和三片发光蛇叶让陵墓充满金色魔法，王后慢慢醒来。"
        },
        caption: {
          en: "The young king learns the magic of the three leaves and uses them to bring the queen back to life.",
          zh: "年轻国王发现三片蛇叶的魔力，并用它们把王后救醒。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_snake-leaves/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "Under moonlight, the faithful servant lowers a small boat from the ship while the green leaves glow in his pouch.",
          zh: "月光下，忠心侍从从大船旁放下一只小船，袋子里的三片蛇叶闪着绿光。"
        },
        caption: {
          en: "On the sea voyage, betrayal happens offscreen, and the faithful servant rescues the young king with the leaves.",
          zh: "海上航行时，背叛发生在画面外，忠心侍从用蛇叶救回了年轻国王。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_snake-leaves/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "The secret chamber opens before the old king, revealing the restored young king and faithful servant.",
          zh: "密室在老国王面前打开，复原的年轻国王和忠心侍从平安走出。"
        },
        caption: {
          en: "The truth comes to light before the old king, and justice is handled symbolically while the loyal pair are safe.",
          zh: "真相在老国王面前揭开，正义以象征方式完成，而忠诚的主仆平安无事。"
        }
      }
    ]
  },
  "grimm/the_white_snake": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "A curious chibi servant lifts a golden dish cover and hears sparrows chattering outside the castle window.",
          zh: "好奇的大头侍从掀开金色餐盖，听见城堡窗外的麻雀叽叽喳喳。"
        },
        caption: {
          en: "The servant discovers the king's secret white snake dish and gains the power to understand animals.",
          zh: "侍从发现国王秘密餐盘里的白蛇，并获得了听懂动物语言的能力。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [
            { paragraphIndex: 2 },
            { paragraphIndex: 3 },
            { paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 2 }
          ]
        },
        alt: {
          en: "The servant listens to courtyard ducks while the cook, king, and queen discover the missing golden ring.",
          zh: "侍从在院子里听鸭子说话，厨师、国王和王后发现了丢失的金戒指。"
        },
        caption: {
          en: "When the queen's ring goes missing, the servant follows the ducks' clue and proves his innocence.",
          zh: "王后的戒指不见后，侍从顺着鸭子的线索证明了自己的清白。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 4, sentenceStart: 2 }]
        },
        alt: {
          en: "The traveling servant kneels by a bright pond and frees three grateful fish from the reeds.",
          zh: "旅行中的侍从跪在明亮的池塘边，把三条感激的小鱼从芦苇中救出来。"
        },
        caption: {
          en: "The servant refuses a court reward, begins to see the world, and kindly saves three trapped fish.",
          zh: "侍从谢绝宫廷奖赏，出发去看世界，并善良地救下三条被困的小鱼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 4 }],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 }
          ]
        },
        alt: {
          en: "On a forest path, the servant guides his horse away from tiny ants and shares travel food with young ravens.",
          zh: "森林小路上，侍从牵马绕开小蚂蚁，又把旅行食物分给年幼的乌鸦。"
        },
        caption: {
          en: "He protects the ant kingdom and helps the hungry young ravens, and both promise to remember his kindness.",
          zh: "他保护了蚂蚁王国，也帮助了饥饿的小乌鸦，它们都承诺会记住他的善意。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 2 }
          ],
          zh: [
            { paragraphIndex: 7 },
            { paragraphIndex: 8 }
          ]
        },
        alt: {
          en: "A herald announces the princess's challenge as the servant bravely accepts and a golden ring arcs toward the sea.",
          zh: "传令官宣布公主的考验，侍从勇敢接受，金戒指划向远处的大海。"
        },
        caption: {
          en: "In the city, the servant seeks the princess's hand and faces the first task: finding a ring in the sea.",
          zh: "在城市里，侍从向公主求婚，并面对第一项考验：从海中找回戒指。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 2, sentenceEnd: 6 }],
          zh: [
            { paragraphIndex: 9 },
            { paragraphIndex: 10, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Three colorful fish bring a mussel shell with the golden ring while the proud princess watches from the castle steps.",
          zh: "三条彩色小鱼送来装着金戒指的贝壳，高傲的公主从城堡台阶上看着。"
        },
        caption: {
          en: "The grateful fish return the golden ring, but the proud princess asks him to complete another task.",
          zh: "感恩的小鱼送回金戒指，可高傲的公主又要求他完成第二项任务。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 6, sentenceEnd: 11 }],
          zh: [
            { paragraphIndex: 10, sentenceStart: 1 },
            { paragraphIndex: 11 },
            { paragraphIndex: 12, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Thousands of tiny friendly ants gather millet seeds into ten sacks before sunrise in the palace garden.",
          zh: "成千上万只友善小蚂蚁在日出前，把花园里的小米粒装回十个袋子。"
        },
        caption: {
          en: "The princess scatters ten sacks of millet, and the grateful ant kingdom gathers every grain by dawn.",
          zh: "公主撒下十袋小米，感恩的蚂蚁王国在黎明前把每一粒都收好。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_white_snake/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 11 }],
          zh: [{ paragraphIndex: 12, sentenceStart: 1 }]
        },
        alt: {
          en: "Three friendly ravens bring a glowing golden apple from the Tree of Life to the joyful servant and princess.",
          zh: "三只友善乌鸦从生命之树带来发光的金苹果，侍从和公主高兴地迎接它。"
        },
        caption: {
          en: "The ravens bring the Golden Apple, and the servant and princess share it in lasting happiness.",
          zh: "乌鸦带来了金苹果，侍从和公主一同分享，从此幸福安宁地生活。"
        }
      }
    ]
  },
  "grimm/the_straw_the_coal_and_the_bean": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_straw_the_coal_and_the_bean/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "A smiling bean, golden straw, and glowing coal escape a cozy kitchen hearth together.",
          zh: "微笑的豆子、金色麦秆和发光煤块一起从温暖厨房的炉边逃出来。"
        },
        caption: {
          en: "The bean, the straw, and the coal each escape the old woman's kitchen and meet beside the warm hearth.",
          zh: "豆子、麦秆和煤块各自从老妇人的厨房里逃出来，在温暖的炉边相遇。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_straw_the_coal_and_the_bean/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 6 }],
          zh: [
            { paragraphIndex: 0, sentenceStart: 5 },
            { paragraphIndex: 1 },
            { paragraphIndex: 2 }
          ]
        },
        alt: {
          en: "The three tiny companions sit in a circle with travel bundles, cheerfully deciding to journey together.",
          zh: "三个小伙伴围坐在旅行包旁，开心地决定一起出发旅行。"
        },
        caption: {
          en: "They tell one another how lucky they were and decide to travel onward as friends.",
          zh: "它们互相讲述自己的好运气，并决定成为朋友一起继续旅行。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_straw_the_coal_and_the_bean/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 6 }]
        },
        alt: {
          en: "The straw stretches across a sunny brook like a bridge while the coal tiptoes and the bean waits nearby.",
          zh: "麦秆像小桥一样横在阳光下的小溪上，煤块小心迈步，豆子在岸边等待。"
        },
        caption: {
          en: "At the brook, the straw offers to become a bridge while the coal tries to cross and the bean watches.",
          zh: "来到小溪边，麦秆愿意当桥，煤块试着过河，豆子在岸边看着。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_straw_the_coal_and_the_bean/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 6 }]
        },
        alt: {
          en: "A kind chibi tailor sews a neat black seam on the smiling bean after the brook mishap.",
          zh: "小溪边的小插曲后，善良的大头裁缝给微笑的豆子缝上一道黑色线缝。"
        },
        caption: {
          en: "The mishap turns into gentle slapstick, and a kind tailor repairs the bean with black thread.",
          zh: "这场小意外变成温和的童话笑料，善良裁缝用黑线把豆子补好了。"
        }
      }
    ]
  },
  "grimm/the_fisherman_and_his_wife": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 5 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 3 }]
        },
        alt: {
          en: "A kind chibi fisherman gently releases a golden flounder beside his small seaside hovel.",
          zh: "善良的大头渔夫在海边小屋旁，轻轻放回一条金色比目鱼。"
        },
        caption: {
          en: "The fisherman catches an enchanted flounder in clear water and kindly lets it swim away.",
          zh: "渔夫在清澈海水里钓到一条中了魔法的比目鱼，并善良地把它放回大海。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, paragraphEnd: 22 }],
          zh: [{ paragraphIndex: 3, paragraphEnd: 23 }]
        },
        alt: {
          en: "The wife points from the poor hovel while a cozy cottage appears beside a green-yellow sea.",
          zh: "妻子从破旧小屋前指向海边，一幢温暖小别墅在绿黄色海水旁出现。"
        },
        caption: {
          en: "The wife asks for a cottage, and the flounder grants the first wish by the changing sea.",
          zh: "妻子要求得到一幢小别墅，比目鱼在变色的海边满足了第一个愿望。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 22, paragraphEnd: 35 }],
          zh: [{ paragraphIndex: 23, paragraphEnd: 36 }]
        },
        alt: {
          en: "The wife grows impatient in the cottage garden as the fisherman returns to a purple-grey sea.",
          zh: "妻子在小别墅花园里变得不满足，渔夫又走向紫灰色的海边。"
        },
        caption: {
          en: "The cottage is soon too small for her, so the fisherman reluctantly asks for a stone castle.",
          zh: "没过多久，小别墅也让她觉得太小，渔夫只好不情愿地去请求一座石头宫殿。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 35, paragraphEnd: 41 }],
          zh: [{ paragraphIndex: 36, paragraphEnd: 41 }]
        },
        alt: {
          en: "A bright stone castle with marble steps, gardens, tiny servants, and carriages replaces the cottage.",
          zh: "明亮的石头宫殿取代了小别墅，台阶、花园、仆人和马车都闪闪发亮。"
        },
        caption: {
          en: "The flounder grants a grand castle, full of marble halls, servants, gardens, and every comfort.",
          zh: "比目鱼赐下宏伟宫殿，里面有大理石大厅、仆人、花园和各种舒适陈设。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 41, paragraphEnd: 59 }],
          zh: [{ paragraphIndex: 41, paragraphEnd: 59 }]
        },
        alt: {
          en: "The wife becomes king on a golden throne while the worried fisherman stands by a grey choppy sea.",
          zh: "妻子坐上金色王座成了国王，忧心的渔夫站在灰色翻涌的海边。"
        },
        caption: {
          en: "After the castle, she wants to be king, and the palace grows into a golden throne room.",
          zh: "得到宫殿后，她又想成为国王，宫殿也变成金碧辉煌的王座大厅。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 59, paragraphEnd: 76 }],
          zh: [{ paragraphIndex: 59, paragraphEnd: 78 }]
        },
        alt: {
          en: "A black foamy sea rises as the wife sits on an enormous comical imperial throne.",
          zh: "黑色泡沫海浪翻起，妻子坐在夸张巨大的皇帝宝座上。"
        },
        caption: {
          en: "Restless as king, she demands to be emperor, and the sea grows black and foamy.",
          zh: "当上国王后她仍不满足，又要求成为皇帝，海水也变得漆黑翻腾。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 76, paragraphEnd: 93 },
            { paragraphIndex: 93, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [
            { paragraphIndex: 78, paragraphEnd: 97 },
            { paragraphIndex: 97, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Under a red-blue windy sky, the wife appears in a grand candlelit hall with three golden crowns.",
          zh: "红蓝风暴天空下，妻子出现在烛光辉煌的大厅里，头戴三重金冠。"
        },
        caption: {
          en: "She next wants the highest ceremonial title, and the fisherman asks again through the rising tempest.",
          zh: "她接着想要更高的尊位，渔夫只好在越来越强的风暴中再次请求比目鱼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-08.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 93, sentenceStart: 1 },
            { paragraphIndex: 94, paragraphEnd: 102 }
          ],
          zh: [
            { paragraphIndex: 97, sentenceStart: 1 },
            { paragraphIndex: 98, paragraphEnd: 104 }
          ]
        },
        alt: {
          en: "At restless dawn, the wife points at the sun and moon while the fisherman pleads beside the palace bed.",
          zh: "不安的黎明里，妻子指向太阳和月亮，渔夫在宫殿床边苦苦劝说。"
        },
        caption: {
          en: "Still unsatisfied, she wants command over the sun and moon, while the fisherman begs her to be content.",
          zh: "她仍不满足，想支配太阳和月亮，而渔夫恳求她知足。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 102, paragraphEnd: 107 }],
          zh: [{ paragraphIndex: 104, paragraphEnd: 114 }]
        },
        alt: {
          en: "A tiny fisherman safely calls the glowing flounder amid decorative black-blue storm waves.",
          zh: "小小渔夫安全地站在岸上，在黑蓝色装饰风浪中呼唤发光的比目鱼。"
        },
        caption: {
          en: "The final wish sends the fisherman through a dreadful storm to ask for power over the sun and moon.",
          zh: "最后的愿望让渔夫穿过可怕风暴，请求掌管太阳和月亮的力量。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fisherman_and_his_wife/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 107 }],
          zh: [{ paragraphIndex: 114 }]
        },
        alt: {
          en: "The fisherman and his wife sit thoughtfully outside their old seaside hovel as the sea grows calm.",
          zh: "渔夫和妻子坐在旧海边小屋前沉思，海面重新变得平静。"
        },
        caption: {
          en: "The flounder sends them back to the old hovel, where they remain beside the quiet sea.",
          zh: "比目鱼把他们送回旧小屋，他们从此留在安静的海边。"
        }
      }
    ]
  },
  "grimm/the_gallant_tailor": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 2 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 6 }]
        },
        alt: {
          en: "A cheerful chibi tailor buys jelly from a market woman and spreads it on bread beside his sewing board.",
          zh: "开心的大头小裁缝从卖果酱的妇人那里买来果酱，在缝纫台旁把它抹到面包上。"
        },
        caption: {
          en: "The little tailor buys a tiny portion of jelly, spreads it on bread, and keeps stitching happily.",
          zh: "小裁缝买了一点果酱，把它抹在面包上，又高高兴兴地继续缝衣服。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 6, paragraphEnd: 9 }]
        },
        alt: {
          en: "The tailor swings a cloth at seven dizzy fly icons and proudly sews a red belt with fly pictograms.",
          zh: "小裁缝挥布赶走七个晕乎乎的小苍蝇图标，并骄傲地缝起一条红腰带。"
        },
        caption: {
          en: "After a comic swat at the flies, he decides the whole world should know of his seven-at-one-blow triumph.",
          zh: "一场赶苍蝇的小闹剧后，他觉得全世界都应该知道自己“一下子打倒七个”的壮举。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 9 }]
        },
        alt: {
          en: "The tailor leaves his workshop with cheese and a rescued bird, setting out along a sunny village road.",
          zh: "小裁缝带着干酪和救下的小鸟，沿着阳光下的乡村小路出发闯世界。"
        },
        caption: {
          en: "Proud of his belt, the tailor packs cheese, frees a little bird, and leaves home to seek his fortune.",
          zh: "小裁缝为自己的腰带得意，带上干酪，救起小鸟，离开家去闯世界。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 4 },
            { paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 5 }
          ],
          zh: [{ paragraphIndex: 10, paragraphEnd: 16 }]
        },
        alt: {
          en: "On a mountain peak, the tiny tailor shows his red belt to a surprised giant.",
          zh: "山顶上，小小裁缝把红腰带亮给惊讶的巨人看。"
        },
        caption: {
          en: "The giant reads the belt as a warrior's boast and begins to respect the little tailor.",
          zh: "巨人把腰带上的夸口误会成战士的功绩，开始对小裁缝另眼相看。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 5, sentenceStart: 5 },
            { paragraphIndex: 6 },
            { paragraphIndex: 7 },
            { paragraphIndex: 8 }
          ],
          zh: [{ paragraphIndex: 16, paragraphEnd: 22 }]
        },
        alt: {
          en: "The tailor squeezes cheese and frees a bird while the puzzled giant compares them to a stone.",
          zh: "小裁缝捏干酪、放飞小鸟，让拿石头比试的巨人满脸困惑。"
        },
        caption: {
          en: "He tricks the giant with cheese instead of stone, then releases a bird that never falls back.",
          zh: "他用干酪冒充石头骗过巨人，又放飞小鸟，让它再也不用落回地上。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 9 },
            { paragraphIndex: 10 },
            { paragraphIndex: 11 },
            { paragraphIndex: 12 }
          ],
          zh: [{ paragraphIndex: 22, paragraphEnd: 32 }]
        },
        alt: {
          en: "The tailor rides on leafy branches while the giant carries an oak, then bounces safely from a cherry tree.",
          zh: "小裁缝坐在树枝上让巨人扛橡树，又从樱桃树上安全弹起。"
        },
        caption: {
          en: "The tailor turns the tree-carrying task and cherry-tree spring into two more clever jokes on the giant.",
          zh: "小裁缝把扛树和樱桃树弹跳都变成了捉弄巨人的聪明笑料。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 13 },
            { paragraphIndex: 14 },
            { paragraphIndex: 15 }
          ],
          zh: [{ paragraphIndex: 32, paragraphEnd: 35 }]
        },
        alt: {
          en: "In the cave, the tailor sleeps safely in a corner while an empty giant bed is comically flattened.",
          zh: "山洞里，小裁缝安全睡在角落，空空的大床被巨人滑稽地砸扁。"
        },
        caption: {
          en: "He avoids the giant's midnight trick by sleeping in a corner, then appears alive and sends the giants fleeing.",
          zh: "他睡在角落躲过了巨人的夜间恶作剧，第二天活蹦乱跳地出现，把巨人吓跑了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-08.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 16 },
            { paragraphIndex: 17 }
          ],
          zh: [{ paragraphIndex: 35, paragraphEnd: 40 }]
        },
        alt: {
          en: "Courtiers in a sunny palace courtyard notice the sleeping tailor's red belt and mistake him for a champion.",
          zh: "阳光下的王宫院子里，侍臣们看到熟睡小裁缝的红腰带，误以为他是大英雄。"
        },
        caption: {
          en: "At the palace, people read the boast on his belt and the king is told that a mighty champion has arrived.",
          zh: "在王宫里，人们看见他腰带上的夸口，便向国王报告说来了一位了不起的勇士。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-09.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 18 },
            { paragraphIndex: 19 }
          ],
          zh: [{ paragraphIndex: 40, paragraphEnd: 43 }]
        },
        alt: {
          en: "The king shows the tailor a forest map with two giant silhouettes and offers a royal reward.",
          zh: "国王把画有两个巨人剪影的森林地图展示给小裁缝，并许下王室奖赏。"
        },
        caption: {
          en: "The king sends him to face two giants and promises the princess and half the kingdom if he succeeds.",
          zh: "国王派他去对付两个巨人，并承诺成功后把公主和半个王国赐给他。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-10.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 20 },
            { paragraphIndex: 21 },
            { paragraphIndex: 22 }
          ],
          zh: [{ paragraphIndex: 43, paragraphEnd: 53 }]
        },
        alt: {
          en: "The tailor hides in a tree and drops pebbles while two giants quarrel inside dust clouds below.",
          zh: "小裁缝躲在树上丢小石子，树下两个巨人在尘云里互相争吵。"
        },
        caption: {
          en: "From a tree branch, he tricks the giants into fighting each other, and the victory is shown as slapstick dust and uprooted trees.",
          zh: "他在树枝上用小石子挑拨两个巨人，胜利被画成滑稽尘云和连根拔起的大树。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-11.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 23 },
            { paragraphIndex: 24 },
            { paragraphIndex: 25 }
          ],
          zh: [{ paragraphIndex: 53, paragraphEnd: 59 }]
        },
        alt: {
          en: "A round white unicorn has its horn stuck in a tree while the tailor safely prepares to free it.",
          zh: "圆滚滚的白色独角兽把角卡在树里，小裁缝安全地准备帮它脱困。"
        },
        caption: {
          en: "The king asks for another deed, and the tailor gently captures the unicorn when its horn sticks in a tree.",
          zh: "国王又提出新的任务，小裁缝等独角兽的角卡进树里后，温和地把它捉住。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-12.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 26 },
            { paragraphIndex: 27, sentenceStart: 0, sentenceEnd: 4 }
          ],
          zh: [{ paragraphIndex: 59, paragraphEnd: 63 }]
        },
        alt: {
          en: "The tailor slips out a chapel window while a round boar is safely trapped inside the doorway.",
          zh: "小裁缝从小教堂窗户溜出，圆滚滚的野猪被安全地关在门里。"
        },
        caption: {
          en: "For the third task, he turns the wild boar chase into a chapel doorway trick and returns to claim the reward.",
          zh: "第三个任务里，他把野猪追逐变成小教堂门口的机智把戏，然后回去索取奖赏。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gallant_tailor/scene-13.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 27, sentenceStart: 4 },
            { paragraphIndex: 28 },
            { paragraphIndex: 29 }
          ],
          zh: [{ paragraphIndex: 63, paragraphEnd: 68 }]
        },
        alt: {
          en: "The tailor pretends to sleep while hidden guards flee in comic panic, with a warm wedding vignette behind him.",
          zh: "小裁缝装睡时，门外守卫滑稽地逃跑，后方浮现温暖的婚礼小画面。"
        },
        caption: {
          en: "After the wedding, a final plot fails when the tailor's loud sleep-boast frightens the hidden guards away.",
          zh: "婚礼之后，最后的阴谋也失败了，因为小裁缝响亮的梦话把隐藏的守卫吓跑了。"
        }
      }
    ]
  },
  "grimm/aschenputtel": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "Cinderella kneels beside her gentle mother while a snowy garden grave and spring blossoms show the passing seasons.",
          zh: "灰姑娘跪在温柔的母亲身边，窗外雪中的坟墓和春天的花朵表现时光流逝。"
        },
        caption: {
          en: "Her mother blesses her, the seasons pass at the grave, and her father remarries.",
          zh: "母亲临终前祝福灰姑娘，季节在坟前流转，父亲后来再婚了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "Cinderella sits sadly by the warm kitchen hearth while her stepmother and stepsisters laugh behind her.",
          zh: "灰姑娘伤心地坐在温暖的厨房炉火旁，继母和两个姐姐在她身后嘲笑。"
        },
        caption: {
          en: "The new stepfamily sends Cinderella to the kitchen, where she sleeps among the ashes.",
          zh: "新来的继母和姐姐把灰姑娘赶到厨房里，她只能在灰烬旁睡觉。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 3 }]
        },
        alt: {
          en: "Cinderella plants a hazel twig by the grave while her father and stepsisters stand near their market gifts.",
          zh: "灰姑娘在坟旁种下榛树枝，父亲和两个姐姐站在带回来的集市礼物旁。"
        },
        caption: {
          en: "Her father brings a hazel twig, and Cinderella plants it where a white bird will soon appear.",
          zh: "父亲带回榛树枝，灰姑娘把它种在坟前，白鸟很快就会出现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, paragraphEnd: 10 }],
          zh: [{ paragraphIndex: 4, paragraphEnd: 19 }]
        },
        alt: {
          en: "Helpful birds sort lentils from the kitchen ashes while Cinderella watches hopefully and her stepmother holds a blank scroll.",
          zh: "小鸟们在厨房灰烬中帮忙分拣豆子，灰姑娘满怀希望地看着，继母拿着空白卷轴。"
        },
        caption: {
          en: "Before the royal festival, the birds help Cinderella finish the impossible lentil tasks.",
          zh: "王宫舞会之前，小鸟们帮助灰姑娘完成了看似不可能的分拣任务。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 10, paragraphEnd: 15 }],
          zh: [{ paragraphIndex: 19, paragraphEnd: 25 }]
        },
        alt: {
          en: "The white bird brings Cinderella her first shining dress as she dances with the prince and slips toward the pigeon house.",
          zh: "白鸟带来第一套闪亮礼服，灰姑娘与王子跳舞，又悄悄朝鸽舍逃去。"
        },
        caption: {
          en: "The first magical dress carries Cinderella to the dance, but she escapes before anyone learns her name.",
          zh: "第一套魔法礼服让灰姑娘来到舞会，可她在别人认出她之前逃走了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 15, paragraphEnd: 19 }],
          zh: [{ paragraphIndex: 25, paragraphEnd: 30 }]
        },
        alt: {
          en: "Cinderella hides in a pear tree wearing her second bright dress while the prince searches below.",
          zh: "灰姑娘穿着第二套明亮礼服藏在梨树上，王子在树下四处寻找。"
        },
        caption: {
          en: "On the second night she dances again, then hides from the prince in the pear tree.",
          zh: "第二晚她又去跳舞，随后躲进梨树，让王子找不到她。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 19, paragraphEnd: 23 },
            { paragraphIndex: 23, sentenceStart: 0, sentenceEnd: 3 }
          ],
          zh: [
            { paragraphIndex: 30, paragraphEnd: 35 },
            { paragraphIndex: 35, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Cinderella hurries down golden-lit palace stairs, leaving one golden slipper behind as the prince watches.",
          zh: "灰姑娘匆匆跑下金光闪闪的王宫台阶，留下一只金舞鞋，王子在后面看着。"
        },
        caption: {
          en: "On the third night, the prince's clever plan leaves one golden slipper on the stair.",
          zh: "第三晚，王子的办法让一只金舞鞋留在了台阶上。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-08.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 23, sentenceStart: 3 },
            { paragraphIndex: 24, paragraphEnd: 28 },
            { paragraphIndex: 28, sentenceStart: 0, sentenceEnd: 2 }
          ],
          zh: [
            { paragraphIndex: 35, sentenceStart: 1 },
            { paragraphIndex: 36, paragraphEnd: 43 },
            { paragraphIndex: 43, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "The first stepsister tries the tiny golden slipper while the prince waits outside and doves watch from the hazel tree.",
          zh: "第一个姐姐试穿小小的金舞鞋，王子在门外等待，鸽子在榛树上看着。"
        },
        caption: {
          en: "The first false bride cannot fool the doves, who reveal that the shoe does not truly fit.",
          zh: "第一个假新娘骗不过鸽子，它们唱出那只鞋并不真正合脚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-09.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 28, sentenceStart: 2 },
            { paragraphIndex: 29, paragraphEnd: 33 },
            { paragraphIndex: 33, sentenceStart: 0, sentenceEnd: 2 }
          ],
          zh: [
            { paragraphIndex: 43, sentenceStart: 1 },
            { paragraphIndex: 44, paragraphEnd: 51 },
            { paragraphIndex: 51, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "The second stepsister kneels beside the golden slipper while the prince looks surprised and doves fly above the doorway.",
          zh: "第二个姐姐跪在金舞鞋旁，王子露出惊讶的神情，鸽子从门口上方飞过。"
        },
        caption: {
          en: "The second false bride is also revealed, and the prince returns to search for the true owner.",
          zh: "第二个假新娘也被揭穿，王子又回来寻找真正的主人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 33, sentenceStart: 2, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 51, sentenceStart: 1, sentenceEnd: 6 }]
        },
        alt: {
          en: "Cinderella sits by a wash basin as the prince gently fits the golden slipper on her foot.",
          zh: "灰姑娘坐在洗脸盆旁，王子轻轻把金舞鞋穿到她脚上。"
        },
        caption: {
          en: "Cinderella washes, tries on the slipper, and the prince recognizes his true bride.",
          zh: "灰姑娘洗净脸和手，穿上舞鞋，王子认出了真正的新娘。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-11.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 33, sentenceStart: 10 },
            { paragraphIndex: 34, paragraphEnd: 38 }
          ],
          zh: [
            { paragraphIndex: 51, sentenceStart: 6 },
            { paragraphIndex: 52, paragraphEnd: 58 }
          ]
        },
        alt: {
          en: "Cinderella rides away with the prince beneath the hazel tree while white doves perch above them.",
          zh: "灰姑娘和王子从榛树下离开，白鸽停在他们头顶的枝头。"
        },
        caption: {
          en: "The doves sing that the true bride has been found, and Cinderella leaves with the prince.",
          zh: "白鸽唱出真正的新娘已经找到，灰姑娘跟随王子离开。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/aschenputtel/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 38, paragraphEnd: 40 }],
          zh: [{ paragraphIndex: 58 }]
        },
        alt: {
          en: "Cinderella and the prince walk in a palace wedding procession while two white doves perch gently on her shoulders.",
          zh: "灰姑娘和王子走在王宫婚礼队列中，两只白鸽温柔地停在她肩上。"
        },
        caption: {
          en: "At the wedding, the doves stay with Cinderella while justice happens only as a distant storybook sign.",
          zh: "婚礼上，白鸽陪伴着灰姑娘，而正义只以远处的故事象征呈现。"
        }
      }
    ]
  },
  "grimm/the_riddle": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_riddle/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 13 }]
        },
        alt: {
          en: "A prince and his servant arrive at a dark forest cottage while a kind maiden warns them near the glowing hearth.",
          zh: "王子和仆人来到黑森林小屋前，善良的姑娘在发光的炉火旁提醒他们。"
        },
        caption: {
          en: "The prince and his faithful servant reach a forest cottage, where the maiden warns them about the witch inside.",
          zh: "王子和忠实的仆人来到森林小屋，姑娘提醒他们屋里住着危险的巫婆。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_riddle/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 15, sentenceEnd: 25 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 13, sentenceEnd: 23 }]
        },
        alt: {
          en: "The witch spills a purple parting drink from a broken goblet while the prince rides safely away and a raven feather lies near the saddle.",
          zh: "巫婆的紫色饯行酒从碎杯中洒出，王子安全骑走，乌鸦羽毛落在马鞍旁。"
        },
        caption: {
          en: "The poisonous drink breaks before it can harm the prince, leaving only a strange raven clue behind.",
          zh: "毒酒还没伤到王子就摔碎了，只留下奇怪的乌鸦线索。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_riddle/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 25 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 23 }]
        },
        alt: {
          en: "The prince and servant stand safely in a robber inn while dizzy masked robbers sit near soup bowls and an honest daughter opens the treasure room.",
          zh: "王子和仆人安全地站在黑店里，头晕的蒙面强盗围着汤碗，诚实的姑娘打开藏宝室。"
        },
        caption: {
          en: "At the inn, danger turns into a riddle clue, and the honest daughter helps the travelers with the hidden treasure.",
          zh: "在旅店里，危险变成了谜语线索，诚实的姑娘用隐藏的财宝帮助了旅人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_riddle/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "A proud princess announces the riddle challenge in a palace hall while the prince presents puzzle symbols before the judges.",
          zh: "高傲的公主在王宫大厅宣布谜语挑战，王子在法官面前摆出谜题符号。"
        },
        caption: {
          en: "The prince risks the proud princess's riddle challenge and offers the mystery of the raven and the twelve.",
          zh: "王子接受高傲公主的谜语挑战，提出乌鸦和十二人的谜题。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_riddle/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 8 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 8 }]
        },
        alt: {
          en: "In a moonlit palace room, the servant holds two colorful cloaks while the princess waits at the doorway in a grey mantle.",
          zh: "月光下的王宫房间里，仆人拿着两件彩色斗篷，公主披着灰斗篷站在门口。"
        },
        caption: {
          en: "The servant gathers cloak evidence, and the princess's grey mantle becomes the final clue.",
          zh: "仆人收集斗篷作为证据，而公主的灰斗篷成了最后的线索。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_riddle/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "The prince and servant show three mantles before surprised judges as the grey mantle becomes a gold and silver wedding mantle.",
          zh: "王子和仆人在惊讶的法官面前展示三件斗篷，灰斗篷变成金银婚礼斗篷。"
        },
        caption: {
          en: "The three mantles prove the truth, and the grey mantle is embroidered into a wedding mantle.",
          zh: "三件斗篷证明了真相，那件灰斗篷被绣成了婚礼斗篷。"
        }
      }
    ]
  },
  "grimm/the_mouse_the_bird_and_the_sausage": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_mouse_the_bird_and_the_sausage/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A blue bird, grey mouse, and friendly sausage work together in a cozy cottage kitchen.",
          zh: "蓝色小鸟、灰色老鼠和友好的香肠伙伴在温馨的小屋厨房里一起做家务。"
        },
        caption: {
          en: "The mouse, bird, and sausage live happily together, each doing the task that suits them.",
          zh: "老鼠、小鸟和香肠快乐地住在一起，各自做着最适合自己的工作。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_mouse_the_bird_and_the_sausage/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2 }
          ],
          zh: [{ paragraphIndex: 1, paragraphEnd: 5 }]
        },
        alt: {
          en: "The blue bird listens to another bird, then joins the mouse and sausage at a table of rounded wooden lots.",
          zh: "蓝色小鸟听了另一只鸟的话，又和老鼠、香肠围坐在圆木签桌前。"
        },
        caption: {
          en: "After another bird complains about the work, the friends decide to trade household tasks.",
          zh: "另一只鸟挑拨之后，三个朋友决定交换各自的家务。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_mouse_the_bird_and_the_sausage/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "A dog carries the sausage friend in a blue bundle while the blue bird protests from a forest branch.",
          zh: "小狗叼着装有香肠伙伴的蓝色包裹，小蓝鸟在森林树枝上着急抗议。"
        },
        caption: {
          en: "When the sausage goes for wood, a dog carries it away while the bird can only complain.",
          zh: "香肠去捡柴时被小狗带走，小鸟只能着急地抗议。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_mouse_the_bird_and_the_sausage/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [
            { paragraphIndex: 5, sentenceStart: 5 },
            { paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "The sad blue bird returns with sticks while the grey mouse sits safely beside a steaming cooking pot.",
          zh: "伤心的蓝色小鸟衔着柴枝回来，灰色老鼠安全地坐在冒蒸汽的锅旁。"
        },
        caption: {
          en: "The bird brings sad news, and the mouse's attempt at cooking turns into a cloud of comic steam.",
          zh: "小鸟带回坏消息，老鼠尝试做饭时只冒出一团滑稽的蒸汽。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_mouse_the_bird_and_the_sausage/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 1 }]
        },
        alt: {
          en: "The blue bird searches a smoky kitchen as tiny sparks glow by scattered sticks and a bucket tumbles near the well outside.",
          zh: "蓝色小鸟在微烟的厨房里寻找，散落柴枝旁冒着小火花，门外水桶正朝井边掉去。"
        },
        caption: {
          en: "The final mishap is shown as sparks, smoke, and a falling bucket, leaving the home as a quiet cautionary tale.",
          zh: "最后的意外用火花、烟雾和掉落的水桶来表现，这个家成了一个安静的警示故事。"
        }
      }
    ]
  },
  "grimm/mother_hulda": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/mother_hulda/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [
            { paragraphIndex: 0 },
            { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }
          ]
        },
        alt: {
          en: "A diligent girl reaches toward a glowing well portal while her spindle falls through into a sunny flower meadow.",
          zh: "勤劳的姑娘伸手望向发光的井口，纺锤落入通往阳光花田的魔法入口。"
        },
        caption: {
          en: "The diligent girl loses her spindle in the well and finds herself carried into a sunny meadow.",
          zh: "勤劳的姑娘把纺锤掉进井里，随后来到一片阳光灿烂的花田。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/mother_hulda/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 7, sentenceEnd: 11 }],
          zh: [
            { paragraphIndex: 1, sentenceStart: 6 },
            { paragraphIndex: 2, paragraphEnd: 5 }
          ]
        },
        alt: {
          en: "The girl helps a smiling oven full of loaves and shakes ripe apples from a friendly tree.",
          zh: "姑娘帮助装满面包的微笑烤炉，又摇动友好的苹果树，让熟苹果落成一堆。"
        },
        caption: {
          en: "On the meadow path, she rescues the bread and gathers all the ripe apples.",
          zh: "在花田小路上，她救出面包，又把熟透的苹果都收好。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/mother_hulda/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 11, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 5, paragraphEnd: 7 }]
        },
        alt: {
          en: "Mother Hulda smiles warmly while the girl shakes a feather bed and snowflakes appear outside the window.",
          zh: "霍勒大妈温和地笑着，姑娘抖动羽绒床，窗外飘起雪花。"
        },
        caption: {
          en: "Mother Hulda welcomes her, and the girl shakes the bed until feathers fall like snow.",
          zh: "霍勒大妈收留了她，姑娘把床铺抖得羽毛像雪一样飞舞。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/mother_hulda/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 17 },
            { paragraphIndex: 1, paragraphEnd: 4 }
          ],
          zh: [{ paragraphIndex: 7, paragraphEnd: 15 }]
        },
        alt: {
          en: "Mother Hulda leads the homesick girl through a golden doorway while a rooster waits by the well.",
          zh: "霍勒大妈带思家的姑娘穿过金色大门，院子里的公鸡站在井边等候。"
        },
        caption: {
          en: "When the girl longs for home, Mother Hulda rewards her with gold and sends her back with the spindle.",
          zh: "姑娘想回家时，霍勒大妈用金雨奖励她，并把纺锤还给她。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/mother_hulda/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [{ paragraphIndex: 15, paragraphEnd: 19 }]
        },
        alt: {
          en: "The lazy sister turns away from the friendly oven and apple tree after trying to copy the first girl's journey.",
          zh: "懒妹妹试着模仿姐姐的旅程，却转身不理友好的烤炉和苹果树。"
        },
        caption: {
          en: "The lazy sister follows the same road, but refuses to help the bread or the apple tree.",
          zh: "懒妹妹走上同样的路，却不肯帮助面包和苹果树。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/mother_hulda/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 7, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 19, sentenceStart: 0, sentenceEnd: 3 }]
        },
        alt: {
          en: "The lazy sister lounges beside Mother Hulda's unshaken feather bed while Mother Hulda looks disappointed.",
          zh: "懒妹妹躺在没抖好的羽绒床旁偷懒，霍勒大妈失望地看着她。"
        },
        caption: {
          en: "She tries to work only at first, then leaves Mother Hulda's bed unmade and unshaken.",
          zh: "她一开始装作勤快，很快就偷懒，连霍勒大妈的床也不认真整理。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/mother_hulda/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 4, sentenceStart: 10 },
            { paragraphIndex: 5, paragraphEnd: 8 }
          ],
          zh: [
            { paragraphIndex: 19, sentenceStart: 3 },
            { paragraphIndex: 20, paragraphEnd: 25 }
          ]
        },
        alt: {
          en: "The lazy sister stands under a magical doorway as harmless black pitch splashes onto her dress and a rooster watches from the well.",
          zh: "懒妹妹站在魔法大门下，无害的黑沥青溅到裙子上，公鸡在井边看着。"
        },
        caption: {
          en: "Instead of gold, the lazy sister receives sticky black pitch and returns home as a cautionary ending.",
          zh: "懒妹妹没有得到金子，而是沾上黑沥青，带着警示意味回到家。"
        }
      }
    ]
  },
  "grimm/the_seven_ravens": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [
            { paragraphIndex: 0 },
            { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Seven chibi brothers crowd around a stone well as a water jug splashes down, with their baby sister safe in a cradle behind them.",
          zh: "七个大头哥哥围在石井旁，水罐掉进井里，身后的小妹妹安全地躺在摇篮中。"
        },
        caption: {
          en: "Seven brothers hurry for water, but the jug slips into the well.",
          zh: "七个哥哥急着去打水，水罐却掉进了井里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 9 },
            { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [{ paragraphIndex: 1, sentenceStart: 1, sentenceEnd: 7 }]
        },
        alt: {
          en: "A regretful father watches seven magical shadows become coal-black ravens above the cottage yard.",
          zh: "后悔的父亲看着七个魔法影子在院子上空变成煤黑色乌鸦。"
        },
        caption: {
          en: "An angry wish becomes a magical accident, and the seven boys fly away as ravens.",
          zh: "一句气话变成了魔法意外，七个男孩化作乌鸦飞走了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 1, sentenceEnd: 7 }],
          zh: [
            { paragraphIndex: 2 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "The grown sister sits with her sad parents and packs a ring, bread, water pitcher, and tiny chair for her journey.",
          zh: "长大的妹妹和伤心的父母坐在一起，并把戒指、面包、水壶和小凳子收进行囊。"
        },
        caption: {
          en: "When she learns the secret, the sister sets out to find and free her brothers.",
          zh: "得知秘密后，妹妹决定出门寻找并解救哥哥们。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 1, sentenceEnd: 6 }]
        },
        alt: {
          en: "The tiny traveler walks past a bright sun, a chilly moon, and kind stars sitting on little chairs.",
          zh: "小旅人走过明亮的太阳、寒冷的月亮，以及坐在小椅子上的友善星星。"
        },
        caption: {
          en: "She reaches the world's edge, fleeing the sun and moon until the kind stars welcome her.",
          zh: "她走到世界尽头，避开太阳和月亮，终于受到友善星星的欢迎。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 4, sentenceEnd: 5 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 4 }
          ],
          zh: [
            { paragraphIndex: 3, sentenceStart: 6, sentenceEnd: 9 },
            { paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 4 }
          ]
        },
        alt: {
          en: "The morning star gives the sister a golden key charm, but at the Glass Mountain gate her cloth bundle is empty.",
          zh: "启明星给妹妹一枚金色钥匙护符，可到了玻璃山门前，布包里却空了。"
        },
        caption: {
          en: "The morning star gives her the key to Glass Mountain, but she loses the gift on the way.",
          zh: "启明星给了她打开玻璃山的钥匙，可她在路上把礼物弄丢了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 4, sentenceEnd: 9 }],
          zh: [
            { paragraphIndex: 4, sentenceStart: 4, sentenceEnd: 5 },
            { paragraphIndex: 5 }
          ]
        },
        alt: {
          en: "The sister opens the crystal door with a glowing bandage key charm while a friendly dwarf sets seven plates and glasses.",
          zh: "妹妹用发光绷带钥匙护符打开水晶门，友好的小矮人摆好七个盘子和杯子。"
        },
        caption: {
          en: "The door opens by brave magic, and the sister leaves her ring in the last glass.",
          zh: "大门因勇敢的魔法而打开，妹妹把戒指放进最后一只杯子里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [
            { paragraphIndex: 6 },
            { paragraphIndex: 7 },
            { paragraphIndex: 8 },
            { paragraphIndex: 9 },
            { paragraphIndex: 10, sentenceStart: 0, sentenceEnd: 3 }
          ]
        },
        alt: {
          en: "Seven black ravens gather around little plates and glasses as the last raven discovers the ring.",
          zh: "七只黑乌鸦围着小盘子和小杯子，最后一只乌鸦发现了戒指。"
        },
        caption: {
          en: "The ravens return, taste their meal, and the youngest finds the family ring.",
          zh: "乌鸦们回来了，尝到盘中的食物，最小的一只发现了家里的戒指。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_seven_ravens/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 7, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 10, sentenceStart: 3, sentenceEnd: 6 }]
        },
        alt: {
          en: "The sister hugs seven restored chibi brothers as black feathers sparkle away and the family cottage waits in the distance.",
          zh: "妹妹拥抱七个恢复人形的哥哥，黑羽毛化作光点散去，远处是等待他们回家的小屋。"
        },
        caption: {
          en: "The sister steps out, the ravens become brothers again, and everyone goes home joyfully.",
          zh: "妹妹走出来，乌鸦重新变回哥哥们，大家高高兴兴地回家。"
        }
      }
    ]
  },
  "grimm/little_red_cap": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 3 }]
        },
        alt: {
          en: "Little Red Cap receives her red velvet cap and a basket of treats while her mother points toward the forest path.",
          zh: "小红帽拿着点心篮，母亲在门边温柔提醒她沿着森林小路走。"
        },
        caption: {
          en: "Little Red Cap sets out with cake and wine for her grandmother, remembering her mother's warning to stay on the path.",
          zh: "小红帽带着蛋糕和葡萄酒去看外婆，也记住了妈妈叮嘱她不要离开小路。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 3, paragraphEnd: 13 }]
        },
        alt: {
          en: "A smiling wolf politely talks with Little Red Cap on a flower-filled forest path.",
          zh: "一只笑眯眯的狼在开满鲜花的林间小路上和小红帽说话。"
        },
        caption: {
          en: "The wolf greets Little Red Cap and quietly tempts her to notice the flowers and birds beside the road.",
          zh: "狼向小红帽打招呼，悄悄引她注意路边的鲜花和鸟鸣。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 13 }],
          zh: [
            { paragraphIndex: 13, paragraphEnd: 18 },
            { paragraphIndex: 18, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Little Red Cap gathers flowers while the wolf reaches grandmother's cottage in the distance.",
          zh: "小红帽在花丛里采花，远处的狼已经来到外婆的小屋前。"
        },
        caption: {
          en: "As Little Red Cap gathers more and more flowers, the wolf hurries ahead to grandmother's little house.",
          zh: "小红帽一朵接一朵地采花，狼却抢先赶到了外婆的小屋。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 13 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 6 }
          ],
          zh: [
            { paragraphIndex: 18, sentenceStart: 1 },
            { paragraphIndex: 19 },
            { paragraphIndex: 20 }
          ]
        },
        alt: {
          en: "Little Red Cap steps into grandmother's dim room and sees a bonneted wolf tucked under the quilt.",
          zh: "小红帽走进昏黄的外婆房间，看见戴着睡帽的狼藏在被子里。"
        },
        caption: {
          en: "Grandmother's room feels strange, and the figure in the bed answers in an unusually rough voice.",
          zh: "外婆的房间显得怪怪的，床上的人用一种奇怪的粗嗓音回答她。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 6 }],
          zh: [
            { paragraphIndex: 21, paragraphEnd: 29 },
            { paragraphIndex: 29, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Little Red Cap points in surprise as the disguised wolf shows huge ears, eyes, hands, and mouth in comic fairy-tale style.",
          zh: "小红帽惊讶地指着狼的大耳朵、大眼睛、大手和大嘴，画面像夸张的童话喜剧。"
        },
        caption: {
          en: "Little Red Cap asks about the big ears, eyes, hands, and mouth, and the bed scene turns into startled slapstick.",
          zh: "小红帽问起那对大耳朵、大眼睛、大手和大嘴，床边的一幕变成了惊讶的童话闹剧。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 29, sentenceStart: 1, sentenceEnd: 12 }]
        },
        alt: {
          en: "A kind huntsman finds the sleeping disguised wolf while Little Red Cap and grandmother reappear safely in golden light.",
          zh: "善良的猎人发现睡着的狼，金色光芒中小红帽和外婆平安出现。"
        },
        caption: {
          en: "The huntsman hears the snoring, chooses rescue, and Little Red Cap and grandmother come out safe.",
          zh: "猎人听见鼾声后选择救人，小红帽和外婆都平安出来了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 4, sentenceStart: 11 },
            { paragraphIndex: 5 }
          ],
          zh: [
            { paragraphIndex: 29, sentenceStart: 12 },
            { paragraphIndex: 30 }
          ]
        },
        alt: {
          en: "Little Red Cap gathers smooth stones as props while the huntsman and grandmother share a safe table-side lesson.",
          zh: "小红帽把圆石子装进篮子，猎人和外婆在桌旁讲起安全的教训。"
        },
        caption: {
          en: "Little Red Cap helps with the stones, the danger ends offscreen, and everyone remembers the lesson.",
          zh: "小红帽帮忙拿来石子，危险在画面外结束，大家也记住了这个教训。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 31, sentenceStart: 0, sentenceEnd: 7 }]
        },
        alt: {
          en: "On another visit, Little Red Cap stays on the road while a second wolf lurks politely and grandmother locks the cottage door.",
          zh: "另一次探望外婆时，小红帽留在路上，第二只狼在旁边试探，外婆把门锁好。"
        },
        caption: {
          en: "When another wolf tries the same trick, Little Red Cap stays on the road and grandmother keeps the door fastened.",
          zh: "另一只狼想故技重施，小红帽这次没有离开大路，外婆也牢牢关上了门。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 9, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 31, sentenceStart: 7, sentenceEnd: 12 }]
        },
        alt: {
          en: "The second wolf waits on the roof while Little Red Cap and grandmother pour sausage-scented water into a stone trough.",
          zh: "第二只狼趴在屋顶上，小红帽和外婆把香肠味的水倒进石槽里。"
        },
        caption: {
          en: "Grandmother thinks quickly, and together they fill the trough with water that smells delicious to the wolf.",
          zh: "外婆想出办法，和小红帽一起把带着香味的水倒进石槽。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/little_red_cap/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 17 }],
          zh: [{ paragraphIndex: 31, sentenceStart: 12 }]
        },
        alt: {
          en: "The second wolf slips into the trough in a splash while Little Red Cap and grandmother stand safely by the cottage.",
          zh: "第二只狼滑进石槽溅起水花，小红帽和外婆安全地站在小屋旁。"
        },
        caption: {
          en: "The smell leads the wolf into a silly splash, and Little Red Cap walks home safely and cheerfully.",
          zh: "香味让狼滑进石槽里溅起水花，小红帽最后平平安安、高高兴兴地回家。"
        }
      }
    ]
  },
  "grimm/the_bremen_town_musicians": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "An old grey donkey with a red scarf leaves the mill road with a lute satchel and a hopeful smile.",
          zh: "一头系着红围巾的老灰驴背着鲁特琴小包，满怀希望地离开磨坊小路。"
        },
        caption: {
          en: "The tired donkey slips away from the mill road and dreams of becoming a musician in Bremen.",
          zh: "疲惫的驴子悄悄离开磨坊小路，梦想去城里当一名音乐家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 2, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "The donkey kindly invites an exhausted tan dog with a little drum to join the road band.",
          zh: "驴子温和地邀请一只带着小鼓、疲惫的黄褐色狗加入路上的乐队。"
        },
        caption: {
          en: "The dog has escaped his troubles, so the donkey asks him to come along and make music too.",
          zh: "狗也逃出了困境，驴子便邀请他一起上路，一起做音乐。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 11, sentenceEnd: 19 }],
          zh: [{ paragraphIndex: 3 }]
        },
        alt: {
          en: "The donkey and dog meet a black-and-white cat with a green scarf sitting sadly on the road.",
          zh: "驴子和狗在路上遇见一只系着绿围巾、愁眉苦脸的黑白猫。"
        },
        caption: {
          en: "The cat is sad and afraid, but the travelers invite her to join their serenade.",
          zh: "猫又难过又害怕，旅伴们便邀请她加入这支会唱夜曲的小队。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 19 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "A golden rooster with a blue bow tie sings from a farm gate while the donkey, dog, and cat look up.",
          zh: "一只打着蓝领结的金色公鸡在农家门上高唱，驴子、狗和猫抬头望着他。"
        },
        caption: {
          en: "The rooster adds his bright voice, and all four friends set out for Bremen together.",
          zh: "公鸡也带来了嘹亮的嗓音，四个朋友一起踏上去城里的路。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "The four animal musicians rest under a twilight forest tree as the rooster points toward a distant glowing house.",
          zh: "四位动物音乐家在黄昏森林的大树下休息，公鸡指向远处发光的小屋。"
        },
        caption: {
          en: "Bremen is still far away, so the friends follow a warm light through the forest.",
          zh: "不莱梅还很远，朋友们便循着森林里的一点温暖灯光走去。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5, sentenceEnd: 18 }],
          zh: [{ paragraphIndex: 6 }]
        },
        alt: {
          en: "The donkey, dog, cat, and rooster stack into a tower by the cottage window and startle the robbers with music.",
          zh: "驴、狗、猫和公鸡在小屋窗前叠成高塔，用热闹的音乐吓跑强盗。"
        },
        caption: {
          en: "The friends make a tower, burst into a noisy concert, and the bumbling robbers run away in fright.",
          zh: "朋友们叠成高高的塔，一起开起热闹的音乐会，把笨手笨脚的强盗吓跑了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1, sentenceStart: 18 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 2 }
          ],
          zh: [{ paragraphIndex: 7 }]
        },
        alt: {
          en: "The four animal musicians enjoy a warm cottage feast and settle into their cozy sleeping places.",
          zh: "四位动物音乐家在温暖的小屋里享用晚餐，并各自找到了舒服的睡觉地方。"
        },
        caption: {
          en: "After supper, the donkey, dog, cat, and rooster put out the lights and curl up where each feels safest.",
          zh: "吃饱以后，驴、狗、猫和公鸡吹灭灯火，各自蜷在最安心的地方休息。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_bremen_town_musicians/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 2 }],
          zh: [{ paragraphIndex: 8 }]
        },
        alt: {
          en: "At midnight a bumbling robber flees through comic surprises from the cat, dog, donkey, and rooster.",
          zh: "半夜回来的笨强盗被猫、狗、驴和公鸡的滑稽惊吓吓得逃走。"
        },
        caption: {
          en: "The robber turns every animal surprise into a wild tale, and the four musicians keep the cottage as their happy home.",
          zh: "强盗把每一次动物的惊吓都讲成夸张故事，而四位音乐家从此把小屋当成快乐的家。"
        }
      }
    ]
  },
  "grimm/the_singing_bone": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A chibi king announces a reward while villagers look toward a distant wild boar silhouette by the forest.",
          zh: "大头卡通国王宣布奖赏，村民们望向森林边远处的野猪剪影。"
        },
        caption: {
          en: "The kingdom is frightened by the wild boar, and the king promises a reward to whoever frees the land.",
          zh: "王国因野猪而不安，国王宣布谁能解除这场灾难，谁就会得到奖赏。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 1, paragraphEnd: 4 }]
        },
        alt: {
          en: "The younger brother receives a glowing black magic spear from a tiny green-hooded helper while the elder brother walks another forest path.",
          zh: "弟弟从戴绿兜帽的小个子帮手那里接过发光的黑色魔法长矛，哥哥走在另一条林路上。"
        },
        caption: {
          en: "The brothers enter the forest from different sides, and the kind younger brother receives a magical helper's gift.",
          zh: "两兄弟从不同方向进森林，善良的弟弟得到了魔法帮手的礼物。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 6 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "The younger brother calmly faces a huge cartoon boar as golden magic swirls around the upright spear.",
          zh: "弟弟平静面对巨大的卡通野猪，竖立的长矛周围环绕着金色魔法光。"
        },
        caption: {
          en: "With courage and the magic spear, the younger brother wins the quest in a glowing, non-graphic storybook moment.",
          zh: "凭着勇气和魔法长矛，弟弟在不血腥的金色童话光芒中完成了使命。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 5, paragraphEnd: 7 }]
        },
        alt: {
          en: "At a warm forest inn, the jealous elder brother offers a cup while the younger brother holds a symbolic covered trophy bundle.",
          zh: "温暖的森林小屋外，嫉妒的哥哥递出杯子，弟弟抱着象征胜利的盖布包。"
        },
        caption: {
          en: "The elder brother sees the younger brother return successful and hides his jealousy behind a friendly invitation.",
          zh: "哥哥看见弟弟成功归来，便把嫉妒藏在看似亲切的邀请里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 7 }]
        },
        alt: {
          en: "An empty moonlit bridge shows only a distant burgundy silhouette and a blue scarf ribbon floating in calm water.",
          zh: "空空的月夜石桥上只有远处的酒红色身影，桥下平静水面漂着一条蓝围巾。"
        },
        caption: {
          en: "The betrayal is shown only through moonlight, a bridge, and a blue scarf clue while the false claim moves toward the castle.",
          zh: "背叛只用月光、桥和蓝围巾线索来暗示，谎言则悄悄走向王宫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, paragraphEnd: 11 }],
          zh: [{ paragraphIndex: 8, paragraphEnd: 14 }]
        },
        alt: {
          en: "A shepherd finds a glowing smooth white horn mouthpiece charm below the bridge as golden music curls into the air.",
          zh: "牧羊人在桥下发现发光的白色号角吹口护符，金色音乐光带随之升起。"
        },
        caption: {
          en: "Years later, the shepherd's horn begins to sing the hidden truth beside the bridge.",
          zh: "多年以后，牧羊人的号角在桥边唱出了被掩藏的真相。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [
            { paragraphIndex: 14 },
            { paragraphIndex: 15, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "The shepherd presents the singing horn to the astonished king while golden music reveals a bridge memory.",
          zh: "牧羊人把会唱歌的号角献给惊讶的国王，金色乐声显出桥边记忆。"
        },
        caption: {
          en: "The horn sings for the king, and the hidden truth finally comes into the light.",
          zh: "号角为国王唱起小调，隐藏的真相终于来到光明之中。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_bone/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 15, sentenceStart: 1 }]
        },
        alt: {
          en: "The king and villagers place flowers at a peaceful churchyard tomb while distant scales of justice glow.",
          zh: "国王和村民在安宁的教堂墓园献花，远处的正义天平闪着柔和光芒。"
        },
        caption: {
          en: "Justice is handled symbolically, and the younger brother is laid to rest with flowers and gentle light.",
          zh: "正义以象征方式完成，弟弟也在鲜花和柔光中得到安息。"
        }
      }
    ]
  },
  "grimm/the_devil_with_the_three_golden_hairs": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }, { paragraphIndex: 1 }, { paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A lucky baby glows in a poor cottage while the disguised king hears the prophecy from villagers.",
          zh: "幸运婴儿在贫穷小屋里发着星光，乔装的国王从村民那里听见预言。"
        },
        caption: {
          en: "The lucky child is born, and the king hears the prophecy that troubles his jealous heart.",
          zh: "幸运儿出生了，国王听见预言，心里生出不安和嫉妒。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }, { paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 1 }, { paragraphIndex: 2 }]
        },
        alt: {
          en: "A sealed cradle-box floats safely downriver to a bright mill where the miller and his wife rescue the baby.",
          zh: "封好的摇篮木箱安全漂到明亮的磨坊，磨坊主夫妇把婴儿救上岸。"
        },
        caption: {
          en: "The river carries the child safely to the mill, where a loving new family finds him.",
          zh: "河水把孩子安全送到磨坊，善良的磨坊主夫妇把他当作家人收养。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 3 }, { paragraphIndex: 4 }]
        },
        alt: {
          en: "In the mill during a storm, the king recognizes the grown luck-child and gives him a sealed blank-looking letter.",
          zh: "暴风雨中的磨坊里，国王认出了长大的幸运儿，并递给他一封看不出内容的密信。"
        },
        caption: {
          en: "The king finds the boy again and sends him away with a secret letter.",
          zh: "国王再次发现了这个少年，便让他带着一封秘密信件上路。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "Lost in a dark forest, the luck-child sleeps safely in a warm cottage while a kind old woman watches over him.",
          zh: "幸运儿在黑夜森林里迷路后，安全睡在温暖小屋里，善良的老太太守着他。"
        },
        caption: {
          en: "The boy loses his way, reaches a cottage, and rests while the old woman worries for him.",
          zh: "少年迷了路，来到一座小屋，在老太太担忧的目光中安心睡下。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7 }],
          zh: [{ paragraphIndex: 6 }]
        },
        alt: {
          en: "Bumbling robbers read the sealed letter, feel pity for the sleeping boy, and replace it with a kinder message.",
          zh: "笨拙的强盗们读了密信，同情熟睡的少年，于是换成了一封更温柔的信。"
        },
        caption: {
          en: "The robbers discover the cruel plan, tear it away, and write a new fate for the luck-child.",
          zh: "强盗们发现了残忍的计划，把它撕掉，为幸运儿改写了命运。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8 }, { paragraphIndex: 9 }, { paragraphIndex: 10 }],
          zh: [{ paragraphIndex: 7 }]
        },
        alt: {
          en: "In a bright palace wedding hall, the luck-child stands with the princess while the angry king points toward three golden hairs.",
          zh: "明亮的王宫婚礼厅里，幸运儿和公主站在一起，愤怒的国王指向三根金发的任务。"
        },
        caption: {
          en: "The wedding happens, the prophecy comes true, and the king sends the youth on one more impossible journey.",
          zh: "婚礼举行了，预言成真了，国王又把少年派去完成一个看似不可能的任务。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11 }],
          zh: [{ paragraphIndex: 8 }, { paragraphIndex: 9 }]
        },
        alt: {
          en: "The luck-child promises answers to the dry fountain town, the bare apple tree town, and the weary ferryman by the river.",
          zh: "幸运儿向枯泉城、光秃苹果树城和河边疲惫的渡夫许诺，会带回答案回来。"
        },
        caption: {
          en: "On his way, the luck-child gathers three questions: the fountain, the tree, and the ferryman.",
          zh: "路上，幸运儿收下了三个问题：喷泉、苹果树和渡夫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 12 }],
          zh: [{ paragraphIndex: 10 }]
        },
        alt: {
          en: "The devil's kind grandmother hides the luck-child as a tiny ant inside her purple cloak at a cozy underworld doorway.",
          zh: "魔王善良的祖母在温暖的地下门厅里，把幸运儿变成小蚂蚁藏进紫披肩。"
        },
        caption: {
          en: "At the underworld door, the devil's grandmother kindly hides him and agrees to learn the answers.",
          zh: "在地下世界门口，魔王祖母好心藏起他，并答应帮他打听答案。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 13 }, { paragraphIndex: 14 }],
          zh: [{ paragraphIndex: 11 }]
        },
        alt: {
          en: "The sleepy cartoon devil rests on his grandmother's lap as she plucks the first golden hair and learns the dry fountain secret.",
          zh: "困倦的卡通魔王枕在祖母膝上，祖母拔下第一根金发，问出了枯泉的秘密。"
        },
        caption: {
          en: "The first golden hair brings the answer to the dry fountain.",
          zh: "第一根金发带来了枯泉的答案。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 15 }, { paragraphIndex: 16 }],
          zh: [{ paragraphIndex: 12 }]
        },
        alt: {
          en: "The grandmother plucks the second golden hair while a bare golden-apple tree clue glows beside the sleepy devil.",
          zh: "祖母拔下第二根金发，光秃的金苹果树线索在困倦魔王身旁发光。"
        },
        caption: {
          en: "The second golden hair reveals what is troubling the golden-apple tree.",
          zh: "第二根金发揭开了金苹果树不再结果的原因。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-11.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 17 },
            { paragraphIndex: 18, sentenceStart: 0, sentenceEnd: 5 }
          ],
          zh: [{ paragraphIndex: 13 }, { paragraphIndex: 14 }]
        },
        alt: {
          en: "Morning light returns the ant to the luck-child as the grandmother hands him three shining golden hairs.",
          zh: "晨光中，小蚂蚁变回幸运儿，祖母把三根闪亮金发交给他。"
        },
        caption: {
          en: "The third golden hair gives the ferryman's answer, and the grandmother sends the youth home safely.",
          zh: "第三根金发带来渡夫的答案，祖母也平安送少年回程。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-12.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 18, sentenceStart: 5 },
            { paragraphIndex: 19 }
          ],
          zh: [{ paragraphIndex: 15 }]
        },
        alt: {
          en: "The luck-child returns with answers for the ferryman, the golden-apple tree, and the dry fountain while grateful townsfolk offer gold-laden donkeys.",
          zh: "幸运儿带回答案，帮助渡夫、金苹果树和枯泉，感激的人们送来驮金子的驴。"
        },
        caption: {
          en: "On the way back, every answer helps someone, and gratitude follows him home.",
          zh: "回程路上，每一个答案都帮到了别人，感谢也一路跟随他回家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devil_with_the_three_golden_hairs/scene-13.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 20 }, { paragraphIndex: 21 }],
          zh: [{ paragraphIndex: 16 }, { paragraphIndex: 17 }, { paragraphIndex: 18 }]
        },
        alt: {
          en: "The luck-child returns to the princess with three golden hairs and treasure while the greedy king is led toward the ferry.",
          zh: "幸运儿带着三根金发和财宝回到公主身边，贪心的国王则被引向渡船。"
        },
        caption: {
          en: "The youth keeps his happy home, while the greedy king rows into a comic lesson of his own making.",
          zh: "少年守住了幸福的家，贪心的国王则划进了自己造成的滑稽教训。"
        }
      }
    ]
  },
  "grimm/the_louse_and_the_flea": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A cute louse and flea brew sparkling bubbles in an eggshell kitchen while a friendly little door looks in.",
          zh: "可爱的虱子和跳蚤在蛋壳厨房里酿泡泡，小房门探头关心地看着。"
        },
        caption: {
          en: "The tiny housemates begin the chain when the louse is startled by the hot eggshell brew.",
          zh: "小室友们在蛋壳锅边出了小意外，连锁反应就这样开始了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, paragraphEnd: 4 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "A worried wooden room-door creaks while a little broom with a face begins sweeping the cozy cottage floor.",
          zh: "担心的小木门吱呀作响，带脸的小扫把开始在温暖小屋里扫地。"
        },
        caption: {
          en: "The door creaks, the broom listens, and the little household joins the worry.",
          zh: "小门吱呀，小扫把听见了，于是小屋里的物件都加入了担忧。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, paragraphEnd: 8 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "The broom sweeps wildly while a tiny wooden cart rolls in with a startled face.",
          zh: "小扫把卖力地扫着地，一辆惊讶的小木拖车滚进了屋里。"
        },
        caption: {
          en: "The broom's frantic sweeping brings the little cart into the growing chain.",
          zh: "小扫把越扫越急，小拖车也被卷进越来越长的连锁反应里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, paragraphEnd: 13 }],
          zh: [{ paragraphIndex: 3 }]
        },
        alt: {
          en: "A toy-like cart runs past a friendly ash heap that flares with small contained cartoon flames.",
          zh: "玩具般的小拖车跑过灰堆，友好的灰堆冒出小小的卡通火苗。"
        },
        caption: {
          en: "The cart runs, and the ash heap flares up like a stage prop instead of a danger.",
          zh: "小拖车跑起来，灰堆也像舞台道具一样冒出安全的小火苗。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 13, paragraphEnd: 19 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "A friendly little tree shakes happily beside the ash heap, dropping leaves like confetti.",
          zh: "友好的小树在灰堆旁摇晃，叶子像彩纸一样纷纷落下。"
        },
        caption: {
          en: "The ash heap's fuss reaches the tree, and the tree shakes its leaves into a comic shower.",
          zh: "灰堆的动静传到小树那里，小树把叶子摇成一场滑稽的叶雨。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 19, paragraphEnd: 26 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "A chibi girl with a blue water pitcher watches the little tree shake leaves across the sunny garden.",
          zh: "拿着蓝色水罐的小姑娘在阳光花园里看见小树摇落满地叶子。"
        },
        caption: {
          en: "The girl with the water pitcher sees the shaking tree and becomes part of the tiny commotion.",
          zh: "拿水罐的小姑娘看见小树摇晃，也加入了这场小小的热闹。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 26, paragraphEnd: 34 }],
          zh: [{ paragraphIndex: 6 }]
        },
        alt: {
          en: "The broken blue pitcher rests in rounded pieces as a friendly spring sends a low ribbon of water across the path.",
          zh: "蓝色水罐碎成圆钝的小片，友好的泉眼让一条低低的水带流过小路。"
        },
        caption: {
          en: "The water pitcher breaks safely, and the spring begins to flow like a magical blue ribbon.",
          zh: "水罐安全地碎开，泉水像蓝色魔法绸带一样流了出来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_louse_and_the_flea/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 34 }],
          zh: [{ paragraphIndex: 7 }]
        },
        alt: {
          en: "The spring's blue ribbons carry the girl, tree, ash heap, cart, broom, door, flea, and louse as safe toy-like figures.",
          zh: "泉水的蓝色绸带托起小姑娘、小树、灰堆、拖车、扫把、门、跳蚤和虱子，像玩具漂在水上。"
        },
        caption: {
          en: "The flood is drawn as a soft storybook caution, with everyone carried away symbolically in bubbles and leaf boats.",
          zh: "水流被画成温柔的寓言提醒，大家都像坐在气泡和叶船里被象征性带走。"
        }
      }
    ]
  },
  "grimm/the_girl_without_hands": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 3 }]
        },
        alt: {
          en: "A worried miller signs a blank bargain with a tiny shadowy stranger beside the apple tree behind his mill.",
          zh: "忧心的磨房主在磨坊后的苹果树旁，和小小的黑影陌生人签下空白契约。"
        },
        caption: {
          en: "The miller thinks he is promising only the apple tree, but the strange bargain is far more dangerous.",
          zh: "磨房主以为自己答应交出的只是苹果树，却不知道这个奇怪约定危险得多。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 3, paragraphEnd: 5 }]
        },
        alt: {
          en: "The miller's wife gasps at treasure-filled chests while their daughter sweeps peacefully outside the cottage door.",
          zh: "磨房主的妻子望着装满财宝的箱子惊呼，女儿却还在门外安静扫院子。"
        },
        caption: {
          en: "Sudden wealth fills the house, and the miller's wife understands who was really standing behind the mill.",
          zh: "突如其来的财富装满屋子，妻子却明白真正站在磨坊后面的不是苹果树。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "The brave girl stands inside a glowing chalk circle while a small angry imp cannot cross it.",
          zh: "勇敢的姑娘站在发光的粉笔圆圈里，小小的恼怒恶魔无法靠近。"
        },
        caption: {
          en: "The clean chalk circle protects the girl, and the angry visitor cannot come near her.",
          zh: "洁净的粉笔圆圈保护着姑娘，愤怒的来客怎么也无法靠近。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 6, paragraphEnd: 8 }]
        },
        alt: {
          en: "The girl kneels with her sleeves wrapped in white ribbons as pearl-like tears break the dark blank contract.",
          zh: "姑娘长袖被洁白缎带轻轻束起，珍珠般的泪光让黑色空白契约碎裂。"
        },
        caption: {
          en: "Her tears keep her spirit clean, and the cruel bargain loses all power over her.",
          zh: "泪水守住了她的纯净，残酷的契约也因此失去了力量。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 12 }],
          zh: [{ paragraphIndex: 8, paragraphEnd: 10 }]
        },
        alt: {
          en: "At moonlit royal garden walls, an angel dries the moat so the hungry girl can reach one pear.",
          zh: "月光下的皇家花园外，天使让水沟干涸，好让饥饿的姑娘够到一只梨。"
        },
        caption: {
          en: "After leaving home, the girl reaches the royal garden and receives help just when hunger overwhelms her.",
          zh: "离家之后，姑娘来到皇家花园，在饥饿难忍时得到了天使的帮助。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 12 }],
          zh: [{ paragraphIndex: 10, paragraphEnd: 13 }]
        },
        alt: {
          en: "The young king and gardener find one pear missing and decide to watch the garden at night.",
          zh: "年轻国王和园丁发现少了一只梨，决定夜里守在花园里查明真相。"
        },
        caption: {
          en: "The missing pear puzzles the king, so he promises to keep watch in the garden himself.",
          zh: "少掉的一只梨让国王疑惑，于是他决定亲自守夜。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 13 }]
        },
        alt: {
          en: "At midnight beneath the pear tree, the king offers the forsaken girl shining silver mitten-like hands.",
          zh: "午夜的梨树下，国王把闪闪发亮的银色手套式双手送给被遗弃的姑娘。"
        },
        caption: {
          en: "The king sees a human being in need, brings her to the palace, and gives her silver hands.",
          zh: "国王看见的是需要帮助的人，于是带她回宫，并送给她一双银手。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 14, paragraphEnd: 16 }]
        },
        alt: {
          en: "The queen holds her baby while a sleepy messenger by a brook has his blank sealed letters switched by a tiny imp.",
          zh: "王后抱着婴儿，小溪边熟睡的信使被小恶魔调换了空白封蜡信。"
        },
        caption: {
          en: "While the king is away, joyful news is twisted by false letters beside the brook.",
          zh: "国王远行时，喜讯在小溪边被假信扭曲了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 16 }]
        },
        alt: {
          en: "The old queen mother embraces the young queen and child by a moonlit palace door beside a closed proof box.",
          zh: "老王后在月光照进的宫门旁拥抱年轻王后和孩子，远处放着封好的证物盒。"
        },
        caption: {
          en: "The old queen mother refuses the cruel false command and sends the mother and child away to safety.",
          zh: "老王后拒绝执行残酷的假命令，把母子送向安全的远方。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 17 }]
        },
        alt: {
          en: "In a friendly forest cottage, an angel watches over the queen, her child, and the miracle of restored hands.",
          zh: "友善的森林小屋里，天使守护着王后、孩子和双手复原的奇迹。"
        },
        caption: {
          en: "The forest house gives them shelter for seven years, and grace restores what had been taken.",
          zh: "森林小屋庇护了他们七年，恩典也让失去的重新生长。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6 }],
          zh: [{ paragraphIndex: 18, paragraphEnd: 20 }]
        },
        alt: {
          en: "The king returns to the palace as the old queen mother shows blank forged letters and a closed proof box.",
          zh: "国王回到王宫，老王后拿出被调包的空白信件和关着的证物盒。"
        },
        caption: {
          en: "The king learns the letters were forged and vows to search until he finds his wife and child.",
          zh: "国王得知信件被伪造，发誓要一直寻找妻子和孩子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7 }],
          zh: [{ paragraphIndex: 20, paragraphEnd: 22 }]
        },
        alt: {
          en: "After seven years of searching, the exhausted king reaches the forest cottage and sleeps under a handkerchief.",
          zh: "寻找七年后，疲惫的国王来到森林小屋，脸上盖着手帕睡着了。"
        },
        caption: {
          en: "At the end of his long search, the king reaches the very house where hope has been waiting.",
          zh: "漫长寻找的尽头，国王终于来到希望一直等待着他的小屋。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-13.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 22 }]
        },
        alt: {
          en: "The queen and her son approach the sleeping king as the fallen handkerchief begins to reveal their bond.",
          zh: "王后和儿子走向熟睡的国王，落下的手帕一点点揭开他们之间的亲情。"
        },
        caption: {
          en: "The handkerchief falls, the child asks his question, and the hidden family begins to recognize itself.",
          zh: "手帕落下，孩子提出疑问，失散的一家人终于开始相认。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_girl_without_hands/scene-14.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, sentenceStart: 10 }],
          zh: [{ paragraphIndex: 23, paragraphEnd: 25 }]
        },
        alt: {
          en: "The angel shows the silver hands on a cushion as the reunited royal family celebrates at the palace.",
          zh: "天使把银手放在软垫上展示，团圆的王室一家在宫殿前欢庆。"
        },
        caption: {
          en: "The silver hands prove the miracle, and the family returns home to joy, welcome, and a renewed wedding.",
          zh: "银手证明了奇迹，一家人带着喜悦与欢迎回到王宫，再次举行婚礼。"
        }
      }
    ]
  },
  "grimm/clever_hans": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/clever_hans/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 2 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "Hans proudly follows a hay cart after sticking Grethel's tiny needle into the straw while his mother reacts.",
          zh: "汉斯把格蕾特给的小针插进干草车里，得意地跟着车走，母亲在一旁惊讶。"
        },
        caption: {
          en: "Hans begins by losing the needle in the hay cart, then promises to remember the next lesson.",
          zh: "汉斯先把针弄进了干草车里，又保证下次一定记住母亲的提醒。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_hans/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, paragraphEnd: 5 }],
          zh: [{ paragraphIndex: 2, paragraphEnd: 6 }]
        },
        alt: {
          en: "Hans shows a safe knife in his sleeve and a happy tiny goat peeking from an oversized coat pocket.",
          zh: "汉斯展示袖子里的安全小刀，外套大口袋里还探出一只开心的小山羊。"
        },
        caption: {
          en: "He follows yesterday's advice too literally, first with the knife and then with the goat.",
          zh: "他把昨天的建议照搬得太认真，于是小刀和山羊都被放错了地方。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_hans/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, paragraphEnd: 9 }],
          zh: [{ paragraphIndex: 6, paragraphEnd: 10 }]
        },
        alt: {
          en: "Friendly dogs nibble bacon from a rope while Hans balances a cute calf on his head in comic confusion.",
          zh: "友好的小狗啃着绳子拖来的肉，汉斯又把可爱的小牛犊顶在头上闹出笑话。"
        },
        caption: {
          en: "Bacon belongs nowhere near a dragging rope, and a calf belongs nowhere near Hans's head.",
          zh: "肉不该被绳子拖着走，小牛犊也不该被汉斯顶在头上。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_hans/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9, paragraphEnd: 12 }],
          zh: [{ paragraphIndex: 10, paragraphEnd: 12 }]
        },
        alt: {
          en: "Grethel stands safely beside a hay rack with a loose red ribbon while Hans proudly explains his mistake to his mother.",
          zh: "格蕾特被一根松松的红丝带绕在草架旁，汉斯还得意地向母亲解释。"
        },
        caption: {
          en: "When Grethel comes with him, Hans mistakes human kindness for farmyard instructions.",
          zh: "格蕾特跟他一起走时，汉斯又把待人的善意误听成了牲口棚里的办法。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_hans/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 12 }],
          zh: [{ paragraphIndex: 12 }]
        },
        alt: {
          en: "Hans holds a basket of flat paper eye charms while safe calves and sheep watch Grethel storm away.",
          zh: "汉斯抱着一篮纸片眼睛贴纸，安全的小牛和绵羊看着格蕾特生气地跑开。"
        },
        caption: {
          en: "His final misunderstanding turns 'friendly eyes' into silly paper charms, and Grethel has had enough.",
          zh: "最后一次误会把“友好的眼光”变成了纸片贴纸，格蕾特终于忍无可忍。"
        }
      }
    ]
  },
  "grimm/the_three_languages": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_three_languages/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 0 }, { paragraphIndex: 1 }]
        },
        alt: {
          en: "The young count listens to dogs, birds, and frogs while three teachers watch and his father grows frustrated.",
          zh: "年轻伯爵倾听狗、鸟和青蛙的声音，三位老师在旁观看，父亲越来越恼火。"
        },
        caption: {
          en: "The young count learns three unusual languages, but his father mistakes those gifts for useless lessons.",
          zh: "年轻伯爵学会了三种奇特语言，父亲却把这些天赋误看成无用功。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_languages/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 17 },
            { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }
          ],
          zh: [{ paragraphIndex: 2 }, { paragraphIndex: 3 }]
        },
        alt: {
          en: "Kind servants spare the young count in a forest clearing and point him toward a fortress tower.",
          zh: "善良的仆人在森林空地放走年轻伯爵，并指向远处的城堡塔楼。"
        },
        caption: {
          en: "Mercy sends him onward, and the road leads to a tower that everyone else fears.",
          zh: "怜悯让他继续前行，而道路把他带到人人畏惧的塔楼前。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_languages/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "Friendly tower dogs gather around the young count as a golden treasure chest glows beneath the stones.",
          zh: "塔楼里的狗友好地围着年轻伯爵，石头下的金色宝箱发出光芒。"
        },
        caption: {
          en: "Because he understands the dogs, he frees the tower from its trouble and brings the treasure into the light.",
          zh: "因为能听懂狗语，他解开塔楼的困扰，把宝藏带到光亮中。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_languages/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "On the road to Rome, frogs croak beside a marsh and two white doves settle on the young count's shoulders.",
          zh: "去罗马的路上，青蛙在沼泽边鸣叫，两只白鸽落在年轻伯爵肩头。"
        },
        caption: {
          en: "The frogs' strange words come true when the white doves choose him in Rome.",
          zh: "青蛙奇异的话语在罗马应验，两只白鸽选择了他。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_languages/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 8 }],
          zh: [{ paragraphIndex: 6 }]
        },
        alt: {
          en: "The young count stands before a blank open book while two white doves gently teach him every word.",
          zh: "年轻伯爵站在空白书页前，两只白鸽温柔地教他说出每一句话。"
        },
        caption: {
          en: "When he does not know what to say, the doves stay on his shoulders and guide him word by word.",
          zh: "当他不知道该说什么时，白鸽停在肩上，一句一句地指引他。"
        }
      }
    ]
  },
  "grimm/clever_else": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/clever_else/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 13 }]
        },
        alt: {
          en: "Clever Else takes a jug toward the cellar stairs while Hans and her parents watch from the dinner table.",
          zh: "聪明的爱尔莎拿着酒壶走向地窖楼梯，汉斯和父母在饭桌旁看着她。"
        },
        caption: {
          en: "Hans hears everyone praise Else's cleverness, and her first careful errand is to fetch beer from the cellar.",
          zh: "汉斯听大家夸赞爱尔莎聪明，而她第一个小心任务就是去地窖取啤酒。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_else/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 8, sentenceEnd: 20 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 13, sentenceEnd: 22 }]
        },
        alt: {
          en: "Else cries beside the beer cask after imagining a future child safely under a glowing umbrella below the hanging pickaxe.",
          zh: "爱尔莎在酒桶旁哭泣，想象中的孩子在挂着的丁字锄下被发光小伞安全保护。"
        },
        caption: {
          en: "One hanging pickaxe becomes a whole imagined disaster, and Else's tears begin the cellar commotion.",
          zh: "一把挂着的丁字锄变成了整场想象灾难，爱尔莎的眼泪也引发了地窖骚动。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_else/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 20 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 22 }]
        },
        alt: {
          en: "The maid, boy, parents, Hans, and Else crowd around the cellar cask, crying oversized cartoon tears.",
          zh: "女仆、男仆、父母、汉斯和爱尔莎围在地窖酒桶旁，哭出夸张的卡通眼泪。"
        },
        caption: {
          en: "Everyone who comes to help joins the crying, and Hans decides that such cleverness belongs in his house.",
          zh: "每个下来帮忙的人都加入哭泣，汉斯也认定这样聪明的人适合做他的妻子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_else/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 11 }]
        },
        alt: {
          en: "Else lounges happily in the wheat with a stew bowl beside her while the uncut corn waves around the field.",
          zh: "爱尔莎端着粥碗快乐地躺在麦田里，周围的麦子一点也没有割。"
        },
        caption: {
          en: "Sent to cut corn, Else first eats her stew, then chooses sleep before work.",
          zh: "被派去割麦时，爱尔莎先吃饱了粥，又选择先睡上一觉。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_else/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 11, sentenceEnd: 14 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 11, sentenceEnd: 14 }]
        },
        alt: {
          en: "Hans gently covers sleeping Else with a loose bird-net full of little bells in the wheat field.",
          zh: "汉斯在麦田里把系着小铃铛的松松鸟网轻轻盖到熟睡的爱尔莎身上。"
        },
        caption: {
          en: "Hans finds no corn cut at all, so he leaves Else a jingling reminder while she sleeps.",
          zh: "汉斯发现麦子一点没割，便在爱尔莎睡着时留下了会叮当作响的提醒。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_else/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 14, sentenceEnd: 18 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 14, sentenceEnd: 19 }]
        },
        alt: {
          en: "Else wakes at dusk wrapped in the loose bell net and looks around in startled identity confusion.",
          zh: "黄昏中，爱尔莎披着松松的铃铛网醒来，惊讶地怀疑自己到底是谁。"
        },
        caption: {
          en: "The little bells jingle with every step, and Else begins to wonder whether she is still herself.",
          zh: "小铃铛随着每一步叮当作响，爱尔莎开始怀疑自己还是不是自己。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_else/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 18 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 19 }]
        },
        alt: {
          en: "Hans answers from a warm cottage window while Else walks away down the moonlit village road in the bell net.",
          zh: "汉斯从温暖的窗户里回答，爱尔莎披着铃铛网走向月光下的村外小路。"
        },
        caption: {
          en: "When Hans says Else is already inside, she believes she must be someone else and wanders beyond the village.",
          zh: "汉斯说爱尔莎已经在屋里，她便以为自己不是自己，沿着村外小路走远了。"
        }
      }
    ]
  },
  "grimm/the_tailor_in_heaven": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_tailor_in_heaven/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 16 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 15 }]
        },
        alt: {
          en: "Saint Peter opens the cloud gate just enough for a tired little tailor to slip inside.",
          zh: "圣彼得把云端大门打开一条缝，让疲惫的小裁缝溜进天堂。"
        },
        caption: {
          en: "The tailor begs at the heavenly gate, and Peter lets pity open the door just a crack.",
          zh: "裁缝在天堂门口恳求，彼得终于因为怜悯把门开了一条小缝。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_tailor_in_heaven/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 16, sentenceEnd: 21 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 15, sentenceEnd: 21 }]
        },
        alt: {
          en: "The curious tailor climbs onto the golden chair in heaven and stares down at the earth below.",
          zh: "好奇的裁缝爬上天堂里的金椅，睁大眼睛望向地上。"
        },
        caption: {
          en: "Quiet sitting does not last long; curiosity pulls the tailor toward the golden chair.",
          zh: "安静坐着并没有持续多久，好奇心把裁缝带到了金椅旁。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_tailor_in_heaven/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 21 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 21 }]
        },
        alt: {
          en: "The tailor angrily tosses the golden footstool downward like a harmless sparkling falling star.",
          zh: "裁缝气呼呼地把金脚凳往下扔，脚凳像无害的流星一样闪闪发光。"
        },
        caption: {
          en: "Seeing wrongdoing below, the tailor judges too quickly and throws down the footstool.",
          zh: "看见地上的过错，裁缝急着评判，竟把脚凳扔了下去。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_tailor_in_heaven/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 1 }, { paragraphIndex: 2 }]
        },
        alt: {
          en: "The heavenly ruler notices the missing footstool while Saint Peter and the sheepish tailor stand nearby.",
          zh: "天堂的主人发现脚凳不见了，圣彼得和心虚的裁缝站在旁边。"
        },
        caption: {
          en: "When the missing footstool is discovered, the tailor has to explain his angry deed.",
          zh: "脚凳不见的事情被发现后，裁缝只好解释自己一时气愤做了什么。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_tailor_in_heaven/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 6 }, { paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 3 }, { paragraphIndex: 4 }]
        },
        alt: {
          en: "Saint Peter gently escorts the tailor through the cloud gate toward a cheerful waiting place of friendly soldiers.",
          zh: "圣彼得温和地送裁缝走出云端大门，远处是友好士兵们欢聚的等候处。"
        },
        caption: {
          en: "The tailor learns that judgment is not his work, then limps away toward another merry place.",
          zh: "裁缝明白审判并不是自己的事，于是拄着拐杖走向另一个热闹地方。"
        }
      }
    ]
  },
  "grimm/the_table_the_ass_and_the_stick": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 8 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 12 }]
        },
        alt: {
          en: "The eldest son feeds the family goat in a sunny garden while the tailor waits by the cottage.",
          zh: "大儿子在阳光下的花园里细心喂山羊，老裁缝站在小屋旁等着。"
        },
        caption: {
          en: "The eldest son does his work carefully, but the tricky goat's complaint sends him away from home.",
          zh: "大儿子明明把山羊喂得很好，可淘气山羊的谎话还是让他离开了家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, paragraphEnd: 17 }],
          zh: [{ paragraphIndex: 12, paragraphEnd: 24 }]
        },
        alt: {
          en: "The second son kneels beside the goat among herbs while the tailor watches with a stern face.",
          zh: "二儿子跪在香草地旁喂山羊，老裁缝严肃地在一旁看着。"
        },
        caption: {
          en: "The same false words fall on the second son, and the tailor repeats his angry mistake.",
          zh: "同样的谎话又落到二儿子身上，裁缝也第二次犯下生气的错误。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 17, paragraphEnd: 25 }],
          zh: [{ paragraphIndex: 24, paragraphEnd: 36 }]
        },
        alt: {
          en: "The third son walks away with his bundle as the goat stands near leafy bushes and the tailor scolds.",
          zh: "三儿子背着包袱离开，山羊站在绿叶旁，裁缝还在责备。"
        },
        caption: {
          en: "Even the youngest son is blamed, and the house grows quiet after all three boys are gone.",
          zh: "连最小的儿子也被冤枉，三个孩子走后，家里一下子安静下来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 25, paragraphEnd: 33 }],
          zh: [{ paragraphIndex: 36, paragraphEnd: 48 }]
        },
        alt: {
          en: "The tailor discovers the goat's lie and gives the goat a silly smooth haircut beside a basin of foam.",
          zh: "裁缝发现了山羊的谎话，拿着泡沫盆给山羊剃出滑稽的光脑袋。"
        },
        caption: {
          en: "When the tailor feeds the goat himself, the truth appears at last, along with a very comic haircut.",
          zh: "裁缝亲自喂过山羊后，真相终于出现了，也出现了一个非常滑稽的新发型。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 33, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [{ paragraphIndex: 48 }]
        },
        alt: {
          en: "The eldest son travels with a tiny magic table that spreads a cheerful meal in a meadow.",
          zh: "大儿子带着一张小小的魔法桌旅行，桌上在草地中摆满了开心的饭菜。"
        },
        caption: {
          en: "After learning joinery, the eldest son receives a wishing table that can set itself for dinner.",
          zh: "大儿子学成木匠手艺后，得到一张会自己摆出饭菜的神奇桌子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 33, sentenceStart: 7, sentenceEnd: 16 }],
          zh: [{ paragraphIndex: 49, paragraphEnd: 52 }]
        },
        alt: {
          en: "Inn guests cheer around the wishing table while the innkeeper quietly prepares a look-alike table in the shadows.",
          zh: "客栈里的客人围着魔法桌欢呼，店主却在暗处准备一张相似的普通桌。"
        },
        caption: {
          en: "The table delights the inn, but the innkeeper's greedy eyes have already noticed the treasure.",
          zh: "魔法桌让整间客栈都开心起来，可贪心店主的眼睛已经盯上了宝贝。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 33, sentenceStart: 16 }],
          zh: [{ paragraphIndex: 52, paragraphEnd: 54 }]
        },
        alt: {
          en: "The eldest son stands before an empty table while confused relatives wait for the promised feast.",
          zh: "大儿子站在空桌前，困惑的亲友们等着他承诺的宴席。"
        },
        caption: {
          en: "Back at home, the ordinary table stays ordinary, and everyone sees that something has gone wrong.",
          zh: "回到家后，普通桌仍然只是普通桌，大家都看出事情不对劲了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 34, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 54 }]
        },
        alt: {
          en: "The second son and the miller smile as a friendly donkey makes golden coins sparkle onto a cloth.",
          zh: "二儿子和磨坊主开心地看着友善的驴子把金币闪闪地撒到布上。"
        },
        caption: {
          en: "The second son learns milling and earns a gold-ass whose wonder is clean, bright, and surprising.",
          zh: "二儿子学会磨坊手艺，得到一头会带来闪亮金币的神奇金驴。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 34, sentenceStart: 10, sentenceEnd: 23 }],
          zh: [{ paragraphIndex: 55, paragraphEnd: 60 }, { paragraphIndex: 60, sentenceStart: 0, sentenceEnd: 3 }]
        },
        alt: {
          en: "The innkeeper peeks from a doorway at the gold-ass and an ordinary donkey waiting in the moonlit stable.",
          zh: "店主从门缝里偷看金驴，月光下的马厩里还等着一头普通驴。"
        },
        caption: {
          en: "The same innkeeper spies on the second treasure and again plans a quiet swap.",
          zh: "同一个店主又盯上了第二件宝贝，再次悄悄打起了调包的主意。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 34, sentenceStart: 23 }],
          zh: [{ paragraphIndex: 60, sentenceStart: 3 }, { paragraphIndex: 61 }]
        },
        alt: {
          en: "The second son presents an ordinary donkey to his family while a white cloth stays completely empty.",
          zh: "二儿子把普通驴牵到家人面前，可地上的白布什么也没有出现。"
        },
        caption: {
          en: "The second son also returns with the wrong treasure, and the empty cloth tells the sad truth.",
          zh: "二儿子也带回了错误的宝贝，空空的布把遗憾的真相说了出来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 35, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 62, paragraphEnd: 65 }]
        },
        alt: {
          en: "The youngest son receives a sack from a cheerful turner, with a wooden cudgel peeking out like a puppet.",
          zh: "小儿子从开心的车工师傅手中接过袋子，木棍像小木偶一样从袋口探出来。"
        },
        caption: {
          en: "The youngest son learns turning and is given a strange sack with a loyal wooden helper inside.",
          zh: "小儿子学会车工手艺，得到一个奇怪的袋子，里面藏着忠实的木头帮手。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 35, sentenceStart: 9 }],
          zh: [{ paragraphIndex: 65, paragraphEnd: 67 }]
        },
        alt: {
          en: "At the inn, the cudgel pops from the sack while the startled innkeeper returns the table and donkey.",
          zh: "在客栈里，木棍从袋子里跳出来，吓了一跳的店主把桌子和驴子还回来。"
        },
        caption: {
          en: "This time the innkeeper's trick is caught, and the stolen treasures come back with comic justice.",
          zh: "这一次，店主的花招被抓住了，被偷走的宝贝也在滑稽的公道里回来了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-13.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 36, sentenceStart: 0, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 67, paragraphEnd: 69 }]
        },
        alt: {
          en: "The youngest son returns to the tailor's house with the table, donkey, and sack while his family gathers around.",
          zh: "小儿子带着桌子、驴子和袋子回到裁缝家，家人们围在他身边。"
        },
        caption: {
          en: "The youngest son comes home with all three treasures and tells his father how the sack helped.",
          zh: "小儿子带着三件宝贝回家，把袋子怎样帮忙的故事讲给父亲听。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-14.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 36, sentenceStart: 17 }],
          zh: [{ paragraphIndex: 69 }]
        },
        alt: {
          en: "The tailor's family celebrates as the wishing table fills with food and the gold-ass scatters coins beside it.",
          zh: "裁缝一家欢庆团圆，魔法桌摆满饭菜，金驴在旁边撒下金币。"
        },
        caption: {
          en: "The table and gold-ass finally work at home, so the old tailor can rest from his sewing board.",
          zh: "魔法桌和金驴终于在家里显出本领，老裁缝也能从针线活里安心休息了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-15.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 37, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [{ paragraphIndex: 70, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "The shaven goat hides in a foxhole while a fox and bear mistake its glowing eyes for a fierce creature.",
          zh: "剃光头的山羊躲在狐狸洞里，狐狸和熊把它发亮的眼睛误当成可怕怪物。"
        },
        caption: {
          en: "Away from the tailor's house, the shaven goat gives the forest animals a very silly fright.",
          zh: "离开裁缝家后，光头山羊把森林里的动物们吓出了一场滑稽误会。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_table_the_ass_and_the_stick/scene-16.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 37, sentenceStart: 7 }],
          zh: [{ paragraphIndex: 70, sentenceStart: 8 }]
        },
        alt: {
          en: "A tiny bee startles the goat out of the foxhole while the fox and bear watch in amazed relief.",
          zh: "一只小蜜蜂把山羊从狐狸洞里惊出来，狐狸和熊惊讶又松了一口气。"
        },
        caption: {
          en: "A tiny bee solves the mystery, the goat dashes away, and the foxhole becomes peaceful again.",
          zh: "小蜜蜂解开了谜团，山羊飞快跑开，狐狸洞又恢复了平静。"
        }
      }
    ]
  },
  "grimm/tom_thumb": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 3 }]
        },
        alt: {
          en: "Tom Thumb's parents smile beside the hearth and spinning wheel while their tiny beloved child rests on a soft cloth.",
          zh: "大拇指汤姆的父母坐在炉火和纺车旁微笑，心爱的小小孩童安稳地躺在软布上。"
        },
        caption: {
          en: "A quiet house becomes joyful when the parents' wish for a tiny child comes true.",
          zh: "原本安静的小屋，因为父母盼来的小小孩子而变得温暖又热闹。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 16 }],
          zh: [{ paragraphIndex: 3, paragraphEnd: 6 }]
        },
        alt: {
          en: "Tiny Tom Thumb sits in a gentle horse's ear and points down the forest road while the wagon waits behind.",
          zh: "小小的汤姆坐在温顺马儿的耳朵里，指向通往树林的路，马车在后面等着。"
        },
        caption: {
          en: "Tom may be small, but he is clever enough to guide the wagon to his father.",
          zh: "汤姆虽然很小，却聪明地坐在马耳朵里，把马车稳稳赶向爸爸。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 16, sentenceEnd: 27 }],
          zh: [{ paragraphIndex: 6, paragraphEnd: 9 }]
        },
        alt: {
          en: "Two astonished travelers stare as Tom Thumb winks from his father's shoulder in the sunny forest clearing.",
          zh: "两个惊讶的旅人望着森林空地里站在父亲肩上的汤姆，汤姆自信地眨着眼。"
        },
        caption: {
          en: "The strangers see a wonder, but Tom quietly promises his father that he will come home again.",
          zh: "陌生人看见了奇事，可汤姆悄悄告诉父亲：他会安全回来的。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 27 }],
          zh: [{ paragraphIndex: 9 }]
        },
        alt: {
          en: "At sunset, Tom Thumb jumps from a traveler's hat brim and laughs as he slips toward a tiny mousehole.",
          zh: "夕阳下，汤姆从旅人的帽檐跳下，笑着钻向田沟里的小老鼠洞。"
        },
        caption: {
          en: "At dusk, Tom asks to climb down and escapes into the field before the travelers can catch him.",
          zh: "黄昏时，汤姆请求下来休息，然后趁机钻进田野里的洞中。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 18 }],
          zh: [{ paragraphIndex: 10, paragraphEnd: 14 }]
        },
        alt: {
          en: "Tom Thumb peeks from a cozy snail shell under moonlight while two bumbling thieves whisper nearby.",
          zh: "月光下，汤姆从舒适的蜗牛壳里探出头，旁边两个糊涂小偷正在低声商量。"
        },
        caption: {
          en: "A snail shell gives Tom a tiny shelter, and the thieves' plan gives him a clever idea.",
          zh: "蜗牛壳给了汤姆一个小小住处，而小偷的计划又给了他一个机灵主意。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 18 }],
          zh: [{ paragraphIndex: 14, paragraphEnd: 16 }]
        },
        alt: {
          en: "Tom Thumb shouts from the parsonage window bars while the cook wakes with a candle and the thieves flee.",
          zh: "汤姆从房子的窗栏间大声喊叫，厨娘举着蜡烛醒来，小偷们慌忙逃走。"
        },
        caption: {
          en: "Instead of helping the thieves, Tom makes so much noise that the house wakes up.",
          zh: "汤姆没有帮小偷得逞，而是故意大喊，把屋里的人都惊醒了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 16, paragraphEnd: 19 }]
        },
        alt: {
          en: "In a sunny barn, Tom Thumb sleeps in hay while a maid carries the bundle toward a gentle cow in a safe comic cutaway.",
          zh: "阳光谷仓里，汤姆睡在草料中，女仆抱起草捆走向温顺的牛，画面用安全的滑稽剖面表现。"
        },
        caption: {
          en: "Tom's hay bed turns into a surprising ride, shown only as gentle barnyard slapstick.",
          zh: "汤姆的草料小床变成了一场意外旅程，画面只把它画成温和的农舍闹剧。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 11, sentenceEnd: 18 }],
          zh: [{ paragraphIndex: 19 }]
        },
        alt: {
          en: "The startled maid spills milk as Tom Thumb peeks from a straw bundle and a friendly wolf sniffs nearby.",
          zh: "受惊的女仆打翻牛奶，汤姆从草捆里探出头，一只友善的狼在旁边好奇地嗅着。"
        },
        caption: {
          en: "Tom's cry startles everyone, while the dangerous parts of the tale stay safely offscreen.",
          zh: "汤姆的喊声吓了大家一跳，故事里危险的部分则被安全地留在画面之外。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 18, sentenceEnd: 32 }],
          zh: [{ paragraphIndex: 20 }, { paragraphIndex: 21 }]
        },
        alt: {
          en: "A round-bellied cartoon wolf is stuck in the family pantry while Tom Thumb appears in a harmless star-shaped cutaway.",
          zh: "圆肚子的卡通狼卡在家里的储藏室，汤姆通过无害的星形剖面露出机灵表情。"
        },
        caption: {
          en: "Tom stays brave, tricks the wolf into the pantry, and makes enough noise to wake his parents.",
          zh: "汤姆保持勇敢，把狼引进储藏室，再故意闹出动静叫醒父母。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/tom_thumb/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 32 }],
          zh: [{ paragraphIndex: 22 }]
        },
        alt: {
          en: "Tiny Tom Thumb stands beside a teacup on the table while his relieved parents lean close with happy tears.",
          zh: "小小的汤姆站在桌上的茶杯旁，松了一口气的父母含着开心的泪水靠近他。"
        },
        caption: {
          en: "Fresh air, fresh clothes, and his parents' embrace bring Tom Thumb safely home.",
          zh: "新鲜空气、新衣服和父母的拥抱，让大拇指汤姆终于平安回家。"
        }
      }
    ]
  },
  "grimm/the_wedding_of_mrs_fox": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_wedding_of_mrs_fox/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }, { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 0 }, { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 1 }]
        },
        alt: {
          en: "Old nine-tailed Mr. Fox pretends to sleep under the bench while Mrs. Fox and Miss Cat wait in the cozy cottage.",
          zh: "九条尾巴的老狐狸假装睡在长凳下，狐狸太太和猫小姐在温暖的小屋里等待。"
        },
        caption: {
          en: "Old Mr. Fox turns his test into a little household mystery.",
          zh: "老狐狸把自己的试探变成了一场小小的家庭喜剧。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wedding_of_mrs_fox/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1, sentenceStart: 5 },
            { paragraphIndex: 2, paragraphEnd: 22 },
            { paragraphIndex: 22, sentenceStart: 0, sentenceEnd: 2 }
          ],
          zh: [{ paragraphIndex: 1, sentenceStart: 1 }, { paragraphIndex: 2, paragraphEnd: 34 }]
        },
        alt: {
          en: "A polite one-tailed fox suitor waits at the cottage door while Miss Cat reports to Mrs. Fox upstairs.",
          zh: "一条尾巴的狐狸求婚者礼貌地站在门口，猫小姐上楼向狐狸太太通报。"
        },
        caption: {
          en: "The first suitor is polite, but one tail is far too few for Mrs. Fox.",
          zh: "第一位求婚者很有礼貌，可狐狸太太嫌一条尾巴太少。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wedding_of_mrs_fox/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 22, sentenceStart: 2 }],
          zh: [{ paragraphIndex: 34 }, { paragraphIndex: 35 }]
        },
        alt: {
          en: "Fox suitors with more and more tails parade up the stairs while Miss Cat counts them.",
          zh: "尾巴越来越多的狐狸求婚者排着队走上楼梯，猫小姐在一旁数着尾巴。"
        },
        caption: {
          en: "More suitors arrive, each with another tail, until the perfect number appears.",
          zh: "求婚者一个接一个到来，尾巴一条比一条多，直到九条尾巴终于出现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wedding_of_mrs_fox/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 23, paragraphEnd: 26 }],
          zh: [{ paragraphIndex: 36, paragraphEnd: 43 }]
        },
        alt: {
          en: "Old Mr. Fox springs from under the bench with a harmless broom while startled wedding guests tumble toward the door.",
          zh: "老狐狸拿着无害的扫帚从长凳下跳起来，惊讶的婚礼客人们滑稽地跑向门口。"
        },
        caption: {
          en: "Just as the wedding begins, the old fox pops up and turns the whole house into slapstick.",
          zh: "婚礼刚要开始，老狐狸突然跳起来，把整座小屋变成了一场滑稽闹剧。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wedding_of_mrs_fox/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 26, paragraphEnd: 51 }],
          zh: [{ paragraphIndex: 43, paragraphEnd: 75 }]
        },
        alt: {
          en: "A friendly wolf suitor visits Miss Cat while Mrs. Fox upstairs asks about red stockings and a pointed mouth.",
          zh: "友善的狼求婚者拜访猫小姐，楼上的狐狸太太询问红袜子和尖嘴巴。"
        },
        caption: {
          en: "In the second tale, Mrs. Fox has a new test for every suitor.",
          zh: "第二个故事里，狐狸太太又给每位求婚者设下新的条件。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wedding_of_mrs_fox/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 51, sentenceStart: 0, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 75 }]
        },
        alt: {
          en: "Dog, stag, hare, bear, lion, and other friendly animals queue outside while Miss Cat politely sends them away.",
          zh: "狗、鹿、野兔、熊、狮子和其他友好的动物在门外排队，猫小姐礼貌地送走他们。"
        },
        caption: {
          en: "The forest sends a whole parade of suitors, but none quite matches what Mrs. Fox wants.",
          zh: "森林送来一整队求婚者，可没有谁完全符合狐狸太太的心意。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wedding_of_mrs_fox/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 51, sentenceStart: 3 }, { paragraphIndex: 52, paragraphEnd: 58 }],
          zh: [{ paragraphIndex: 76, paragraphEnd: 86 }]
        },
        alt: {
          en: "Mrs. Fox dances with the young fox groom in red stockings while Miss Cat and the forest guests celebrate.",
          zh: "狐狸太太和穿红袜子的年轻狐狸新郎跳舞，猫小姐和森林客人们一起庆祝。"
        },
        caption: {
          en: "At last the young fox with red stockings is welcomed, and the cottage fills with dancing.",
          zh: "终于，穿红袜子的年轻狐狸被请进屋，小屋里响起了欢快的舞步。"
        }
      }
    ]
  },
  "grimm/the_robber_bridegroom": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "The miller welcomes a wealthy suitor while his daughter stands nearby with a worried but brave expression.",
          zh: "磨坊主接待一位富有的求婚者，女儿站在一旁，神情担忧却勇敢。"
        },
        caption: {
          en: "The match looks grand from the outside, but the miller's daughter senses something is wrong.",
          zh: "这桩婚事表面看起来体面，可磨坊主的女儿隐隐觉得不对劲。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "The young woman walks through the forest, following the ash path while dropping peas and lentils behind her.",
          zh: "年轻姑娘沿着森林里的灰烬小路前行，一边悄悄撒下豌豆和扁豆。"
        },
        caption: {
          en: "She follows the strange trail, but leaves her own small markers for the way home.",
          zh: "她顺着奇怪的小路走去，也给回家的路留下自己的小小标记。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, paragraphEnd: 9 }],
          zh: [{ paragraphIndex: 3, paragraphEnd: 12 }]
        },
        alt: {
          en: "Inside the lonely house, a golden bird in a cage warns the young woman while she listens in surprise.",
          zh: "孤零零的屋子里，笼中的金色小鸟向年轻姑娘发出警告，她惊讶地倾听。"
        },
        caption: {
          en: "A little bird turns the quiet house into a mystery and warns her to be careful.",
          zh: "一只小鸟把安静的屋子变成了谜案现场，提醒她千万小心。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9 }, { paragraphIndex: 10, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 12 }]
        },
        alt: {
          en: "A kind old woman quietly hides the young woman behind a large cellar cask by warm lantern light.",
          zh: "一位善良的老妇人在温暖的灯光下，悄悄把年轻姑娘藏到大木桶后面。"
        },
        caption: {
          en: "The old woman sees the danger first and gives the frightened girl a safe hiding place.",
          zh: "老妇人先看出了危险，给受惊的姑娘找到了安全的藏身处。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 10, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 13 }]
        },
        alt: {
          en: "A golden ring glints beside the cellar cask while distant robber shadows and colored cups stay safely in the background.",
          zh: "一枚金戒指在地窖木桶旁闪光，远处只有强盗的影子和彩色杯子作为线索。"
        },
        caption: {
          en: "The terrible part stays offscreen; only the ring clue and shadowy mystery remain.",
          zh: "可怕的部分被留在画面之外，只留下戒指线索和影子般的谜团。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11 }],
          zh: [{ paragraphIndex: 14, paragraphEnd: 16 }]
        },
        alt: {
          en: "Under moonlight, the young woman and the old woman escape along a glowing path of sprouted peas and lentils.",
          zh: "月光下，年轻姑娘和老妇人沿着发芽的豌豆、扁豆小路悄悄逃走。"
        },
        caption: {
          en: "The little seeds have become a shining road, and the two women find their way back.",
          zh: "小种子变成了发光的路标，两位女性终于找到了回去的路。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 12, paragraphEnd: 16 }],
          zh: [{ paragraphIndex: 16, paragraphEnd: 22 }]
        },
        alt: {
          en: "At the wedding feast, the young woman calmly tells her dreamlike story while the guests listen in surprise.",
          zh: "婚宴上，年轻姑娘镇定地讲述像梦一样的经历，宾客们惊讶地倾听。"
        },
        caption: {
          en: "At the feast, she turns fear into testimony and lets everyone hear the truth.",
          zh: "在婚宴上，她把恐惧化成证词，让所有人都听见真相。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_robber_bridegroom/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 16, paragraphEnd: 18 }],
          zh: [{ paragraphIndex: 22, paragraphEnd: 24 }]
        },
        alt: {
          en: "The young woman shows the golden ring as proof while friendly guards escort the false bridegroom away.",
          zh: "年轻姑娘举起金戒指作为证据，友善的卫兵把虚伪的新郎带走。"
        },
        caption: {
          en: "The ring proves the story, and justice arrives without showing any punishment.",
          zh: "戒指证明了她的话，正义到来，而画面不展示任何惩罚。"
        }
      }
    ]
  },
  "grimm/herr_korbes": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/herr_korbes/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 6 }]
        },
        alt: {
          en: "Cock and hen ride in a tiny red-wheeled carriage while a friendly gray cat asks to join them.",
          zh: "公鸡和母鸡坐在红轮小车里，友好的灰猫在路边请求同行。"
        },
        caption: {
          en: "The little carriage rolls out, and the first traveling companion asks for a seat.",
          zh: "红轮小车咕噜噜出发，第一位旅伴礼貌地请求搭车。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/herr_korbes/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 6 },
            { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [{ paragraphIndex: 0, sentenceStart: 6 }, { paragraphIndex: 1 }]
        },
        alt: {
          en: "The red-wheeled carriage carries cock, hen, and cat while duck, egg, millstone, pin, and needle join the parade.",
          zh: "红轮小车载着公鸡、母鸡和猫，鸭子、鸡蛋、磨石、针和别针也加入了队伍。"
        },
        caption: {
          en: "The road fills with an odd little party, each traveler ready for the strange visit.",
          zh: "小路上多了一支古怪又热闹的队伍，每个旅伴都准备去那座奇怪的屋子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/herr_korbes/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 1, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 3 }]
        },
        alt: {
          en: "The travelers hide around Herr Korbes' empty farmhouse, peeking from beams, baskets, cushions, and tubs.",
          zh: "旅伴们藏在柯贝斯先生空空的农舍里，从房梁、篮子、垫子和水桶旁探出头。"
        },
        caption: {
          en: "With Herr Korbes away, everyone chooses a silly hiding place for the prank.",
          zh: "趁柯贝斯先生不在，大家各自找了一个滑稽的藏身处。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/herr_korbes/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 3 }]
        },
        alt: {
          en: "Herr Korbes stumbles through harmless cartoon surprises while the animals and tiny objects watch from a cozy farmhouse.",
          zh: "柯贝斯先生在温暖的农舍里遇到一连串无害的卡通惊吓，动物和小物件们在旁边看着。"
        },
        caption: {
          en: "The bad host meets a puff of slapstick justice, softened into stars and dust clouds.",
          zh: "坏脾气的主人遇到一阵滑稽的正义风暴，画面只留下星星和尘云。"
        }
      }
    ]
  },
  "grimm/the_godfather": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_godfather/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "A tired father with many children dreams beside the hearth of meeting a mysterious stranger at the village gate.",
          zh: "有许多孩子的疲惫父亲在炉火旁做梦，梦见自己在村门口遇见一位神秘陌生人。"
        },
        caption: {
          en: "When no godfather can be found, a strange dream points the father toward the gate.",
          zh: "当再也找不到教父时，一个奇异的梦把父亲指向了村门口。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_godfather/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 4 }, { paragraphIndex: 1 }]
        },
        alt: {
          en: "The mysterious godfather gives the grown godson a glowing cup of magic water beside a safe symbolic sickbed.",
          zh: "神秘教父把一杯发光的神水交给长大的教子，旁边是安全象征化的病床场景。"
        },
        caption: {
          en: "The magic water teaches the godson to read gentle signs, not frightening visions.",
          zh: "神水教会教子辨认温和的征兆，而不是可怕的景象。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_godfather/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "The man climbs the godfather's strange staircase past puppet-like tools, root vegetables, cabbages, and lively fish.",
          zh: "男子登上教父家的怪楼梯，经过木偶般的扫把铁锹、根菜、卷心菜和活泼的小鱼。"
        },
        caption: {
          en: "Every landing looks alarming at first, but the picture turns each sight into a safe magical prop.",
          zh: "每层楼初看都吓人，可画面把它们变成了安全的魔法道具。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_godfather/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 11 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 9 }]
        },
        alt: {
          en: "At the fifth door, the man peeps through a keyhole and sees only a theatrical horn-shaped shadow in a cozy room.",
          zh: "到了第五扇门前，男子从钥匙孔里望进去，只看见温暖房间墙上的戏剧化角形影子。"
        },
        caption: {
          en: "The keyhole gives him one last strange glimpse before the godfather hides under the blanket.",
          zh: "钥匙孔让他最后瞥见一个怪影，随后教父赶紧钻进被子里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_godfather/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 3 }, { paragraphIndex: 4 }]
        },
        alt: {
          en: "The alarmed man runs safely from the strange house while the godfather and harmless magical props remain at the doorway.",
          zh: "警觉的男子安全跑出怪屋，教父和无害的魔法道具留在门口。"
        },
        caption: {
          en: "The explanations grow stranger and stranger, so the man chooses the safest ending: he runs home.",
          zh: "解释越来越古怪，于是男子选择了最安全的结局：赶紧回家。"
        }
      }
    ]
  },
  "grimm/frau_trude": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/frau_trude/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 0 }, { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "A curious girl speaks about Frau Trude while her worried parents gently warn her at the family table.",
          zh: "好奇的小女孩在餐桌旁谈起特鲁得太太，担心的父母温和地劝告她。"
        },
        caption: {
          en: "Curiosity starts at home, but the warning is clear.",
          zh: "好奇心从家里开始，可父母的提醒也很清楚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/frau_trude/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 4, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 4, sentenceEnd: 5 }]
        },
        alt: {
          en: "The curious girl follows a bright forest path toward Frau Trude's crooked cottage.",
          zh: "好奇的小女孩沿着明亮的森林小路，走向特鲁得太太那座歪歪的小屋。"
        },
        caption: {
          en: "Despite the warning, the strange cottage pulls her curiosity down the path.",
          zh: "尽管听过警告，奇怪的小屋还是牵着她的好奇心走下小路。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/frau_trude/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 5, sentenceEnd: 16 }]
        },
        alt: {
          en: "Inside the cottage, Frau Trude questions the pale girl while safe charcoal, green, red, and lantern-like silhouettes glow behind her.",
          zh: "小屋里，特鲁得太太询问脸色苍白的女孩，身后只有安全的炭黑、绿色、红色和灯火般的影子。"
        },
        caption: {
          en: "The frightening figures become symbolic shadows, and the girl stays safely by the door.",
          zh: "吓人的身影被画成象征性的影子，女孩也安全地站在门边。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/frau_trude/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 15 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "Frau Trude smiles beside a contained fireplace while a sparkling magic wooden block represents the offscreen spell.",
          zh: "特鲁得太太站在被控制住的壁炉旁微笑，发光的魔法木块象征画面外的咒语。"
        },
        caption: {
          en: "The cautionary ending is shown only through sparkles, a wooden block, and a safe hearth glow.",
          zh: "这个警示性的结尾只用星光、木块和安全的炉火来表现。"
        }
      }
    ]
  },
  "grimm/thumbling_as_journeyman": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 11 }]
        },
        alt: {
          en: "Tiny Thumbling receives a toy-like needle sword and rides a curl of warm kitchen steam toward adventure.",
          zh: "小小的大拇哥得到一把玩具般的针剑，乘着厨房暖暖的蒸汽出发冒险。"
        },
        caption: {
          en: "With a needle-sword no bigger than a toy, Thumbling lets the kitchen steam carry him into the world.",
          zh: "带着像玩具一样的针剑，大拇哥让厨房蒸汽把自己送向外面的世界。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 9 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 11 }, { paragraphIndex: 1 }]
        },
        alt: {
          en: "Thumbling hides under an oversized thimble while a grumpy mistress searches the cozy workroom with chalk in hand.",
          zh: "大拇哥藏在巨大的顶针下面，脾气急的女主人拿着粉笔在温暖的工作间里寻找。"
        },
        caption: {
          en: "The chase becomes a thimble-sized game of hide-and-seek instead of real danger.",
          zh: "这场追赶被画成顶针大小的捉迷藏，而不是真正的危险。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 12 }]
        },
        alt: {
          en: "Bumbling robbers and startled sentries watch as tiny Thumbling slips safely through a narrow treasure-room crack.",
          zh: "笨手笨脚的强盗和吃惊的守卫看着小小的大拇哥安全地钻过藏宝室门缝。"
        },
        caption: {
          en: "The robbers think they have found a helper, but Thumbling turns the caper into a silly mistake.",
          zh: "强盗以为找到了帮手，可大拇哥把这场勾当变成了一连串滑稽误会。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 9 }, { paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 12 }, { paragraphIndex: 3, paragraphEnd: 5 }]
        },
        alt: {
          en: "Only one tiny Thumbling stands on oversized gold coins while confused adults peer into the treasure room.",
          zh: "只有一个小小的大拇哥站在巨大的金币上，困惑的大人们从藏宝室门口探头张望。"
        },
        caption: {
          en: "Thumbling keeps his wits, keeps only one coin, and refuses to become captain of a bad plan.",
          zh: "大拇哥保持机灵，只留下一枚小金币，也拒绝当坏计划的队长。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, paragraphEnd: 7 }],
          zh: [{ paragraphIndex: 5, paragraphEnd: 8 }]
        },
        alt: {
          en: "At the inn barn, a gentle cow sniffs a glowing hay bundle while Thumbling's muffled voice curls out as musical swirls.",
          zh: "客栈谷仓里，一头温顺的牛嗅着发光的草捆，大拇哥闷闷的声音化成音乐般的旋涡飘出。"
        },
        caption: {
          en: "The cow episode becomes barnyard slapstick, with Thumbling safe inside a magical hay swirl.",
          zh: "牛的插曲变成了农舍闹剧，大拇哥安全地待在魔法草旋涡里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7, paragraphEnd: 9 }],
          zh: [{ paragraphIndex: 8, paragraphEnd: 10 }]
        },
        alt: {
          en: "Thumbling dashes through warm smoke ribbons and abstract sausage shapes while the workshop tools stay far away and unused.",
          zh: "大拇哥穿过温暖的烟带和抽象的香肠形状，工坊里的工具远远挂着，没有被使用。"
        },
        caption: {
          en: "The workshop danger stays offscreen; the picture shows only a fast, smoky escape route.",
          zh: "工坊里的危险被留在画面外，画面只展示一条烟雾缭绕的逃跑路线。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 10, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "A mischievous orange fox gently carries Thumbling on its fluffy tail while the tiny traveler negotiates with a coin.",
          zh: "调皮的橙色狐狸用蓬松尾巴轻轻托着大拇哥，小小旅人拿着金币和它谈判。"
        },
        caption: {
          en: "The fox is sly, but the bargain stays playful and Thumbling stays in charge.",
          zh: "狐狸很狡黠，可这场交易依旧轻松，大拇哥也始终掌握主动。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/thumbling_as_journeyman/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9, sentenceStart: 10 }, { paragraphIndex: 10 }],
          zh: [{ paragraphIndex: 10, sentenceStart: 8 }, { paragraphIndex: 11 }]
        },
        alt: {
          en: "Thumb-sized Thumbling stands on the tailor's table beside a spool and coin while his relieved father kneels close.",
          zh: "拇指大小的大拇哥站在裁缝桌上，旁边有线轴和金币，松了一口气的父亲俯身靠近。"
        },
        caption: {
          en: "Back at home, one small coin is enough proof that the tiny journeyman has crossed a very large world.",
          zh: "回到家里，一枚小金币就足以证明，这位小小游方工已经走过了很大的世界。"
        }
      }
    ]
  },
  "grimm/fitchers_bird": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 3 }]
        },
        alt: {
          en: "A disguised wizard with a glowing basket visits three sisters at their cottage while a dark forest house waits in the distance.",
          zh: "乔装的巫师背着发光的篮子来到三姐妹家门口，远处密林里隐约可见他的房子。"
        },
        caption: {
          en: "The danger begins as a strange visit, but the picture keeps it in the language of baskets, bread, and shadows.",
          zh: "危险从一次奇怪的拜访开始，画面只用篮子、面包和影子来表现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 6 }],
          zh: [{ paragraphIndex: 3, paragraphEnd: 5 }]
        },
        alt: {
          en: "The eldest sister holds keys and an egg before a closed forbidden door marked by a red ribbon seal.",
          zh: "大姐拿着钥匙和鸡蛋，站在一扇系着红色缎带封印的禁门前。"
        },
        caption: {
          en: "Keys, an egg, and a closed door carry the whole warning without opening the terrible room.",
          zh: "钥匙、鸡蛋和紧闭的门承载了全部警告，而可怕的房间并不打开。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }, { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 5 }, { paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 7 }]
        },
        alt: {
          en: "The suspicious wizard studies a red-spotted egg while the clever third sister protects a clean egg on a cushion.",
          zh: "可疑的巫师盯着带红点的鸡蛋，聪明的三妹把干净的鸡蛋安放在软垫上。"
        },
        caption: {
          en: "The first two failures stay offscreen; the third sister learns that the egg is the clue.",
          zh: "前两次失败被留在画面外，三妹明白了鸡蛋才是关键线索。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 6, sentenceEnd: 13 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 7 }, { paragraphIndex: 7, sentenceStart: 0, sentenceEnd: 3 }]
        },
        alt: {
          en: "The three sisters embrace in a hidden room as golden ribbon-like magic restores the rescue safely.",
          zh: "三姐妹在隐藏的小房间里拥抱，金色丝带般的魔法安全地象征救援成功。"
        },
        caption: {
          en: "The terrible discovery turns into restoration magic, and all three sisters stand alive together.",
          zh: "可怕的发现被转化成复原魔法，三姐妹重新平安地站在一起。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 13 }, { paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 7, sentenceStart: 3 }, { paragraphIndex: 8 }]
        },
        alt: {
          en: "The wizard sweats under a heavy basket of gold while ribbon charms hint that the rescued sisters are hidden safely inside.",
          zh: "巫师背着装满金子的沉重篮子累得冒汗，篮上的丝带暗示获救的姐妹们安全藏在里面。"
        },
        caption: {
          en: "The clever bride makes the villain carry the rescue home on his own back.",
          zh: "聪明的新娘让坏人亲自把救援成果背回了家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 9 }]
        },
        alt: {
          en: "The bride prepares a feast, sets a flower-wreathed paper mask at the garret window, and dresses herself in soft feathers.",
          zh: "新娘准备婚宴，把花环纸面具放到阁楼窗口，又把自己打扮成柔软的羽毛怪鸟。"
        },
        caption: {
          en: "Her disguise is theatrical and strange, but every dangerous part stays as a harmless prop.",
          zh: "她的伪装奇特又像戏剧道具，所有危险部分都被处理成无害的布景。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, paragraphEnd: 16 }],
          zh: [{ paragraphIndex: 10, paragraphEnd: 21 }]
        },
        alt: {
          en: "The feather-disguised bride passes wedding guests and the bridegroom, answering with gestures while everyone looks puzzled.",
          zh: "羽毛伪装的新娘走过婚礼宾客和新郎身边，只用手势回应，众人都显得很困惑。"
        },
        caption: {
          en: "As Fitcher's bird, she walks straight through the wedding crowd without a single written word.",
          zh: "她化作费切尔怪鸟，从婚礼人群中从容走过，画面没有任何文字。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/fitchers_bird/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 16 }],
          zh: [{ paragraphIndex: 21 }]
        },
        alt: {
          en: "The feathered heroine reunites safely with her relatives while the distant house glows with closed-window lantern light.",
          zh: "披着羽毛的女主角和亲人们安全团聚，远处屋子只透出关窗后的暖灯光。"
        },
        caption: {
          en: "The ending becomes symbolic justice: a rescue in front, and only distant lantern glow behind.",
          zh: "结尾被处理成象征性的正义：前景是救援团聚，远处只有灯火般的光。"
        }
      }
    ]
  },
  "grimm/the_almond_tree": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "A wish beneath the blooming almond tree becomes a newborn child and a peaceful white-flower memorial.",
          zh: "杏树下的愿望迎来了新生儿，也留下了一处白花般宁静的纪念。"
        },
        caption: {
          en: "The almond tree holds both the wish for life and the gentlest memory of loss.",
          zh: "杏树同时承载着生命的愿望，也承载着最温柔的怀念。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }, { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 2 }],
          zh: [{ paragraphIndex: 2, paragraphEnd: 4 }]
        },
        alt: {
          en: "The family stands by the almond tree memorial as the father's remarriage brings a quiet jealous shadow to the cottage.",
          zh: "一家人站在杏树纪念花旁，父亲再婚后，小屋里悄悄生出嫉妒的影子。"
        },
        caption: {
          en: "A new household forms, but the almond tree still remembers the first mother's love.",
          zh: "新的家庭形成了，可杏树依旧记得第一位母亲的爱。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 2 }],
          zh: [{ paragraphIndex: 4, paragraphEnd: 6 }]
        },
        alt: {
          en: "Red apples, a folded white scarf, and a wooden chest become quiet clues in the warm kitchen.",
          zh: "红苹果、折好的白手帕和木箱在温暖厨房里变成安静的线索。"
        },
        caption: {
          en: "The dangerous moment stays offscreen; the picture keeps only apples, a chest, and a scarf.",
          zh: "危险的瞬间留在画面外，画面只保留苹果、木箱和手帕这些线索。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }, { paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 12 }],
          zh: [{ paragraphIndex: 6 }, { paragraphIndex: 7, sentenceStart: 0, sentenceEnd: 10 }]
        },
        alt: {
          en: "Marjory holds a white handkerchief while her father sits sadly beside a covered soup bowl and the stepmother stands tense.",
          zh: "玛乔丽拿着白手帕，父亲悲伤地坐在盖着的汤碗旁，继母紧张地站在一边。"
        },
        caption: {
          en: "The kitchen scene is reduced to grief, a covered bowl, and Marjory's folded handkerchief.",
          zh: "厨房一幕被处理成悲伤、盖着的碗和玛乔丽手中的白手帕。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 12 }, { paragraphIndex: 5, paragraphEnd: 13 }],
          zh: [{ paragraphIndex: 7, sentenceStart: 10 }, { paragraphIndex: 8, paragraphEnd: 18 }]
        },
        alt: {
          en: "Marjory kneels beneath the almond tree as a white bundle turns into a glowing blue-and-white bird.",
          zh: "玛乔丽跪在杏树下，一个白色小包化成发光的蓝白色小鸟。"
        },
        caption: {
          en: "Her grief rises through blossoms and light, becoming the bird's song.",
          zh: "她的悲伤穿过花瓣和光芒，化作小鸟的歌声。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 13, paragraphEnd: 22 }],
          zh: [{ paragraphIndex: 18, paragraphEnd: 27 }]
        },
        alt: {
          en: "The glowing bird perches at the goldsmith's window while the goldsmith offers a sparkling golden chain.",
          zh: "发光的小鸟停在金匠窗前，金匠递出一条闪亮的金链。"
        },
        caption: {
          en: "The first gift follows the song from the goldsmith's shop.",
          zh: "第一件礼物随着歌声从金匠铺里送出。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 22, paragraphEnd: 40 }],
          zh: [{ paragraphIndex: 27, paragraphEnd: 37 }]
        },
        alt: {
          en: "The bird visits the shoemaker as townsfolk gather and a pair of bright red shoes is lifted toward it.",
          zh: "小鸟来到鞋匠那里，镇民们围拢过来，一双鲜红的小鞋被举向它。"
        },
        caption: {
          en: "The shoemaker and townsfolk hear the song, and the red shoes join the chain of gifts.",
          zh: "鞋匠和镇民听见歌声，红鞋也加入了礼物的行列。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 40, paragraphEnd: 50 }],
          zh: [{ paragraphIndex: 37, paragraphEnd: 51 }]
        },
        alt: {
          en: "Inside the mill, the bird sings above friendly millers while a round millstone rests safely as a symbolic prop.",
          zh: "磨坊里，小鸟在友善的磨坊工人头顶歌唱，圆圆的磨石安全地放在一旁作为象征道具。"
        },
        caption: {
          en: "The mill pauses for the song, and the millstone becomes only a sign of justice to come.",
          zh: "磨坊因歌声停了下来，磨石只作为即将到来的正义象征。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 50 }, { paragraphIndex: 51, sentenceStart: 0, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 51, paragraphEnd: 66 }]
        },
        alt: {
          en: "The bird returns to the almond tree and lets the golden chain drift gently down to the father.",
          zh: "小鸟回到杏树上，让金链轻轻飘落到父亲身边。"
        },
        caption: {
          en: "The father hears the song, and the first gift reaches him without harm.",
          zh: "父亲听见歌声，第一件礼物平安地来到他身边。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 51, sentenceStart: 3 }, { paragraphIndex: 52, sentenceStart: 0, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 66, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "Marjory smiles under the almond tree as the red shoes land softly on a cushion of blossoms.",
          zh: "玛乔丽在杏树下微笑，红鞋轻轻落在花瓣软垫上。"
        },
        caption: {
          en: "The red shoes make Marjory's heart feel light again.",
          zh: "红鞋让玛乔丽的心重新轻盈起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 52, sentenceStart: 3, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 66, sentenceStart: 5 }]
        },
        alt: {
          en: "The stepmother steps outside in surprise while a distant millstone-shaped shadow and soft smoke appear near the almond tree.",
          zh: "继母惊讶地走出门，远处杏树旁只有磨石形的影子和柔和烟雾。"
        },
        caption: {
          en: "Justice remains offscreen, shown only as smoke, shadow, and a startled reaction.",
          zh: "正义留在画面外，只用烟雾、影子和惊讶反应来表现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_almond_tree/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 52, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 67 }]
        },
        alt: {
          en: "The brother returns safely and sits with father and Marjory at a peaceful meal as the almond tree glows outside.",
          zh: "哥哥平安归来，和父亲、玛乔丽一起吃着安宁的一餐，窗外杏树发出温柔的光。"
        },
        caption: {
          en: "When the smoke clears, the family is restored around a simple table.",
          zh: "烟雾散去后，家人围在朴素的餐桌旁重新团聚。"
        }
      }
    ]
  },
  "grimm/old_sultan": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/old_sultan/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 3 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "Old Sultan, a gray-muzzled dog, lies worried but safe outside the warm farmhouse as the farmer and wife talk nearby.",
          zh: "灰鼻口的老狗苏丹担忧却安全地趴在温暖农舍外，农夫和妻子在旁边说话。"
        },
        caption: {
          en: "Old Sultan hears a sad plan, but the picture keeps him safe in the warm evening light.",
          zh: "老苏丹听见了一个难过的计划，但画面把他安放在安全的黄昏暖光里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_sultan/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "Old Sultan and a mischievous wolf sit in a friendly forest clearing, planning a staged rescue with comic gestures.",
          zh: "老苏丹和调皮的狼坐在友好的森林空地里，用滑稽手势商量一场假装救援。"
        },
        caption: {
          en: "The wolf's scheme is drawn as woodland comedy, not a frightening plot.",
          zh: "狼的主意被画成森林喜剧，而不是可怕的阴谋。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_sultan/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }, { paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "The wolf gently carries a smiling bundled baby while heroic Old Sultan trots toward the relieved parents.",
          zh: "狼轻轻抱着微笑的襁褓婴儿，英勇的老苏丹跑向松了一口气的父母。"
        },
        caption: {
          en: "The staged rescue wins Sultan a safe home, with the child calm and protected.",
          zh: "这场假装救援让苏丹保住了温暖的家，孩子也始终平静安全。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_sultan/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6 }],
          zh: [{ paragraphIndex: 3 }]
        },
        alt: {
          en: "Sultan stands loyally before a happy sheepfold while the embarrassed wolf flees through straw and dust clouds.",
          zh: "苏丹忠诚地守在快乐的羊圈前，尴尬的狼从稻草和尘云中逃走。"
        },
        caption: {
          en: "Sultan stays loyal, and the sheepfold trouble becomes harmless barnyard slapstick.",
          zh: "苏丹保持忠诚，羊圈里的麻烦被处理成无害的农场闹剧。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_sultan/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7 }, { paragraphIndex: 8 }],
          zh: [{ paragraphIndex: 4 }, { paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "Old Sultan and a confident three-legged cat face a nervous wolf and boar who mistake the cat's raised tail for a sword.",
          zh: "老苏丹和自信的三腿猫面对紧张的狼和野猪，它们把猫翘起的尾巴误认成剑。"
        },
        caption: {
          en: "The forest challenge collapses into a silly misunderstanding about a cat's tail.",
          zh: "森林挑战变成了一场关于猫尾巴的滑稽误会。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_sultan/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9 }],
          zh: [{ paragraphIndex: 5, sentenceStart: 4 }]
        },
        alt: {
          en: "The boar bolts from rustling bushes while the wolf peeks embarrassed from a tree and Sultan stands peacefully with the cat.",
          zh: "野猪从沙沙作响的灌木旁跑开，狼尴尬地从树上探头，苏丹和猫平静地站在一起。"
        },
        caption: {
          en: "After the bush-and-tree gag, everyone is unharmed and the quarrel can end.",
          zh: "灌木和树上的闹剧过后，大家都没有受伤，争执也可以结束了。"
        }
      }
    ]
  },
  "grimm/the_six_swans": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "paragraphEnd": 3
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0
                      }
                  ]
              },
              "alt": {
                  "en": "The lost king holds a lantern in a forest maze while a mysterious old woman points toward a safe cottage path.",
                  "zh": "迷路的国王提着灯站在森林迷宫里，神秘老妇人指向一条通往小屋的安全小路。"
              },
              "caption": {
                  "en": "A strange forest meeting begins the chain of swan magic.",
                  "zh": "森林里的一次奇遇，开启了天鹅魔法的故事。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 3,
                          "paragraphEnd": 6
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 1,
                          "paragraphEnd": 3
                      }
                  ]
              },
              "alt": {
                  "en": "At a cottage hearth and distant palace wedding, the king accepts an uneasy bargain with the old woman's daughter.",
                  "zh": "在小屋炉火和远处宫廷婚礼之间，国王接受了老妇人女儿带来的不安约定。"
              },
              "caption": {
                  "en": "The new marriage is warm on the surface, but the bargain carries a shadow.",
                  "zh": "新的婚事表面温暖，可约定里藏着阴影。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 6
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3,
                          "sentenceStart": 0,
                          "sentenceEnd": 4
                      }
                  ]
              },
              "alt": {
                  "en": "The king kneels protectively beside seven children in a hidden forest castle as a glowing yarn path winds through the trees.",
                  "zh": "国王在隐藏的森林城堡里守护七个孩子，发光的线团小路穿过树林。"
              },
              "caption": {
                  "en": "A glowing yarn path keeps the children hidden and safe.",
                  "zh": "发光的线团小路，把孩子们安全地藏在森林深处。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 7,
                          "paragraphEnd": 10
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3,
                          "sentenceStart": 4
                      }
                  ]
              },
              "alt": {
                  "en": "Six brothers turn into swans through sparkling white ribbons and feathers while their sister watches in surprise.",
                  "zh": "六个兄弟在白色丝带和羽毛的光芒中变成天鹅，妹妹惊讶地看着。"
              },
              "caption": {
                  "en": "The shirts become swan magic, beautiful rather than painful.",
                  "zh": "衬衫化成天鹅魔法，美丽而不痛苦。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 10
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 4,
                          "sentenceStart": 0,
                          "sentenceEnd": 9
                      }
                  ]
              },
              "alt": {
                  "en": "The sister opens a moonlit hut door and finds six gentle white swans waiting like familiar brothers.",
                  "zh": "妹妹打开月光下的小屋门，看见六只温柔的白天鹅像熟悉的兄弟一样等着她。"
              },
              "caption": {
                  "en": "In the forest hut, the lost siblings find each other again.",
                  "zh": "在森林小屋里，失散的兄妹重新相遇。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 11,
                          "paragraphEnd": 15
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 4,
                          "sentenceStart": 9
                      }
                  ]
              },
              "alt": {
                  "en": "The sister sits among six swans with asters, half-sewn shirts, and a moon-clock marking her silent vow.",
                  "zh": "妹妹坐在六只天鹅之间，身旁有紫菀、未完成的衬衫和象征沉默誓言的月钟。"
              },
              "caption": {
                  "en": "Six years of silence become a quiet vow stitched in flowers.",
                  "zh": "六年的沉默，化作一针一线缝进花朵里的誓言。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 15
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 0,
                          "sentenceEnd": 13
                      }
                  ]
              },
              "alt": {
                  "en": "The silent sister sews flower shirts on a wide tree branch while respectful hunters wait below.",
                  "zh": "沉默的妹妹坐在宽阔树枝上缝花衬衫，猎人们在树下保持距离等待。"
              },
              "caption": {
                  "en": "Even when found, she keeps sewing and keeps her promise.",
                  "zh": "即使被发现，她仍继续缝制，也继续守着诺言。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 16
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 13
                      }
                  ]
              },
              "alt": {
                  "en": "In a quiet palace room, the king offers a cloak while the silent queen keeps sewing white flower shirts.",
                  "zh": "安静的宫殿房间里，国王递来披风，沉默的王后继续缝着白色花衬衫。"
              },
              "caption": {
                  "en": "Palace life changes around her, but the task stays in her hands.",
                  "zh": "宫廷生活在她身边变化，可任务仍握在她手中。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-09.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 17
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 6
                      }
                  ]
              },
              "alt": {
                  "en": "False accusations appear as sealed scrolls and shadowy nursery symbols while the children rest safely in glowing cradles.",
                  "zh": "诬告化作封印卷轴和育儿室影子，孩子们安全地躺在发光摇篮里。"
              },
              "caption": {
                  "en": "The accusation is symbolic; the children remain warm and protected.",
                  "zh": "诬告只用象征表现，孩子们依然温暖安全。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-10.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 18
                      },
                      {
                          "paragraphIndex": 19,
                          "sentenceStart": 0,
                          "sentenceEnd": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 7,
                          "sentenceStart": 0,
                          "sentenceEnd": 9
                      }
                  ]
              },
              "alt": {
                  "en": "On a flowered courtyard platform, six swans fly down as the almost-finished shirts shine in the queen's hands.",
                  "zh": "花朵装点的庭院平台上，六只天鹅飞下，王后手中的衬衫发出光芒。"
              },
              "caption": {
                  "en": "No fire or punishment is shown; the last day becomes a rescue of wings and shirts.",
                  "zh": "画面不出现火刑或惩罚，最后一天变成羽翼和衬衫的救援。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_six_swans/scene-11.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 19,
                          "sentenceStart": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 7,
                          "sentenceStart": 9
                      }
                  ]
              },
              "alt": {
                  "en": "The queen reunites with her restored brothers, the safe children, and the king in a bright palace garden.",
                  "zh": "王后在明亮的宫廷花园里，与恢复人形的兄弟、安全归来的孩子和国王团聚。"
              },
              "caption": {
                  "en": "Truth returns with the brothers, and the family finds peace.",
                  "zh": "真相随着兄弟们归来，家庭终于重获安宁。"
              }
          }
      ]
  },
  "grimm/sleeping_beauty": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0
                      },
                      {
                          "paragraphIndex": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0
                      }
                  ]
              },
              "alt": {
                  "en": "A chibi king and queen smile beside a palace pond where a frog and fish ripple promise a child, while a feast glows behind them.",
                  "zh": "大头卡通国王和王后在宫殿池塘旁微笑，青蛙和小鱼的涟漪预告孩子的到来，远处宴会灯光温暖。"
              },
              "caption": {
                  "en": "A wish by the water becomes a promise, and the palace prepares a joyful feast.",
                  "zh": "水边的愿望变成承诺，宫殿也准备起欢乐的宴会。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 1
                      }
                  ]
              },
              "alt": {
                  "en": "Twelve wise women bless the baby princess around a cradle while the thirteenth figure turns the curse into a purple sleep ribbon.",
                  "zh": "十二位智慧女巫围着摇篮祝福小公主，第十三位身影把咒语化作紫色睡眠丝带。"
              },
              "caption": {
                  "en": "The blessings gather around the cradle, and even the curse is softened into sleep magic.",
                  "zh": "祝福围绕摇篮聚拢，就连咒语也被柔化成睡眠魔法。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 3
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 0,
                          "sentenceEnd": 6
                      }
                  ]
              },
              "alt": {
                  "en": "The grown princess explores a quiet castle stair with a glowing golden key and finds a tiny old tower door.",
                  "zh": "长大的公主拿着发光金钥匙探索安静的城堡楼梯，发现一扇古老小塔门。"
              },
              "caption": {
                  "en": "The princess grows under every blessing, then curiosity leads her to the old tower.",
                  "zh": "公主在祝福中长大，好奇心把她带到古老的宫楼。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 4
                      },
                      {
                          "paragraphIndex": 5
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 6
                      },
                      {
                          "paragraphIndex": 3
                      },
                      {
                          "paragraphIndex": 4
                      }
                  ]
              },
              "alt": {
                  "en": "In a tower room, the princess sleeps safely beside a glowing spindle as golden sparkles drift across the sleeping castle.",
                  "zh": "塔楼小屋里，公主安全地睡在发光纺锤旁，金色睡眠星光飘向整座沉睡的城堡。"
              },
              "caption": {
                  "en": "The spindle brings only enchanted sleep, shown as cushions, glow, and drifting sparkles.",
                  "zh": "纺锤带来的只是魔法沉睡，画面用软垫、光芒和星点来表现。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 6
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5
                      }
                  ]
              },
              "alt": {
                  "en": "A rose-covered thorn hedge hides the castle while distant tiny princes and blank signposts become harmless legend symbols.",
                  "zh": "玫瑰覆盖的蒺藜篱笆藏住城堡，远处小小的王子剪影和空白路牌成为无害的传说符号。"
              },
              "caption": {
                  "en": "The long legend is drawn as flowers, thorns, and distant travelers without showing harm.",
                  "zh": "漫长传说被画成花朵、篱笆和远方旅人，不直接表现伤害。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 7
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 6
                      },
                      {
                          "paragraphIndex": 7
                      }
                  ]
              },
              "alt": {
                  "en": "A hopeful prince listens to an old man near the hedge as giant friendly flowers open a path toward the hidden castle.",
                  "zh": "满怀希望的王子在篱笆旁听老爷爷讲述，巨大的友好花朵为他打开通往城堡的小路。"
              },
              "caption": {
                  "en": "When the hundred years are complete, the hedge becomes a blooming doorway.",
                  "zh": "一百年期满时，篱笆变成盛开的花门。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 8
                      },
                      {
                          "paragraphIndex": 9,
                          "sentenceStart": 0,
                          "sentenceEnd": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 8
                      },
                      {
                          "paragraphIndex": 9,
                          "sentenceStart": 0,
                          "sentenceEnd": 2
                      }
                  ]
              },
              "alt": {
                  "en": "The prince stands respectfully in the quiet tower as the princess awakens in golden light, with sleeping courtiers and animals behind them.",
                  "zh": "王子在安静塔楼中保持距离站立，公主在金色光芒中醒来，身后还有沉睡的宫廷和小动物。"
              },
              "caption": {
                  "en": "The tower wakes softly, focused on kindness, distance, and magical light.",
                  "zh": "塔楼温柔地苏醒，画面聚焦善意、距离和魔法光芒。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/sleeping_beauty/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 9,
                          "sentenceStart": 2
                      },
                      {
                          "paragraphIndex": 10
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 9,
                          "sentenceStart": 2
                      }
                  ]
              },
              "alt": {
                  "en": "The whole palace wakes in joyful layers around the prince and princess wedding, with animals, courtiers, doves, and kitchen helpers celebrating.",
                  "zh": "整座宫殿在王子和公主的婚礼周围层层苏醒，动物、宫廷众人、白鸽和厨房帮手一起庆祝。"
              },
              "caption": {
                  "en": "The spell ends in laughter, movement, and a bright wedding celebration.",
                  "zh": "魔法在笑声、行动和明亮婚礼中结束。"
              }
          }
      ]
  },
  "grimm/fundevogel_bird-foundling": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0
                      },
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 0,
                          "sentenceEnd": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0
                      },
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 0,
                          "sentenceEnd": 1
                      }
                  ]
              },
              "alt": {
                  "en": "A kind forester climbs gently toward a child sitting safely on a wide tree branch in the glowing forest.",
                  "zh": "善良的护林人温柔地爬向坐在宽树枝上的孩子，森林里洒满温暖光芒。"
              },
              "caption": {
                  "en": "The forest rescue is drawn as care and safety, with the bird far away.",
                  "zh": "森林救援被画成关怀和安全，小鸟只在远处出现。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 1
                      }
                  ]
              },
              "alt": {
                  "en": "Fundevogel and Lina play together with wooden toys and flowers in the warm forester cottage.",
                  "zh": "鸟弃儿和丽娜在温暖的护林人小屋里玩木头玩具和花环。"
              },
              "caption": {
                  "en": "Fundevogel and Lina grow like close companions in one warm home.",
                  "zh": "鸟弃儿和丽娜在同一个温暖的家里一起长大。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 2
                      }
                  ]
              },
              "alt": {
                  "en": "Old Sanna stands among many pails and harmless steam while brave Lina listens from the kitchen doorway.",
                  "zh": "老珊娜站在许多水桶和无害蒸汽之间，勇敢的丽娜从厨房门口听着。"
              },
              "caption": {
                  "en": "The danger stays offscreen, shown only by pails, steam, and Lina’s worried courage.",
                  "zh": "危险留在画面之外，只用水桶、蒸汽和丽娜担心却勇敢的神情表现。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 3
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3
                      }
                  ]
              },
              "alt": {
                  "en": "Lina and Fundevogel clasp hands beside the cottage path and prepare to flee through the sunny forest together.",
                  "zh": "丽娜和鸟弃儿在小屋小路旁牵起手，准备一起穿过阳光森林逃走。"
              },
              "caption": {
                  "en": "Their promise is simple: neither child will leave the other behind.",
                  "zh": "他们的约定很简单：谁也不会丢下谁。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 4
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 4
                      }
                  ]
              },
              "alt": {
                  "en": "The cook finds two empty little beds and flusters while bumbling servants run toward the bright forest path.",
                  "zh": "厨娘发现两张空空的小床，慌乱起来，笨拙的仆人们跑向明亮的森林小路。"
              },
              "caption": {
                  "en": "The chase begins as cottage slapstick instead of fear.",
                  "zh": "追赶从小屋里的滑稽慌乱开始，而不是恐惧。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 0,
                          "sentenceEnd": 8
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 0,
                          "sentenceEnd": 12
                      }
                  ]
              },
              "alt": {
                  "en": "Sparkling magic turns Fundevogel into a friendly rose-tree and Lina into a bright rose while pursuers stop in confusion.",
                  "zh": "闪亮魔法把鸟弃儿变成友好的玫瑰树，把丽娜变成明亮玫瑰，追赶者困惑地停下。"
              },
              "caption": {
                  "en": "The first escape blooms into roses, with no cutting or harm shown.",
                  "zh": "第一次逃脱开成玫瑰，画面不出现砍伐或伤害。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 8,
                          "sentenceEnd": 17
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 12,
                          "sentenceEnd": 21
                      }
                  ]
              },
              "alt": {
                  "en": "A tiny chapel-like cottage glows with a chandelier while the cook and servants puzzle over the children’s hidden magic.",
                  "zh": "小小礼拜堂般的小屋里吊灯发光，厨娘和仆人们对孩子们隐藏起来的魔法感到困惑。"
              },
              "caption": {
                  "en": "The second escape becomes a bright little building and chandelier, hiding the children safely.",
                  "zh": "第二次逃脱变成明亮的小屋和吊灯，把孩子们安全藏好。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/fundevogel_bird-foundling/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 17
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5,
                          "sentenceStart": 21
                      }
                  ]
              },
              "alt": {
                  "en": "A cheerful duck paddles on a sparkling fishpond as the old cook tumbles into a harmless comic splash and the children stand safe on the bank.",
                  "zh": "快乐的鸭子在闪闪发光的鱼塘里划水，老厨娘跌进无害的滑稽水花，孩子们安全站在岸边。"
              },
              "caption": {
                  "en": "The last spell ends as bubbles, leaves, a duck, and a happy road home.",
                  "zh": "最后的魔法化作泡泡、叶子、鸭子和通往家的快乐小路。"
              }
          }
      ]
  },
  "grimm/king_thrusbeard": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "paragraphEnd": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0,
                          "paragraphEnd": 2
                      }
                  ]
              },
              "alt": {
                  "en": "A proud princess sits at a royal feast while polite suitors line up and react with soft cartoon surprise.",
                  "zh": "骄傲的公主坐在皇家宴会上，彬彬有礼的求婚者排成一列，露出温和夸张的惊讶表情。"
              },
              "caption": {
                  "en": "The feast begins with pride and teasing, drawn as lively palace comedy.",
                  "zh": "宴会从骄傲和嘲笑开始，被画成热闹的宫廷喜剧。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2,
                          "paragraphEnd": 4
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 2
                      }
                  ]
              },
              "alt": {
                  "en": "The princess laughs at King Thrushbeard while her father shows cartoon steam instead of threatening anger.",
                  "zh": "公主嘲笑画眉嘴国王，父亲的生气只画成卡通蒸汽，而不是可怕威胁。"
              },
              "caption": {
                  "en": "A hurtful nickname and a stern vow turn the story toward consequence.",
                  "zh": "一个伤人的绰号和严厉的誓言，让故事转向后果。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 4,
                          "paragraphEnd": 6
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3,
                          "paragraphEnd": 8
                      }
                  ]
              },
              "alt": {
                  "en": "A poor fiddler arrives at the palace gate and leaves with the uncertain princess and a small bundle.",
                  "zh": "贫穷的小提琴手来到宫门前，带着不安的公主和一个小包袱离开。"
              },
              "caption": {
                  "en": "The palace gate closes behind a difficult fairy-tale journey.",
                  "zh": "宫门在一段艰难的童话旅程后方合上。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 6,
                          "paragraphEnd": 9
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 8,
                          "paragraphEnd": 24
                      }
                  ]
              },
              "alt": {
                  "en": "On a winding road, the princess and fiddler pass a forest, meadow, and town that belong to King Thrushbeard.",
                  "zh": "在蜿蜒小路上，公主和小提琴手经过森林、草地和小镇，那里都属于画眉嘴国王。"
              },
              "caption": {
                  "en": "Every beautiful place on the road deepens the princess’s gentle regret.",
                  "zh": "路上的每一处美景，都让公主温柔地生出懊悔。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 9,
                          "paragraphEnd": 11
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 24,
                          "paragraphEnd": 33
                      }
                  ]
              },
              "alt": {
                  "en": "Inside a tiny hut, the princess learns simple chores beside a small hearth and broom.",
                  "zh": "小小茅屋里，公主在小炉火和扫帚旁学习简单家务。"
              },
              "caption": {
                  "en": "Hardship is kept cozy and human, not cruel.",
                  "zh": "艰难生活被处理得朴素温暖，而不是残酷。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 11,
                          "paragraphEnd": 13
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 33,
                          "paragraphEnd": 39
                      }
                  ]
              },
              "alt": {
                  "en": "The princess struggles with basket reeds and a spinning wheel while pottery jars wait for the market.",
                  "zh": "公主对着篮条和纺车笨拙练习，旁边的陶罐正等着拿去集市。"
              },
              "caption": {
                  "en": "The failed work is shown with tiny bandages and a respectful comic wince.",
                  "zh": "失败的劳动只用小绷带和体面的滑稽表情来表现。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 13,
                          "paragraphEnd": 15
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 39,
                          "paragraphEnd": 41
                      }
                  ]
              },
              "alt": {
                  "en": "A clumsy rider and horse crash through the pottery stall in a harmless burst of clay pieces and dust.",
                  "zh": "笨拙的骑手和马冲过陶器摊，陶片和尘土夸张飞起，但没有人受伤。"
              },
              "caption": {
                  "en": "The market disaster becomes slapstick clay and dust, with everyone safe.",
                  "zh": "集市事故变成陶土和尘埃的滑稽闹剧，所有人都安全。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 15
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 41,
                          "paragraphEnd": 43
                      }
                  ]
              },
              "alt": {
                  "en": "The princess works with dignity in the warm palace kitchen, stirring soup and packing small covered jars.",
                  "zh": "公主在温暖的宫廷厨房里有尊严地工作，搅汤并装好几个带盖小罐。"
              },
              "caption": {
                  "en": "Even as a kitchen maid, she is drawn as capable and dignified.",
                  "zh": "即使成了厨房帮工，她也被画得能干而有尊严。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-09.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 16,
                          "paragraphEnd": 18
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 43
                      }
                  ]
              },
              "alt": {
                  "en": "At a glowing palace celebration, the princess in a simple apron watches dancers and reflects quietly near the doorway.",
                  "zh": "明亮的宫廷庆典上，穿着朴素围裙的公主站在门边，看着舞会安静反思。"
              },
              "caption": {
                  "en": "The celebration shines, but the doorway holds a quiet lesson in humility.",
                  "zh": "庆典灯火辉煌，而门边藏着一堂安静的谦卑课。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-10.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 18
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 44,
                          "paragraphEnd": 46
                      }
                  ]
              },
              "alt": {
                  "en": "Small jars spill in the ballroom as King Thrushbeard reveals the disguises with a kind gesture and the crowd stays gentle.",
                  "zh": "小罐子在舞厅里洒开，画眉嘴国王用温和手势揭开伪装，人群保持善意。"
              },
              "caption": {
                  "en": "The reveal is a moment of surprise and truth, not public cruelty.",
                  "zh": "揭示真相是一刻惊讶与坦白，而不是公开羞辱。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/king_thrusbeard/scene-11.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 19
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 46,
                          "paragraphEnd": 49
                      }
                  ]
              },
              "alt": {
                  "en": "The princess and King Thrushbeard reconcile in a bright palace garden while attendants bring festive clothes.",
                  "zh": "公主和画眉嘴国王在明亮的宫廷花园里和解，侍从送来节日礼服。"
              },
              "caption": {
                  "en": "The ending focuses on apology, comfort, and a warmer celebration.",
                  "zh": "结尾聚焦道歉、安慰和更温暖的庆祝。"
              }
          }
      ]
  },
  "grimm/the_knapsack_the_hat_and_the_horn": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 0,
                          "sentenceEnd": 3
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0,
                          "paragraphEnd": 2
                      }
                  ]
              },
              "alt": {
                  "en": "Three poor brothers leave a small cottage with bundles and walk hopefully along a warm country road.",
                  "zh": "三个贫穷兄弟背着小包袱离开小屋，沿着温暖的乡间小路满怀希望地出发。"
              },
              "caption": {
                  "en": "The journey begins with worry, hope, and three small bundles.",
                  "zh": "旅程从担忧、希望和三个小包袱开始。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 3,
                          "sentenceEnd": 13
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 2,
                          "paragraphEnd": 3
                      },
                      {
                          "paragraphIndex": 3,
                          "sentenceStart": 0,
                          "sentenceEnd": 2
                      }
                  ]
              },
              "alt": {
                  "en": "Silver and gold sparkle on a mountain path while the two older brothers stop and the youngest continues onward.",
                  "zh": "山路上银子和金子闪闪发光，两个哥哥停下脚步，最小的弟弟继续向前。"
              },
              "caption": {
                  "en": "Treasure tempts the older brothers, but the youngest still wants the road.",
                  "zh": "财宝诱惑了两个哥哥，可最小的弟弟仍选择远方的道路。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 13,
                          "sentenceEnd": 20
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3,
                          "sentenceStart": 2,
                          "sentenceEnd": 12
                      }
                  ]
              },
              "alt": {
                  "en": "The youngest brother finds a glowing wishing-cloth on a stump in an endless magical forest.",
                  "zh": "最小的弟弟在无边魔法森林里的树桩上发现了一块发光的如愿桌布。"
              },
              "caption": {
                  "en": "The endless forest gives him his first strange gift.",
                  "zh": "无边森林送给他第一件奇妙礼物。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 20,
                          "sentenceEnd": 25
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3,
                          "sentenceStart": 12,
                          "sentenceEnd": 18
                      }
                  ]
              },
              "alt": {
                  "en": "A cozy feast appears on the wishing-cloth while the young traveler looks toward the road again.",
                  "zh": "温暖宴席出现在如愿桌布上，年轻旅人却再次望向前方道路。"
              },
              "caption": {
                  "en": "The cloth can fill a table, but adventure still calls.",
                  "zh": "桌布能摆满一桌食物，可冒险仍在召唤。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 25,
                          "sentenceEnd": 40
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 4,
                          "paragraphEnd": 7
                      }
                  ]
              },
              "alt": {
                  "en": "At a charcoal-burner’s hut, the traveler shares a magic feast while an old knapsack glows between them.",
                  "zh": "在烧炭人的小屋旁，旅人分享魔法宴席，一个旧背囊在两人之间微微发光。"
              },
              "caption": {
                  "en": "A rustic feast turns into the first risky bargain.",
                  "zh": "朴素的森林宴席，变成第一场冒险交易。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 40,
                          "sentenceEnd": 48
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 7,
                          "paragraphEnd": 8
                      },
                      {
                          "paragraphIndex": 8,
                          "sentenceStart": 0,
                          "sentenceEnd": 9
                      }
                  ]
              },
              "alt": {
                  "en": "A magic knapsack opens and tiny toy-like soldiers march out in sparkles to retrieve the wishing-cloth.",
                  "zh": "魔法背囊打开，小小玩具兵在星光中列队走出，去取回如愿桌布。"
              },
              "caption": {
                  "en": "The soldiers are toy-like symbols, with dust puffs instead of harm.",
                  "zh": "士兵被画成玩具般的象征，只有尘土小云，没有伤害。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 48,
                          "sentenceEnd": 58
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 8,
                          "sentenceStart": 9,
                          "sentenceEnd": 12
                      },
                      {
                          "paragraphIndex": 9,
                          "paragraphEnd": 10
                      },
                      {
                          "paragraphIndex": 10,
                          "sentenceStart": 0,
                          "sentenceEnd": 4
                      }
                  ]
              },
              "alt": {
                  "en": "A second charcoal-burner offers a glowing old hat while tiny cannon-cloud magic floats above it.",
                  "zh": "第二个烧炭人递出一顶发光旧帽，帽子上方浮着小小的炮云魔法。"
              },
              "caption": {
                  "en": "The hat’s power is shown as soft pop-clouds, not real battle.",
                  "zh": "帽子的力量被画成柔软的爆云，而不是真实战争。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 58,
                          "sentenceEnd": 63
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 10,
                          "sentenceStart": 4,
                          "sentenceEnd": 14
                      }
                  ]
              },
              "alt": {
                  "en": "The traveler holds the knapsack, hat, and glowing horn together beside a warm charcoal-burner fire.",
                  "zh": "旅人在温暖的烧炭人火堆旁，同时拿着背囊、帽子和发光号角。"
              },
              "caption": {
                  "en": "Now all three curious magic items are in his hands.",
                  "zh": "现在，三件奇妙魔法物都到了他手里。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-09.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 0,
                          "sentenceEnd": 7
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 11,
                          "sentenceStart": 0,
                          "sentenceEnd": 6
                      }
                  ]
              },
              "alt": {
                  "en": "The rich brothers reject the traveler at a grand doorway while his knapsack releases toy soldiers as a warning.",
                  "zh": "富裕的哥哥们在华丽门口拒绝旅人，他的背囊放出玩具兵作为警示。"
              },
              "caption": {
                  "en": "The picture shows wounded pride and warning magic, not real violence.",
                  "zh": "画面表现受伤的自尊和警示魔法，而不是真实暴力。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-10.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 7,
                          "sentenceEnd": 10
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 11,
                          "sentenceStart": 6,
                          "sentenceEnd": 11
                      }
                  ]
              },
              "alt": {
                  "en": "The king’s troops and toy-like magic soldiers tumble through dust puffs as the hat makes harmless pop-clouds.",
                  "zh": "国王的军队和玩具般的魔法兵在尘土云里翻滚，帽子变出无害的爆云。"
              },
              "caption": {
                  "en": "Battle becomes slapstick chaos: hats, banners, dust, and no wounds.",
                  "zh": "战斗变成滑稽混乱：帽子、旗帜、尘土，没有伤口。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-11.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 10,
                          "sentenceEnd": 13
                      },
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 0,
                          "sentenceEnd": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 11,
                          "sentenceStart": 11,
                          "sentenceEnd": 15
                      },
                      {
                          "paragraphIndex": 12,
                          "sentenceStart": 0,
                          "sentenceEnd": 2
                      }
                  ]
              },
              "alt": {
                  "en": "In a tense palace hall, the traveler demands the princess and kingdom while the king and princess look worried.",
                  "zh": "紧张的宫廷大厅里，旅人要求公主和王国，国王和公主露出担忧神情。"
              },
              "caption": {
                  "en": "The forced wedding beat is staged as uneasy consequence, not romance.",
                  "zh": "被迫婚事被处理成不安的后果，而不是浪漫庆典。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-12.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 1,
                          "sentenceEnd": 9
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 12,
                          "sentenceStart": 2,
                          "sentenceEnd": 10
                      }
                  ]
              },
              "alt": {
                  "en": "The princess carefully takes the glowing knapsack while the traveler sleeps, and soft guards wait near the open gate.",
                  "zh": "公主小心拿走发光背囊，旅人睡着了，温和的守卫在敞开的宫门旁等待。"
              },
              "caption": {
                  "en": "The exile is shown as court trickery and a gate, without violence.",
                  "zh": "驱逐被画成宫廷计策和一扇门，没有暴力。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-13.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 9,
                          "sentenceEnd": 15
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 12,
                          "sentenceStart": 10,
                          "sentenceEnd": 15
                      }
                  ]
              },
              "alt": {
                  "en": "In the palace garden, the glowing hat rests on a table as the princess deceives the drowsy traveler again.",
                  "zh": "宫廷花园里，发光帽子放在桌上，公主再次骗过昏昏欲睡的旅人。"
              },
              "caption": {
                  "en": "The second trick is quiet, uneasy, and magical rather than violent.",
                  "zh": "第二次计策安静、不安且带着魔法，而不是暴力。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_knapsack_the_hat_and_the_horn/scene-14.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 15,
                          "sentenceEnd": 19
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 12,
                          "sentenceStart": 15,
                          "sentenceEnd": 19
                      }
                  ]
              },
              "alt": {
                  "en": "The traveler blows the glowing horn on a hill while distant toy-block castle walls crumble into dust clouds.",
                  "zh": "旅人在山坡上吹响发光号角，远处玩具积木般的城墙化作尘土云倒下。"
              },
              "caption": {
                  "en": "The ending’s destruction stays distant and symbolic, with bodies and harm offscreen.",
                  "zh": "结尾的毁坏保持遥远而象征化，人物伤害都留在画面之外。"
              }
          }
      ]
  },
  "grimm/roland": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/roland/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "paragraphEnd": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 0,
                          "sentenceEnd": 8
                      }
                  ]
              },
              "alt": {
                  "en": "A witch favors one daughter while the kind stepdaughter watches a bright garment and tiny shadow swirls of jealousy.",
                  "zh": "女巫偏爱一个女儿，善良的继女看着明亮衣裙和象征嫉妒的小影子旋涡。"
              },
              "caption": {
                  "en": "The jealous plan begins as whispers and shadows, not visible harm.",
                  "zh": "嫉妒的计划从低语和影子开始，而不是直接伤害。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 8,
                          "sentenceEnd": 11
                      },
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 0,
                          "sentenceEnd": 4
                      }
                  ]
              },
              "alt": {
                  "en": "Under moonlight, the good stepdaughter runs safely from the cottage toward Roland waiting with a lantern.",
                  "zh": "月光下，善良的继女安全地离开小屋，跑向提灯等待的罗兰。"
              },
              "caption": {
                  "en": "The night escape keeps the danger behind a closed window and soft shadow.",
                  "zh": "夜晚逃离把危险留在关上的窗和柔和影子后面。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 3,
                          "paragraphEnd": 8
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 4,
                          "sentenceEnd": 7
                      },
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 0,
                          "sentenceEnd": 12
                      }
                  ]
              },
              "alt": {
                  "en": "Roland and the maiden carry the magic wand away while tiny red glowing dots answer the puzzled witch.",
                  "zh": "罗兰和少女带着魔杖离开，红色小光点替他们回答困惑的女巫。"
              },
              "caption": {
                  "en": "The red marks are magical dots, never blood or wounds.",
                  "zh": "红色痕迹只是魔法光点，绝不是血迹或伤口。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 8,
                          "paragraphEnd": 10
                      },
                      {
                          "paragraphIndex": 10,
                          "sentenceStart": 0,
                          "sentenceEnd": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 12,
                          "sentenceEnd": 22
                      }
                  ]
              },
              "alt": {
                  "en": "A surprised witch in seven-league boots reaches a magical lake where a cheerful duck paddles safely.",
                  "zh": "穿七里靴的女巫惊讶地来到魔法湖边，一只快乐的鸭子安全地划水。"
              },
              "caption": {
                  "en": "The chase turns the lovers into lake and duck, completely safe and hidden.",
                  "zh": "追赶让恋人变成湖和鸭子，完全安全地藏了起来。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 10,
                          "sentenceStart": 1,
                          "sentenceEnd": 6
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 2,
                          "sentenceStart": 22,
                          "sentenceEnd": 29
                      }
                  ]
              },
              "alt": {
                  "en": "Roland plays the fiddle while a glowing flower hides the maiden and the witch dances dizzily in a thorn hedge.",
                  "zh": "罗兰拉起小提琴，发光花朵藏着少女，女巫在蒺藜篱笆里晕乎乎地跳舞。"
              },
              "caption": {
                  "en": "The thorn hedge is slapstick dancing and flowers, not wounds.",
                  "zh": "蒺藜篱笆被画成滑稽舞蹈和花朵，而不是伤口。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 11,
                          "paragraphEnd": 13
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3,
                          "paragraphEnd": 5
                      }
                  ]
              },
              "alt": {
                  "en": "Memory fog surrounds Roland as he walks away, while the faithful maiden waits beside a red milestone and glowing flower.",
                  "zh": "罗兰走远时被记忆迷雾环绕，忠诚的少女在红色界碑和发光花朵旁等待。"
              },
              "caption": {
                  "en": "Forgetting is shown as blue fog and a lonely flower, gently and safely.",
                  "zh": "遗忘被画成蓝色迷雾和孤单花朵，温柔而安全。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 13
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5
                      }
                  ]
              },
              "alt": {
                  "en": "A shepherd brings the glowing flower home while invisible magic tidies his cozy cottage.",
                  "zh": "牧羊人把发光花朵带回家，看不见的魔法把温暖小屋整理得井井有条。"
              },
              "caption": {
                  "en": "The flower brings quiet, helpful housework magic.",
                  "zh": "花朵带来安静又贴心的家务魔法。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 14
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 6
                      }
                  ]
              },
              "alt": {
                  "en": "The shepherd covers the glowing flower with white cloth as the faithful maiden appears in warm sparkles.",
                  "zh": "牧羊人用白布盖住发光花朵，忠诚的少女在温暖星光中显现。"
              },
              "caption": {
                  "en": "The spell breaks respectfully, with distance and golden light.",
                  "zh": "魔法在尊重的距离和金色光芒中解除。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-09.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 15
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 7,
                          "sentenceStart": 0,
                          "sentenceEnd": 4
                      }
                  ]
              },
              "alt": {
                  "en": "The faithful maiden sings before wedding guests while Roland begins to remember through golden sparkles.",
                  "zh": "忠诚的少女在婚礼宾客前歌唱，罗兰在金色星光中开始想起往事。"
              },
              "caption": {
                  "en": "Her song carries the memory back through the crowded hall.",
                  "zh": "她的歌声穿过拥挤大厅，把记忆带了回来。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/roland/scene-10.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 16
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 7,
                          "sentenceStart": 4,
                          "sentenceEnd": 9
                      }
                  ]
              },
              "alt": {
                  "en": "Roland remembers the true bride and celebrates with the faithful maiden beneath flowers and lanterns.",
                  "zh": "罗兰想起真正的新娘，与忠诚的少女在鲜花和灯笼下庆祝。"
              },
              "caption": {
                  "en": "Memory returns, and the faithful pair reach a warm wedding ending.",
                  "zh": "记忆归来，忠诚的两人迎来温暖的婚礼结局。"
              }
          }
      ]
  },
  "grimm/the_dog_and_the_sparrow": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 0,
                          "sentenceEnd": 5
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 0,
                          "sentenceEnd": 5
                      }
                  ]
              },
              "alt": {
                  "en": "A tired but gentle dog leaves a farmhouse road and meets a helpful sparrow on a fence.",
                  "zh": "疲惫却温顺的狗离开农舍小路，在篱笆上遇见一只乐于帮忙的麻雀。"
              },
              "caption": {
                  "en": "A hungry dog finds a small friend on the road.",
                  "zh": "饥饿的狗在路上遇见了小小的朋友。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 5
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0,
                          "sentenceStart": 5
                      }
                  ]
              },
              "alt": {
                  "en": "The sparrow guides the dog past warm town shops where bread and wrapped food bundles appear.",
                  "zh": "麻雀带着狗经过温暖的小镇店铺，面包和包好的食物出现了。"
              },
              "caption": {
                  "en": "The help is drawn as mischievous caution, not a lesson to steal.",
                  "zh": "这份帮助画成带提醒意味的淘气，而不是鼓励偷拿。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 0,
                          "sentenceEnd": 15
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 1,
                          "paragraphEnd": 3
                      }
                  ]
              },
              "alt": {
                  "en": "A sparrow warns a carter near a paused wagon while the dog rests under a soft blanket-like glow.",
                  "zh": "麻雀在停住的马车旁警告车夫，狗在柔和毯子般的光影下休息。"
              },
              "caption": {
                  "en": "The sad road moment stays symbolic, with no impact or injury shown.",
                  "zh": "悲伤的路上瞬间只作象征表现，不画撞击或伤口。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 15,
                          "sentenceEnd": 26
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3
                      }
                  ]
              },
              "alt": {
                  "en": "A tiny purple grape-wine leak drips from a cask as the carter slips in slapstick and a horse icon fades safely in stars.",
                  "zh": "木桶漏出一点紫色葡萄酒，车夫滑稽地踉跄，马形图标在星星中安全淡去。"
              },
              "caption": {
                  "en": "The revenge begins as cautionary symbols instead of harm.",
                  "zh": "复仇开端被处理成警示符号，而不是伤害。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 1,
                          "sentenceStart": 26
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 4
                      }
                  ]
              },
              "alt": {
                  "en": "More casks and horse-shaped charms fade into safe stars while the sparrow points the carter toward home.",
                  "zh": "更多木桶和马形小符号在星星中淡去，麻雀指向车夫的家。"
              },
              "caption": {
                  "en": "The losses become icons and offscreen consequences.",
                  "zh": "损失被画成图标和画面外的后果。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 5
                      }
                  ]
              },
              "alt": {
                  "en": "A flock of birds fills the granary and eats corn while the sparrow watches sternly and the household gasps.",
                  "zh": "一群鸟挤满粮仓吃玉米，麻雀严肃地看着，屋里的人惊讶不已。"
              },
              "caption": {
                  "en": "The attic turns into a noisy cautionary swarm.",
                  "zh": "阁楼变成一阵热闹的警示鸟群。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 3,
                          "sentenceStart": 0,
                          "sentenceEnd": 8
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 6
                      },
                      {
                          "paragraphIndex": 7,
                          "sentenceStart": 0,
                          "sentenceEnd": 1
                      }
                  ]
              },
              "alt": {
                  "en": "The carter and wife chase the sparrow through a messy room of rounded broken props and dust puffs.",
                  "zh": "车夫和妻子在满是圆钝碎道具和尘土云的房间里追麻雀。"
              },
              "caption": {
                  "en": "House destruction becomes slapstick clutter, not frightening realism.",
                  "zh": "屋里的破坏变成滑稽杂乱，而不是可怕写实。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_dog_and_the_sparrow/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 3,
                          "sentenceStart": 8
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 7,
                          "sentenceStart": 1
                      }
                  ]
              },
              "alt": {
                  "en": "The sparrow flies safely back to a quiet sunset nest while a puff cloud, fallen hat, and dropped spoon symbolize the ending.",
                  "zh": "麻雀安全飞回宁静的夕阳鸟巢，烟尘云、落帽和掉下的木勺象征结局。"
              },
              "caption": {
                  "en": "The final punishment remains offscreen; the sparrow's safe return closes the tale.",
                  "zh": "最后惩罚留在画面外，麻雀安全归巢结束故事。"
              }
          }
      ]
  },
  "grimm/the_golden_bird": {
      "scenes": [
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-01.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 0
                      },
                      {
                          "paragraphIndex": 1
                      },
                      {
                          "paragraphIndex": 2
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 0
                      }
                  ]
              },
              "alt": {
                  "en": "The youngest chibi son watches a golden bird drop a glowing feather under a golden apple tree.",
                  "zh": "最小的儿子在金苹果树下看守，看见金鸟飞来并落下一根发光羽毛。"
              },
              "caption": {
                  "en": "The golden apples vanish night after night until the youngest son sees the glittering bird and brings its feather to the king.",
                  "zh": "金苹果一夜夜消失，直到最小的儿子看见闪耀的金鸟，并把金羽毛带到国王面前。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-02.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 3,
                          "paragraphEnd": 7
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 1
                      },
                      {
                          "paragraphIndex": 2
                      }
                  ]
              },
              "alt": {
                  "en": "Two older chibi brothers ignore the fox and choose the bright merry inn.",
                  "zh": "两个哥哥不听狐狸劝告，走向灯火通明的热闹旅店。"
              },
              "caption": {
                  "en": "The elder brothers reject the fox's advice and are drawn into the merry inn, forgetting the golden bird.",
                  "zh": "两个哥哥拒绝狐狸的忠告，被热闹旅店吸引，渐渐忘记了寻找金鸟的任务。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-03.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 7,
                          "paragraphEnd": 11
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 3
                      },
                      {
                          "paragraphIndex": 4,
                          "sentenceStart": 0,
                          "sentenceEnd": 2
                      }
                  ]
              },
              "alt": {
                  "en": "The kind youngest son rides the friendly fox tail toward the humble inn.",
                  "zh": "善良的小儿子骑在狐狸尾巴上，赶往朴素的小旅店。"
              },
              "caption": {
                  "en": "The youngest son spares the fox, follows its counsel, and chooses the humble inn instead of the tempting one.",
                  "zh": "小儿子放过狐狸，听从它的忠告，选择了朴素的小旅店。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-04.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 11,
                          "paragraphEnd": 14
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 4,
                          "sentenceStart": 2
                      },
                      {
                          "paragraphIndex": 5
                      }
                  ]
              },
              "alt": {
                  "en": "The youngest son moves the golden bird from a wooden cage toward a fancy golden cage as guards wake.",
                  "zh": "小儿子把金鸟从木笼移向金笼，惊醒了守卫。"
              },
              "caption": {
                  "en": "He finds the golden bird, but the beautiful golden cage tempts him into a mistake and the guards wake up.",
                  "zh": "他找到了金鸟，却被漂亮的金笼诱惑而犯错，守卫们随即醒来。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-05.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 14,
                          "paragraphEnd": 17
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 6
                      },
                      {
                          "paragraphIndex": 7
                      }
                  ]
              },
              "alt": {
                  "en": "The youngest son reaches for a golden saddle beside a shining golden horse while the fox worries.",
                  "zh": "小儿子在金马旁伸手去拿金马鞍，狐狸担心地看着。"
              },
              "caption": {
                  "en": "The fox helps again, but the prince chooses the glittering saddle and is caught a second time.",
                  "zh": "狐狸再次帮助他，可他又选择了闪亮的金马鞍，第二次被抓住。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-06.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 17
                      },
                      {
                          "paragraphIndex": 18
                      },
                      {
                          "paragraphIndex": 19,
                          "sentenceStart": 0,
                          "sentenceEnd": 1
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 8
                      },
                      {
                          "paragraphIndex": 9
                      }
                  ]
              },
              "alt": {
                  "en": "The blonde chibi princess asks to say farewell while sleepy palace guards begin to wake.",
                  "zh": "金发公主请求告别，远处的宫廷守卫开始醒来。"
              },
              "caption": {
                  "en": "The fox warns him about the princess, yet pity makes him delay, and the palace wakes around them.",
                  "zh": "狐狸提醒他不要耽搁，可他心软答应公主告别，宫殿也因此醒了过来。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-07.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 19,
                          "sentenceStart": 1
                      },
                      {
                          "paragraphIndex": 20
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 10
                      }
                  ]
              },
              "alt": {
                  "en": "The fox magically removes the mountain before the golden castle by sunrise.",
                  "zh": "狐狸在日出前用魔法移走了城堡窗前的大山。"
              },
              "caption": {
                  "en": "A new impossible task appears, but the fox clears the mountain overnight and the princess is allowed to leave.",
                  "zh": "新的难题出现了，狐狸却在一夜之间移走大山，公主终于得以离开。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-08.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 21
                      },
                      {
                          "paragraphIndex": 22,
                          "sentenceStart": 0,
                          "sentenceEnd": 3
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 11
                      },
                      {
                          "paragraphIndex": 12
                      },
                      {
                          "paragraphIndex": 13
                      }
                  ]
              },
              "alt": {
                  "en": "The youngest son rides away with the princess, golden horse, and golden bird while the fox runs beside them.",
                  "zh": "小儿子带着公主、金马和金鸟飞驰离开，狐狸在旁边奔跑。"
              },
              "caption": {
                  "en": "By following the fox's clever plan, he wins back the golden horse and then the golden bird.",
                  "zh": "他照着狐狸的妙计，先取回金马，又取回金鸟。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-09.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 22,
                          "sentenceStart": 3
                      },
                      {
                          "paragraphIndex": 23
                      },
                      {
                          "paragraphIndex": 24
                      },
                      {
                          "paragraphIndex": 25
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 14
                      },
                      {
                          "paragraphIndex": 15
                      }
                  ]
              },
              "alt": {
                  "en": "The youngest son pays a pouch of coins to free his ragged older brothers in a village square.",
                  "zh": "小儿子在村庄广场拿出钱袋，赎回落魄的两个哥哥。"
              },
              "caption": {
                  "en": "The fox gives two warnings, but the kind young man still rescues his brothers on the road home.",
                  "zh": "狐狸留下两条忠告，可善良的小儿子还是在归途中救下了哥哥们。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-10.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 26
                      },
                      {
                          "paragraphIndex": 27
                      },
                      {
                          "paragraphIndex": 28
                      },
                      {
                          "paragraphIndex": 29,
                          "sentenceStart": 0,
                          "sentenceEnd": 3
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 16
                      },
                      {
                          "paragraphIndex": 17,
                          "sentenceStart": 0,
                          "sentenceEnd": 8
                      }
                  ]
              },
              "alt": {
                  "en": "The fox rushes to rescue the youngest son from a dry brook after the brothers steal the treasures.",
                  "zh": "哥哥们带走宝物后，狐狸赶来把小儿子从干河床边救起。"
              },
              "caption": {
                  "en": "At the brook the brothers betray him, but the dry moss keeps him safe and the fox returns to help.",
                  "zh": "在河边，哥哥们背叛了他；幸好干河床和软苔保护了他，狐狸也赶来相助。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-11.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 29,
                          "sentenceStart": 3
                      },
                      {
                          "paragraphIndex": 30
                      },
                      {
                          "paragraphIndex": 31
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 17,
                          "sentenceStart": 8
                      }
                  ]
              },
              "alt": {
                  "en": "The disguised youngest son returns as the golden bird sings, the horse eats, and the princess recognizes him.",
                  "zh": "乔装的小儿子回来后，金鸟唱歌，金马进食，公主也认出了他。"
              },
              "caption": {
                  "en": "Disguised as a poor traveler, he returns to the courtyard; the treasures awaken and the truth comes out.",
                  "zh": "他乔装成穷人回到王宫，宝物重新有了生气，真相也随之揭开。"
              }
          },
          {
              "imageSrc": "/picture-books/grimm/the_golden_bird/scene-12.webp",
              "textRangesByLanguage": {
                  "en": [
                      {
                          "paragraphIndex": 32
                      }
                  ],
                  "zh": [
                      {
                          "paragraphIndex": 18
                      }
                  ]
              },
              "alt": {
                  "en": "The red fox transforms in golden sparkles into the princess's lost brother in a sunlit forest clearing.",
                  "zh": "红狐狸在阳光林间化作金色光芒，变回公主失踪多年的哥哥。"
              },
              "caption": {
                  "en": "Long afterward, the fox is freed from enchantment and becomes the princess's lost brother, completing their happiness.",
                  "zh": "很久以后，狐狸终于解除魔法，变回公主失踪的哥哥，幸福也变得完整。"
              }
          }
      ]
  },
  "grimm/the_two_brothers": {
        "scenes": [
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-01.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              }
                        ]
                  },
                  "alt": {
                        "en": "A poor broom-maker discovers the golden bird while his twin boys peek from the forest.",
                        "zh": "贫穷的扫帚匠在森林里发现了金鸟，双胞胎男孩在一旁好奇张望。"
                  },
                  "caption": {
                        "en": "A golden bird brings wonder, envy, and the first strange turn in the lives of the twin brothers.",
                        "zh": "一只金鸟带来了奇迹，也带来了嫉妒，双胞胎兄弟的人生从此转弯。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-02.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 1
                              },
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              },
                              {
                                    "paragraphIndex": 4
                              },
                              {
                                    "paragraphIndex": 5
                              },
                              {
                                    "paragraphIndex": 6
                              }
                        ]
                  },
                  "alt": {
                        "en": "The lost twin boys meet a gentle huntsman after the golden coins appear.",
                        "zh": "金币出现后，迷路的双胞胎男孩遇见了仁慈的猎人。"
                  },
                  "caption": {
                        "en": "The boys are sent away, but a kind huntsman takes them in and raises them as his own.",
                        "zh": "兄弟俩被送走，却被善良的猎人收留，像亲生孩子一样养大。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-03.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 4
                              },
                              {
                                    "paragraphIndex": 5,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 2
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              }
                        ]
                  },
                  "alt": {
                        "en": "The foster huntsman gives the grown twin hunters bright knives before their journey.",
                        "zh": "养父猎人在双胞胎长大后，把闪亮的刀交给他们踏上旅程。"
                  },
                  "caption": {
                        "en": "When their training is complete, the twins receive dogs, gold, and a magic knife for their future paths.",
                        "zh": "学艺完成后，双胞胎得到猎狗、金币和能指示命运的魔法刀。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-04.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 5,
                                    "sentenceStart": 2
                              },
                              {
                                    "paragraphIndex": 6
                              },
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              },
                              {
                                    "paragraphIndex": 9
                              },
                              {
                                    "paragraphIndex": 10
                              },
                              {
                                    "paragraphIndex": 11
                              },
                              {
                                    "paragraphIndex": 12
                              },
                              {
                                    "paragraphIndex": 13
                              },
                              {
                                    "paragraphIndex": 14
                              },
                              {
                                    "paragraphIndex": 15
                              },
                              {
                                    "paragraphIndex": 16
                              },
                              {
                                    "paragraphIndex": 17
                              },
                              {
                                    "paragraphIndex": 18
                              },
                              {
                                    "paragraphIndex": 19
                              },
                              {
                                    "paragraphIndex": 20
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 9
                              },
                              {
                                    "paragraphIndex": 10
                              },
                              {
                                    "paragraphIndex": 11
                              },
                              {
                                    "paragraphIndex": 12
                              },
                              {
                                    "paragraphIndex": 13
                              },
                              {
                                    "paragraphIndex": 14
                              },
                              {
                                    "paragraphIndex": 15
                              },
                              {
                                    "paragraphIndex": 16
                              },
                              {
                                    "paragraphIndex": 17
                              },
                              {
                                    "paragraphIndex": 18
                              },
                              {
                                    "paragraphIndex": 19
                              },
                              {
                                    "paragraphIndex": 20
                              }
                        ]
                  },
                  "alt": {
                        "en": "The twin hunters spare forest animals and receive pairs of loyal young companions.",
                        "zh": "双胞胎猎人放过森林动物，得到一对对忠诚的小伙伴。"
                  },
                  "caption": {
                        "en": "Kindness turns every hunt into friendship, until each brother has a lion, bear, wolf, fox, and hare.",
                        "zh": "善意让每一次狩猎都变成友谊，兄弟俩身边聚满了狮子、熊、狼、狐狸和兔子。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-05.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 21
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 21
                              },
                              {
                                    "paragraphIndex": 22
                              }
                        ]
                  },
                  "alt": {
                        "en": "The twins part at a forest fork, leaving the shining knife in a tree.",
                        "zh": "双胞胎在森林岔路分手，把闪亮的刀插在树上。"
                  },
                  "caption": {
                        "en": "The brothers divide the animals, promise loyalty, and choose opposite roads.",
                        "zh": "兄弟俩平分动物，立下互相关爱的誓言，然后走向相反的道路。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-06.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 22
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 23
                              },
                              {
                                    "paragraphIndex": 24
                              }
                        ]
                  },
                  "alt": {
                        "en": "The younger hunter reaches a black-draped city and hears about the dragon mountain.",
                        "zh": "弟弟来到挂满黑纱的城市，听说山上的恶龙。"
                  },
                  "caption": {
                        "en": "In a grieving city, the younger brother learns that the princess is to face the dragon.",
                        "zh": "在悲伤的城市里，弟弟得知公主将被送往恶龙所在的山上。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-07.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 23
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 25
                              },
                              {
                                    "paragraphIndex": 26
                              }
                        ]
                  },
                  "alt": {
                        "en": "The hunter finds three glowing goblets and a magic sword in the mountain chapel.",
                        "zh": "猎人在山顶小教堂里发现三只发光酒杯和一把魔剑。"
                  },
                  "caption": {
                        "en": "The chapel on the dragon hill holds the strength and sword he needs for the trial.",
                        "zh": "恶龙山上的小教堂藏着他迎战所需的力量和宝剑。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-08.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 24
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 27
                              },
                              {
                                    "paragraphIndex": 28
                              }
                        ]
                  },
                  "alt": {
                        "en": "The younger hunter and his animals defeat the seven-headed dragon with harmless starry magic.",
                        "zh": "弟弟和动物伙伴用星光般的魔法战胜七头恶龙。"
                  },
                  "caption": {
                        "en": "With the animals beside him, the hunter rescues the princess and receives tokens of her thanks.",
                        "zh": "在动物伙伴帮助下，猎人救下公主，也得到她赠给伙伴们的信物。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-09.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 25
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 29
                              },
                              {
                                    "paragraphIndex": 30
                              }
                        ]
                  },
                  "alt": {
                        "en": "The hunter, princess, and animals sleep while a suspicious marshal lurks at the hill edge.",
                        "zh": "猎人、公主和动物睡着时，狡猾的礼仪官在山边窥探。"
                  },
                  "caption": {
                        "en": "While everyone rests after the battle, the marshal steals the glory and carries the princess away.",
                        "zh": "大战后大家沉沉睡去，礼仪官趁机夺走功劳，并带走了公主。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-10.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 26
                              },
                              {
                                    "paragraphIndex": 27
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 31
                              },
                              {
                                    "paragraphIndex": 32
                              }
                        ]
                  },
                  "alt": {
                        "en": "The animals use a glowing root to rescue their master as the distant city turns festive red.",
                        "zh": "动物们用发光草根救回主人，远处城市也换上喜庆红布。"
                  },
                  "caption": {
                        "en": "The faithful animals find the root of life, and a year later the hunter returns to the city.",
                        "zh": "忠诚的动物找来起死回生的草根，一年后猎人又回到那座城市。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-11.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 28
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 33
                              },
                              {
                                    "paragraphIndex": 34
                              }
                        ]
                  },
                  "alt": {
                        "en": "The little hare asks the princess for a loaf from the royal table.",
                        "zh": "小兔子来到公主椅子下，请她送来国王餐桌上的面包。"
                  },
                  "caption": {
                        "en": "The hare slips into the palace, and the princess recognizes the collar she once gave.",
                        "zh": "兔子溜进王宫，公主认出了它脖子上自己赠出的项圈。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-12.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 29,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 14
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 35,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 14
                              }
                        ]
                  },
                  "alt": {
                        "en": "The fox and wolf carry royal roast meat and vegetables from the princess.",
                        "zh": "狐狸和狼从公主那里取来王室烤肉和蔬菜。"
                  },
                  "caption": {
                        "en": "One by one, the animals prove that their true master has returned.",
                        "zh": "动物们一个接一个来到王宫，证明真正的主人已经归来。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-13.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 29,
                                    "sentenceStart": 14,
                                    "sentenceEnd": 38
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 35,
                                    "sentenceStart": 14,
                                    "sentenceEnd": 46
                              }
                        ]
                  },
                  "alt": {
                        "en": "The bear brings sweets and the lion brings wine in a comic palace commotion.",
                        "zh": "熊端来甜点，狮子取来美酒，王宫里一片滑稽忙乱。"
                  },
                  "caption": {
                        "en": "The bear and lion complete the royal meal, turning fear into a funny palace parade.",
                        "zh": "熊和狮子取齐王室餐点，让王宫里的惊慌变成热闹滑稽的游行。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-14.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 29,
                                    "sentenceStart": 38
                              },
                              {
                                    "paragraphIndex": 30,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 13
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 35,
                                    "sentenceStart": 46
                              },
                              {
                                    "paragraphIndex": 36
                              }
                        ]
                  },
                  "alt": {
                        "en": "The hunter feasts with his animals as a royal carriage arrives at the inn.",
                        "zh": "猎人与动物们在旅店用餐，王室马车也来到门外。"
                  },
                  "caption": {
                        "en": "After dining like the king, the hunter is fetched to court exactly as he requests.",
                        "zh": "像国王一样吃喝之后，猎人按自己的要求被迎进王宫。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-15.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 30,
                                    "sentenceStart": 13
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 37
                              },
                              {
                                    "paragraphIndex": 38
                              }
                        ]
                  },
                  "alt": {
                        "en": "The hunter proves the truth with the handkerchief, dragon tokens, and animal collars.",
                        "zh": "猎人用手帕、恶龙信物和动物项圈证明真相。"
                  },
                  "caption": {
                        "en": "The truth is revealed in the royal hall, and the wedding becomes a joyful celebration.",
                        "zh": "真相在王宫大厅揭开，婚礼也变成欢乐的庆典。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-16.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 31
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 39
                              },
                              {
                                    "paragraphIndex": 40
                              }
                        ]
                  },
                  "alt": {
                        "en": "A white hart leads the young king into an enchanted forest where a witch turns him to stone.",
                        "zh": "白鹿把年轻国王引入魔法森林，女巫把他和动物变成石头。"
                  },
                  "caption": {
                        "en": "The young king follows the white hart too far and falls under the witch’s stone spell.",
                        "zh": "年轻国王追着白鹿深入森林，中了女巫的石化魔法。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-17.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 32
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 41
                              }
                        ]
                  },
                  "alt": {
                        "en": "The other brother sees the half-rusted knife and is mistaken for the young king at the gate.",
                        "zh": "哥哥看到半锈半亮的刀，又在城门前被误认为年轻国王。"
                  },
                  "caption": {
                        "en": "The eastern brother reads the knife’s warning and enters the palace to rescue his twin.",
                        "zh": "向东走的哥哥从刀上看出警讯，进入王宫准备营救弟弟。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-18.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 33
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 42
                              }
                        ]
                  },
                  "alt": {
                        "en": "The brother confronts the witch and restores the stone figures to life.",
                        "zh": "哥哥识破女巫，让石像重新恢复生命。"
                  },
                  "caption": {
                        "en": "This time the witch’s trick fails, and the enchanted people and animals awaken.",
                        "zh": "这一次女巫的诡计失败了，被施法的人和动物都醒了过来。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-19.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 34
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 43
                              }
                        ]
                  },
                  "alt": {
                        "en": "Jealousy and regret are shown as red leaves while the hare brings a glowing healing root.",
                        "zh": "红叶象征嫉妒和悔恨，小兔子带回发光草根。"
                  },
                  "caption": {
                        "en": "A dark jealous moment is healed by remorse, loyalty, and the hare’s life-giving root.",
                        "zh": "一念嫉妒被悔恨、忠诚和小兔子的草根重新治愈。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_two_brothers/scene-20.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 35
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 44
                              }
                        ]
                  },
                  "alt": {
                        "en": "The queen identifies her true husband by the golden clasp on the lion’s collar.",
                        "zh": "王后凭狮子项圈上的金扣认出真正的丈夫。"
                  },
                  "caption": {
                        "en": "Both brothers return together, and the queen recognizes her husband by the lion’s golden clasp.",
                        "zh": "两兄弟一同回到王宫，王后凭狮子身上的金扣认出了自己的丈夫。"
                  }
            }
      ]
},
  "grimm/the_little_peasant": {
        "scenes": [
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-01.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 0
                              }
                        ]
                  },
                  "alt": {
                        "en": "The little peasant and his wife watch a carpenter paint a wooden calf.",
                        "zh": "小农夫和妻子看着木匠给木牛犊刷上棕色油漆。"
                  },
                  "caption": {
                        "en": "The little peasant and his wife wish for a cow, so the carpenter makes them a wooden calf.",
                        "zh": "小农夫和妻子想要一头牛，于是木匠给他们做了一只木牛犊。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-02.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 1
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 1
                              },
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              }
                        ]
                  },
                  "alt": {
                        "en": "The cowherd carries the wooden calf to pasture and later the mayor grants a real calf.",
                        "zh": "牧牛人把木牛犊抱到牧场，后来镇长判给小农夫一头真牛。"
                  },
                  "caption": {
                        "en": "The wooden calf vanishes from the pasture, and the village judgment gives the couple a real calf.",
                        "zh": "木牛犊在牧场不见了，镇长的裁决让夫妇俩得到了一头真牛犊。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-03.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 2
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 4
                              }
                        ]
                  },
                  "alt": {
                        "en": "The little peasant carries a cowhide bundle with a rescued raven through rain toward the mill.",
                        "zh": "小农夫冒雨走向磨坊，怀里牛皮包裹着被救起的乌鸦。"
                  },
                  "caption": {
                        "en": "On the way to sell the hide, he shelters a wounded raven and reaches the mill in a storm.",
                        "zh": "卖牛皮的路上，他救起受伤的乌鸦，在暴雨中来到磨坊。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-04.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 3
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 5
                              }
                        ]
                  },
                  "alt": {
                        "en": "The raven seems to reveal hidden food in the mill kitchen while everyone reacts in surprise.",
                        "zh": "乌鸦像是在预言藏起来的食物，磨坊厨房里众人惊讶不已。"
                  },
                  "caption": {
                        "en": "The peasant turns the raven’s croaks into “prophecies” that uncover the hidden feast.",
                        "zh": "小农夫把乌鸦的叫声说成“预言”，一一找出藏起来的美食。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-05.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 4
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 6
                              }
                        ]
                  },
                  "alt": {
                        "en": "A flustered black-coated visitor tumbles from the cupboard as coins sparkle on the table.",
                        "zh": "黑衣客从柜子里慌张钻出，桌上的金币闪闪发光。"
                  },
                  "caption": {
                        "en": "The fifth secret becomes a cupboard surprise, and the peasant leaves with a pouch of coins.",
                        "zh": "第五个秘密变成柜子里的滑稽惊喜，小农夫带着一袋金币离开。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-06.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 5
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 7
                              }
                        ]
                  },
                  "alt": {
                        "en": "Rich villagers bring many hide bundles to market and receive only tiny coins.",
                        "zh": "富农们把一捆捆牛皮带到市场，却只换到很少的钱。"
                  },
                  "caption": {
                        "en": "The rich peasants copy the story without the luck or wit, and their plan disappoints them.",
                        "zh": "富农们只学表面，没有好运和机智，结果大失所望。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-07.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 6
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 8
                              }
                        ]
                  },
                  "alt": {
                        "en": "The little peasant escapes a barrel while a shepherd dreams of becoming mayor and sheep follow.",
                        "zh": "小农夫从木桶旁脱身，牧羊人梦想当镇长，羊群跟在一边。"
                  },
                  "caption": {
                        "en": "When danger comes in a barrel, the peasant’s quick words let him escape with a flock of sheep.",
                        "zh": "木桶里的危险被小农夫几句话化解，他带着羊群脱身。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_little_peasant/scene-08.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 7
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 9
                              }
                        ]
                  },
                  "alt": {
                        "en": "The little peasant returns with sheep while villagers mistake cloud reflections for lambs.",
                        "zh": "小农夫赶羊回村，村民把河里的白云倒影看成羊群。"
                  },
                  "caption": {
                        "en": "The cloud-sheep reflection becomes the final trick, and the little peasant ends as the richest man in the village.",
                        "zh": "白云倒影成了最后的诡计，小农夫最后成了村里最富有的人。"
                  }
            }
      ]
},
  "grimm/the_queen_bee": {
        "scenes": [
            {
                  "imageSrc": "/picture-books/grimm/the_queen_bee/scene-01.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 0
                              }
                        ]
                  },
                  "alt": {
                        "en": "Two older princes tease small kind Witling on a forest road.",
                        "zh": "两个哥哥在森林路上嘲笑善良的小王子。"
                  },
                  "caption": {
                        "en": "Witling follows his reckless brothers into the world, even though they laugh at his gentle nature.",
                        "zh": "小王子跟着鲁莽的哥哥们去闯世界，尽管他们嘲笑他的善良。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_queen_bee/scene-02.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 1
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 1
                              }
                        ]
                  },
                  "alt": {
                        "en": "Witling protects an anthill while ants carry their eggs safely.",
                        "zh": "小王子保护蚁穴，小蚂蚁安全搬运蚁卵。"
                  },
                  "caption": {
                        "en": "When the elder brothers want to disturb the ants, Witling asks them to leave the little creatures in peace.",
                        "zh": "哥哥们想扰乱蚂蚁时，小王子请求他们让小生命安宁生活。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_queen_bee/scene-03.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              },
                              {
                                    "paragraphIndex": 4
                              }
                        ]
                  },
                  "alt": {
                        "en": "Witling protects ducks on the lake and bees in a honey tree.",
                        "zh": "小王子保护湖里的鸭子和树洞里的蜜蜂。"
                  },
                  "caption": {
                        "en": "He next saves the ducks and bees, choosing mercy over appetite and greed.",
                        "zh": "接着他又救下鸭子和蜜蜂，选择怜悯而不是贪心。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_queen_bee/scene-04.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 4
                              },
                              {
                                    "paragraphIndex": 5
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 5
                              },
                              {
                                    "paragraphIndex": 6
                              },
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              },
                              {
                                    "paragraphIndex": 9
                              },
                              {
                                    "paragraphIndex": 10
                              }
                        ]
                  },
                  "alt": {
                        "en": "In the enchanted castle, ants help Witling gather glowing pearls from moss.",
                        "zh": "在魔法城堡里，蚂蚁帮小王子从苔藓中找齐珍珠。"
                  },
                  "caption": {
                        "en": "The castle’s first task seems impossible until the grateful ants gather every pearl before sunset.",
                        "zh": "城堡的第一项任务看似不可能，感恩的蚂蚁却在日落前找齐了所有珍珠。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_queen_bee/scene-05.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 6
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 11
                              }
                        ]
                  },
                  "alt": {
                        "en": "Saved ducks dive into the lake and bring Witling a shining golden key.",
                        "zh": "被救过的鸭子潜入湖中，为小王子带回金钥匙。"
                  },
                  "caption": {
                        "en": "For the second task, the ducks he spared dive deep and return with the princess’s key.",
                        "zh": "第二项任务中，被他救过的鸭子潜入湖底，带回了公主的钥匙。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_queen_bee/scene-06.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 12
                              },
                              {
                                    "paragraphIndex": 13
                              }
                        ]
                  },
                  "alt": {
                        "en": "The queen bee identifies the honey-eating princess and the castle awakens in golden sparkles.",
                        "zh": "蜂王认出吃过蜂蜜的小公主，城堡在金色光芒中苏醒。"
                  },
                  "caption": {
                        "en": "The queen bee finds the youngest princess, the spell breaks, and kindness receives its happy ending.",
                        "zh": "蜂王找到了小公主，魔法解除，善良终于得到幸福的结局。"
                  }
            }
      ]
},
  "grimm/the_three_feathers": {
        "scenes": [
            {
                  "imageSrc": "/picture-books/grimm/the_three_feathers/scene-01.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              },
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              },
                              {
                                    "paragraphIndex": 4
                              },
                              {
                                    "paragraphIndex": 5
                              },
                              {
                                    "paragraphIndex": 6
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              },
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              }
                        ]
                  },
                  "alt": {
                        "en": "The old king blows three feathers while the youngest prince discovers a trapdoor.",
                        "zh": "老国王吹起三片羽毛，小王子在草地上发现地板门。"
                  },
                  "caption": {
                        "en": "Three feathers choose three roads, and the youngest prince’s feather falls beside a hidden door.",
                        "zh": "三片羽毛指向三条路，小王子的羽毛落在一扇隐藏的小门旁。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_three_feathers/scene-02.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              },
                              {
                                    "paragraphIndex": 9
                              },
                              {
                                    "paragraphIndex": 10
                              },
                              {
                                    "paragraphIndex": 11
                              },
                              {
                                    "paragraphIndex": 12
                              },
                              {
                                    "paragraphIndex": 13
                              },
                              {
                                    "paragraphIndex": 14,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 4
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 4
                              },
                              {
                                    "paragraphIndex": 5
                              },
                              {
                                    "paragraphIndex": 6
                              },
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              }
                        ]
                  },
                  "alt": {
                        "en": "The friendly toad queen gives the youngest prince a beautiful carpet from a great box.",
                        "zh": "友善的蟾蜍女王从大箱子里拿出美丽地毯交给小王子。"
                  },
                  "caption": {
                        "en": "Below the trapdoor, the toads give him a carpet finer than anything his brothers bring home.",
                        "zh": "地板门下，蟾蜍们送给他一块远胜哥哥们带回来的美丽地毯。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_three_feathers/scene-03.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 14,
                                    "sentenceStart": 4,
                                    "sentenceEnd": 11
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 9,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 9
                              }
                        ]
                  },
                  "alt": {
                        "en": "The toad queen opens the great box again and reveals a sparkling jewel ring.",
                        "zh": "蟾蜍女王再次打开大箱子，取出闪闪发光的宝石戒指。"
                  },
                  "caption": {
                        "en": "For the second test, the youngest prince receives a ring no goldsmith could match.",
                        "zh": "第二次比试中，小王子得到一枚任何工匠都做不出的宝石戒指。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_three_feathers/scene-04.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 14,
                                    "sentenceStart": 11
                              },
                              {
                                    "paragraphIndex": 15,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 7
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 9,
                                    "sentenceStart": 9
                              },
                              {
                                    "paragraphIndex": 10,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 9
                              }
                        ]
                  },
                  "alt": {
                        "en": "A yellow turnip coach with mice transforms as a little toad becomes a graceful maiden.",
                        "zh": "黄色萝卜车和小老鼠闪闪发光，小蟾蜍变成端庄姑娘。"
                  },
                  "caption": {
                        "en": "The third feather leads him back below, where a turnip coach and little toad transform by magic.",
                        "zh": "第三片羽毛又把他带回地下，萝卜车和小蟾蜍在魔法中改变模样。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_three_feathers/scene-05.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 15,
                                    "sentenceStart": 7,
                                    "sentenceEnd": 14
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 10,
                                    "sentenceStart": 9,
                                    "sentenceEnd": 18
                              }
                        ]
                  },
                  "alt": {
                        "en": "The castle hall prepares the hoop test with soft cushions under the ring.",
                        "zh": "王宫大厅准备跳圈比试，圆环下铺着软垫。"
                  },
                  "caption": {
                        "en": "The brothers demand one last trial, but the dangerous contest is softened into a comic tumble on cushions.",
                        "zh": "哥哥们要求最后一次比试，危险的跳圈被画成软垫上的滑稽跌倒。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_three_feathers/scene-06.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 15,
                                    "sentenceStart": 14
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 10,
                                    "sentenceStart": 18
                              }
                        ]
                  },
                  "alt": {
                        "en": "The maiden leaps gracefully through the hoop as the king crowns the youngest prince.",
                        "zh": "姑娘轻盈跃过圆环，国王为小王子加冕。"
                  },
                  "caption": {
                        "en": "The maiden leaps lightly as a deer, all objections end, and the youngest prince receives the crown.",
                        "zh": "姑娘像小鹿一样轻盈跃过圆环，争执终于停止，小王子继承了王位。"
                  }
            }
      ]
},
  "grimm/the_golden_goose": {
        "scenes": [
            {
                  "imageSrc": "/picture-books/grimm/the_golden_goose/scene-01.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              },
                              {
                                    "paragraphIndex": 2
                              },
                              {
                                    "paragraphIndex": 3
                              },
                              {
                                    "paragraphIndex": 4
                              }
                        ]
                  },
                  "alt": {
                        "en": "The older brothers refuse to share with the tiny grey forest helper and end with comic bandages.",
                        "zh": "两个哥哥不肯和灰发小老人分享食物，最后只留下滑稽绷带。"
                  },
                  "caption": {
                        "en": "The older brothers keep their fine food to themselves, and their forest plans end in comic failure.",
                        "zh": "两个哥哥舍不得分享好吃的，森林里的计划也以滑稽失败收场。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_golden_goose/scene-02.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 2
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 5
                              },
                              {
                                    "paragraphIndex": 6
                              },
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              },
                              {
                                    "paragraphIndex": 9
                              },
                              {
                                    "paragraphIndex": 10
                              },
                              {
                                    "paragraphIndex": 11
                              },
                              {
                                    "paragraphIndex": 12
                              }
                        ]
                  },
                  "alt": {
                        "en": "The kind youngest son shares his simple meal with the grey helper near a glowing old tree.",
                        "zh": "善良的小儿子在发光老树旁，把简朴午餐分给灰发老人。"
                  },
                  "caption": {
                        "en": "The youngest son shares what little he has, and the helper points him toward a treasure in the old tree.",
                        "zh": "小儿子把仅有的午餐分给老人，老人指给他老树里的宝物。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_golden_goose/scene-03.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 3
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 13
                              }
                        ]
                  },
                  "alt": {
                        "en": "At the inn, three daughters become stuck to the shining golden goose in harmless magic.",
                        "zh": "旅店里，三个女儿被金鹅的魔法轻轻粘成一串。"
                  },
                  "caption": {
                        "en": "The golden goose shines so wonderfully that curiosity turns into a funny magical chain.",
                        "zh": "金鹅闪闪发光，强烈的好奇心变成了一串滑稽的魔法队伍。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_golden_goose/scene-04.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 4
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 14
                              },
                              {
                                    "paragraphIndex": 15
                              },
                              {
                                    "paragraphIndex": 16
                              },
                              {
                                    "paragraphIndex": 17
                              }
                        ]
                  },
                  "alt": {
                        "en": "The golden-goose parade grows across a sunny field with seven people stuck together.",
                        "zh": "金鹅队伍穿过阳光田野，七个人滑稽地粘成一长串。"
                  },
                  "caption": {
                        "en": "More and more people try to pull the line apart and become part of the parade instead.",
                        "zh": "越来越多人想把队伍拉开，结果自己也成了游行的一员。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_golden_goose/scene-05.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 5
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 18
                              },
                              {
                                    "paragraphIndex": 19
                              }
                        ]
                  },
                  "alt": {
                        "en": "The serious princess laughs when the golden-goose parade reaches the castle courtyard.",
                        "zh": "严肃的公主看到金鹅队伍来到王宫庭院，终于哈哈大笑。"
                  },
                  "caption": {
                        "en": "The princess who never laughed sees the parade and laughs with delight.",
                        "zh": "从不发笑的公主看见这支队伍，终于开心地笑了起来。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_golden_goose/scene-06.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 6
                              },
                              {
                                    "paragraphIndex": 7,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 8
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 20
                              },
                              {
                                    "paragraphIndex": 21
                              },
                              {
                                    "paragraphIndex": 22
                              },
                              {
                                    "paragraphIndex": 23
                              },
                              {
                                    "paragraphIndex": 24
                              },
                              {
                                    "paragraphIndex": 25
                              },
                              {
                                    "paragraphIndex": 26
                              },
                              {
                                    "paragraphIndex": 27
                              },
                              {
                                    "paragraphIndex": 28
                              },
                              {
                                    "paragraphIndex": 29
                              },
                              {
                                    "paragraphIndex": 30
                              }
                        ]
                  },
                  "alt": {
                        "en": "Two huge friendly helpers drink the wine cellar dry and eat a mountain of bread.",
                        "zh": "两个巨大友善的帮手喝空酒窖，又吃完小山一样的面包。"
                  },
                  "caption": {
                        "en": "When the king sets impossible tasks, the grateful forest helper sends exactly the friends needed.",
                        "zh": "国王提出不可能的条件时，感恩的森林老人派来了正合适的帮手。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_golden_goose/scene-07.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 7,
                                    "sentenceStart": 8
                              },
                              {
                                    "paragraphIndex": 8
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 31
                              },
                              {
                                    "paragraphIndex": 32
                              },
                              {
                                    "paragraphIndex": 33
                              },
                              {
                                    "paragraphIndex": 34
                              },
                              {
                                    "paragraphIndex": 35
                              }
                        ]
                  },
                  "alt": {
                        "en": "A magical wheeled ship sails from river to road as the youngest son and princess approach the castle.",
                        "zh": "带轮子的魔法船从河面驶上金色道路，小儿子和公主来到城堡。"
                  },
                  "caption": {
                        "en": "The ship sails on land and water, the king can object no more, and the happy ending arrives.",
                        "zh": "水陆两用船驶来，国王再也无法阻拦，幸福结局也随之到来。"
                  }
            }
      ]
},
  "grimm/all-kinds-of-fur_allerleirauh": {
        "scenes": [
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-01.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              }
                        ]
                  },
                  "alt": {
                        "en": "The golden-haired queen rests peacefully while the king and princess stand at a respectful distance.",
                        "zh": "金发王后安静休息，国王和公主保持距离守在一旁。"
                  },
                  "caption": {
                        "en": "The queen’s final promise and the kingdom’s search begin the tale in sorrowful golden light.",
                        "zh": "王后的最后嘱托和王国的寻找，在悲伤的金色光芒中展开。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-02.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 2
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 2
                              }
                        ]
                  },
                  "alt": {
                        "en": "The councillors warn the king while the princess stands shocked beneath a protective beam of light.",
                        "zh": "大臣们警告国王，公主震惊地站在守护般的光束下。"
                  },
                  "caption": {
                        "en": "When the king makes a wrong demand, the councillors warn him and the princess seeks a way to stay safe.",
                        "zh": "国王提出错误要求时，大臣们出言警告，公主也开始寻找安全的出路。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-03.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 3
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 3
                              },
                              {
                                    "paragraphIndex": 4
                              }
                        ]
                  },
                  "alt": {
                        "en": "The princess asks for sun, moon, and star dresses and a patchwork all-fur mantle.",
                        "zh": "公主要求太阳、月亮、星星般的三件衣服和千兽皮斗篷。"
                  },
                  "caption": {
                        "en": "She asks for impossible gifts, hoping the difficult tasks will turn the king away from his plan.",
                        "zh": "她提出看似不可能完成的要求，希望这些难题能让国王打消念头。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-04.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 4
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 5
                              }
                        ]
                  },
                  "alt": {
                        "en": "The princess escapes at night with her dresses, golden keepsakes, soot disguise, and patchwork mantle.",
                        "zh": "公主夜里带着衣服、金饰、烟灰伪装和斗篷逃进森林。"
                  },
                  "caption": {
                        "en": "With no hope left in the palace, she disguises herself and flees into the forest.",
                        "zh": "王宫中已无转机，她乔装起来，逃进了森林。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-05.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 5
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 6
                              }
                        ]
                  },
                  "alt": {
                        "en": "A young king and friendly dogs discover the disguised All-Kinds-of-Fur sleeping in a hollow tree.",
                        "zh": "年轻国王和友善猎犬发现乔装的千皮兽睡在树洞里。"
                  },
                  "caption": {
                        "en": "In another kingdom’s forest, hunters find the strange fur-cloaked girl and bring her to the palace kitchen.",
                        "zh": "在另一个王国的森林里，猎人发现了披着斗篷的女孩，并把她带到王宫厨房。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-06.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 6
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 7
                              }
                        ]
                  },
                  "alt": {
                        "en": "The kitchen opens toward the first festival, where the princess appears in her sun-bright dress.",
                        "zh": "厨房通向第一次宴会，公主穿着金灿灿的太阳裙出现在门边。"
                  },
                  "caption": {
                        "en": "From her small room under the stairs, she briefly becomes the sun-bright maiden at the feast.",
                        "zh": "她从楼梯下的小屋出发，短暂化作宴会上金光闪耀的姑娘。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-07.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 7
                              },
                              {
                                    "paragraphIndex": 8
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 8
                              }
                        ]
                  },
                  "alt": {
                        "en": "The young king finds the golden ring in the soup while disguised All-Kinds-of-Fur answers quietly.",
                        "zh": "年轻国王在汤里发现了金戒指，乔装的千皮兽安静回答。"
                  },
                  "caption": {
                        "en": "The first hidden keepsake reaches the king in the soup, but she keeps her secret.",
                        "zh": "第一件隐藏的信物随着汤来到国王面前，但她仍守住秘密。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-08.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 9
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 9
                              }
                        ]
                  },
                  "alt": {
                        "en": "At the second festival, the moon-dress shines while the golden spinning wheel becomes the next clue.",
                        "zh": "第二次宴会上，月光裙闪耀，金纺轮成为新的线索。"
                  },
                  "caption": {
                        "en": "The moon-bright dress appears and vanishes, leaving another golden clue in the soup.",
                        "zh": "月光般的衣服出现又消失，只在汤里留下另一件金色线索。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-09.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 10,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 8
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 10,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 11
                              }
                        ]
                  },
                  "alt": {
                        "en": "The princess in the star dress hurries from the third festival with a glowing ring clue.",
                        "zh": "穿星光裙的公主从第三次宴会匆匆离开，手上戒指闪着光。"
                  },
                  "caption": {
                        "en": "At the third festival, the star dress and the ring leave the final trail back to the kitchen.",
                        "zh": "第三次宴会上，星光裙和戒指留下了通往厨房的最后线索。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/all-kinds-of-fur_allerleirauh/scene-10.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 10,
                                    "sentenceStart": 8
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 10,
                                    "sentenceStart": 11
                              }
                        ]
                  },
                  "alt": {
                        "en": "The star dress shines from beneath the mantle as the king recognizes the princess by the ring and reel.",
                        "zh": "星光裙从斗篷下透出，国王凭戒指和金线轴认出了公主。"
                  },
                  "caption": {
                        "en": "The final clue reveals All-Kinds-of-Fur’s true identity, and the story closes with a respectful celebration.",
                        "zh": "最后的线索揭开了千皮兽的真实身份，故事在庄重的庆祝中结束。"
                  }
            }
      ]
},
  "grimm/the_rabbits_bride": {
        "scenes": [
            {
                  "imageSrc": "/picture-books/grimm/the_rabbits_bride/scene-01.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 13
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 0
                              },
                              {
                                    "paragraphIndex": 1
                              },
                              {
                                    "paragraphIndex": 2
                              }
                        ]
                  },
                  "alt": {
                        "en": "A girl in a cabbage garden shoos away a polite white rabbit while her mother watches.",
                        "zh": "小姑娘在卷心菜园里赶走白兔，妈妈在屋旁看着。"
                  },
                  "caption": {
                        "en": "The rabbit keeps nibbling cabbages and twice invites the maiden away, but she refuses.",
                        "zh": "兔子不断来吃卷心菜，两次邀请小姑娘离开，她都拒绝了。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_rabbits_bride/scene-02.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0,
                                    "sentenceStart": 13,
                                    "sentenceEnd": 20
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 3,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 7
                              }
                        ]
                  },
                  "alt": {
                        "en": "On the third day the girl rides on the rabbit’s tail toward the little hutch.",
                        "zh": "第三天，小姑娘坐在兔子尾巴上，沿小路来到兔子家。"
                  },
                  "caption": {
                        "en": "On the third visit, the rabbit carries her down the meadow path to his hutch.",
                        "zh": "第三次来时，兔子带着她沿草地小路去了自己的家。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_rabbits_bride/scene-03.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 0,
                                    "sentenceStart": 20
                              },
                              {
                                    "paragraphIndex": 1,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 9
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 3,
                                    "sentenceStart": 7
                              },
                              {
                                    "paragraphIndex": 4,
                                    "sentenceStart": 0,
                                    "sentenceEnd": 7
                              }
                        ]
                  },
                  "alt": {
                        "en": "Rabbit guests gather under a rainbow while the lonely girl stands aside.",
                        "zh": "兔子客人聚在彩虹下，孤单的小姑娘站在一边。"
                  },
                  "caption": {
                        "en": "The guests gather under the rainbow, but the maiden is lonely and does not want to stay.",
                        "zh": "客人们聚在彩虹下，可小姑娘孤单难过，并不想留下。"
                  }
            },
            {
                  "imageSrc": "/picture-books/grimm/the_rabbits_bride/scene-04.webp",
                  "textRangesByLanguage": {
                        "en": [
                              {
                                    "paragraphIndex": 1,
                                    "sentenceStart": 9
                              },
                              {
                                    "paragraphIndex": 2
                              }
                        ],
                        "zh": [
                              {
                                    "paragraphIndex": 4,
                                    "sentenceStart": 7
                              },
                              {
                                    "paragraphIndex": 5
                              }
                        ]
                  },
                  "alt": {
                        "en": "A straw doll stirs the pot while the girl is safely on the path home and the rabbit looks sad.",
                        "zh": "稻草人替她守着锅，小姑娘已经安全回家，兔子难过地离开。"
                  },
                  "caption": {
                        "en": "She leaves a straw figure in her place and returns home, while the rabbit discovers the trick too late.",
                        "zh": "她留下稻草人替身回到妈妈身边，兔子太晚才发现这个小计谋。"
                  }
            }
      ]
},
  "grimm/the_twelve_huntsmen": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_twelve_huntsmen/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A chibi prince gives a remembrance ring to his beloved before riding away from the castle garden.",
          zh: "大头卡通王子在城堡花园里把纪念戒指交给心爱的姑娘，准备骑马离开。"
        },
        caption: {
          en: "The prince leaves his first bride a ring and rides away to answer his father’s final summons.",
          zh: "王子留下戒指作纪念，骑马赶去见病重的父亲。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_huntsmen/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The grieving maiden sits with her kind father while eleven matching companions appear around the chamber.",
          zh: "伤心的姑娘和慈祥父亲坐在房间里，周围出现十一位相貌相同的同伴。"
        },
        caption: {
          en: "When she hears of the new promise, she asks her father for eleven maidens exactly like herself.",
          zh: "听到新的婚约后，她请求父亲找来十一位和自己一模一样的姑娘。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_huntsmen/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "Twelve matching chibi huntsmen in green coats arrive at the young king’s sunny courtyard.",
          zh: "十二位穿绿色猎装的大头卡通猎人来到年轻国王的阳光庭院。"
        },
        caption: {
          en: "Dressed alike as huntsmen, the twelve companions enter the king’s service without being recognized.",
          zh: "她们穿上相同猎装，来到国王宫中供职，没有被认出来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_huntsmen/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 5 }
          ],
          zh: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4 },
            { paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 5 }
          ]
        },
        alt: {
          en: "The wise golden lion watches twelve maiden-faced huntsmen step firmly over tiny peas.",
          zh: "金色智慧狮子看着十二位姑娘脸庞的猎人稳稳踩过小豌豆。"
        },
        caption: {
          en: "The lion suggests a pea test, but a friendly servant warns the huntsmen and they pass it calmly.",
          zh: "狮子建议用豌豆试探，善良仆人提前提醒，她们镇定地通过了考验。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_huntsmen/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 4, sentenceStart: 5 },
            { paragraphIndex: 5 }
          ],
          zh: [
            { paragraphIndex: 5, sentenceStart: 5 },
            { paragraphIndex: 6 }
          ]
        },
        alt: {
          en: "The twelve disguised huntsmen march past spinning wheels while the lion looks puzzled.",
          zh: "十二位乔装猎人目不斜视地走过纺车，狮子露出困惑表情。"
        },
        caption: {
          en: "A second warning helps the twelve huntsmen ignore the spinning wheels, and the king stops doubting them.",
          zh: "第二次提醒让十二位猎人没有回头看纺车，国王便不再怀疑她们。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_twelve_huntsmen/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6 }],
          zh: [{ paragraphIndex: 7 }]
        },
        alt: {
          en: "In a sunlit forest, the young king recognizes the ring on the fainted huntsman’s hand.",
          zh: "阳光森林里，年轻国王认出晕倒猎人手上的戒指。"
        },
        caption: {
          en: "The ring reveals the true bride, the other princess is sent home respectfully, and the lion is trusted again.",
          zh: "戒指揭开真正的新娘，另一位公主被礼貌送回，狮子也重新得到信任。"
        }
      }
    ]
  },
  "grimm/jorinda_and_joringel": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/jorinda_and_joringel/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 3 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "Jorinda and Joringel walk near a hidden forest castle at sunset.",
          zh: "约丽丹和约雷德尔在黄昏时走近森林深处的古堡。"
        },
        caption: {
          en: "A lonely witch lives in the old forest castle, and the young lovers are warned not to go too near.",
          zh: "森林古堡里住着孤独的巫婆，年轻恋人被提醒不要靠得太近。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/jorinda_and_joringel/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, paragraphEnd: 11 }],
          zh: [{ paragraphIndex: 2, paragraphEnd: 11 }]
        },
        alt: {
          en: "Magic sparkles turn Jorinda into a nightingale while Joringel stands frozen like a tiny statue.",
          zh: "魔法光点把约丽丹变成夜莺，约雷德尔像小石像一样定在原地。"
        },
        caption: {
          en: "Lost near the castle, Jorinda sings sadly, changes into a nightingale, and Joringel can no longer move.",
          zh: "他们在城堡附近迷路，约丽丹悲伤歌唱后变成夜莺，约雷德尔也动弹不得。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/jorinda_and_joringel/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, paragraphEnd: 13 }],
          zh: [{ paragraphIndex: 11, paragraphEnd: 19 }]
        },
        alt: {
          en: "A comical old witch carries the nightingale in a golden cage while Joringel begs for Jorinda.",
          zh: "滑稽老巫婆提着金色鸟笼里的夜莺，约雷德尔焦急地请求她放回约丽丹。"
        },
        caption: {
          en: "The witch takes the nightingale away, releases Joringel, and refuses to give Jorinda back.",
          zh: "巫婆带走夜莺，解开约雷德尔的定身咒，却拒绝归还约丽丹。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/jorinda_and_joringel/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 13, paragraphEnd: 15 }],
          zh: [{ paragraphIndex: 19, paragraphEnd: 21 }]
        },
        alt: {
          en: "Joringel finds the purple-red flower with a pearl-like dew drop after dreaming of it.",
          zh: "约雷德尔梦见紫红花后，终于找到花心带珍珠露珠的魔花。"
        },
        caption: {
          en: "After long searching over hill and dale, Joringel finds the flower that can break the spell.",
          zh: "翻山越岭寻找许久后，约雷德尔找到了能解除魔法的花。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/jorinda_and_joringel/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 15, paragraphEnd: 18 }],
          zh: [
            { paragraphIndex: 21 },
            { paragraphIndex: 22, sentenceStart: 0, sentenceEnd: 8 }
          ]
        },
        alt: {
          en: "Holding the magic flower, Joringel enters a bright room of airy golden bird cages as the witch is blocked.",
          zh: "约雷德尔拿着魔花走进明亮的金色鸟笼房间，巫婆被柔和光圈挡住。"
        },
        caption: {
          en: "The flower opens the castle door, protects Joringel, and leads him toward the hidden nightingale.",
          zh: "魔花打开城门、保护约雷德尔，并引他找到藏着约丽丹的夜莺。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/jorinda_and_joringel/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 18 }],
          zh: [
            { paragraphIndex: 22, sentenceStart: 8 },
            { paragraphIndex: 23 }
          ]
        },
        alt: {
          en: "The flower breaks the spell, Jorinda returns, and freed birds become happy maidens in the castle garden.",
          zh: "魔花解除咒语，约丽丹恢复原样，获救的小鸟化作快乐姑娘。"
        },
        caption: {
          en: "Jorinda is restored, the spell ends, and the rescued maidens go home in joy.",
          zh: "约丽丹恢复原貌，魔法终止，获救的姑娘们欢喜回家。"
        }
      }
    ]
  },
  "grimm/the_three_children_of_fortune": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_three_children_of_fortune/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "An old chibi father gives his three sons a rooster, a small scythe, and a gray cat.",
          zh: "大头卡通老父亲把公鸡、小镰刀和灰猫分别交给三个儿子。"
        },
        caption: {
          en: "With little money to leave, the father gives each son a simple gift and tells them to use it wisely.",
          zh: "父亲没有钱财可留，便把简单礼物交给儿子们，叮嘱他们善加利用。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_children_of_fortune/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, paragraphEnd: 5 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The eldest son shows a proud rooster to delighted island villagers beside a donkey-load of gold.",
          zh: "大儿子把神气公鸡展示给岛民看，旁边的小驴驮着金币袋。"
        },
        caption: {
          en: "On an island where no one knows roosters, the eldest son trades the time-calling bird for gold.",
          zh: "在没人见过公鸡的小岛上，大儿子用会报时的公鸡换来了金子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_children_of_fortune/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, paragraphEnd: 7 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "The second son safely harvests golden grain with a small scythe while island farmers stare in wonder.",
          zh: "二儿子用小镰刀安全收割金色麦田，岛上农人惊奇地看着。"
        },
        caption: {
          en: "The second son finds a place that does not know scythes and turns the farm tool into fortune.",
          zh: "二儿子找到不认识镰刀的地方，把农具变成了好运气。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_children_of_fortune/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7, paragraphEnd: 9 }],
          zh: [{ paragraphIndex: 3 }]
        },
        alt: {
          en: "A gray cat sends palace mice safely scurrying away while the king and courtiers applaud.",
          zh: "灰猫让王宫里的老鼠安全搬家，国王和大臣惊喜地鼓掌。"
        },
        caption: {
          en: "The youngest son reaches a mouse-troubled island palace, and the cat earns the greatest reward.",
          zh: "小儿子来到老鼠成灾的岛国王宫，猫帮上大忙，换来最多财宝。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_children_of_fortune/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "The gray cat safely leaps from a palace window as courtiers rush about with buckets and paper flames.",
          zh: "灰猫从王宫窗边安全跳出，大臣们拿着水桶在纸片火焰旁忙成一团。"
        },
        caption: {
          en: "When the cat meows, everyone misunderstands, and the palace panic becomes a noisy cautionary ending.",
          zh: "猫叫声被众人误解，王宫里的慌乱变成了吵闹的警示结尾。"
        }
      }
    ]
  },
  "grimm/six_soldiers_of_fortune": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/six_soldiers_of_fortune/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "A discharged chibi soldier meets a friendly strongman carrying six trees like toy logs.",
          zh: "被遣散的大头卡通士兵遇见友善大力士，大力士把六棵树像玩具木柴一样扛起。"
        },
        caption: {
          en: "With only three coins, the discharged soldier begins his search and finds a companion of enormous strength.",
          zh: "退役士兵只带着三枚小钱上路，先遇见了一位力气惊人的伙伴。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/six_soldiers_of_fortune/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, paragraphEnd: 4 }],
          zh: [{ paragraphIndex: 2, paragraphEnd: 6 }]
        },
        alt: {
          en: "Six chibi companions gather on a sunny road with a spyglass, wind breath, runner boot, and frost hat.",
          zh: "六位大头卡通伙伴在阳光小路上集合，带着望远镜、吹风本领、赛跑靴和寒霜帽。"
        },
        caption: {
          en: "The group grows to six: far-seeing, wind-blowing, swift-running, frost-making, strength, and leadership.",
          zh: "队伍变成六人：远望、吹风、快跑、降霜、大力和领队，各有奇能。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/six_soldiers_of_fortune/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 6, paragraphEnd: 8 }]
        },
        alt: {
          en: "The runner races back with a water pitcher while the princess follows behind on the palace road.",
          zh: "赛跑家抱着水罐飞快跑回王宫路上，公主在后面追赶。"
        },
        caption: {
          en: "The race is dangerous in the source, but the picture keeps it as a lively water-fetching contest.",
          zh: "原文的比赛带有危险条件，画面只保留成热闹的取水赛跑。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/six_soldiers_of_fortune/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 17 }],
          zh: [{ paragraphIndex: 8, paragraphEnd: 10 }]
        },
        alt: {
          en: "In the iron banquet room, the frost-hat companion fills the feast with blue snowflakes.",
          zh: "铁宴会厅里，寒霜帽伙伴让蓝色雪花铺满桌面。"
        },
        caption: {
          en: "The king’s hot-room trick fails when the frost-hat man turns danger into harmless icy comedy.",
          zh: "国王的热房计谋失败了，寒霜帽把危险变成了安全的冰雪闹剧。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/six_soldiers_of_fortune/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 10, paragraphEnd: 12 }]
        },
        alt: {
          en: "The strongman carries a huge gold sack while the wind-blower sends toy-like cavalry floating safely by parachute.",
          zh: "大力士扛着巨大的金袋，吹风伙伴把玩具般的骑兵安全吹上降落伞。"
        },
        caption: {
          en: "The companions take the promised gold, and the chase turns into windblown slapstick instead of battle.",
          zh: "伙伴们带走约定的金子，追赶也变成了被风吹起的滑稽戏，而不是战斗。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/six_soldiers_of_fortune/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6 }],
          zh: [{ paragraphIndex: 12 }]
        },
        alt: {
          en: "The six chibi companions sit together at sunset and divide neat piles of treasure fairly.",
          zh: "六位大头卡通伙伴在夕阳下围坐，公平分好一堆堆财宝。"
        },
        caption: {
          en: "The six comrades share the treasure and live contentedly after their strange adventure.",
          zh: "六位伙伴分了财宝，在奇妙冒险后富足安稳地生活。"
        }
      }
    ]
  },
  "grimm/the_wolf_and_the_man": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_man/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "A clever chibi fox warns a boastful gray wolf about the strength of humans.",
          zh: "聪明大头狐狸提醒爱吹牛的灰狼，人类力量不可小看。"
        },
        caption: {
          en: "The fox warns the wolf, but the wolf boasts that he wants to meet a man anyway.",
          zh: "狐狸好心提醒狼，可狼仍夸口说想见识人类。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_man/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 14 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 5 }]
        },
        alt: {
          en: "Fox and wolf peek from bushes while an old soldier, a schoolboy, and a hunter walk along the road.",
          zh: "狐狸和狼躲在灌木里，看老兵、小学生和猎人依次走过小路。"
        },
        caption: {
          en: "The fox shows the wolf who was a man, who will become one, and who is one now.",
          zh: "狐狸指给狼看：谁从前是人，谁将来是人，谁现在就是人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_man/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 14, sentenceEnd: 18 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 7 }]
        },
        alt: {
          en: "The wolf bounces back in a cloud of dust while the hunter stands safely behind a small shield.",
          zh: "狼在灰尘和星星里滑稽弹回，猎人安全地站在小盾牌后。"
        },
        caption: {
          en: "The source fight is kept as harmless dust, stars, and bandages instead of graphic injury.",
          zh: "原文里的冲突被画成无血的灰尘、星星和绷带。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_man/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 18 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 7 }]
        },
        alt: {
          en: "A bandaged wolf tells a dramatic story while the fox scolds him at the forest den.",
          zh: "缠着绷带的狼在洞口夸张讲述，狐狸在旁边轻轻训他。"
        },
        caption: {
          en: "The wolf returns with a wild tale, and the fox reminds him that boasting went too far.",
          zh: "狼带着夸张故事回来，狐狸提醒他吹牛太过头了。"
        }
      }
    ]
  },
  "grimm/the_wolf_and_the_fox": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_fox/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "The greedy wolf is chased from a sheep pen while the fox watches and the lambs stay safe.",
          zh: "贪吃的狼从羊圈旁被赶走，狐狸在旁边看着，小羊都安全待在围栏后。"
        },
        caption: {
          en: "The wolf wants more than the fox brings, and the farmyard turns into a harmless chase.",
          zh: "狼不满足狐狸带来的食物，羊圈边便变成了一场无害追逐。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_fox/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The fox carries pancakes away while the greedy wolf breaks a plate and the farm wife rushes out.",
          zh: "狐狸抱着薄饼离开，贪吃的狼打碎盘子，农妇和邻居冲了出来。"
        },
        caption: {
          en: "The pancake trick repeats the lesson: greed makes the wolf return and get caught again.",
          zh: "薄饼这次又说明同一个道理：贪心让狼折回去，再次被发现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_fox/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 11 }]
        },
        alt: {
          en: "In a warm cellar, the wolf eats from a barrel while the fox tests the escape hole.",
          zh: "温暖地窖里，狼在桶边贪吃，狐狸不断试着钻过逃生小洞。"
        },
        caption: {
          en: "The fox keeps checking the way out, but the wolf thinks only of finishing the barrel.",
          zh: "狐狸不断确认出口，狼却只想着把桶里的东西吃完。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_wolf_and_the_fox/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 11 }]
        },
        alt: {
          en: "The fox slips out to the forest while the round-bellied wolf gets stuck in the cellar hole.",
          zh: "狐狸钻出洞口跑回森林，圆肚子的狼卡在地窖小洞里。"
        },
        caption: {
          en: "The fox escapes, and the wolf’s final greed is shown only as a comic stuck-in-the-hole comeuppance.",
          zh: "狐狸逃走了，狼最后的贪心只画成卡在洞口的滑稽报应。"
        }
      }
    ]
  },
  "grimm/gossip_wolf_and_the_fox": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/gossip_wolf_and_the_fox/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "Mother Wolf invites the fox to a cozy woodland feast as godfather to her cub.",
          zh: "狼妈妈请狐狸来到温暖林间宴席，做小狼的教父。"
        },
        caption: {
          en: "Mother Wolf trusts the clever fox, who promises help and soon suggests finding rich food.",
          zh: "狼妈妈信任聪明狐狸，狐狸答应帮忙，很快提议去找好吃的。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gossip_wolf_and_the_fox/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 7, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 5 }]
        },
        alt: {
          en: "The fox points toward the sheepfold while Mother Wolf tiptoes ahead and the lambs stay safe.",
          zh: "狐狸指向羊圈，狼妈妈小心往前走，小羊们安全待在围栏里。"
        },
        caption: {
          en: "The fox points out the fold, but instead of helping he sits at the forest edge to rest.",
          zh: "狐狸指出羊圈方向，却没有去帮忙，而是在森林入口休息。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gossip_wolf_and_the_fox/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 11, sentenceEnd: 13 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 2 }]
        },
        alt: {
          en: "A farm dog barks while Mother Wolf escapes through harmless laundry bubbles.",
          zh: "农场狗大声叫，狼妈妈从无害的洗衣泡泡里逃出来。"
        },
        caption: {
          en: "The dangerous washing mixture is drawn only as fluffy soap bubbles and surprise.",
          zh: "原文危险的洗衣水只画成蓬松泡泡和滑稽惊吓。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gossip_wolf_and_the_fox/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 13 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 2 }]
        },
        alt: {
          en: "The fox drops pretend bandages and hops away laughing while Mother Wolf realizes the trick.",
          zh: "狐狸丢下假绷带笑着跳开，狼妈妈这才发现自己被骗了。"
        },
        caption: {
          en: "The fox pretends to be hurt, gets carried home, and then reveals the trick by bounding away.",
          zh: "狐狸装作受伤让狼妈妈背回去，随后跳开揭穿了自己的小把戏。"
        }
      }
    ]
  },
  "grimm/the_fox_and_the_cat": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_fox_and_the_cat/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 7 }]
        },
        alt: {
          en: "A polite chibi cat greets an arrogant fox on a sunny forest path.",
          zh: "礼貌的大头卡通猫在阳光森林小路上向傲慢狐狸问好。"
        },
        caption: {
          en: "The cat greets the fox kindly, but the fox answers with proud contempt.",
          zh: "猫友好地向狐狸问候，狐狸却傲慢地看不起它。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fox_and_the_cat/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 10, sentenceEnd: 18 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 7 }]
        },
        alt: {
          en: "The modest cat points to a tree while the fox boasts with a colorful sack of tricks.",
          zh: "谦虚的猫指向树，狐狸抱着彩色计谋袋夸耀自己的本领。"
        },
        caption: {
          en: "The cat knows one useful art, while the fox boasts of a hundred arts and a sack of cunning.",
          zh: "猫只会一种有用本领，狐狸却夸口说自己有上百种本领和满袋计谋。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fox_and_the_cat/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 18 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The cat sits safely in a tree while hounds surround the fox tangled in his own trick sack.",
          zh: "猫安全蹲在树上，猎狗围住被自己计谋袋缠住的狐狸。"
        },
        caption: {
          en: "When the hounds arrive, the cat’s one simple skill works better than the fox’s many boasts.",
          zh: "猎狗到来时，猫的一种简单本领胜过了狐狸的许多夸口。"
        }
      }
    ]
  },
  "grimm/the_pink": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A brown-haired queen prays in a flower garden as a golden messenger promises a child.",
          zh: "棕发王后在花园中祈愿，金色使者带来孩子的预言。"
        },
        caption: {
          en: "A heavenly promise brings the queen a son with the power of wishing.",
          zh: "温柔的预言带给王后一个拥有许愿能力的儿子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The queen stays safely in a tall tower while two white doves bring bread and the cook holds a red ribbon.",
          zh: "王后安全待在高塔里，两只白鸽送来面包，厨师远处拿着红丝带。"
        },
        caption: {
          en: "The cook frames the queen, but the tower years are shown as dove-protected rather than cruel.",
          zh: "厨师陷害王后，但画面只表现白鸽守护下的塔楼岁月。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "The young prince wishes a palace garden and a kind companion girl into being.",
          zh: "小王子许愿变出宫殿花园和一位善良的同伴姑娘。"
        },
        caption: {
          en: "The prince’s wishing power creates a palace and a companion, while the cook watches uneasily.",
          zh: "王子的许愿力量创造了宫殿和同伴，厨师却开始不安。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 6, sentenceEnd: 16 }],
          zh: [
            { paragraphIndex: 2, sentenceStart: 8 },
            { paragraphIndex: 3 }
          ]
        },
        alt: {
          en: "The brave girl protects the prince with red leaf symbols as magic turns the cook into a black poodle.",
          zh: "勇敢姑娘用红叶象征保护王子，魔法把厨师变成黑卷毛狗。"
        },
        caption: {
          en: "The dangerous proof and punishment are rendered as covered symbols, sparkles, and a harmless poodle form.",
          zh: "危险的证物和惩罚只用遮盖符号、闪光和黑狗变身来表现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 16, sentenceEnd: 25 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "The prince carries the pink carnation home and climbs a magic ladder to his mother’s tower.",
          zh: "王子带着石竹花回国，爬上魔法长梯来到母亲的塔楼。"
        },
        caption: {
          en: "The companion becomes a pink flower for the journey, and the prince finds his mother still alive.",
          zh: "同伴化作石竹花同行，王子终于发现母亲仍然活着。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1, sentenceStart: 25 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 4 }
          ],
          zh: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 11 }]
        },
        alt: {
          en: "Disguised as a huntsman, the prince guides living golden deer silhouettes toward a harmless fruit feast.",
          zh: "王子乔装成猎人，引导金色活鹿剪影来到无害的水果宴席。"
        },
        caption: {
          en: "The hunting episode is staged as magical abundance with living deer and covered vegetarian dishes.",
          zh: "狩猎情节被转化为活鹿金影和盖碗水果的魔法丰盛场面。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 5, sentenceStart: 11 }]
        },
        alt: {
          en: "At the feast, the prince reveals the truth as the pink carnation becomes the kind girl again.",
          zh: "宴会上，王子揭开真相，石竹花重新变回善良姑娘。"
        },
        caption: {
          en: "Truth, justice, poodle, and flower-maiden reveal are kept symbolic and non-violent.",
          zh: "真相、审判、黑狗和花姑娘的揭示都保持象征化、无暴力。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_pink/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 6 }]
        },
        alt: {
          en: "The queen returns to a flowered palace celebration with white doves above the prince and his bride.",
          zh: "王后回到鲜花宫廷庆典，白鸽飞在王子和新娘上方。"
        },
        caption: {
          en: "The ending is shown as dove-led restoration and a respectful wedding, with all punishments offscreen.",
          zh: "结尾以白鸽、团聚和庄重婚礼呈现，所有惩罚都不入画。"
        }
      }
    ]
  },
  "grimm/clever_grethel": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/clever_grethel/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "Grethel proudly admires her red rosette shoes in a cozy kitchen doorway.",
          zh: "格蕾特在温暖厨房门口得意地欣赏自己的红花鞋。"
        },
        caption: {
          en: "Grethel loves fine shoes, good food, and knowing exactly how her cooking tastes.",
          zh: "格蕾特喜欢漂亮鞋子，也喜欢确认自己做的饭菜有多香。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_grethel/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "The master asks Grethel to prepare two golden roast chickens for his guest.",
          zh: "主人请格蕾特为客人准备两只金黄的烤鸡。"
        },
        caption: {
          en: "The guest is late, so the master hurries away while the chickens roast by the fire.",
          zh: "客人迟迟没到，主人赶去迎接，烤鸡在炉火边慢慢变香。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_grethel/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1, sentenceStart: 6 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 8 }
          ],
          zh: [
            { paragraphIndex: 1, sentenceStart: 9 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 8 }
          ]
        },
        alt: {
          en: "Grethel mischievously tastes the first of exactly two roast chickens by the hearth.",
          zh: "格蕾特在炉边调皮地尝了两只烤鸡中的第一只。"
        },
        caption: {
          en: "One taste becomes one wing, then two wings, as Grethel keeps checking the window.",
          zh: "一口变成一只鸡翅，又变成两只鸡翅，格蕾特还不停往窗外张望。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_grethel/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 8 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 3 }
          ],
          zh: [
            { paragraphIndex: 2, sentenceStart: 8 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 4 }
          ]
        },
        alt: {
          en: "Grethel looks guilty beside two empty plates while the master returns to prepare the table.",
          zh: "格蕾特在两个空盘子旁心虚地站着，主人回来准备餐桌。"
        },
        caption: {
          en: "By the time the master returns, both chickens have vanished into Grethel's clever excuse-making.",
          zh: "等主人回来时，两只烤鸡已经被格蕾特的一串借口吃光了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_grethel/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 3, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 4, sentenceEnd: 11 }]
        },
        alt: {
          en: "Grethel hushes the human guest at the cottage door as he covers his ears in alarm.",
          zh: "格蕾特在小屋门口向客人嘘声示意，客人紧张地捂住耳朵。"
        },
        caption: {
          en: "Grethel turns the master's harmless carving sounds into a ridiculous warning about ears.",
          zh: "格蕾特把主人准备切鸡的声音说成荒唐的割耳朵警告。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/clever_grethel/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 9 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 11 }]
        },
        alt: {
          en: "The guest runs down the village path while the master follows with one finger raised and Grethel peeks from the doorway.",
          zh: "客人沿村路逃跑，主人举着一根手指追在后面，格蕾特从门口偷看。"
        },
        caption: {
          en: "The master only wants one chicken back, but the guest thinks he must save both ears.",
          zh: "主人只是想留下一只鸡，客人却以为自己得保住两只耳朵。"
        }
      }
    ]
  },
  "grimm/the_old_man_and_his_grandson": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_old_man_and_his_grandson/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 1 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }]
        },
        alt: {
          en: "The elderly grandfather accidentally spills a little soup at the family table.",
          zh: "年老的祖父在餐桌前不小心洒出一点汤。"
        },
        caption: {
          en: "Grandfather's trembling hands make meals difficult, and the family has not yet learned patience.",
          zh: "祖父双手颤抖，吃饭变得困难，家人还没有学会体谅。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_old_man_and_his_grandson/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 1 }],
          zh: [
            { paragraphIndex: 0, sentenceStart: 2 },
            { paragraphIndex: 1 }
          ]
        },
        alt: {
          en: "The grandfather sits sadly but with dignity behind the stove beside a simple wooden bowl.",
          zh: "祖父在灶后安静地坐着，身旁是一只简单的木碗。"
        },
        caption: {
          en: "After the earthen bowl breaks, the wooden bowl shows how lonely he has become.",
          zh: "瓦盆打碎后，那只木碗显出祖父被冷落后的孤单。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_old_man_and_his_grandson/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [
            { paragraphIndex: 2 },
            { paragraphIndex: 3 },
            { paragraphIndex: 4 }
          ]
        },
        alt: {
          en: "The little grandson gathers wood to make a future bowl while his parents realize their mistake.",
          zh: "小孙子捡起木片要做将来的木碗，父母忽然明白了自己的错误。"
        },
        caption: {
          en: "The child's innocent plan becomes a mirror for the parents' own behavior.",
          zh: "孩子天真的打算像一面镜子，照出了父母自己的行为。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_old_man_and_his_grandson/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "The family welcomes the grandfather back to the table for a warm meal together.",
          zh: "一家人把祖父请回餐桌，一起吃一顿温暖的饭。"
        },
        caption: {
          en: "Remorse turns into kindness, and grandfather is treated as part of the family again.",
          zh: "悔悟变成了善意，祖父又被当作家人一样尊重。"
        }
      }
    ]
  },
  "grimm/the_water-nix": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_water-nix/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }]
        },
        alt: {
          en: "A brother and sister tumble into a harmless blue glow above an old meadow well.",
          zh: "兄妹俩在草地古井边跌进一团无害的蓝色魔法光。"
        },
        caption: {
          en: "The water-nix below the well catches the children in a swirl of fairy-tale magic.",
          zh: "井下的女水妖用童话般的蓝光把孩子们卷入她的世界。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water-nix/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 3, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 2, sentenceEnd: 4 }]
        },
        alt: {
          en: "The water-nix gives the children tangled flax, a leaky bucket, a blunt axe, and hard dumplings.",
          zh: "女水妖给孩子们乱麻、漏桶、钝斧和硬邦邦的面疙瘩。"
        },
        caption: {
          en: "The chores are impossible, but they are shown as comic magical tasks rather than cruelty.",
          zh: "这些活计根本做不完，画面把它们表现成滑稽的魔法任务。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water-nix/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 4, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 4 }]
        },
        alt: {
          en: "The children run down a sunny forest path while the water-nix begins a comic chase behind them.",
          zh: "孩子们沿着阳光森林小路逃跑，女水妖在后面滑稽地追来。"
        },
        caption: {
          en: "When the nix leaves, the children seize their chance and hurry away together.",
          zh: "趁水妖离开，兄妹俩抓住机会一起逃走。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water-nix/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 6, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 2 }]
        },
        alt: {
          en: "A giant soft brush hill and rounded comb hill slow the water-nix without hurting her.",
          zh: "柔软刷子山和圆钝梳子山挡住女水妖，却没有伤到她。"
        },
        caption: {
          en: "The brush and comb become playful obstacles that buy the children precious time.",
          zh: "刷子和梳子变成好玩的障碍，为孩子们争取了时间。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water-nix/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 8 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 2 }]
        },
        alt: {
          en: "A smooth mirror-glass hill blocks the water-nix while the children escape safely into the sunshine.",
          zh: "光滑的镜子玻璃山挡住女水妖，孩子们平安逃向阳光。"
        },
        caption: {
          en: "The mirror hill ends the chase, and the water-nix has to return to her well.",
          zh: "镜子山结束了追逐，女水妖只好回到自己的井里。"
        }
      }
    ]
  },
  "grimm/the_death_of_the_little_hen": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_death_of_the_little_hen/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }]
        },
        alt: {
          en: "Little hen secretly finds a huge walnut kernel on nut-hill while little cock smiles nearby.",
          zh: "小母鸡在核桃山偷偷发现一大块果仁，小公鸡在旁边微笑。"
        },
        caption: {
          en: "The story begins with a promise to share and a tempting nut that is much too big.",
          zh: "故事从分享的约定开始，也从一块太大的果仁开始。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_death_of_the_little_hen/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 2, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 2, sentenceEnd: 5 }]
        },
        alt: {
          en: "Little hen is shown in gentle alarm while little cock runs away with a tiny water bucket.",
          zh: "小母鸡露出温和的惊慌，小公鸡提着小水桶赶去求助。"
        },
        caption: {
          en: "The choking danger is kept symbolic, with worry swirls instead of any close-up harm.",
          zh: "噎住的危险只用担心的旋涡来表现，不画近距离伤害。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_death_of_the_little_hen/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 4, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 13 }]
        },
        alt: {
          en: "Little cock hurries through the spring, bride, willow wreath, and red silk errand chain.",
          zh: "小公鸡奔走在泉水、新娘、柳树花冠和红绸之间。"
        },
        caption: {
          en: "To get water, the little cock must complete a chain of fairy-tale requests.",
          zh: "为了取到水，小公鸡必须完成一连串童话般的请求。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_death_of_the_little_hen/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 9, sentenceEnd: 11 }],
          zh: [
            { paragraphIndex: 0, sentenceStart: 13 },
            { paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 3 }
          ]
        },
        alt: {
          en: "Forest animals mourn gently while six mice build a small flowered carriage beside the covered hen.",
          zh: "森林动物温柔哀悼，六只小老鼠在花毯旁做小车。"
        },
        caption: {
          en: "The loss is shown as a covered flower blanket and a quiet gathering, never as a body.",
          zh: "离别只用花毯和安静聚会表示，不直接画出身体。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_death_of_the_little_hen/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 11, sentenceEnd: 16 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 3 }]
        },
        alt: {
          en: "A respectful forest procession follows the flower-covered carriage down the path.",
          zh: "森林里的动物们跟着盖满鲜花的小车，组成安静的队伍。"
        },
        caption: {
          en: "Fox, wolf, bear, deer, lion, mice, and cock walk together in a softened procession.",
          zh: "狐狸、狼、熊、鹿、狮子、小老鼠和小公鸡一起温柔送别。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_death_of_the_little_hen/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 16, sentenceEnd: 24 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 10 }]
        },
        alt: {
          en: "At the stream, empty straw and coal props fail while a rounded stone becomes a safe bridge.",
          zh: "溪边，空草束和炭块象征失败，圆石头变成安全的小桥。"
        },
        caption: {
          en: "The stream trouble is transformed into safe symbols, with every animal kept dry and unharmed.",
          zh: "过溪的困难被转化为安全符号，所有动物都保持干爽平安。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_death_of_the_little_hen/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 24 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 10 }]
        },
        alt: {
          en: "Little cock sits quietly beside a small flower mound under a warm twilight sky.",
          zh: "小公鸡在温暖暮色下，安静坐在小小的花丘旁。"
        },
        caption: {
          en: "The ending becomes a peaceful flower mound and quiet remembrance, with the harsh details left offscreen.",
          zh: "结尾化作平静的花丘和安静纪念，沉重细节都留在画面之外。"
        }
      }
    ]
  },
  "grimm/brother_lustig": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }]
        },
        alt: {
          en: "Brother Lustig leaves the ended war with a ration bundle and four small coins.",
          zh: "拉斯廷老兄在战争结束后带着干粮和四个小金币上路。"
        },
        caption: {
          en: "The discharged soldier begins his wandering with almost nothing but cheer and a knapsack.",
          zh: "退役士兵几乎一无所有，只带着乐观和一只背包开始流浪。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 2 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 2 }]
        },
        alt: {
          en: "Brother Lustig shares bread and coins with three beggars before meeting a blue-cloaked companion.",
          zh: "拉斯廷老兄把干粮和金币分给三个乞丐，随后遇见蓝斗篷旅伴。"
        },
        caption: {
          en: "His generosity is tested three times before the quiet traveler joins his road.",
          zh: "他的慷慨被连续考验三次，随后安静的旅人加入了旅程。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 16 }],
          zh: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 14 }
          ]
        },
        alt: {
          en: "The blue-cloaked companion heals a peasant with golden light while a lamb waits safely nearby.",
          zh: "蓝斗篷旅伴用金色光芒治好农夫，一只小羊安全地待在旁边。"
        },
        caption: {
          en: "A gentle miracle brings relief to the cottage, and Brother Lustig notices the reward.",
          zh: "温柔的奇迹让农舍重获安心，拉斯廷老兄也惦记起了报答。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 16 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 14 }]
        },
        alt: {
          en: "Brother Lustig hides a symbolic heart-shaped food token beside a covered forest stew pot.",
          zh: "拉斯廷老兄在森林锅旁偷偷藏起一个心形食物符号。"
        },
        caption: {
          en: "The lamb-heart episode is staged as a comic moral test, never as raw or graphic food.",
          zh: "羊心情节被画成滑稽的品格考验，不呈现生肉或写实器官。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 3 }]
        },
        alt: {
          en: "A magical blue river rises around Brother Lustig while his companion offers a calm helping hand.",
          zh: "魔法蓝河在拉斯廷老兄身边涨起，旅伴平静地伸手相助。"
        },
        caption: {
          en: "The water test stays safe and comic as Brother Lustig stubbornly refuses to confess.",
          zh: "水中考验被处理得安全又滑稽，拉斯廷老兄仍固执不肯承认。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4 }
          ],
          zh: [
            { paragraphIndex: 4 },
            { paragraphIndex: 5 },
            { paragraphIndex: 6 }
          ]
        },
        alt: {
          en: "The princess steps from golden light as Brother Lustig watches his knapsack fill with coins.",
          zh: "公主从金光中恢复健康，拉斯廷老兄看着背包装满金币。"
        },
        caption: {
          en: "The first palace miracle and the hidden-heart confession are shown through light, treasure, and surprise.",
          zh: "第一次王宫奇迹和羊心真相，通过光芒、金币和惊讶来表现。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 25 }],
          zh: [
            { paragraphIndex: 7 },
            { paragraphIndex: 8, sentenceStart: 0, sentenceEnd: 21 }
          ]
        },
        alt: {
          en: "Brother Lustig fumbles with a harmless magical puzzle table until his companion arrives to correct him.",
          zh: "拉斯廷老兄把魔法拼图摆得乱七八糟，直到旅伴赶来纠正。"
        },
        caption: {
          en: "The failed second miracle keeps all severe body-horror behind symbolic paper shapes and golden curtains.",
          zh: "第二次失败的奇迹把沉重细节全部藏进纸形符号和金色帘幕后。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 25 }],
          zh: [{ paragraphIndex: 8, sentenceStart: 21 }]
        },
        alt: {
          en: "The blue-cloaked companion enchants Brother Lustig's patched knapsack with golden sparkles.",
          zh: "蓝斗篷旅伴用金色光芒给拉斯廷老兄的补丁背包施加魔法。"
        },
        caption: {
          en: "The magic knapsack becomes the safer path away from forbidden palace miracles.",
          zh: "魔法背包成了让他远离禁忌王宫奇迹的安全办法。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6 }],
          zh: [{ paragraphIndex: 9 }]
        },
        alt: {
          en: "Brother Lustig shares magical roast geese with two hungry travelers while the innkeeper notices the empty oven.",
          zh: "拉斯廷老兄把魔法烤鹅分给两个旅人，店主却发现烤炉空了。"
        },
        caption: {
          en: "The roast-geese trick becomes a warm inn-yard farce rather than a harsh punishment scene.",
          zh: "烤鹅把戏被画成温暖客栈院里的闹剧，而不是严厉惩罚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-10.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 7 },
            { paragraphIndex: 8 },
            { paragraphIndex: 9, sentenceStart: 0, sentenceEnd: 22 }
          ],
          zh: [
            { paragraphIndex: 10 },
            { paragraphIndex: 11 },
            { paragraphIndex: 12 },
            { paragraphIndex: 13 }
          ]
        },
        alt: {
          en: "Nine tiny comic gremlins swirl safely into Brother Lustig's glowing knapsack in the castle hall.",
          zh: "九只滑稽小魔怪在城堡大厅里安全地旋进拉斯廷老兄发光的背包。"
        },
        caption: {
          en: "The haunted castle and devil episode is softened into mischievous gremlins and knapsack magic.",
          zh: "闹鬼城堡和魔鬼情节被柔化成淘气小魔怪与背包魔法。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/brother_lustig/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9, sentenceStart: 22 }],
          zh: [
            { paragraphIndex: 14 },
            { paragraphIndex: 15 }
          ]
        },
        alt: {
          en: "Brother Lustig tricks his way through a bright gate by wishing himself into the magic knapsack.",
          zh: "拉斯廷老兄许愿钻进魔法背包，滑稽地进了明亮的大门。"
        },
        caption: {
          en: "The afterlife ending is drawn as a comic gate puzzle, with dark and bright doors but no horror.",
          zh: "来世结尾被画成一场门口谜题喜剧，有明暗两扇门却没有恐怖。"
        }
      }
    ]
  },
  "grimm/gambling_hansel": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 1 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }]
        },
        alt: {
          en: "A worried chibi Hansel sits at a messy card table after losing his home and coins.",
          zh: "大头卡通汉塞尔愁眉苦脸地坐在凌乱牌桌前，身旁是失去房屋和钱币的提示物。"
        },
        caption: {
          en: "Hansel's gambling is shown as a cautionary mistake, with a tiny house token and scattered cards instead of glamour.",
          zh: "汉塞尔沉迷赌博的开端被处理成警示场景，用小房子模型和散落纸牌表现，而不美化赌局。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 1, sentenceEnd: 7 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 2, sentenceEnd: 6 }]
        },
        alt: {
          en: "Two humble glowing travelers ask Hansel for shelter beside his small cottage table.",
          zh: "两位朴素发光的旅人站在小屋桌旁，向汉塞尔请求借宿。"
        },
        caption: {
          en: "Two travelers arrive at the little house, and Hansel offers them the last shelter he can give.",
          zh: "两个旅人来到小屋，汉塞尔把自己还能够提供的住处借给了他们。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 7, sentenceEnd: 21 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 6, sentenceEnd: 18 }]
        },
        alt: {
          en: "Hansel discovers bread and sparkling wine after losing the bread money at cards.",
          zh: "汉塞尔输掉买面包的钱后，惊讶地发现桌上出现面包和闪光的葡萄酒。"
        },
        caption: {
          en: "Even after another foolish game, the travelers' kindness keeps the evening from ending in hunger.",
          zh: "即使汉塞尔又犯了糊涂，旅人的善意仍让夜晚没有以饥饿收场。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 21 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 18 }]
        },
        alt: {
          en: "Hansel proudly shows magical cards, dice, and a glowing fruit tree granted by his three wishes.",
          zh: "汉塞尔得意地展示三件愿望带来的魔法纸牌、骰子和发光果树。"
        },
        caption: {
          en: "The three wishes become lucky cards, lucky dice, and a fruit tree that can hold whoever climbs it.",
          zh: "三个愿望化成会赢的纸牌、会赢的骰子，以及能留住攀爬者的果树。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "A hooded shadow of Death arrives beside Hansel's worn card table after he wins far too much.",
          zh: "汉塞尔赢得太多之后，戴兜帽的死神影子来到他破旧的牌桌旁。"
        },
        caption: {
          en: "Hansel wins more than he should, and Death is drawn as a quiet shadow rather than a frightening skeleton.",
          zh: "汉塞尔赢得太过分，死神被画成安静的影子，而不是可怕骷髅。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 4 }]
        },
        alt: {
          en: "Death sits stuck in Hansel's bright fruit tree while magical leaves and papers swirl around them.",
          zh: "死神被困在汉塞尔明亮的果树上，魔法叶片和纸牌在周围旋转。"
        },
        caption: {
          en: "The trapped-Death episode becomes a silly magical tree scene, with no horror or injury shown.",
          zh: "死神被困的情节被处理成滑稽的魔法果树场景，没有恐怖或伤害画面。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 14 }]
        },
        alt: {
          en: "Hansel walks with the hooded shadow between bright and stern afterlife gates.",
          zh: "汉塞尔和兜帽影子一起走在明亮与严肃的来世门口之间。"
        },
        caption: {
          en: "When Death is freed, Hansel's journey through the gates is staged as a comic moral checkpoint.",
          zh: "死神被放下来以后，汉塞尔经过几道门的旅程被画成带喜剧感的品格考验。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/gambling_hansel/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 15 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 14 }]
        },
        alt: {
          en: "Cute little devils, paper cards, and star fragments swirl around Hansel's final comic fall from the bright gate.",
          zh: "可爱小魔怪、纸牌和星星碎片围绕着汉塞尔从明亮大门边滑落的喜剧式结尾。"
        },
        caption: {
          en: "The harsh ending is softened into a symbolic tumble of cards, paper stars, and mischievous devils.",
          zh: "沉重结尾被柔化成纸牌、纸星和淘气小魔怪构成的象征性滑落。"
        }
      }
    ]
  },
  "grimm/hans_in_luck": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "Young chibi Hans receives a head-sized lump of gold from his smiling master.",
          zh: "年轻的大头卡通汉斯从微笑的雇主手中接过一块脑袋大的金子。"
        },
        caption: {
          en: "After seven years of honest service, Hans receives a huge lump of gold and starts for home.",
          zh: "汉斯忠实工作七年后，得到一块沉甸甸的大金子，准备回家看望母亲。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, paragraphEnd: 7 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "Hans gladly gives the heavy gold to a rider and receives a lively horse.",
          zh: "汉斯高兴地把沉重的金子交给骑马人，换来一匹神气的马。"
        },
        caption: {
          en: "The heavy gold becomes a horse, and Hans feels wonderfully light and free.",
          zh: "沉重的金子换成了马，汉斯觉得自己一下子轻松自由起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 7 }],
          zh: [
            { paragraphIndex: 2 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Hans sits unharmed in a grassy ditch while the lively horse is stopped near a cow.",
          zh: "汉斯安然坐在草沟里，旁边的农夫拦住了马，母牛也在一旁。"
        },
        caption: {
          en: "The horse runs too fast, but the fall is staged as a harmless muddy tumble.",
          zh: "马跑得太快，汉斯摔进沟里的情节被画成无伤大雅的泥地滑稽场面。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 1 }]
        },
        alt: {
          en: "Hans cheerfully trades the horse for a gentle cow and imagines milk, butter, and cheese.",
          zh: "汉斯开心地把马换成温顺的母牛，并想象牛奶、黄油和干酪。"
        },
        caption: {
          en: "A cow seems safer and more useful to Hans, so he happily makes another trade.",
          zh: "汉斯觉得母牛更稳当又有用，于是又开心地完成了一次交换。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 9, paragraphEnd: 13 }],
          zh: [
            { paragraphIndex: 4 },
            { paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 12 }
          ]
        },
        alt: {
          en: "On a hot road, Hans is dazed beside the cow while a friendly butcher arrives with a pig.",
          zh: "炎热路边，汉斯被母牛弄得晕乎乎，一位友善屠夫推着小猪赶来帮忙。"
        },
        caption: {
          en: "The cow gives no milk, the kick becomes slapstick, and the butcher's arrival stays gentle and non-graphic.",
          zh: "母牛没有挤出奶，踢倒情节被处理成滑稽场面，屠夫登场也保持温和、不画屠宰。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 13 }],
          zh: [{ paragraphIndex: 5, sentenceStart: 12 }]
        },
        alt: {
          en: "Hans beams as he leads a cute pig away while the cow remains calm with the butcher.",
          zh: "汉斯笑着牵走一只可爱小猪，母牛则平静地留在屠夫身边。"
        },
        caption: {
          en: "Hans trades the cow for a pig, and the risky butcher beat remains entirely offscreen and safe.",
          zh: "汉斯把母牛换成小猪，涉及屠宰的内容全部留在画外并柔化处理。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 14, paragraphEnd: 17 }],
          zh: [
            { paragraphIndex: 6 },
            { paragraphIndex: 7, sentenceStart: 0, sentenceEnd: 4 }
          ]
        },
        alt: {
          en: "A mischievous boy worries Hans with pig-theft talk while holding a white goose.",
          zh: "淘气少年抱着白鹅，用偷猪的说法把汉斯吓得紧张起来。"
        },
        caption: {
          en: "The stolen-pig warning is shown as comic suspense, leading Hans to exchange the pig for a goose.",
          zh: "偷猪警告被画成喜剧式紧张，促使汉斯把小猪换成了白鹅。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 17 }],
          zh: [{ paragraphIndex: 7, sentenceStart: 4 }]
        },
        alt: {
          en: "Hans carries a living white goose and imagines a covered dish, feathers, and his happy mother.",
          zh: "汉斯抱着活白鹅，想象盖着的餐盘、白羽毛枕头和开心的母亲。"
        },
        caption: {
          en: "With the goose under his arm, Hans imagines comfort for home without showing harm to the animal.",
          zh: "汉斯抱着白鹅想象家里的好处，但画面仍保留白鹅活泼安全的样子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 18, paragraphEnd: 34 }],
          zh: [
            { paragraphIndex: 8 },
            { paragraphIndex: 9 },
            { paragraphIndex: 10 },
            { paragraphIndex: 11 },
            { paragraphIndex: 12 },
            { paragraphIndex: 13 },
            { paragraphIndex: 14 },
            { paragraphIndex: 15 },
            { paragraphIndex: 16 }
          ]
        },
        alt: {
          en: "Hans trades the calm goose for a grindstone and heavy stone with a merry scissors-grinder.",
          zh: "汉斯把平静的白鹅换给快乐的磨刀人，得到磨刀石和一块沉石。"
        },
        caption: {
          en: "The grinder's song and promise make another trade sound lucky to Hans.",
          zh: "磨刀人的歌声和许诺让汉斯相信，这又是一桩幸运交换。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_in_luck/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 34, paragraphEnd: 38 }],
          zh: [{ paragraphIndex: 17 }]
        },
        alt: {
          en: "The stones splash into a pond while Hans runs joyfully toward his mother's cottage.",
          zh: "两块石头轻轻落进池塘，汉斯轻快地跑向母亲的小屋。"
        },
        caption: {
          en: "When the stones fall into the water, Hans feels completely free and hurries home with a light heart.",
          zh: "石头落水后，汉斯觉得自己彻底轻松了，满心欢喜地奔向家。"
        }
      }
    ]
  },
  "grimm/hans_married": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/hans_married/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "Chibi Hans sits safely by the warm stove with milk, white bread, and a shiny coin while his uncle explains.",
          zh: "大头卡通汉斯安全地坐在温暖炉边，身旁有牛奶、白面包和亮硬币，舅舅正在说明计划。"
        },
        caption: {
          en: "Hans waits by the stove with bread, milk, and a coin while his uncle prepares the comic matchmaking scheme.",
          zh: "汉斯带着面包、牛奶和硬币坐在炉旁，舅舅则准备一场带双关的说亲计划。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_married/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 4 }]
        },
        alt: {
          en: "Hans's uncle pats patched trousers while patch-shaped field icons float beside the rich peasant family.",
          zh: "汉斯的舅舅拍着补丁裤子，田地形状的小图标漂浮在富农一家旁边。"
        },
        caption: {
          en: "The patched trousers and patch-shaped fields turn the courtship promise into a gentle wordplay joke.",
          zh: "裤子补丁和小块田地被画成温和双关，让说亲情节变成轻松误会。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_married/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "After the wedding, Hans proudly points to fields and clothing patches while his wife watches kindly.",
          zh: "婚礼后，汉斯自豪地指着田地和衣服补丁，妻子温和又疑惑地看着。"
        },
        caption: {
          en: "The property tour stays comic and respectful: Hans points to patches on his clothes while fields stretch behind them.",
          zh: "看财产的桥段保持喜剧又不羞辱人物：汉斯指着衣服补丁，远处则铺展开田地。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/hans_married/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "A playful wedding guest wears a melting snow hat and cobweb coat while glass shoes rest safely nearby.",
          zh: "滑稽的婚礼宾客戴着融化雪帽、穿着蛛网外套，玻璃鞋安全地摆在一旁。"
        },
        caption: {
          en: "The riddle ending becomes a soft dream vignette of melting snow, cobweb cloth, and harmless glass-shoe props.",
          zh: "谜语式结尾被画成柔和梦境：融化的雪、蛛网衣料和安全的玻璃鞋道具。"
        }
      }
    ]
  },
  "grimm/the_gold-children": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A chibi fisherman catches a glowing golden fish beside his poor riverside cottage.",
          zh: "大头卡通渔夫在贫穷河边小屋旁捕到一条发光金鱼。"
        },
        caption: {
          en: "The golden fish promises a castle and food if the fisherman returns it to the water and keeps the secret.",
          zh: "金鱼许诺城堡和食物，只要渔夫把它放回水里，并守住好运的秘密。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 8 },
            { paragraphIndex: 1 }
          ],
          zh: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2 }
          ]
        },
        alt: {
          en: "The fisherman and his wife stand by a magic cupboard as the castle sparkles back toward a hut.",
          zh: "渔夫和妻子站在魔法橱柜旁，城堡边缘闪着光又变回小棚子。"
        },
        caption: {
          en: "The castle and cupboard appear twice, but curiosity breaks the secret and the riches vanish back into the old hut.",
          zh: "城堡和橱柜两次出现，可秘密被好奇心打破，财富又化回旧棚子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "Golden lilies, golden foals, and twin golden babies appear from harmless fish-blessing sparkles.",
          zh: "金莲、金马驹和金色双胞胎从安全的金鱼祝福光芒中出现。"
        },
        caption: {
          en: "The third fish blessing is shown through glowing tokens, lilies, foals, and two gold children, with no graphic cutting.",
          zh: "第三次金鱼祝福用发光符号、金莲、金马驹和金娃娃表现，不画切割或血腥。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 9 },
            { paragraphIndex: 3 }
          ],
          zh: [{ paragraphIndex: 3, sentenceStart: 9 }]
        },
        alt: {
          en: "The golden twins part at a crossroads while one disguises himself and his horse before the robber forest.",
          zh: "金色双胞胎在路口分开，其中一人给自己和金马披上伪装走向强盗森林。"
        },
        caption: {
          en: "Mockery at the inn and the robber warning are softened into a two-path adventure with harmless costume-like bear skins.",
          zh: "客栈嘲笑和强盗警告被柔化成岔路冒险，熊皮也画成安全的披风伪装。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "The bride calmly defends the disguised gold-child while golden light reveals his true form and a stag dream glows nearby.",
          zh: "新娘平静维护披着伪装的金娃娃，金光显出他的真身，旁边浮现牡鹿梦境。"
        },
        caption: {
          en: "The wedding, father's anger, true golden identity, and hunting dream are shown respectfully without weapons or coercive romance.",
          zh: "婚礼、父亲怒气、金身真相和猎鹿梦被画得克制尊重，没有武器或强迫式浪漫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "A cute witch turns the gold-child into a smooth stone statue while a golden lily droops in a magic bubble.",
          zh: "滑稽小巫婆把金娃娃变成光滑石像，魔法泡泡里一朵金莲垂了下来。"
        },
        caption: {
          en: "The stag chase, dog, witch, stone spell, and warning lily are handled as gentle magic rather than violence or horror.",
          zh: "追牡鹿、小狗、巫婆、石化和金莲警讯都被处理成柔和魔法，而非暴力恐怖。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "The second golden twin rescues his brother from a cracked stone shell as the witch undoes the spell.",
          zh: "第二个金娃娃让巫婆解开魔法，兄弟从裂开的石壳中重逢。"
        },
        caption: {
          en: "The rescue keeps the witch grumpy but harmless and turns the stone spell into blue-gold sparkles and reunion joy.",
          zh: "营救场面让巫婆只是气鼓鼓而无害，石化魔法化作蓝金光芒和重逢喜悦。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gold-children/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 4 }]
        },
        alt: {
          en: "The golden lily blooms again while the family welcomes the golden twins and horses home.",
          zh: "金莲重新盛开，家人迎接金色双胞胎和金马平安归来。"
        },
        caption: {
          en: "The revived lily proves the rescue, and the tale closes with a warm family reunion.",
          zh: "重新绽放的金莲证明营救成功，故事以温暖的家庭团圆收尾。"
        }
      }
    ]
  },
  "grimm/the_fox_and_the_geese": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_fox_and_the_geese/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "A cute chibi fox grins at a worried flock of lively white geese in a sunny meadow.",
          zh: "可爱的卡通狐狸在阳光草地上对一群紧张又活泼的白鹅咧嘴笑。"
        },
        caption: {
          en: "The fox's hungry threat is staged as playful suspense, with every goose alive and fluttering.",
          zh: "狐狸的威胁被画成滑稽悬念，所有鹅都活泼安全地拍着翅膀。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fox_and_the_geese/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 4 }]
        },
        alt: {
          en: "The fox waits while a brave goose leads the flock into an endless meadow prayer.",
          zh: "狐狸坐着等待，一只勇敢的鹅带领鹅群开始没完没了的草地祈祷。"
        },
        caption: {
          en: "The geese ask for one last prayer, and their growing chorus turns the danger into a comic delay.",
          zh: "鹅群请求最后一次祈祷，越来越响的合唱把危险变成了喜剧拖延。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_fox_and_the_geese/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The sleepy fox is still waiting under a tree while the geese keep praying in a cheerful circle.",
          zh: "困倦的狐狸还在树下等待，鹅群则围成开心的圈继续祈祷。"
        },
        caption: {
          en: "The open ending leaves the geese still praying and the fox stuck waiting, with no harm shown.",
          zh: "开放式结尾让鹅群继续祈祷、狐狸继续等待，没有任何伤害画面。"
        }
      }
    ]
  },
  "grimm/the_poor_man_and_the_rich_man": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "A humble glowing traveler stands at dusk between a rich mansion and a poor cottage.",
          zh: "朴素发光的旅人黄昏时站在大宅和小屋之间的路上。"
        },
        caption: {
          en: "A tired traveler reaches two opposite houses: one grand and one poor but warmly lit.",
          zh: "疲惫旅人来到两栋相对的房子前：一栋华丽，一栋贫穷却透着温暖灯光。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2 }
          ],
          zh: [
            { paragraphIndex: 0, sentenceStart: 4 },
            { paragraphIndex: 1 }
          ]
        },
        alt: {
          en: "The rich man refuses the plain traveler from a high window behind a closed gate.",
          zh: "富人从高窗后拒绝朴素旅人，宅门紧紧关着。"
        },
        caption: {
          en: "The rich man judges the traveler's plain clothes and shuts him out into the night.",
          zh: "富人只看旅人的朴素衣着，便把他关在夜色之外。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4 }
          ],
          zh: [
            { paragraphIndex: 2 },
            { paragraphIndex: 3 }
          ]
        },
        alt: {
          en: "The poor couple warmly share potatoes, goat milk, and their bed with the traveler.",
          zh: "穷夫妻热情招待旅人，分享土豆、羊奶，还把床让给他休息。"
        },
        caption: {
          en: "The poor couple give what little they have with happy faces and make the traveler truly welcome.",
          zh: "穷夫妻把不多的东西真心拿出来招待旅人，让小屋充满善意。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "The same gray-cloaked traveler grants wishes while the poor couple's cottage becomes a red-roofed house.",
          zh: "同一位灰斗篷旅人为穷夫妻实现愿望，小屋变成红瓦新房。"
        },
        caption: {
          en: "Their wishes stay modest: happiness, health, daily bread, and a clean new house.",
          zh: "他们的愿望朴素克制：幸福健康、每日面包，以及一栋干净新房。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 6 },
            { paragraphIndex: 7 },
            { paragraphIndex: 8 },
            { paragraphIndex: 9 }
          ],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 },
            { paragraphIndex: 7 },
            { paragraphIndex: 8 }
          ]
        },
        alt: {
          en: "The jealous rich couple sees the new house, and the rich man rides after the traveler.",
          zh: "嫉妒的富夫妻看见新房，富人急忙骑马去追旅人。"
        },
        caption: {
          en: "The rich man learns what he missed and chases after the traveler to demand wishes of his own.",
          zh: "富人得知自己错过了机会，立刻追上旅人，也想得到愿望。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 10 }],
          zh: [{ paragraphIndex: 9 }]
        },
        alt: {
          en: "The rich man's first careless wish leaves his horse sleeping safely on a magic cloud while he carries the saddle.",
          zh: "富人第一个鲁莽愿望让马安全睡在魔法云垫上，他只好背起马鞍。"
        },
        caption: {
          en: "The horse-collapse beat is softened into a magical sleep symbol, keeping the cautionary wish without graphic harm.",
          zh: "马倒下的情节被柔化成魔法睡眠符号，保留警示而不画伤害。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 11 },
            { paragraphIndex: 12, sentenceStart: 0, sentenceEnd: 7 }
          ],
          zh: [
            { paragraphIndex: 10 },
            { paragraphIndex: 11, sentenceStart: 0, sentenceEnd: 7 }
          ]
        },
        alt: {
          en: "The rich man's second wish sends the saddle home, where his wife sits safely but angrily on it.",
          zh: "富人第二个愿望把马鞍送回家，妻子安全却气恼地坐在马鞍上。"
        },
        caption: {
          en: "The saddle wish becomes slapstick: uncomfortable and foolish, but never humiliating or unsafe.",
          zh: "马鞍愿望变成滑稽闹剧：尴尬愚蠢，却不羞辱也不伤害人物。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_man_and_the_rich_man/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 12, sentenceStart: 7 }],
          zh: [{ paragraphIndex: 11, sentenceStart: 7 }]
        },
        alt: {
          en: "The wife steps safely off the saddle while the poor couple lives peacefully across the road.",
          zh: "妻子安全离开马鞍，路对面的穷夫妻则平静幸福地生活。"
        },
        caption: {
          en: "The last wish merely frees the wife, while the generous poor couple keeps their quiet happiness.",
          zh: "最后一个愿望只用来解救妻子，而慷慨的穷夫妻保有宁静幸福。"
        }
      }
    ]
  },
  "grimm/the_singing_springing_lark": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "The father asks his three daughters for gifts while the youngest imagines a singing lark.",
          zh: "父亲询问三个女儿想要什么礼物，小女儿想象着一枝红玫瑰。"
        },
        caption: {
          en: "The elder sisters ask for jewels, but the youngest asks only for a singing, soaring lark.",
          zh: "姐姐们想要珍珠宝石，小女儿却只惦记着一枝寒冬里的红玫瑰。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 3 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The father finds the lark in an enchanted castle garden guarded by a golden lion.",
          zh: "父亲在魔法城堡花园里看见玫瑰和守护花园的金色狮子。"
        },
        caption: {
          en: "When he reaches for the lark, a lion demands the first living thing that greets him at home.",
          zh: "当父亲伸手摘下玫瑰时，狮子要求他把回家后第一个迎接他的人交出来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 2 }, { paragraphIndex: 3 }]
        },
        alt: {
          en: "The youngest daughter receives the lark, comforts her father, and prepares to go to the lion.",
          zh: "小女儿收到玫瑰后安慰父亲，勇敢地准备去见狮子。"
        },
        caption: {
          en: "The promised daughter chooses courage, saying she will go to the lion rather than let her father suffer.",
          zh: "得知父亲的约定后，小女儿没有责怪他，而是决定亲自走进森林。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 6, sentenceEnd: 14 }],
          zh: [{ paragraphIndex: 4 }, { paragraphIndex: 5 }]
        },
        alt: {
          en: "The lion becomes a prince at night, and the heroine visits a family wedding with gentle lion escorts.",
          zh: "狮子夜里变成王子，女主人公在温和狮群陪伴下参加家人的婚礼。"
        },
        caption: {
          en: "The lion is an enchanted prince, and their new life stays peaceful until a later visit home changes everything.",
          zh: "狮子原来是受咒的王子，他们过上安稳日子，并在狮群护送下探望家人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 14 }],
          zh: [{ paragraphIndex: 6 }, { paragraphIndex: 7 }]
        },
        alt: {
          en: "A stray candle ray reaches the prince, and he gently transforms into a white dove.",
          zh: "一束烛光照进房间，王子在金光中温柔地变成白鸽。"
        },
        caption: {
          en: "At the second wedding, one uncovered ray of candlelight breaks the warning and sends the prince away as a dove.",
          zh: "第二次婚礼上，一道没有遮住的烛光触发咒语，王子化作白鸽飞走。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 2 }],
          zh: [{ paragraphIndex: 8 }]
        },
        alt: {
          en: "The heroine follows the dove's feathers and red magic petals along a winding road.",
          zh: "女主人公沿着白鸽羽毛和红色魔法花瓣走过漫长道路。"
        },
        caption: {
          en: "For nearly seven years she follows feathers and harmless red magic drops until the trail suddenly disappears.",
          zh: "她追随白羽和安全的红色魔法痕迹，走了将近七年，直到线索消失。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 2 }],
          zh: [{ paragraphIndex: 9 }, { paragraphIndex: 10 }, { paragraphIndex: 11 }]
        },
        alt: {
          en: "The sun, moon, and wind helpers guide the heroine with a casket, an egg, and reed advice.",
          zh: "太阳、月亮和风帮助女主人公，送给她匣子、蛋和芦苇的提示。"
        },
        caption: {
          en: "The heavenly helpers cannot carry her themselves, but they give magical gifts and point her toward the Red Sea.",
          zh: "太阳、月亮和风不能直接带她过去，却给了她魔法礼物和通往红海的指引。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 12 }]
        },
        alt: {
          en: "At the Red Sea, the heroine uses a reed wand as the lion and dragon change by magic.",
          zh: "在红海边，女主人公举起芦苇，狮子和龙在魔法中变回人形。"
        },
        caption: {
          en: "The reed turns the dangerous fight into sparkling magic, but the enchanted princess carries the prince away.",
          zh: "芦苇把危险战斗化成闪光魔法，可受咒公主仍把王子带走了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 4, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 13 }, { paragraphIndex: 14 }, { paragraphIndex: 15 }]
        },
        alt: {
          en: "The heroine opens the sun casket and trades the glowing dress for one night near the sleeping prince.",
          zh: "女主人公开启太阳匣子，用发光礼服换来在沉睡王子身边守候一夜。"
        },
        caption: {
          en: "The sun-bright dress wins her a chance to speak, but the prince sleeps through the first night.",
          zh: "太阳般明亮的礼服换来一次靠近王子的机会，可王子第一夜没有醒来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 15, sentenceEnd: 21 }],
          zh: [{ paragraphIndex: 16 }]
        },
        alt: {
          en: "The moon egg becomes a golden hen and chicks while the princess watches from the castle window.",
          zh: "月亮送的蛋变成金母鸡和小鸡，公主从城堡窗边望着它们。"
        },
        caption: {
          en: "The golden hen and chicks earn the heroine a second night, and the truth finally has a path to the prince.",
          zh: "金母鸡和小鸡让女主人公换来第二夜，真相终于有机会传到王子耳边。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 21, sentenceEnd: 26 }],
          zh: [{ paragraphIndex: 17 }]
        },
        alt: {
          en: "The prince learns the truth, avoids the sleeping draught, and recognizes his faithful wife.",
          zh: "王子得知真相，避开让人沉睡的饮料，终于认出忠诚的妻子。"
        },
        caption: {
          en: "Warned by a servant, the prince stays awake, hears her story, and breaks the spell of forgetfulness.",
          zh: "在仆人提醒下，王子保持清醒，听见她的经历，也冲破了遗忘的咒语。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_singing_springing_lark/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 26 }],
          zh: [{ paragraphIndex: 18 }]
        },
        alt: {
          en: "The reunited family escapes at dawn and returns home with their child beside friendly lions.",
          zh: "团圆的一家人在黎明中回到家园，孩子和温和的狮子陪在身旁。"
        },
        caption: {
          en: "With night magic and loyal helpers, the couple returns to their child and closes the long quest in safety.",
          zh: "凭借夜色魔法和忠诚帮助，他们回到孩子身边，让漫长追寻平安收束。"
        }
      }
    ]
  },
  "grimm/the_goose_girl": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "The old queen prepares her chibi princess for a distant wedding journey while Falada waits nearby.",
          zh: "老王后为大头卡通公主准备远行婚礼，法拉达在旁边等待。"
        },
        caption: {
          en: "The old queen sends her beloved daughter away with treasures, a speaking horse, and a protective token for the road.",
          zh: "老王后把珍宝、会说话的马和护身符交给心爱的女儿，让她启程去远方成婚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 2, paragraphEnd: 7 }]
        },
        alt: {
          en: "At the first brook, the proud waiting-woman stays on horseback while the princess kneels to drink.",
          zh: "第一条小溪旁，傲慢侍女留在马上，公主跪在水边喝水。"
        },
        caption: {
          en: "When the waiting-woman refuses to serve her, the princess drinks humbly and the little token answers her sorrow.",
          zh: "侍女拒绝服侍她，公主只好低头饮水，怀里的护身符回应了她的悲伤。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 8 }],
          zh: [{ paragraphIndex: 7, paragraphEnd: 12 }]
        },
        alt: {
          en: "The protective token drifts away as the waiting-woman takes Falada and the princess's royal clothes.",
          zh: "护身符顺水漂走，侍女夺走法拉达和公主的王室衣裙。"
        },
        caption: {
          en: "At the second stream, the token is lost, the horses and clothes are exchanged, and Falada silently remembers the truth.",
          zh: "第二条河边，护身符遗失，马匹和衣服被调换，法拉达默默记住了真相。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, paragraphEnd: 4 }],
          zh: [{ paragraphIndex: 12, paragraphEnd: 14 }]
        },
        alt: {
          en: "The prince welcomes the false bride while the old king notices the real princess in the courtyard.",
          zh: "王子迎接假新娘，老国王从窗边注意到院子里的真公主。"
        },
        caption: {
          en: "The false bride enters the castle in triumph, but the old king sees the gentle girl below and sends her to tend geese with Conrad.",
          zh: "假新娘被迎进王宫，老国王却看见下方温柔的姑娘，安排她和柯德金一起放鹅。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 14 }]
        },
        alt: {
          en: "The princess looks up at a glowing Falada memory sign in the dark city gate.",
          zh: "公主在黑暗城门下仰望发光的法拉达纪念标记。"
        },
        caption: {
          en: "The false bride tries to silence Falada, but the princess keeps his memory at the gate she passes every day.",
          zh: "假新娘想让法拉达沉默，公主却把它的记忆留在每天经过的城门边。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, paragraphEnd: 18 }],
          zh: [{ paragraphIndex: 15, paragraphEnd: 34 }]
        },
        alt: {
          en: "The goose girl speaks to Falada's memory as wind blows Conrad's hat across the sunny meadow.",
          zh: "牧鹅姑娘对法拉达的记忆说话，风把柯德金的帽子吹过阳光草地。"
        },
        caption: {
          en: "On the first morning with the geese, Falada answers at the gate and the wind gives the princess time to comb her shining hair.",
          zh: "第一次清晨放鹅时，法拉达在城门回应她，风也帮公主争取时间梳理闪亮的长发。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 18, paragraphEnd: 31 }],
          zh: [{ paragraphIndex: 34, paragraphEnd: 53 }]
        },
        alt: {
          en: "Conrad chases his hat again while the princess pins up her shining hair beside the geese.",
          zh: "柯德金再次追着帽子跑，公主在鹅群旁盘起闪亮的头发。"
        },
        caption: {
          en: "The gate and meadow magic repeat, and Conrad grows so vexed that he tells the old king everything he has seen.",
          zh: "城门和草地上的魔法再次发生，柯德金十分恼火，便把看到的一切告诉老国王。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-08.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 31, paragraphEnd: 44 },
            { paragraphIndex: 44, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [{ paragraphIndex: 53, paragraphEnd: 74 }]
        },
        alt: {
          en: "The old king secretly watches the goose girl, Falada's memory, the geese, and the wind magic.",
          zh: "老国王暗中观察牧鹅姑娘、法拉达的记忆、鹅群和风的魔法。"
        },
        caption: {
          en: "The old king follows the pair, listens at the gate, and sees the wind carry Conrad's hat away with his own eyes.",
          zh: "老国王跟着他们，躲在城门和树丛后，亲眼看见风卷走柯德金的帽子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 44, sentenceStart: 1, sentenceEnd: 8 }],
          zh: [
            { paragraphIndex: 74 },
            { paragraphIndex: 75, sentenceStart: 0, sentenceEnd: 2 }
          ]
        },
        alt: {
          en: "Beside a warm unlit iron oven, the tearful princess tells her sorrow while the old king listens kindly.",
          zh: "公主含泪说出苦难，老国王在旁边温和倾听。"
        },
        caption: {
          en: "The princess cannot speak openly at first, but her sorrow finally comes out and the old king learns who she truly is.",
          zh: "公主起初不敢开口，最终说出全部苦难，老国王也知道了她真正的身份。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 44, sentenceStart: 8, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 75, sentenceStart: 2, sentenceEnd: 5 }]
        },
        alt: {
          en: "The restored princess stands in royal clothing as the old king reveals the truth to the prince.",
          zh: "恢复身份的公主穿上王室礼服，老国王向王子揭开真相。"
        },
        caption: {
          en: "Royal clothing is brought to the true princess, and the prince learns that the goose girl was his real bride all along.",
          zh: "真正的公主换上王室礼服，王子得知牧鹅姑娘才是他真正的新娘。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 44, sentenceStart: 11, sentenceEnd: 15 }],
          zh: [
            { paragraphIndex: 75, sentenceStart: 5 },
            { paragraphIndex: 76 }
          ]
        },
        alt: {
          en: "At the royal feast, the old king poses a riddle while a tiny closed barrel and two white horses sit as symbolic props.",
          zh: "王宫宴会上，老国王提出谜题，小小木桶和两匹白马作为象征道具摆在一旁。"
        },
        caption: {
          en: "At the feast, the old king retells the deception as a riddle, and the false bride unknowingly judges her own wrongdoing.",
          zh: "宴会上，老国王把骗局讲成谜题，假新娘在不知情中说出了对自己罪行的判决。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_goose_girl/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 44, sentenceStart: 15 }],
          zh: [{ paragraphIndex: 77 }]
        },
        alt: {
          en: "The true couple rules peacefully as geese gather in the palace garden beneath Falada's gentle glow.",
          zh: "真正的夫妻和平治理国家，鹅群聚在王宫花园，法拉达的柔光守护在旁。"
        },
        caption: {
          en: "The prince marries the true bride, and their kingdom closes the long journey in peace and blessedness.",
          zh: "王子和真正的新娘结婚，漫长旅程终于以和平幸福的王国生活收束。"
        }
      }
    ]
  },
  "grimm/the_young_giant": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 3 }]
        },
        alt: {
          en: "A tiny chibi boy sits safely in a fresh furrow as a friendly giant reaches down from the hill.",
          zh: "大头卡通小男孩安全地坐在新犁出的田沟里，友善的巨人从山坡上俯身伸手。"
        },
        caption: {
          en: "Tiny Thumbling joins his father in the field, and a curious giant gently carries him away like a surprising treasure.",
          zh: "小小的大拇指儿跟着父亲来到田里，好奇的巨人把他当成奇妙的小宝贝，轻轻带走。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "The old giant cheers while the young giant lifts a tree like a walking stick in the forest.",
          zh: "森林里，老巨人为年轻巨人欢呼，年轻巨人把大树像手杖一样举起来。"
        },
        caption: {
          en: "After years with the old giant, Thumbling grows tall and strong enough to pull up trees in playful tests of strength.",
          zh: "跟着老巨人生活多年后，大拇指儿长成高大有力的年轻巨人，能在有趣的试炼里拔起大树。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1, sentenceStart: 6 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 9 }
          ],
          zh: [
            { paragraphIndex: 3, sentenceStart: 8 },
            { paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 15 }
          ]
        },
        alt: {
          en: "The young giant pushes the plough with one hand while his father watches safely from the field edge.",
          zh: "年轻巨人一只手推着犁，父亲安全地站在田边惊讶观看。"
        },
        caption: {
          en: "Back in his father's field, the young giant ploughs with astonishing force and carries the farm gear home as if it were straw.",
          zh: "回到父亲的田里，年轻巨人用惊人的力气犁地，又把农具像麦秸一样轻松带回家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 9 }],
          zh: [{ paragraphIndex: 4, sentenceStart: 15 }]
        },
        alt: {
          en: "At the kitchen table, the hungry young giant smiles beside empty bowls and bent iron staffs.",
          zh: "厨房长桌旁，年轻巨人笑着坐在空碗和弯折铁手杖旁边。"
        },
        caption: {
          en: "His supper is only a taste, and every iron staff snaps too easily, so the young giant sets out to seek his fortune.",
          zh: "一大桌饭菜对他来说只是尝味道，铁手杖也太容易折断，于是年轻巨人决定出门闯荡。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 3 }
          ]
        },
        alt: {
          en: "In the smithy, the young giant's hammer blow sinks the anvil while the greedy smith gasps safely aside.",
          zh: "铁匠铺里，年轻巨人的锤击让铁砧陷进地面，贪心铁匠在一旁安全地瞪大眼睛。"
        },
        caption: {
          en: "The greedy smith thinks he has hired cheap strength, but one mighty hammer stroke proves the new helper is far too powerful.",
          zh: "贪心铁匠以为雇到了便宜的力气，可一记重锤就证明这位新伙计实在太有劲了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 3 }]
        },
        alt: {
          en: "The greedy smith sails in a harmless comic arc toward soft hay as the young giant leaves with an iron bar.",
          zh: "贪心铁匠沿着安全滑稽的弧线飞向软干草，年轻巨人拿着铁棒离开。"
        },
        caption: {
          en: "The promised blow becomes harmless slapstick, and the young giant takes an iron bar as a walking stick for the road.",
          zh: "约好的那一下被画成无害的滑稽场面，年轻巨人拿起铁棒当手杖继续上路。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 21 }],
          zh: [{ paragraphIndex: 7 }]
        },
        alt: {
          en: "The farm head-servant carries a huge tree and cart over a brushwood barricade like light toys.",
          zh: "农庄工头把大树和马车像轻巧玩具一样扛过柴枝路障。"
        },
        caption: {
          en: "At the farm, he sleeps late, gathers a huge load of wood, and still gets home before the other workers.",
          zh: "到了农庄，他睡了个懒觉，却搬回一大车木柴，还比其他工人更早到家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 21, sentenceEnd: 30 }],
          zh: [{ paragraphIndex: 8 }]
        },
        alt: {
          en: "The nervous bailiff and clerks whisper by the well while the young giant calmly holds a bucket.",
          zh: "紧张的庄主和伙伴们在井边低声商量，年轻巨人平静地拿着水桶。"
        },
        caption: {
          en: "When the year's bargain comes due, the frightened bailiff plans an unkind trick with the well and a millstone.",
          zh: "一年期满后，害怕的庄主想出井和磨盘石的坏主意，年轻巨人却仍然镇定。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 30, sentenceEnd: 34 }],
          zh: [{ paragraphIndex: 9 }]
        },
        alt: {
          en: "The young giant climbs from the well wearing the millstone like a silly oversized necktie.",
          zh: "年轻巨人从井里爬出来，把磨盘石像夸张的大围巾一样套在脖子上。"
        },
        caption: {
          en: "The well trick turns into a joke: the millstone does not hurt him at all, and it becomes a funny necktie.",
          zh: "井里的把戏变成笑话：磨盘石没有伤到他，反倒像给他添了一条滑稽围巾。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 34, sentenceEnd: 55 }],
          zh: [{ paragraphIndex: 10, paragraphEnd: 14 }]
        },
        alt: {
          en: "Inside the haunted mill, a feast table glides in by magic while invisible hands set out plates.",
          zh: "闹鬼磨坊里，魔法餐桌自己滑进房间，看不见的手摆好了盘子。"
        },
        caption: {
          en: "Sent to the haunted mill at night, the young giant calmly grinds grain, eats a magical feast, and turns the bumps into comedy.",
          zh: "夜里被派去闹鬼磨坊后，年轻巨人镇定地磨麦子、享用魔法宴席，还把怪声怪动变成了笑闹。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 55, sentenceEnd: 61 }],
          zh: [{ paragraphIndex: 14, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "The bailiff and his wife float like surprised balloons from open windows while the young giant smiles below.",
          zh: "庄主和妻子像惊讶的气球一样从敞开的窗边飘起，年轻巨人在屋里微笑。"
        },
        caption: {
          en: "The final blows become airy window-flight slapstick, sending the schemers drifting harmlessly into the sky.",
          zh: "最后的动作被画成轻飘飘的窗边飞行闹剧，两个算计者安全地飘向天空。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_young_giant/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 61 }],
          zh: [{ paragraphIndex: 14, sentenceStart: 4 }]
        },
        alt: {
          en: "The young giant walks down a sunny road with his iron bar while tiny villagers wave behind him.",
          zh: "年轻巨人拿着铁棒走上阳光道路，身后小小的村民们向他挥手。"
        },
        caption: {
          en: "With his iron bar in hand, the young giant leaves the village behind and continues cheerfully into the wide world.",
          zh: "年轻巨人拿着铁拐杖离开村庄，精神饱满地继续走向广阔世界。"
        }
      }
    ]
  },
  "grimm/the_gnome": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 3 }]
        },
        alt: {
          en: "Three chibi princesses walk beneath a palace apple tree glowing with magical red fruit.",
          zh: "三位大头卡通公主走在王宫苹果树下，树上红苹果闪着温暖的魔法光。"
        },
        caption: {
          en: "The king loves one apple tree above all others, and his three daughters visit its bright red fruit every day.",
          zh: "国王最喜欢花园里的一棵苹果树，三位公主每天都去看那些鲜红发亮的苹果。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 3 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 3 }]
        },
        alt: {
          en: "The youngest princess shares the glowing apple as all three sisters sink gently through sparkling earth magic.",
          zh: "小公主把发光的苹果分给姐姐们，三姐妹在闪亮的土地魔法中轻轻沉入地下。"
        },
        caption: {
          en: "The youngest princess tastes the forbidden apple with her sisters, and the magic carries all three deep underground.",
          zh: "小公主和姐姐们尝了那颗苹果，魔法便把三姐妹一起带到深深的地下。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 6 }]
        },
        alt: {
          en: "The worried king sends searchers across the land while three huntsmen find a warm feast in an empty castle.",
          zh: "忧心的国王派人四处寻找，三位猎人在空城堡里发现一桌热腾腾的宴席。"
        },
        caption: {
          en: "The king promises a reward to whoever brings his daughters home, and three huntsmen discover a mysterious castle.",
          zh: "国王悬赏寻找女儿，三位猎人来到一座神秘城堡，里面摆着热气腾腾的饭菜。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1, sentenceStart: 6 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 12 }
          ],
          zh: [
            { paragraphIndex: 1, sentenceStart: 6 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 11 }
          ]
        },
        alt: {
          en: "Hans stands firm beside a tiny earth mannikin, a fallen bread slice, and a glowing secret well.",
          zh: "汉斯站在掉落的面包片和发光深井旁，勇敢面对小小的土地神。"
        },
        caption: {
          en: "The older huntsmen fail the bread test, but Hans refuses the trick and learns where the princesses are hidden.",
          zh: "两位哥哥没通过面包考验，汉斯却没有上当，并得知了公主们被藏在何处。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 12, sentenceEnd: 21 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 11, sentenceEnd: 22 }]
        },
        alt: {
          en: "Hans sits in a sturdy basket with a bell and little sword while his nervous brothers hold the well rope.",
          zh: "汉斯带着铃铛和小刀坐进结实的篮子里，紧张的哥哥们拉着井绳。"
        },
        caption: {
          en: "The older brothers lose courage near the well, so Hans takes the bell, the basket, and the task himself.",
          zh: "哥哥们在井边害怕退缩，汉斯便带着铃铛和篮子，自己下到井底去。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 21, sentenceEnd: 27 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 22, sentenceEnd: 26 }]
        },
        alt: {
          en: "In bright underground rooms, Hans rescues the princesses from toy-like many-headed dragons with sparkling magic.",
          zh: "明亮的地下房间里，汉斯用闪亮魔法从玩具般的多头龙身边救出公主们。"
        },
        caption: {
          en: "Hans opens the underground rooms, breaks the dragon enchantment, and frees each princess safely.",
          zh: "汉斯打开地下房间，解除多头龙的魔法，平安救出了三位公主。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 27 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 26 }]
        },
        alt: {
          en: "Hans tests the basket with a stone while his false brothers cut the rope far above the glowing well.",
          zh: "汉斯把石头放进篮子试探，上方不诚实的哥哥们在发光井口割断绳子。"
        },
        caption: {
          en: "Hans sends the princesses up first, but his false brothers cut the rope and try to steal the rescue for themselves.",
          zh: "汉斯先把公主们送上去，两个不诚实的哥哥却割断绳子，想把功劳据为己有。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "Hans plays a tiny magic flute as cheerful earth folk lift him upward through a sparkling tunnel.",
          zh: "汉斯吹起小小的魔法笛，快乐的土地小人们带他穿过闪光通道回到地面。"
        },
        caption: {
          en: "Trapped below, Hans finds a flute, calls the earth folk, and asks them to carry him back to daylight.",
          zh: "被困地下的汉斯找到笛子，召来土地小人，请他们把自己带回阳光下。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_gnome/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 6 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 9 }]
        },
        alt: {
          en: "At the palace, Hans and the youngest princess stand beside a closed judgment scroll and tiny broken glass slippers.",
          zh: "王宫里，汉斯和小公主站在合上的判决卷轴与小小玻璃鞋碎片旁。"
        },
        caption: {
          en: "Hans returns before the wedding, the truth is revealed, and the tale closes with justice, reunion, and a glass-shoe coda.",
          zh: "汉斯在婚礼前回到王宫，真相终于揭开，故事以公正与团圆收束。"
        }
      }
    ]
  },
  "grimm/the_king_of_the_golden_mountain": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 2 }]
        },
        alt: {
          en: "A worried chibi merchant meets a tiny charcoal-cloaked dwarf in a field while lost ships appear in a memory cloud.",
          zh: "忧心的卡通商人在田地里遇见披着炭色斗篷的小矮人，远处云影中浮现失事的船。"
        },
        caption: {
          en: "After his ships are lost, the merchant makes a dangerous bargain with the tiny dwarf who appears beside him.",
          zh: "商人的船失事后，一个小矮人出现在他身边，引他许下一个危险的约定。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 2, paragraphEnd: 4 }]
        },
        alt: {
          en: "The little son hugs his father's leg in a warm home while magical gold sparkles in the attic above.",
          zh: "小儿子在温暖的家里抱住父亲的腿，阁楼上闪着魔法般的金光。"
        },
        caption: {
          en: "The first thing to greet the merchant is his own child, and the sudden gold only makes the old promise more troubling.",
          zh: "最先迎接商人的竟是自己的孩子，随后出现的金子让那个约定变得更加沉重。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 11 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "Father and son stand inside a glowing circle near the river as a small boat waits by the shore.",
          zh: "父子俩站在河边发光的圆圈里，一只小船静静停在岸旁。"
        },
        caption: {
          en: "When the twelve years end, the son faces the dwarf bravely and is set adrift in a little boat.",
          zh: "十二年期满时，儿子勇敢面对小矮人，随后坐进小船顺水漂去。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 3 }
          ]
        },
        alt: {
          en: "The boy reaches an enchanted empty castle and finds a gentle white snake princess glowing on a cushion.",
          zh: "少年来到一座被施魔法的空城堡，在软垫上发现一条温柔发光的白蛇公主。"
        },
        caption: {
          en: "The boat carries him safely to a strange castle, where an enchanted princess waits in the form of a white snake.",
          zh: "小船把他平安带到陌生城堡，那里有一位化作白蛇的公主等待救援。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 6, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 3, sentenceEnd: 10 }]
        },
        alt: {
          en: "A brave chibi boy stands silently in a golden circle while friendly shadow sprites swirl around a transforming princess.",
          zh: "勇敢的卡通少年安静站在金色圆圈里，友善的影子精灵围着正在变回人形的公主旋转。"
        },
        caption: {
          en: "He keeps silent through the magical trials, and the princess is freed with the help of the water of life.",
          zh: "他在魔法考验中始终沉默，公主也借生命之水恢复了自由。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 15 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 4 }
          ],
          zh: [
            { paragraphIndex: 6, sentenceStart: 10 },
            { paragraphIndex: 7, sentenceStart: 0, sentenceEnd: 5 }
          ]
        },
        alt: {
          en: "On the Golden Mountain terrace, the queen gives the king a glowing wishing ring beside their small son.",
          zh: "金山露台上，王后在小儿子身旁把发光的如意戒指交给国王。"
        },
        caption: {
          en: "The rescued princess marries him, and years later she lends him a wishing ring for his visit home.",
          zh: "获救的公主与他成婚，多年后又把如意戒指借给他回乡探亲。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 4 }],
          zh: [
            { paragraphIndex: 7, sentenceStart: 5 },
            { paragraphIndex: 8 }
          ]
        },
        alt: {
          en: "Wearing shepherd clothes, the king shows his birthmark to his parents as the queen and child appear in ring magic.",
          zh: "国王穿着牧羊人的旧外套向父母展示胎记，王后和孩子在戒指魔法中出现。"
        },
        caption: {
          en: "His parents recognize him at last, but he forgets his promise and calls the queen and child to him.",
          zh: "父母终于认出了他，可他一时忘记承诺，把王后和孩子也召到了身边。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 9 }]
        },
        alt: {
          en: "At sunset by the river field, the queen slips the glowing ring away while the sleeping king rests beside one tiny slipper.",
          zh: "黄昏的河边田地里，王后取走发光的戒指，熟睡的国王身旁只留下小小一只鞋。"
        },
        caption: {
          en: "While he sleeps, the queen takes the ring and returns with their child to her own kingdom.",
          zh: "趁他熟睡，王后取下戒指，带着孩子回到了自己的王国。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 4, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 10, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "Three toy-like giants argue over a starry cloak, short magic sword, and winged travel boots on a hill.",
          zh: "三个玩具般的巨人在山坡上争分一件星光披风、一把魔法短剑和一双飞行靴。"
        },
        caption: {
          en: "The lonely king meets three giants and is asked to divide their strange magical inheritance.",
          zh: "孤身前行的国王遇见三个巨人，他们请他分配奇妙的魔法遗产。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 8, sentenceEnd: 21 }],
          zh: [{ paragraphIndex: 10, sentenceStart: 9 }]
        },
        alt: {
          en: "The king tests the cloak, sword, and boots as a golden portal opens toward the distant Golden Mountain castle.",
          zh: "国王试用披风、宝剑和靴子，一道金色传送门通向远处的金山城堡。"
        },
        caption: {
          en: "By cleverly testing the three magic gifts, he gains the cloak, sword, and boots that can carry him home.",
          zh: "他机智地试过三件宝物，得到了披风、宝剑和能带他回家的靴子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 21, sentenceEnd: 26 }],
          zh: [{ paragraphIndex: 11 }]
        },
        alt: {
          en: "At a royal feast, the queen's plate and goblet float away while a translucent star cloak hints at the invisible king.",
          zh: "王宫宴会上，王后的盘子和酒杯飘了起来，半透明星光披风暗示隐身的国王就在旁边。"
        },
        caption: {
          en: "Invisible under the cloak, the true king reaches the feast and makes the queen's food and drink disappear.",
          zh: "真正的国王披着隐身披风来到宴会，让王后的食物和饮品接连消失。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 26, sentenceEnd: 31 }],
          zh: [
            { paragraphIndex: 12, paragraphEnd: 14 },
            { paragraphIndex: 14, sentenceStart: 0, sentenceEnd: 3 }
          ]
        },
        alt: {
          en: "In the queen's chamber, the king removes the starry cloak and reveals himself calmly beside the tearful queen.",
          zh: "王后的房间里，国王摘下星光披风，在含泪的王后身旁平静现身。"
        },
        caption: {
          en: "The queen wonders whether her deliverer ever came, and he reveals that he has been beside her all along.",
          zh: "王后疑惑救她的人是否到来，国王便现身说明自己一直就在她身边。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-13.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 31, sentenceEnd: 33 }],
          zh: [{ paragraphIndex: 14, sentenceStart: 3, sentenceEnd: 6 }]
        },
        alt: {
          en: "The true king stands in the hall with a glowing sword as crowns, helmets, and masks tumble harmlessly onto cushions.",
          zh: "真正的国王手持发光宝剑站在大厅里，王冠、头盔和面具安全地落在软垫上。"
        },
        caption: {
          en: "The wedding is stopped, and the hall learns that the true king has returned.",
          zh: "婚礼被中止，大厅里的人终于知道真正的国王已经归来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_king_of_the_golden_mountain/scene-14.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, sentenceStart: 33 }],
          zh: [{ paragraphIndex: 14, sentenceStart: 6 }]
        },
        alt: {
          en: "At sunrise, the king stands peacefully on the Golden Mountain terrace beside the folded cloak, sword, boots, and ring.",
          zh: "日出时，国王平静站在金山露台上，身旁放着折好的披风、宝剑、靴子和戒指。"
        },
        caption: {
          en: "After justice is settled in storybook symbols, the Golden Mountain is restored and the king rules there once more.",
          zh: "童话式的公正落定后，金山王国恢复安宁，国王重新治理那里。"
        }
      }
    ]
  },
  "grimm/the_raven": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "A chibi queen opens the nursery window as the little princess changes gently into a cute raven.",
          zh: "卡通王后打开育儿室窗户，小公主在柔和魔法中轻轻变成一只可爱的乌鸦。"
        },
        caption: {
          en: "An impatient wish turns the little princess into a raven, and she flies from the palace into the forest.",
          zh: "一句急躁的愿望让小公主变成乌鸦，她从王宫飞进了森林。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 13 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 17 }]
        },
        alt: {
          en: "In a friendly dark forest, a traveler listens as the raven princess explains the cottage, tan heap, and three carriages.",
          zh: "在友善的暗色森林里，旅人听乌鸦公主说明小屋、树皮堆和三辆马车的约定。"
        },
        caption: {
          en: "The raven princess tells the traveler how to wait for her and warns him not to accept the old woman's food or drink.",
          zh: "乌鸦公主告诉旅人如何等待她，并提醒他不要接受老妇人的吃喝。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 13, sentenceEnd: 23 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 17, sentenceEnd: 27 }]
        },
        alt: {
          en: "The traveler sleeps on the tan-bark heap while the raven princess arrives sadly in a white-horse carriage.",
          zh: "旅人在树皮堆上睡着了，乌鸦公主忧伤地乘着白马车来到花园。"
        },
        caption: {
          en: "The old woman's sleepy drink overcomes him, and the first carriage arrives while he cannot wake.",
          zh: "老妇人的睡意魔法让他沉沉睡去，第一辆马车到来时他却醒不过来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 23 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 27 }]
        },
        alt: {
          en: "Under moonlight, the sleeping traveler lies beside endless provisions, a gold ring, and a sealed letter as the black carriage leaves.",
          zh: "月光下，熟睡的旅人身旁放着取之不尽的食物、金戒指和封好的信，黑马车渐渐离去。"
        },
        caption: {
          en: "After three failed afternoons, the raven princess leaves him gifts, a ring, and a letter pointing to Stromberg.",
          zh: "三次等待都失败后，乌鸦公主留下礼物、戒指和一封指向斯特朗堡的信。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The traveler reads the letter beside magical provisions, then follows a forest path toward a tiny candlelit house and a huge gentle giant.",
          zh: "旅人在魔法食物旁读信，又沿着森林小路走向一间烛光小屋和一个温和的巨人。"
        },
        caption: {
          en: "He wakes too late, reads the letter, and wanders through the forest until he finds the giant's little house.",
          zh: "他醒来后悔已晚，读完信便走进森林，最后找到了巨人的小屋。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 20 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 21 }]
        },
        alt: {
          en: "Two friendly giant brothers and the traveler search oversized blank maps over a cozy table of endless food.",
          zh: "两个友善的巨人兄弟和旅人围着取之不尽的食物，在巨大的空白地图上寻找路线。"
        },
        caption: {
          en: "The traveler shares his magical food, and the giant brothers search map after map for the golden castle.",
          zh: "旅人分享魔法食物，巨人兄弟便一张接一张地查看地图，寻找金宫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 20, sentenceEnd: 26 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 21 }]
        },
        alt: {
          en: "A gentle giant sets the traveler near a glass mountain where the golden castle and the princess's carriage shine above.",
          zh: "温和的巨人把旅人送到玻璃山附近，金宫和公主的马车在山顶闪闪发亮。"
        },
        caption: {
          en: "The giant carries him close to Stromberg, but the glass mountain is too slippery to climb, so he waits below.",
          zh: "巨人把他带到斯特朗堡附近，可玻璃山太滑，他只好在山脚下等待。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 26, sentenceEnd: 36 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 13 }]
        },
        alt: {
          en: "Three comic robbers argue outside the hut over a magic stick, invisibility mantle, and horse while the traveler steps in calmly.",
          zh: "三个滑稽强盗在棚屋外争夺魔法棍、隐身斗篷和神马，旅人平静地走上前。"
        },
        caption: {
          en: "After a year of waiting, the traveler finds three robbers quarreling over exactly the magic items he needs.",
          zh: "等了一年后，旅人发现三个强盗正在争夺他正需要的三件魔法宝物。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 36, sentenceEnd: 39 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 13, sentenceEnd: 16 }]
        },
        alt: {
          en: "Wearing the starry mantle, the traveler rides the magic horse up the glass mountain while the robbers spin in harmless slapstick dust.",
          zh: "旅人披上星光斗篷骑着神马登上玻璃山，强盗们在无害的滑稽尘云里打转。"
        },
        caption: {
          en: "He tests the items, becomes invisible, gives the robbers a comic comeuppance, and rides up the glass mountain.",
          zh: "他试过宝物后隐身成功，给强盗们一个滑稽教训，骑马登上玻璃山。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 39, sentenceEnd: 44 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 16, sentenceEnd: 21 }]
        },
        alt: {
          en: "In a simple golden hall, a translucent starry cloak drops the princess's ring into a golden cup.",
          zh: "简洁的金色大厅里，半透明星光斗篷把公主的戒指投入金杯。"
        },
        caption: {
          en: "Inside the castle, the invisible traveler opens the door and drops the ring into the princess's cup.",
          zh: "旅人隐身进入城堡，用魔法棍开门，又把戒指投进公主的金杯。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 44, sentenceEnd: 45 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 21, sentenceEnd: 23 }]
        },
        alt: {
          en: "Outside the golden castle, the traveler removes the mantle on the magic horse as the princess and attendants run to him joyfully.",
          zh: "金宫外，旅人在神马背上摘下斗篷，公主和侍从们高兴地奔向他。"
        },
        caption: {
          en: "The castle searches for him, and then everyone sees him outside with the mantle removed.",
          zh: "大家在金宫里寻找他，最后终于在门外看见了摘下斗篷的旅人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_raven/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 45 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 23 }]
        },
        alt: {
          en: "At sunrise by the golden castle gate, the traveler and freed princess hold hands as black feathers float away.",
          zh: "日出时的金宫门前，旅人与获救的公主手牵手，黑色羽毛轻轻飘向天空。"
        },
        caption: {
          en: "The princess is freed at last, and the golden castle prepares for a joyful wedding.",
          zh: "公主终于获得自由，金宫也开始准备一场快乐的婚礼。"
        }
      }
    ]
  },
  "grimm/the_peasants_wise_daughter": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 10 }]
        },
        alt: {
          en: "A poor chibi peasant and his clever daughter dig a little field and discover an empty golden mortar.",
          zh: "贫穷的卡通农民和聪明女儿在小田里翻土，发现一个空的金臼。"
        },
        caption: {
          en: "The king gives the poor family a field, and while digging it they find a golden mortar without a pestle.",
          zh: "国王给了贫穷父女一块地，他们翻地时发现了一个没有杵的金臼。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 6, sentenceEnd: 20 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 10 }]
        },
        alt: {
          en: "The peasant offers the golden mortar to the king while a gentle side scene shows him wishing he had listened to his daughter.",
          zh: "农民把金臼献给国王，旁边温和地呈现他后悔没有听女儿劝告的场景。"
        },
        caption: {
          en: "The father brings the mortar to the king, who demands the missing pestle and learns that the daughter foresaw the trouble.",
          zh: "父亲把金臼送给国王，国王又要他找来金杵，才知道女儿早已预见麻烦。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 20 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "The wise daughter arrives before the king wrapped modestly in a fishing net while a donkey gently drags her along the ruts.",
          zh: "聪明女儿全身裹着鱼网来到国王面前，一头友好的驴子沿着车辙轻轻拖着她。"
        },
        caption: {
          en: "She solves the king's riddle by arriving neither clothed nor naked, neither riding nor walking, and neither on nor off the road.",
          zh: "她用鱼网和驴子巧妙破解了国王的谜题，既不穿衣也不赤身，既不骑也不走。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "Outside the palace parade, two peasants argue comically over a newborn foal lying safely between calm oxen.",
          zh: "王宫检阅队伍旁，两个农民围着卧在温顺牛中间的小马驹滑稽争执。"
        },
        caption: {
          en: "A foal lies between the oxen, and the king's mistaken verdict gives it to the wrong peasant.",
          zh: "小马驹卧在两头牛之间，国王误判把它给了不该得到它的人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 8 }]
        },
        alt: {
          en: "The wronged peasant casts an empty fishing net on a dry palace road while the king and messenger stare in surprise.",
          zh: "受冤的农民在干燥的王宫道路上撒开空鱼网，国王和传令兵惊讶地看着。"
        },
        caption: {
          en: "The queen's clever dry-road fishing trick shows the king how impossible the ox-and-foal verdict was.",
          zh: "王后的干地打鱼妙计，让国王明白牛生小马驹的判决同样荒唐。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "In a simple palace room, the wise queen offers a glowing farewell sleep-magic cup as the stern king points toward her cottage.",
          zh: "朴素的王宫房间里，聪明王后端起发光的告别安睡茶，国王指向远处小屋。"
        },
        caption: {
          en: "The king sends the queen away but allows her to take the dearest thing, so she prepares a clever farewell cup.",
          zh: "国王让王后离开，却准她带走最心爱的东西，于是她准备了巧妙的告别茶。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 5, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 8, sentenceEnd: 13 }]
        },
        alt: {
          en: "Servants gently carry the sleeping king wrapped in white linen from a carriage to the queen's little cottage.",
          zh: "侍从们把裹在白麻布里的熟睡国王轻轻从马车抬到王后的小屋。"
        },
        caption: {
          en: "The queen safely brings the sleeping king to her humble cottage and lets him rest in her own little bed.",
          zh: "王后平安地把熟睡的国王带回简朴小屋，让他躺在自己的小床上休息。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_peasants_wise_daughter/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 9 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 13 }]
        },
        alt: {
          en: "Morning in the little cottage, the king wakes in the small bed while the wise queen explains with a gentle smile.",
          zh: "清晨的小屋里，国王在小床上醒来，聪明王后温柔微笑着解释一切。"
        },
        caption: {
          en: "She explains that he is dearest to her, and the moved king reconciles with her and returns to the palace.",
          zh: "她说明国王就是自己最珍贵的人，感动的国王与她和好并一同回宫。"
        }
      }
    ]
  },
  "grimm/old_hildebrand": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/old_hildebrand/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A chibi village parson whispers a sneaky plan to a modest peasant wife beside a tidy cottage bed.",
          zh: "卡通村牧师在整洁的农舍床边悄悄对端坐的农妇说出一个狡猾计划。"
        },
        caption: {
          en: "The parson invents a silly scheme so he and the peasant wife can trick old Hildebrand.",
          zh: "牧师想出一个滑稽诡计，打算和农妇一起骗过老希尔德布朗。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_hildebrand/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 1 }
          ]
        },
        alt: {
          en: "Old Hildebrand worries beside his wife, who theatrically pretends to be sick under a green blanket.",
          zh: "老希尔德布朗担心地站在床边，农妇盖着绿毯子夸张地假装生病。"
        },
        caption: {
          en: "The wife pretends to be ill, and Hildebrand kindly goes to hear the Sunday sermon for her.",
          zh: "农妇假装生病，善良的希尔德布朗便替她去仔细听礼拜天的布道。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_hildebrand/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 1 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [{ paragraphIndex: 2, sentenceStart: 1, sentenceEnd: 4 }]
        },
        alt: {
          en: "Inside a tiny village church, the parson points to a cloth sack, copper coin, and laurel leaves as Hildebrand listens hopefully.",
          zh: "小村教堂里，牧师指着布袋、铜板和桂树叶，希尔德布朗满怀希望地听着。"
        },
        caption: {
          en: "The fake cure sends a hopeful pilgrim toward the far hill with a sack, a coin, and laurel leaves.",
          zh: "假治病办法让满怀希望的农夫拿着口袋和铜板，准备去远山取桂树叶。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_hildebrand/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 1 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 4 }]
        },
        alt: {
          en: "Old Hildebrand happily hurries down the road with his sack and coin while his lively wife peeks from the cottage door.",
          zh: "老希尔德布朗拿着布袋和铜板高兴上路，精神起来的农妇从门口探头张望。"
        },
        caption: {
          en: "Hildebrand sets off at once, and the supposedly sick wife suddenly becomes lively again.",
          zh: "希尔德布朗立刻出发，而本该生病的农妇忽然又活蹦乱跳起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_hildebrand/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4, paragraphEnd: 8 }],
          zh: [
            { paragraphIndex: 3 },
            { paragraphIndex: 4 }
          ]
        },
        alt: {
          en: "On a sunny village road, the egg merchant friend warns Hildebrand while the old peasant peeks from a huge basket of eggs.",
          zh: "阳光下的乡间路上，鸡蛋贩朋友提醒希尔德布朗，老农夫从巨大的鸡蛋筐里探出头。"
        },
        caption: {
          en: "The egg merchant understands the trick and carries Hildebrand home hidden inside the basket.",
          zh: "鸡蛋贩看穿了诡计，便让希尔德布朗藏进筐里，把他背回家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_hildebrand/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 8, paragraphEnd: 11 }],
          zh: [
            { paragraphIndex: 5 },
            { paragraphIndex: 6 },
            { paragraphIndex: 7 }
          ]
        },
        alt: {
          en: "A warm cottage party with pancakes and a fiddle hides Hildebrand in the egg basket by the stove.",
          zh: "温暖农舍里摆着薄饼和提琴，希尔德布朗藏在火炉旁的鸡蛋筐中。"
        },
        caption: {
          en: "The merry supper begins, with pancakes on the table and the basket quietly waiting by the stove.",
          zh: "热闹晚餐开始了，桌上有薄饼，鸡蛋筐安静地放在火炉旁。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/old_hildebrand/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, paragraphEnd: 27 }],
          zh: [{ paragraphIndex: 8, paragraphEnd: 24 }]
        },
        alt: {
          en: "Hildebrand pops out of the egg basket in comic surprise while the parson runs through the open cottage door.",
          zh: "希尔德布朗从鸡蛋筐里滑稽地冒出来，牧师慌忙跑向敞开的农舍门。"
        },
        caption: {
          en: "The song reveals Hildebrand in the basket, and the parson is chased out in harmless slapstick.",
          zh: "唱歌揭穿了筐里的希尔德布朗，牧师在无伤害的滑稽追赶中逃出门外。"
        }
      }
    ]
  },
  "grimm/the_three_little_birds": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "Three chibi cowherd girls watch the small king and two ministers ride past on Keuterberg.",
          zh: "三个卡通牧牛少女在科特堡山上看着小国王和两位大臣骑马经过。"
        },
        caption: {
          en: "The king hears the girls on the mountain, and soon the three sisters are married.",
          zh: "国王听见山上少女们的话，不久三姐妹各自成婚。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 9 },
            { paragraphIndex: 1, paragraphEnd: 5 },
            { paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 4 }
          ],
          zh: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2, paragraphEnd: 6 },
            { paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 5 }
          ]
        },
        alt: {
          en: "A star-marked baby boy floats safely in a cradle among lilies as a fisherman rescues him and a little bird flies above.",
          zh: "带着红星标记的男婴躺在百合花间的摇篮里，渔夫正把他安全救起，小鸟在上方飞翔。"
        },
        caption: {
          en: "The first child is set afloat, but the little bird sings and the fisherman rescues him.",
          zh: "第一个孩子被放到河上，小鸟唱起歌，渔夫把他救了起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 5, sentenceStart: 4 },
            { paragraphIndex: 6, paragraphEnd: 11 }
          ],
          zh: [
            { paragraphIndex: 6, sentenceStart: 5 },
            { paragraphIndex: 7, paragraphEnd: 12 }
          ]
        },
        alt: {
          en: "The fisherman brings a second cradle from the river while his wife hugs the older rescued boy near their cottage.",
          zh: "渔夫从河边抱回第二个摇篮，渔夫妻子在小屋旁抱着已经长大的哥哥。"
        },
        caption: {
          en: "A second boy is saved in the same way and grows up in the fisherman's warm home.",
          zh: "第二个男孩也同样获救，在渔夫温暖的家中长大。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 11, paragraphEnd: 17 }],
          zh: [{ paragraphIndex: 12, paragraphEnd: 18 }]
        },
        alt: {
          en: "A baby girl in a flower cradle drifts safely on the river while the queen sits sadly in a gentle tower room.",
          zh: "小女婴坐在花环摇篮里安全漂在河上，王后在温和的塔楼房间里伤心等待。"
        },
        caption: {
          en: "The little girl is protected by the bird too, but the deceived king shuts the queen away.",
          zh: "小女孩也受到小鸟保护，但被欺骗的国王把王后关了起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 17 },
            { paragraphIndex: 18, sentenceStart: 0, sentenceEnd: 5 }
          ],
          zh: [
            { paragraphIndex: 18 },
            { paragraphIndex: 19, sentenceStart: 0, sentenceEnd: 6 }
          ]
        },
        alt: {
          en: "The eldest boy hears the truth from the old fisherman and prepares to follow the road toward his real father.",
          zh: "老渔夫告诉老大真相，男孩背起小包袱准备上路寻找亲生父亲。"
        },
        caption: {
          en: "Called a foundling by other boys, the eldest child learns where he came from and begins his search.",
          zh: "老大被别人叫作捡来的孩子，于是知道了自己的来历并踏上寻父之路。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 18, sentenceStart: 5 },
            { paragraphIndex: 19, paragraphEnd: 24 }
          ],
          zh: [{ paragraphIndex: 20, paragraphEnd: 24 }]
        },
        alt: {
          en: "A kind old woman carries the eldest boy across the great water while her fishing rod waits on the riverbank.",
          zh: "善良的老太太背着老大过大河，她的钓竿静静放在河岸边。"
        },
        caption: {
          en: "The old woman helps him cross the water, but his long search still does not find his father.",
          zh: "老太太帮助他过河，可他走了很久仍然没有找到父亲。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-07.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 24 },
            { paragraphIndex: 25 },
            { paragraphIndex: 26, sentenceStart: 0, sentenceEnd: 6 }
          ],
          zh: [
            { paragraphIndex: 24 },
            { paragraphIndex: 25 },
            { paragraphIndex: 26, sentenceStart: 0, sentenceEnd: 10 }
          ]
        },
        alt: {
          en: "The sister politely greets the old woman at the river and receives a glowing wand for the castle quest.",
          zh: "妹妹在河边礼貌问候老太太，并接过一根发光魔杖去完成城堡任务。"
        },
        caption: {
          en: "After both brothers vanish on their searches, the sister earns the old woman's help and instructions.",
          zh: "两个哥哥相继离家后，妹妹凭善意得到老太太的帮助和指引。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 26, sentenceStart: 6, sentenceEnd: 7 }],
          zh: [{ paragraphIndex: 26, sentenceStart: 10, sentenceEnd: 11 }]
        },
        alt: {
          en: "The sister passes a calm black dog and reaches the simple fountain tree with the bird cage and glass of water.",
          zh: "妹妹安静走过温顺的黑狗，来到挂着鸟笼、摆着清水杯的井边树下。"
        },
        caption: {
          en: "She completes the castle test, taking the caged bird and the fountain water exactly as instructed.",
          zh: "她照着指引完成城堡考验，取下鸟笼，也带走井中的清水。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 26, sentenceStart: 7 }],
          zh: [{ paragraphIndex: 26, sentenceStart: 11 }]
        },
        alt: {
          en: "The sister reunites with her two brothers as a gentle wand sparkle turns the black dog into a friendly prince.",
          zh: "妹妹与两个哥哥重逢，魔杖光芒把黑狗温柔地变成友好的王子。"
        },
        caption: {
          en: "The siblings find each other, free the prince, return across the water, and bring the bird home.",
          zh: "兄妹三人重逢，救出王子，渡水回家，并把小鸟带回渔夫家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 27, paragraphEnd: 33 }],
          zh: [{ paragraphIndex: 27, paragraphEnd: 32 }]
        },
        alt: {
          en: "The second son plays a flute in the forest as the small king approaches and asks who he belongs to.",
          zh: "第二个儿子在森林里吹笛子，小国王走近询问他是谁家的孩子。"
        },
        caption: {
          en: "The king hears the youth's flute, questions him, and follows him toward the fisherman's home.",
          zh: "国王听见青年的笛声，询问他的来历，并跟着他去渔夫家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 33, paragraphEnd: 42 }],
          zh: [{ paragraphIndex: 32, paragraphEnd: 41 }]
        },
        alt: {
          en: "In the fisherman's cottage, the caged little bird sings while the king and three children listen in astonishment.",
          zh: "渔夫小屋里，笼中的小鸟唱出真相，国王和三个孩子惊讶地听着。"
        },
        caption: {
          en: "The bird reveals that the three rescued children are truly the king's own children.",
          zh: "小鸟唱出真相：这三个被救起的孩子正是国王自己的儿女。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_three_little_birds/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 42 }],
          zh: [{ paragraphIndex: 41 }]
        },
        alt: {
          en: "The queen drinks fountain water and smiles as the king, three children, and friendly prince reunite in a simple castle room.",
          zh: "王后喝下井水恢复笑容，国王、三个孩子和友好的王子在朴素宫室里团圆。"
        },
        caption: {
          en: "The queen is healed, the family is restored, and justice stays offscreen as a sealed royal scroll.",
          zh: "王后恢复健康，一家人终于团圆，裁决只以封好的王室卷轴表示。"
        }
      }
    ]
  },
  "grimm/the_water_of_life": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A sick old king rests while three chibi princes meet a wise old man in the palace garden.",
          zh: "生病的老国王休息着，三个卡通王子在王宫花园里遇见一位智慧老人。"
        },
        caption: {
          en: "The old man tells the worried princes about the hard-to-find water of life.",
          zh: "老人告诉忧心的王子们，只有难寻的生命之水才能救国王。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 10 }],
          zh: [
            { paragraphIndex: 1 },
            { paragraphIndex: 2 }
          ]
        },
        alt: {
          en: "The two proud older princes ride past the dwarf and become stuck in harmless magical mountain corridors.",
          zh: "两个骄傲的哥哥骑马越过小矮人，结果被困在无伤害的魔法山道里。"
        },
        caption: {
          en: "Their rudeness traps them between the mountains, like a fairy-tale puzzle.",
          zh: "他们的傲慢让自己被山间魔法困住，像落进童话谜题一样。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 12 }]
        },
        alt: {
          en: "The polite youngest prince receives an iron wand and two loaves from the smiling dwarf on the mountain road.",
          zh: "有礼貌的小王子在山路上从微笑的小矮人手中接过铁杖和两块面包。"
        },
        caption: {
          en: "Because he is respectful, the dwarf tells him how to reach the enchanted castle.",
          zh: "因为他谦和有礼，小矮人告诉他怎样进入被施魔法的城堡。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 9, sentenceEnd: 12 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 12 }]
        },
        alt: {
          en: "The prince opens the iron castle door and feeds two round friendly lions before entering the treasure hall.",
          zh: "王子打开铁城门，把面包喂给两头圆滚滚的友好狮子，然后进入宝物大厅。"
        },
        caption: {
          en: "The wand opens the door, the bread calms the lions, and the prince finds the sword and loaf.",
          zh: "铁杖打开城门，面包安抚狮子，王子找到了宝剑和面包。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 12, sentenceEnd: 13 }],
          zh: [{ paragraphIndex: 4, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "The rescued princess welcomes the prince and points toward the glowing spring in the castle garden.",
          zh: "获救的公主欢迎王子，并指向城堡花园中发光的生命之泉。"
        },
        caption: {
          en: "The princess is freed and promises to wait one year for the prince's return.",
          zh: "公主解除魔咒，并约定一年后等待王子归来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 13, sentenceEnd: 19 }],
          zh: [{ paragraphIndex: 4, sentenceStart: 4 }]
        },
        alt: {
          en: "The prince rushes from the fountain with a cup of life water as the iron door snaps off only his boot heel.",
          zh: "王子端着生命之水冲出泉边，铁门落下时只夹掉了他的鞋后跟。"
        },
        caption: {
          en: "He wakes just in time, fills the cup, and escapes the door with only a harmless close call.",
          zh: "他及时醒来取到清水，在铁门落下前逃出，只经历了一次无伤的小惊险。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 19, sentenceEnd: 26 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "The dwarf points to the freed older brothers while warning the youngest prince on the mountain road.",
          zh: "小矮人在山路上指向被释放的两个哥哥，同时提醒小王子要小心。"
        },
        caption: {
          en: "The youngest prince asks mercy for his brothers, even after the dwarf warns him about them.",
          zh: "即使小矮人提醒他要提防哥哥，小王子仍为他们求情。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 26, sentenceEnd: 30 }],
          zh: [{ paragraphIndex: 6 }]
        },
        alt: {
          en: "The youngest prince shares the endless bread and lowers battle banners to help three troubled kingdoms become peaceful.",
          zh: "小王子分享吃不完的面包，让战旗放下，帮助三个陷入困境的王国恢复和平。"
        },
        caption: {
          en: "With the bread and sword, he feeds hungry people and restores peace across three kingdoms.",
          zh: "凭着面包和宝剑，他让饥饿的人们吃饱，也让三个王国重获和平。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 30 }],
          zh: [
            { paragraphIndex: 7 },
            { paragraphIndex: 8 },
            { paragraphIndex: 9 }
          ]
        },
        alt: {
          en: "On a moonlit ship the older brothers swap the life water, then falsely offer the true cup to the king.",
          zh: "月夜船上，两个哥哥偷换生命之水，回宫后又假装把真正的水献给国王。"
        },
        caption: {
          en: "The brothers steal the cure, take the credit, and frighten the youngest prince into silence.",
          zh: "哥哥们偷走救命的水、抢走功劳，还威胁小王子保持沉默。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 10 }]
        },
        alt: {
          en: "In a sunny forest, the sorrowful huntsman exchanges clothes with the youngest prince so he can escape safely.",
          zh: "阳光森林里，忧伤的猎人与小王子交换衣服，让他平安逃走。"
        },
        caption: {
          en: "The huntsman cannot harm the prince, so he helps him vanish into the forest instead.",
          zh: "猎人不忍伤害王子，便帮他换上旧衣，安全离开森林。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 10 }],
          zh: [{ paragraphIndex: 11 }]
        },
        alt: {
          en: "Three treasure wagons arrive at the palace while the huntsman tells the relieved king that the prince is alive.",
          zh: "三辆宝车来到王宫，猎人告诉松了一口气的国王，小王子仍然活着。"
        },
        caption: {
          en: "Gifts from grateful kingdoms prove the prince's goodness, and the king calls him home.",
          zh: "三个王国送来的礼物证明了王子的善良，国王立刻传令让他回家。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [
            { paragraphIndex: 12 },
            { paragraphIndex: 13 }
          ]
        },
        alt: {
          en: "The princess watches as the two older princes ride beside the shining golden road and are turned away.",
          zh: "公主看着两个哥哥骑在闪亮金路两旁，随后被城门侍从请走。"
        },
        caption: {
          en: "The false rescuers avoid the golden road, so the palace knows they are not the right ones.",
          zh: "冒名者不敢踏上金路，因此王宫知道他们并不是真正的救命人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-13.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 5, sentenceEnd: 9 }],
          zh: [{ paragraphIndex: 14, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "The youngest prince rides straight along the golden road to the open gate where the princess welcomes him.",
          zh: "小王子径直骑上金路，来到敞开的宫门前，公主高兴地迎接他。"
        },
        caption: {
          en: "Thinking only of the princess, he rides the true path and is welcomed as her deliverer.",
          zh: "他心里只想着公主，便沿着真正的道路前进，被认作救命恩人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_water_of_life/scene-14.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 9 }],
          zh: [{ paragraphIndex: 14, sentenceStart: 5 }]
        },
        alt: {
          en: "The old king embraces the youngest prince while the two older brothers sail away on a tiny distant ship.",
          zh: "老国王拥抱小王子，远处的小船载着两个哥哥渐渐驶离。"
        },
        caption: {
          en: "Father and son reconcile, the truth is known, and the older brothers disappear across the sea.",
          zh: "父子终于和解，真相大白，两个哥哥从海上远远离去。"
        }
      }
    ]
  },
  "grimm/doctor_know-all": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/doctor_know-all/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "Peasant Crabb sells wood to a doctor and receives a rooster book, new clothes, and a blank sign.",
          zh: "农夫螃蟹把木头卖给大夫，并得到公鸡书、新衣服和一块空白招牌。"
        },
        caption: {
          en: "Crabb sees the doctor's fine life and decides to become Doctor Know-all himself.",
          zh: "螃蟹羡慕大夫的生活，便照着指点装扮成万事通大夫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/doctor_know-all/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 8, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 8, sentenceEnd: 17 }]
        },
        alt: {
          en: "A rich lord's carriage takes Doctor Know-all and Grethe from the village to the castle feast.",
          zh: "富有老爷的马车把万事通大夫和革里特从村里接到城堡宴席。"
        },
        caption: {
          en: "When money is stolen, the lord sends for Doctor Know-all and welcomes both Crabb and Grethe.",
          zh: "钱财被偷后，老爷请来万事通大夫，也让螃蟹和革里特一起入席。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/doctor_know-all/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 17, sentenceEnd: 23 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 17, sentenceEnd: 25 }]
        },
        alt: {
          en: "At the feast, Crabb counts the first three dishes while three guilty servants panic behind the table.",
          zh: "宴席上，螃蟹数前三道菜，三个心虚仆人在桌后慌了神。"
        },
        caption: {
          en: "Crabb only means the dishes, but the servants think he is naming the thieves.",
          zh: "螃蟹只是数菜，仆人们却误以为他在点出小偷。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/doctor_know-all/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 23 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 25 }]
        },
        alt: {
          en: "The covered dish reveals a red crab, making Crabb startle while the lord thinks he has guessed correctly.",
          zh: "盖盘下露出红螃蟹，螃蟹本人吓了一跳，老爷却以为他猜中了。"
        },
        caption: {
          en: "The crab dish makes the lord believe Doctor Know-all truly knows where the money is.",
          zh: "螃蟹菜让老爷相信万事通大夫真的知道钱在哪里。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/doctor_know-all/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "Four worried servants confess beside a hidden money chest while Crabb tries to look wise.",
          zh: "四个担心的仆人在藏钱箱旁坦白，螃蟹努力装出聪明样子。"
        },
        caption: {
          en: "The servants secretly show Crabb where the money is hidden, and he returns with his rooster book.",
          zh: "仆人们悄悄告诉螃蟹钱藏在哪里，他便带着公鸡书回到宴厅。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/doctor_know-all/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 4 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 4 }]
        },
        alt: {
          en: "A fifth servant pops from the unlit stove while Doctor Know-all holds the rooster book and the recovered money chest sits nearby.",
          zh: "第五个仆人从未点火的炉子里跳出，万事通大夫拿着公鸡书，找回的钱箱就在旁边。"
        },
        caption: {
          en: "One more lucky mistake makes everyone believe Doctor Know-all truly knows everything.",
          zh: "又一次幸运误会让大家都相信万事通大夫真的无所不知。"
        }
      }
    ]
  },
  "grimm/the_spirit_in_the_bottle": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 3 }]
        },
        alt: {
          en: "A poor woodcutter gives his chibi son saved coins for school inside their humble cottage.",
          zh: "贫穷樵夫在简陋小屋里把攒下的学费交给大头卡通儿子。"
        },
        caption: {
          en: "The father spends his hard-earned savings on his son's education, and the son returns home when the money is gone.",
          zh: "父亲把辛苦攒下的钱都用来供儿子读书，钱用完后，儿子带着安慰和希望回到家中。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-02.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 0, sentenceStart: 11 },
            { paragraphIndex: 1 }
          ],
          zh: [{ paragraphIndex: 3, paragraphEnd: 8 }]
        },
        alt: {
          en: "The woodcutter rests with bread while his cheerful student son points toward birds' nests in the forest.",
          zh: "樵夫带着面包歇息，兴高采烈的学生儿子指向林中鸟窝。"
        },
        caption: {
          en: "Father and son borrow an ax, work together in the woods, and the cheerful student wanders off at noon.",
          zh: "父子俩借来斧子进森林干活，午饭时，儿子兴冲冲地想去寻找鸟窝。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 15 }],
          zh: [
            { paragraphIndex: 8, paragraphEnd: 11 },
            { paragraphIndex: 11, sentenceStart: 0, sentenceEnd: 5 }
          ]
        },
        alt: {
          en: "The student kneels under a giant oak and lifts a glass bottle with a tiny frog-shaped spirit inside.",
          zh: "学生跪在巨大橡树根旁，举起一只装着青蛙形小精灵的玻璃瓶。"
        },
        caption: {
          en: "A muffled voice leads him to a bottle hidden among the oak roots, where a tiny spirit begs to be released.",
          zh: "树根下传来闷闷的呼喊，他挖出玻璃瓶，看见里面的小精灵急着求他放出来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 15 }],
          zh: [
            { paragraphIndex: 11, sentenceStart: 5 },
            { paragraphIndex: 12, paragraphEnd: 19 }
          ]
        },
        alt: {
          en: "A huge blue-green spirit looms beside the oak while the clever student points calmly back to the bottle.",
          zh: "巨大的蓝绿色精灵站在橡树旁，聪明的学生镇定地指向玻璃瓶。"
        },
        caption: {
          en: "The spirit grows enormous, but the student tricks it into proving it can fit inside the bottle again.",
          zh: "精灵越变越大，学生却冷静地让它证明自己能再钻回瓶中，并机灵地把瓶塞塞上。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 13 }],
          zh: [{ paragraphIndex: 19, paragraphEnd: 24 }]
        },
        alt: {
          en: "The friendly bottle spirit offers the student a glowing magic bandage beside the open bottle.",
          zh: "友好的瓶中精灵在打开的玻璃瓶旁，把发光的魔法膏布递给学生。"
        },
        caption: {
          en: "After promising not to harm him, the spirit rewards the student with a bandage that heals wounds and turns iron into silver.",
          zh: "精灵承诺不再伤害他，并送给他一块神奇膏布，一头能疗伤，另一头能把钢铁变成银子。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 13 }],
          zh: [{ paragraphIndex: 24, paragraphEnd: 26 }]
        },
        alt: {
          en: "The student touches a tiny bark scratch with the magic bandage while the spirit watches gratefully.",
          zh: "学生用魔法膏布轻触树皮上的小划痕，精灵在旁边感激地看着。"
        },
        caption: {
          en: "He tests the gift on a tree, sees the bark heal at once, and parts from the spirit in peace.",
          zh: "他先在树皮上试验礼物，划痕立刻愈合，随后他和精灵互相道谢告别。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 26, paragraphEnd: 34 }]
        },
        alt: {
          en: "The shocked woodcutter raises his hands beside a bent silver ax while the student smiles sheepishly.",
          zh: "樵夫惊讶地举起双手，弯掉的银斧头放在树桩上，学生尴尬地笑着。"
        },
        caption: {
          en: "Trying to make up for lost time, the student rubs the ax with the bandage and accidentally bends its new silver edge.",
          zh: "学生想赶上进度，却把斧头擦成了银子，柔软的斧刃一下子卷了口。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 34, paragraphEnd: 38 }]
        },
        alt: {
          en: "A goldsmith weighs the bent silver ax on a balance scale while the student waits in the shop.",
          zh: "金匠在店里用天平称量弯掉的银斧头，学生在柜台旁等待。"
        },
        caption: {
          en: "Back home, the damaged ax is taken to a goldsmith, who discovers that it is worth four hundred talers.",
          zh: "回家后，坏斧头被拿到金店称量，金匠发现它竟值四百个银币。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_spirit_in_the_bottle/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 15 }],
          zh: [{ paragraphIndex: 38, paragraphEnd: 44 }]
        },
        alt: {
          en: "The student repays the neighbor, comforts his father with coins, and walks toward university with books.",
          zh: "学生加倍赔偿邻居，又拿钱安慰父亲，然后抱着书朝大学走去。"
        },
        caption: {
          en: "The student repays the ax, supports his father, returns to university, and becomes a famous doctor with the magic bandage.",
          zh: "学生加倍赔了斧子，让父亲安心生活，自己重返大学，后来凭着魔法膏布成了闻名的医生。"
        }
      }
    ]
  },
  "grimm/the_devils_sooty_brother": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "Hungry Hans meets a tiny red devil-like employer on a bright forest path.",
          zh: "饥饿的汉斯在明亮森林小路上遇见一个红色小魔鬼雇主。"
        },
        caption: {
          en: "With nowhere else to go, Hans agrees to serve the little devil for seven years.",
          zh: "无路可走的汉斯遇见小魔鬼，答应替他服务七年。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 8, sentenceEnd: 14 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 9, sentenceEnd: 14 }]
        },
        alt: {
          en: "Hans cheerfully sweeps a warm magical underground kitchen beside three covered kettles.",
          zh: "汉斯在温暖的地下魔法厨房里扫地，旁边摆着三口盖好的大锅。"
        },
        caption: {
          en: "His work is to tend the kettles, keep the place clean, and sweep everything behind the doors.",
          zh: "他的工作是烧旺锅底的火、收拾屋子，并把垃圾扫到门后。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 14, sentenceEnd: 26 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 14, sentenceEnd: 27 }]
        },
        alt: {
          en: "Hans peeks under three kettle lids and sees grumpy comic officer faces in the steam.",
          zh: "汉斯偷看三口锅，蒸汽里浮现出几个气鼓鼓的军官脸。"
        },
        caption: {
          en: "Curiosity wins, and Hans peeks into the kettles, finding his old officers in a harmless comic vision.",
          zh: "好奇心占了上风，汉斯偷看锅里，发现从前的上司变成了滑稽的蒸汽脸。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 26 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 27 }]
        },
        alt: {
          en: "After seven years, shaggy soot-smudged Hans receives a sack of sweepings from the little devil.",
          zh: "七年后，满身灰尘、头发蓬乱的汉斯从小魔鬼手中接过一袋垃圾。"
        },
        caption: {
          en: "When his term is over, the devil gives Hans a knapsack of sweepings and sends him back unchanged.",
          zh: "服役期满，小魔鬼把一袋垃圾当作报酬交给汉斯，并让他照原样回去。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 11 }]
        },
        alt: {
          en: "Hans opens his knapsack of gold outside an inn while the nervous landlord peeks from the doorway.",
          zh: "汉斯在旅店门口打开装满金子的背袋，紧张的店主从门后探出头。"
        },
        caption: {
          en: "The sweepings turn to gold, and even the frightened landlord opens the door when Hans shows the treasure.",
          zh: "垃圾变成了金子，害怕的店主看见财宝后也亲自打开了门。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 1, sentenceStart: 8 },
            { paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 3 }
          ],
          zh: [{ paragraphIndex: 1, sentenceStart: 11, sentenceEnd: 17 }]
        },
        alt: {
          en: "The little devil kindly washes and combs Hans in the warm underground kitchen beside a refilled sack.",
          zh: "小魔鬼在温暖的地下厨房里给汉斯洗脸梳头，旁边放着重新装满的背袋。"
        },
        caption: {
          en: "After the landlord steals the gold, Hans returns below, is cleaned up, and receives the full knapsack again.",
          zh: "店主偷走金子后，汉斯回去诉苦，小魔鬼准备帮他重新拿回背袋。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 3 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 17 }]
        },
        alt: {
          en: "Clean Hans calmly confronts the guilty landlord, who returns gold pouches across the inn counter.",
          zh: "整理干净的汉斯在柜台前镇定地面对店主，店主把金袋还给他。"
        },
        caption: {
          en: "Hans warns the landlord, and the frightened man returns the stolen gold with extra.",
          zh: "汉斯回到旅店警告店主，害怕的店主赶忙把金子和额外赔偿都还给他。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_devils_sooty_brother/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "Hans plays fiddle in a simple palace courtyard while the old king claps and the younger princess smiles.",
          zh: "汉斯在朴素宫廷院子里拉琴，老国王鼓掌，小公主微笑着站在旁边。"
        },
        caption: {
          en: "Rich and musical, Hans plays before the king, marries the willing younger princess, and later inherits the kingdom.",
          zh: "富有又会奏乐的汉斯为国王演奏，娶了愿意的小公主，后来继承了王国。"
        }
      }
    ]
  },
  "grimm/bearskin": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 8 }]
        },
        alt: {
          en: "A dismissed young soldier walks away from his brothers' cottage with a small bundle.",
          zh: "被遣散的年轻士兵背着小包，离开哥哥们的屋子走向远方。"
        },
        caption: {
          en: "After peace arrives, the brave soldier loses his place and is turned away by his brothers.",
          zh: "和平到来后，勇敢的士兵无家可归，又被哥哥们拒之门外。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 8, sentenceEnd: 16 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 8, sentenceEnd: 19 }]
        },
        alt: {
          en: "On a heath, a green-coated stranger watches the soldier face a large round bear.",
          zh: "荒原上，绿衣陌生人看着士兵面对一只圆滚滚的大熊。"
        },
        caption: {
          en: "A green-coated stranger offers help, but first tests whether the soldier is fearless.",
          zh: "绿衣陌生人答应给他财富，却先用一只大熊考验他的勇气。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 16 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 19 }]
        },
        alt: {
          en: "The green-coated stranger gives the soldier a magic coat, gold coins, and a fluffy bear cloak.",
          zh: "绿衣人把魔法外衣、金币和毛茸茸的熊皮斗篷交给士兵。"
        },
        caption: {
          en: "The bargain gives him endless pocket money and a bear cloak, but he must wear it for seven years.",
          zh: "这场交易给了他装满钱的魔法口袋和熊皮斗篷，也给了他七年的考验。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 1 }]
        },
        alt: {
          en: "Shaggy Bearskin gives coins to poor travelers while a nervous innkeeper opens a side room.",
          zh: "蓬松的熊皮人把金币分给穷人，紧张的店主打开侧屋让他住宿。"
        },
        caption: {
          en: "As Bearskin grows shaggy, people fear his appearance, but his generosity still wins shelter.",
          zh: "熊皮人的外表越来越吓人，可他的慷慨让他仍能找到住处。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2 }],
          zh: [{ paragraphIndex: 2 }]
        },
        alt: {
          en: "Bearskin comforts a weeping old man and gives him a purse of gold in the inn room.",
          zh: "熊皮人在旅店屋里安慰哭泣的老人，并把一包金币交给他。"
        },
        caption: {
          en: "Hearing the old man's grief, Bearskin pays the debt and gives the family enough gold to be safe.",
          zh: "听见老人的悲伤后，熊皮人替他付清欠款，又送上一包金币。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 10 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "The old man introduces shaggy Bearskin to three daughters while the youngest looks kindly at him.",
          zh: "老人把熊皮人介绍给三个女儿，小女儿用善意的眼神看着他。"
        },
        caption: {
          en: "The older sisters recoil from Bearskin, but the youngest sees that he helped her father.",
          zh: "两个姐姐被他的外表吓退，小女儿却看见了他帮助父亲的善心。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 10 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 9 }]
        },
        alt: {
          en: "Bearskin and the youngest daughter hold two glowing halves of a broken ring by the doorway.",
          zh: "熊皮人和小女儿在门口各拿着半枚发光的戒指。"
        },
        caption: {
          en: "Bearskin breaks a ring in two, gives her half, and leaves to finish the last years of his wandering.",
          zh: "熊皮人把戒指分成两半，交给她保存，然后继续完成剩下的流浪岁月。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 4 }],
          zh: [{ paragraphIndex: 4 }]
        },
        alt: {
          en: "The faithful bride in black ignores mild teasing while distant Bearskin helps poor travelers.",
          zh: "穿黑衣的未婚妻忍受姐姐们的嘲笑，远处的熊皮人仍在帮助穷人。"
        },
        caption: {
          en: "The bride waits faithfully despite her sisters' mockery, while Bearskin keeps doing good wherever he can.",
          zh: "未婚妻在嘲笑中安静等待，熊皮人也继续四处行善、资助穷人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5 }],
          zh: [{ paragraphIndex: 5 }]
        },
        alt: {
          en: "The green-coated stranger grumpily combs and washes Bearskin beneath the circle of trees.",
          zh: "绿衣人不情愿地在树圈下给熊皮人洗脸、梳头。"
        },
        caption: {
          en: "On the final day, Bearskin demands to be made clean before returning the green coat.",
          zh: "七年最后一天，熊皮人要求先被清洗整洁，再归还绿外衣。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 6 }]
        },
        alt: {
          en: "Clean Bearskin returns to the cottage courtyard while the sisters admire him and the bride sits quietly.",
          zh: "干净的熊皮人回到小院，姐姐们殷勤围着他，小女儿安静坐在一旁。"
        },
        caption: {
          en: "Clean and finely dressed, Bearskin returns unrecognized, while the faithful bride stays quiet in black.",
          zh: "熊皮人变得干净体面后无人认出，守约的新娘仍穿着黑衣静静等待。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-11.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 6, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 6, sentenceEnd: 12 }]
        },
        alt: {
          en: "Bearskin and the bride smile over two matching ring halves glowing beside a cup.",
          zh: "熊皮人与新娘在杯子旁看着合在一起的两半戒指微笑。"
        },
        caption: {
          en: "The two ring halves fit together, and the bride recognizes the man she promised to wait for.",
          zh: "两半戒指严丝合缝，新娘认出了自己一直等待的人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/bearskin/scene-12.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 6, sentenceStart: 11 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 12 }]
        },
        alt: {
          en: "The angry sisters leave the cottage path while the green-coated stranger knocks at the warm doorway.",
          zh: "愤怒的姐姐们沿小路离开，绿衣人来到温暖的门口敲门。"
        },
        caption: {
          en: "The sisters' anger is sent offscreen, and the green-coated stranger returns only as a symbolic warning.",
          zh: "姐姐们的结局留在画外，绿衣人的再次出现只作为一个象征性的提醒。"
        }
      }
    ]
  },
  "grimm/the_willow-wren_and_the_bear": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_willow-wren_and_the_bear/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "A round bear and a gray wolf listen to a tiny willow-wren singing in the sunny forest.",
          zh: "圆滚滚的熊和灰狼在阳光森林里听小山雀唱歌。"
        },
        caption: {
          en: "The bear hears the beautiful song, and the wolf explains that the tiny bird is treated like the king of birds.",
          zh: "熊听见甜美的歌声，狼告诉他，那只小鸟被大家当作鸟王尊重。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_willow-wren_and_the_bear/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 5 }],
          zh: [{ paragraphIndex: 1, paragraphEnd: 3 }]
        },
        alt: {
          en: "The bear peeps into the willow-wren nest while puffed-up nestlings glare from the tree hollow.",
          zh: "熊探头看鸟巢，气鼓鼓的小山雀们从树洞里瞪着他。"
        },
        caption: {
          en: "After the bird parents feed their young, the impatient bear peeps into the nest and insults the nestlings.",
          zh: "鸟王和王后喂完孩子后，急性子的熊偷看鸟巢，还说了失礼的话。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_willow-wren_and_the_bear/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1 }],
          zh: [{ paragraphIndex: 3, paragraphEnd: 6 }]
        },
        alt: {
          en: "The willow-wren family calls birds, insects, and four-footed animals into a comic forest council.",
          zh: "小山雀一家召集飞鸟、昆虫和四脚动物，像开森林大会一样聚在一起。"
        },
        caption: {
          en: "The nestlings refuse to eat until the insult is answered, so the forest creatures gather for a comic challenge.",
          zh: "小鸟们不肯吃饭，直到这场冒犯得到回应，于是森林里的动物们都被召集起来。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_willow-wren_and_the_bear/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 7 }],
          zh: [{ paragraphIndex: 6 }]
        },
        alt: {
          en: "A tiny gnat hides beneath a leaf while the fox proudly shows the animals his tail signal.",
          zh: "小蚊子藏在叶子下偷听，狐狸得意地向动物们展示尾巴信号。"
        },
        caption: {
          en: "The clever gnat spies on the animals and learns that the fox's tail will be their signal.",
          zh: "聪明的蚊子偷听到狐狸的尾巴就是兽类队伍的暗号。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_willow-wren_and_the_bear/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 7, sentenceEnd: 11 }],
          zh: [{ paragraphIndex: 7, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "A friendly hornet tickles the fox's fluffy tail while birds and animals gather like a meadow parade.",
          zh: "一只友好的大黄蜂挠着狐狸毛茸茸的尾巴，鸟兽们像游行一样聚在草地上。"
        },
        caption: {
          en: "In the noisy meadow contest, the hornet makes the fox drop his tail signal.",
          zh: "热闹的草地比赛中，大黄蜂让狐狸放下了尾巴信号。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_willow-wren_and_the_bear/scene-06.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 2, sentenceStart: 11 },
            { paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 1 }
          ],
          zh: [{ paragraphIndex: 7, sentenceStart: 9 }]
        },
        alt: {
          en: "The fox and four-footed animals scamper toward burrows while happy wrens fly back to their nest.",
          zh: "狐狸和四脚动物慌忙跑向洞穴，快乐的小山雀们飞回鸟巢。"
        },
        caption: {
          en: "Seeing the fox's tail down, the four-footed animals run away, and the birds carry home the victory.",
          zh: "兽类看见狐狸尾巴垂下就急忙逃走，鸟儿们赢得了这场滑稽的比赛。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_willow-wren_and_the_bear/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 1 }],
          zh: [{ paragraphIndex: 8 }]
        },
        alt: {
          en: "The bear apologizes below the willow-wren nest while the bird family enjoys a cozy sunset feast.",
          zh: "熊在鸟巢下道歉，小山雀一家在夕阳中享用温馨晚餐。"
        },
        caption: {
          en: "The bear apologizes, the nestlings are satisfied, and the willow-wren family finally celebrates together.",
          zh: "熊诚恳道歉后，小鸟们终于满意，一家人一起吃喝庆祝到夜晚。"
        }
      }
    ]
  },
  "grimm/sweet_porridge": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/sweet_porridge/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 2 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "A kind little girl meets a gentle old woman who gives her a small magic pot near the forest.",
          zh: "善良的小姑娘在森林边遇见老婆婆，得到一口小小的魔法锅。"
        },
        caption: {
          en: "A poor but kind girl meets an old woman in the forest and receives a little pot that can cook sweet porridge.",
          zh: "贫穷善良的小姑娘在森林里遇见老婆婆，得到一口能煮出香甜粥的小锅。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/sweet_porridge/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 2, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 4, sentenceEnd: 5 }]
        },
        alt: {
          en: "The little girl and her mother happily eat warm porridge from the plain magic pot.",
          zh: "小姑娘和母亲开心地吃着朴素魔法锅煮出的热粥。"
        },
        caption: {
          en: "The pot frees the girl and her mother from hunger, and they eat sweet porridge whenever they choose.",
          zh: "小锅让母女俩不再挨饿，她们终于能常常喝到香甜的粥。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/sweet_porridge/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 3, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 9 }]
        },
        alt: {
          en: "The mother stands safely on a stool while a plain little pot overflows with soft sweet porridge.",
          zh: "母亲安全地站在凳子上，无脸小锅不停溢出软绵绵的甜粥。"
        },
        caption: {
          en: "When the girl is away, her mother starts the pot but forgets the words that make it stop.",
          zh: "小姑娘出门后，母亲让锅煮粥，却忘了让小锅停下来的话。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/sweet_porridge/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 6 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 9 }]
        },
        alt: {
          en: "The girl stops the plain magic pot while cheerful townspeople eat paths through harmless porridge.",
          zh: "小姑娘让无脸魔法锅停下，开心的镇民们在甜粥里吃出小路。"
        },
        caption: {
          en: "The girl returns, says the stopping words, and everyone has to eat their way back through the sweet porridge.",
          zh: "小姑娘回来念出停下的话，大家便在香甜的粥里吃出回城的小路。"
        }
      }
    ]
  },
  "grimm/wise_folks": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0 }],
          zh: [{ paragraphIndex: 0 }]
        },
        alt: {
          en: "Hans leaves the farmhouse with a walking stick while Trina stands beside three gentle cows.",
          zh: "汉斯拿着拐棍离开农舍，特日娜站在三头温顺的母牛旁边。"
        },
        caption: {
          en: "Hans goes away for three days and tells Trina not to sell the cows for less than two hundred thalers.",
          zh: "汉斯要出门三天，叮嘱特日娜卖三头母牛时不能少于二百银元。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 8 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "A cattle-dealer leads two cows away while proud Trina keeps the smallest cow as a pledge.",
          zh: "牛贩子牵走两头牛，得意的特日娜留下最小的牛当抵押。"
        },
        caption: {
          en: "The cattle-dealer promises to pay later, and Trina proudly keeps one small cow as security.",
          zh: "牛贩子说稍后付款，特日娜自以为聪明地留下小牛作抵押。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 1, sentenceStart: 8 }],
          zh: [{ paragraphIndex: 1, sentenceStart: 9 }]
        },
        alt: {
          en: "Hans points his lowered walking stick toward the road while Trina and the little cow look sheepish.",
          zh: "汉斯把放低的拐棍指向道路，特日娜和小牛都显得有些尴尬。"
        },
        caption: {
          en: "Hans finds no money at home, lowers his stick, and decides to search for someone even less wise.",
          zh: "汉斯回家发现没有钱，放下拐棍，决定去路上找比她还糊涂的人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 19 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 0, sentenceEnd: 4 }]
        },
        alt: {
          en: "Hans sits by a stone and talks to a woman standing upright in an ox wagon on the sunny road.",
          zh: "汉斯坐在石头旁，和站在牛车上的农妇在阳光路上说话。"
        },
        caption: {
          en: "On the highway, Hans meets a woman standing in her wagon and pretends he has fallen from heaven.",
          zh: "在大路上，汉斯遇见站在牛车上的农妇，装作自己是从天上掉下来的。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 2, sentenceStart: 19 }],
          zh: [{ paragraphIndex: 2, sentenceStart: 4 }]
        },
        alt: {
          en: "The wagon woman places a closed money purse into Hans's pocket beside the waiting oxen.",
          zh: "赶车的农妇在等候的牛旁，把封好的钱袋放进汉斯口袋里。"
        },
        caption: {
          en: "The woman believes Hans can carry money to her husband, and hands him the purse herself.",
          zh: "农妇相信汉斯能把钱带给丈夫，亲手把钱包交给了他。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 6 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 0, sentenceEnd: 9 }]
        },
        alt: {
          en: "The woman's son saddles a friendly horse after hearing his mother's strange road story.",
          zh: "农妇的儿子听完母亲的奇怪经历后，给温顺的马套上鞍子。"
        },
        caption: {
          en: "When the son hears the story, he rides out at once to find the supposed messenger from heaven.",
          zh: "儿子听完这件怪事，立刻骑马去找那个所谓从天上来的人。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 3, sentenceStart: 6, sentenceEnd: 15 }],
          zh: [{ paragraphIndex: 3, sentenceStart: 9, sentenceEnd: 17 }]
        },
        alt: {
          en: "The tired son hands his horse's reins to Hans beneath a willow tree on the country road.",
          zh: "疲惫的儿子在柳树下把马缰绳交给汉斯。"
        },
        caption: {
          en: "The son asks Hans to chase the messenger for him, and Hans rides away on the borrowed horse.",
          zh: "儿子请汉斯替他去追那个信使，汉斯便骑着借来的马离开了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/wise_folks/scene-08.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 3, sentenceStart: 15 },
            { paragraphIndex: 4 }
          ],
          zh: [
            { paragraphIndex: 3, sentenceStart: 17 },
            { paragraphIndex: 4 }
          ]
        },
        alt: {
          en: "Hans returns to the farmhouse with a horse and purse while relieved Trina stands by the small cow.",
          zh: "汉斯带着马和钱袋回到农舍，松了一口气的特日娜站在小牛旁边。"
        },
        caption: {
          en: "Hans comes home with a horse and purse, and Trina is spared because he found two even sillier people.",
          zh: "汉斯带回马和钱袋，因为找到了两个更糊涂的人，特日娜这次不用受罚。"
        }
      }
    ]
  },
  "grimm/stories_about_snakes": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/stories_about_snakes/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, paragraphEnd: 5 }],
          zh: [{ paragraphIndex: 0, paragraphEnd: 6 }]
        },
        alt: {
          en: "A little girl shares milk and bread with a tiny friendly green snake-like creature by a wall.",
          zh: "小姑娘在墙边和一只友好的绿色小生灵分享牛奶和面包。"
        },
        caption: {
          en: "A child and a tiny wall creature become friends over milk and bread in the sunny yard.",
          zh: "小姑娘每天在院子里端出牛奶和面包，和墙洞里出来的小生灵成了朋友。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/stories_about_snakes/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 5, sentenceStart: 0, sentenceEnd: 4 }],
          zh: [{ paragraphIndex: 6, sentenceStart: 0, sentenceEnd: 3 }]
        },
        alt: {
          en: "The little green creature brings gems, pearls, and golden toys while the girl offers bread crumbs.",
          zh: "绿色小生灵带来宝石、珍珠和金玩具，小姑娘把面包屑递给它。"
        },
        caption: {
          en: "The grateful creature brings treasures, though it still prefers milk to bread crumbs.",
          zh: "小生灵为了感谢她，送来宝石、珍珠和金玩具，却还是只喜欢喝牛奶。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/stories_about_snakes/scene-03.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 5, sentenceStart: 4 },
            { paragraphIndex: 6 }
          ],
          zh: [
            { paragraphIndex: 6, sentenceStart: 3 },
            { paragraphIndex: 7 }
          ]
        },
        alt: {
          en: "The mother stands regretfully with a lowered log while the girl sits sadly beside an empty bowl and a redbreast brings leaves.",
          zh: "母亲放低木头懊悔地站着，小姑娘坐在空碗旁，红胸鸲叼来叶子。"
        },
        caption: {
          en: "A frightened misunderstanding ends the friendship, shown only through an empty dish and a symbolic garland.",
          zh: "一次误会让友谊消失，画面只用空碗和花叶来象征后来的悲伤。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/stories_about_snakes/scene-04.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 7 },
            { paragraphIndex: 8, sentenceStart: 0, sentenceEnd: 4 }
          ],
          zh: [
            { paragraphIndex: 8 },
            { paragraphIndex: 9, sentenceStart: 0, sentenceEnd: 4 }
          ]
        },
        alt: {
          en: "An orphan girl spreads a blue silk handkerchief by a town wall as a tiny green creature leaves a golden crown.",
          zh: "孤儿姑娘在城墙边铺开蓝色丝手帕，绿色小生灵把金冠放在上面。"
        },
        caption: {
          en: "In the second tale, the small creature places a delicate golden crown on the blue handkerchief.",
          zh: "第二则故事里，小生灵把一个精巧的金冠放在蓝色丝手帕上。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/stories_about_snakes/scene-05.webp",
        textRangesByLanguage: {
          en: [
            { paragraphIndex: 8, sentenceStart: 4 },
            { paragraphIndex: 9 },
            { paragraphIndex: 10 }
          ],
          zh: [{ paragraphIndex: 9, sentenceStart: 4 }]
        },
        alt: {
          en: "The orphan girl holds the golden crown while the tiny creature waits by the wall, with another child and tiny snake-like friend in the distance.",
          zh: "孤儿姑娘拿着金冠，绿色小生灵守在墙洞旁，远处还有一个孩子和小蛇似的朋友。"
        },
        caption: {
          en: "The final image keeps the crown tale gentle and also hints at the English-only third little call-and-answer story.",
          zh: "结尾把金冠故事画成温和的遗憾，也用远处小片段呼应英文里的第三则小故事。"
        }
      }
    ]
  },
  "grimm/the_poor_millers_boy_and_the_cat": {
    scenes: [
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-01.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 3 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 5 }]
        },
        alt: {
          en: "An old miller announces a horse challenge to three apprentices while humble Hans stands apart in the mill.",
          zh: "老磨房主在磨坊里向三个学徒宣布寻找好马的挑战，谦和的汉斯站在一旁。"
        },
        caption: {
          en: "The old miller promises the mill to whichever apprentice can bring home the finest horse.",
          zh: "老磨房主许诺，谁能带回最好的马，谁就能得到磨房。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-02.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 3, sentenceEnd: 17 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 5, sentenceEnd: 20 }]
        },
        alt: {
          en: "Hans climbs from a cave at sunrise and meets a kind tabby cat on a forest path.",
          zh: "汉斯在日出时爬出山洞，在森林小路上遇见一只亲切的小花猫。"
        },
        caption: {
          en: "After the other apprentices leave him behind, Hans meets a tabby cat who knows he wishes for a beautiful horse.",
          zh: "两个师兄把汉斯丢在山洞里，可他在森林里遇见了知道他心愿的小花猫。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-03.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 17, sentenceEnd: 29 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 20, sentenceEnd: 30 }]
        },
        alt: {
          en: "Hans dines in the enchanted cat castle while cat servants play music and carry candles.",
          zh: "汉斯在魔法猫城堡里用餐，猫仆人们演奏乐曲、点起蜡烛。"
        },
        caption: {
          en: "The cat brings Hans to her enchanted castle, where merry cat servants play music and care for him.",
          zh: "小花猫把汉斯带到被施了魔法的城堡，快乐的猫仆人们演奏乐曲，还照料他休息。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-04.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 29, sentenceEnd: 31 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 30, sentenceEnd: 32 }]
        },
        alt: {
          en: "Hans carefully chops wood in the sunny castle courtyard with shining silver tools.",
          zh: "汉斯在阳光明亮的城堡院子里，用闪亮的银工具认真劈柴。"
        },
        caption: {
          en: "Hans serves faithfully, chopping wood every day with silver tools in the cat's castle.",
          zh: "汉斯忠心地做工，每天在猫的城堡里用银工具劈柴。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-05.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 31, sentenceEnd: 34 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 32, sentenceEnd: 36 }]
        },
        alt: {
          en: "Hans stands in a meadow with a silver scythe and golden whetstone while the tabby cat listens.",
          zh: "汉斯拿着银镰刀和金磨石站在草地里，小花猫在一旁倾听。"
        },
        caption: {
          en: "After mowing and drying the meadow grass, Hans politely asks whether his reward is ready.",
          zh: "汉斯割完草又晒干草，便礼貌地问是不是该得到自己的报酬了。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-06.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 34, sentenceEnd: 41 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 36, sentenceEnd: 45 }]
        },
        alt: {
          en: "The tabby cat opens a silver little house to reveal twelve bright horses inside.",
          zh: "小花猫打开银色小房子的门，里面出现十二匹闪亮的骏马。"
        },
        caption: {
          en: "When the seven years have flown by, the cat reveals twelve splendid horses in the silver little house Hans built.",
          zh: "七年像六个月一样过去，小花猫在汉斯盖好的银色小房子里展示了十二匹骏马。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-07.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 41, sentenceEnd: 50 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 45, sentenceEnd: 55 }]
        },
        alt: {
          en: "Hans returns to the mill in his old smock while the other apprentices show two unimpressive horses.",
          zh: "汉斯穿着旧外套回到磨房，两个师兄牵着并不出色的马嘲笑他。"
        },
        caption: {
          en: "Hans comes home in his old smock and waits for the horse the cat promised, though the others laugh at him.",
          zh: "汉斯穿着旧外套回家，等待小花猫答应带来的马，旁人却嘲笑他。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-08.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 50, sentenceEnd: 57 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 55, sentenceEnd: 62 }]
        },
        alt: {
          en: "A golden coach with six bright horses arrives at the mill as the tabby cat appears as a princess.",
          zh: "六匹亮丽的马拉着金色马车来到磨房，小花猫化作公主出现。"
        },
        caption: {
          en: "On the third morning, a shining coach arrives, and the faithful tabby cat is revealed as a princess.",
          zh: "第三天清晨，闪亮的马车来到院子里，忠实的小花猫原来是一位公主。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-09.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 57, sentenceEnd: 62 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 62, sentenceEnd: 71 }]
        },
        alt: {
          en: "Hans is dressed in fine clothes while the princess presents the seventh shining horse.",
          zh: "汉斯换上华丽衣裳，公主把第七匹闪亮的骏马牵到他面前。"
        },
        caption: {
          en: "The servants dress Hans beautifully, and the princess gives him the seventh horse before taking him into the coach.",
          zh: "仆人们把汉斯打扮得英俊体面，公主把第七匹马交给他，又带他上了马车。"
        }
      },
      {
        imageSrc: "/picture-books/grimm/the_poor_millers_boy_and_the_cat/scene-10.webp",
        textRangesByLanguage: {
          en: [{ paragraphIndex: 0, sentenceStart: 62 }],
          zh: [{ paragraphIndex: 0, sentenceStart: 71 }]
        },
        alt: {
          en: "Hans and the princess stand happily before a gold-and-silver palace with cats and horses nearby.",
          zh: "汉斯和公主快乐地站在金银宫殿前，猫朋友和骏马陪在身边。"
        },
        caption: {
          en: "The little house becomes a palace of silver and gold, and faithful Hans finds a bright new life.",
          zh: "那座小房子变成金银宫殿，忠厚的汉斯也迎来了明亮的新生活。"
        }
      }
    ]
  }

};

export function getPictureBook(source: StorySource, slug: string): PictureBook | null {
  return pictureBooks[`${source}/${slug}`] ?? null;
}
