/** Picture-book metadata for Grimm: The Grave-mound. */
import type { PictureBook } from "../pictureBooks";

const style =
  "2-to-3-head-tall big-head chibi characters, exaggerated expressions, thick black cel outlines, bright warm flat colors, simple Japanese storybook background, strictly no watercolor, no photorealism, no words, no watermark";
const zhStyle =
  "2-3头身大头卡通、夸张表情、粗黑赛璐珞线、明亮暖色平涂、简约日式故事背景，绝非水彩、无写实、无文字、无水印";
const rangePlan = [
  {
    en: [{ paragraphIndex: 0, paragraphEnd: 2 }],
    zh: [{ paragraphIndex: 0, paragraphEnd: 2 }],
  },
  {
    en: [{ paragraphIndex: 2, paragraphEnd: 4 }],
    zh: [{ paragraphIndex: 2, paragraphEnd: 4 }],
  },
  {
    en: [{ paragraphIndex: 4, paragraphEnd: 7 }],
    zh: [{ paragraphIndex: 4, paragraphEnd: 6 }],
  },
  {
    en: [{ paragraphIndex: 7, paragraphEnd: 9 }],
    zh: [{ paragraphIndex: 6, paragraphEnd: 8 }],
  },
  {
    en: [{ paragraphIndex: 9, paragraphEnd: 11 }],
    zh: [{ paragraphIndex: 8, paragraphEnd: 10 }],
  },
  {
    en: [{ paragraphIndex: 11, paragraphEnd: 13 }],
    zh: [{ paragraphIndex: 10, paragraphEnd: 12 }],
  },
];
const scene = (
  n: number,
  en: string,
  zh: string,
  captionEn: string,
  captionZh: string,
) => ({
  imageSrc: `/picture-books/grimm/the_grave-mound/scene-${String(n).padStart(2, "0")}.webp`,
  textRangesByLanguage: rangePlan[n - 1],
  alt: { en: `${en}; ${style}.`, zh: `${zh}；${zhStyle}。` },
  caption: { en: captionEn, zh: captionZh },
});
export const theGraveMoundPictureBookMetadata = {
  "grimm/the_grave-mound": {
    scenes: [
      scene(
        1,
        "A rich farmer proudly surveys overflowing grain, fruit trees, cattle, and his iron money chest",
        "富农得意地查看堆满谷物的院子、果树、牲畜和铁钱箱",
        "A rich farmer measures his wealth, until his conscience begins to knock.",
        "富农清点财富时，良心开始敲响他的心门。",
      ),
      scene(
        2,
        "A poor father with hungry little children asks the shaken farmer for grain at a farmhouse door",
        "有许多饥饿孩子的穷父亲在农舍门前向动摇的富农求粮",
        "The farmer gives eight measures of grain, asking for three nights of vigil by his grave.",
        "富农赠送八斗粮食，却要求穷人将来守墓三夜。",
      ),
      scene(
        3,
        "Under a moonlit churchyard, the poor farmer keeps his promise beside the grave while an owl flies overhead",
        "月光墓园里，穷农夫在坟旁守诺，猫头鹰从头顶飞过",
        "Two quiet nights pass at the grave, but the third brings an uneasy visitor.",
        "前两夜平安过去，第三夜却来了不安的访客。",
      ),
      scene(
        4,
        "A scarred retired soldier in huge buffalo boots joins the nervous farmer at the moonlit grave",
        "脸有伤疤、穿着巨型牛皮靴的退役士兵加入紧张的农夫守墓",
        "A fearless soldier offers to share whatever appears at the grave.",
        "无畏的士兵答应与农夫共同面对墓前的一切。",
      ),
      scene(
        5,
        "A comic red-feathered devil offers gold while the soldier secretly sets a bottomless boot over a hidden hole",
        "滑稽的红羽魔鬼递出金币，士兵悄悄把无底靴口对准草丛里的洞",
        "The devil tries to buy the watchmen away, but the soldier has a clever boot trick.",
        "魔鬼想用金币收买守墓人，士兵却准备了聪明的靴子把戏。",
      ),
      scene(
        6,
        "At dawn, gold pours uselessly through the trick boot as the frustrated devil flees and the two friends share a peaceful future",
        "黎明时金币不断漏过机关靴，恼怒的魔鬼逃走，两位朋友迎来安宁未来",
        "Daybreak saves the soul; the soldier gives his share to the poor and stays as a friend.",
        "晨光救下灵魂；士兵把自己的那份送给穷人，并留下做朋友。",
      ),
    ],
  },
} satisfies Record<string, PictureBook>;
