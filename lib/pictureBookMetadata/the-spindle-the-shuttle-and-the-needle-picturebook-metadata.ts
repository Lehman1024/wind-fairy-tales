/** Picture-book metadata for Grimm: The Spindle, the Shuttle, and the Needle. */
import type { PictureBook } from "../pictureBooks";
const style =
  "2-to-3-head-tall big-head chibi characters, exaggerated expressions, thick black cel outlines, bright warm flat colors, simple Japanese storybook background, strictly no watercolor, no photorealism, no words, no watermark";
const zhStyle =
  "2-3头身大头卡通、夸张表情、粗黑赛璐珞线、明亮暖色平涂、简约日式故事背景，绝非水彩、无写实、无文字、无水印";
const rangePlan = [
  {
    en: [{ paragraphIndex: 0, paragraphEnd: 1 }],
    zh: [{ paragraphIndex: 0, paragraphEnd: 4 }],
  },
  {
    en: [{ paragraphIndex: 1, paragraphEnd: 2 }],
    zh: [{ paragraphIndex: 4, paragraphEnd: 6 }],
  },
  {
    en: [{ paragraphIndex: 2, paragraphEnd: 5 }],
    zh: [{ paragraphIndex: 6, paragraphEnd: 10 }],
  },
  {
    en: [{ paragraphIndex: 5, paragraphEnd: 8 }],
    zh: [{ paragraphIndex: 10, paragraphEnd: 14 }],
  },
  {
    en: [{ paragraphIndex: 8, paragraphEnd: 12 }],
    zh: [{ paragraphIndex: 14, paragraphEnd: 18 }],
  },
  {
    en: [{ paragraphIndex: 12, paragraphEnd: 13 }],
    zh: [{ paragraphIndex: 18, paragraphEnd: 22 }],
  },
];
const scene = (
  n: number,
  en: string,
  zh: string,
  captionEn: string,
  captionZh: string,
) => ({
  imageSrc: `/picture-books/grimm/the_spindle_the_shuttle_and_the_needle/scene-${String(n).padStart(2, "0")}.webp`,
  textRangesByLanguage: rangePlan[n - 1],
  alt: { en: `${en}; ${style}.`, zh: `${zh}；${zhStyle}。` },
  caption: { en: captionEn, zh: captionZh },
});
export const theSpindleTheShuttleAndTheNeedlePictureBookMetadata = {
  "grimm/the_spindle_the_shuttle_and_the_needle": {
    scenes: [
      scene(
        1,
        "A kind old godmother blesses an orphan girl and gives her a little cottage, a spindle, shuttle, and needle",
        "慈祥教母祝福孤女，把小屋、纺锤、梭子和针交给她",
        "The godmother leaves the girl a home and the tools to make an honest living.",
        "教母留给女孩一个家和维持诚实生活的工具。",
      ),
      scene(
        2,
        "The industrious chibi girl spins, weaves, and sews in her sunny cottage, sharing finished cloth with grateful neighbors",
        "勤劳大头女孩在阳光小屋里纺纱织布缝衣，并把成品分享给感激的邻居",
        "The girl's skill and kindness make her poor in possessions but rich in heart.",
        "女孩物质朴素，内心却因勤劳和善良而富足。",
      ),
      scene(
        3,
        "A white-feathered prince pauses on horseback outside the cottage, watching the blushing girl at her spinning wheel",
        "戴白羽帽的王子骑马停在小屋外，望着纺车前脸红的女孩",
        "A prince searching for the poorest and richest bride sees the girl at work.",
        "寻找“最穷又最富”新娘的王子看见女孩认真劳作。",
      ),
      scene(
        4,
        "A magical spindle dances across a flower field pulling a shining golden thread as the prince turns his horse to follow",
        "魔法纺锤拖着闪亮金线穿过花田跳舞，王子调转马头追随",
        "The spindle races out to guide the prince back to the cottage.",
        "纺锤飞奔而出，引领王子回到小屋。",
      ),
      scene(
        5,
        "A lively shuttle weaves a magnificent flower-and-animal carpet at the cottage door while the girl holds a tiny needle",
        "活泼梭子在小屋门前织出华丽花鸟地毯，女孩手持小针",
        "The shuttle creates a welcome carpet while the needle prepares the room.",
        "梭子织出迎宾地毯，小针开始布置房间。",
      ),
      scene(
        6,
        "The prince steps over the magical carpet into a beautifully prepared cottage and takes the joyful girl's hand",
        "王子踏过魔法地毯走进布置一新的小屋，牵起欢乐女孩的手",
        "He calls her the poorest and richest, and their wedding brings the tools to the royal treasure room.",
        "他称她最穷也最富，婚礼后，三件工具被珍藏进王室宝库。",
      ),
    ],
  },
} satisfies Record<string, PictureBook>;
