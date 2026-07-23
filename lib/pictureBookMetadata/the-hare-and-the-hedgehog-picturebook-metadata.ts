/** Picture-book metadata for Grimm: The Hare and the Hedgehog. */
import type { PictureBook } from "../pictureBooks";
const style =
  "2-to-3-head-tall big-head chibi animal characters, exaggerated expressions, thick black cel outlines, bright warm flat colors, simple Japanese storybook background, strictly no watercolor, no photorealism, no words, no watermark";
const zhStyle =
  "2-3头身大头动物卡通、夸张表情、粗黑赛璐珞线、明亮暖色平涂、简约日式故事背景，绝非水彩、无写实、无文字、无水印";
const rangePlan = [
  {
    en: [{ paragraphIndex: 0, paragraphEnd: 2 }],
    zh: [{ paragraphIndex: 0, paragraphEnd: 4 }],
  },
  {
    en: [{ paragraphIndex: 2, paragraphEnd: 4 }],
    zh: [{ paragraphIndex: 4, paragraphEnd: 6 }],
  },
  {
    en: [{ paragraphIndex: 4, paragraphEnd: 5 }],
    zh: [{ paragraphIndex: 6, paragraphEnd: 8 }],
  },
  {
    en: [{ paragraphIndex: 5, paragraphEnd: 7 }],
    zh: [{ paragraphIndex: 8, paragraphEnd: 10 }],
  },
  {
    en: [{ paragraphIndex: 7, paragraphEnd: 8 }],
    zh: [{ paragraphIndex: 10, paragraphEnd: 11 }],
  },
];
const scene = (
  n: number,
  en: string,
  zh: string,
  captionEn: string,
  captionZh: string,
) => ({
  imageSrc: `/picture-books/grimm/the_hare_and_the_hedgehog/scene-${String(n).padStart(2, "0")}.webp`,
  textRangesByLanguage: rangePlan[n - 1],
  alt: { en: `${en}; ${style}.`, zh: `${zh}；${zhStyle}。` },
  caption: { en: captionEn, zh: captionZh },
});
export const theHareAndTheHedgehogPictureBookMetadata = {
  "grimm/the_hare_and_the_hedgehog": {
    scenes: [
      scene(
        1,
        "On a sunny harvest morning, a proud chibi hare mocks a small hedgehog near turnips and cabbages",
        "晴朗收获早晨，傲慢大头野兔在萝卜和卷心菜旁嘲笑小刺猬",
        "The hare insults the hedgehog's short legs, and a race is agreed.",
        "野兔嘲笑刺猬的短腿，双方约定赛跑。",
      ),
      scene(
        2,
        "The thoughtful hedgehog whispers a clever plan to his nearly identical wife at their little cottage",
        "刺猬在小屋旁低声向和自己几乎一模一样的妻子讲聪明计划",
        "The hedgehog asks his wife to wait at the far end of the long field.",
        "刺猬请妻子到长田垄的另一端等候。",
      ),
      scene(
        3,
        "A speedy hare dashes through one field furrow while the hedgehog crouches near the start and his wife waits at the far end",
        "飞快的野兔沿一条田垄冲刺，刺猬蹲在起点，妻子在另一端等候",
        "The hare races like the wind, but hears 'I am here already' at the finish.",
        "野兔像风一样奔跑，却在终点听见“我已经在这儿了”。",
      ),
      scene(
        4,
        "The baffled hare races back and forth past matching hedgehog spouses, growing more and more tired",
        "困惑野兔在长得一样的刺猬夫妻之间来回冲刺，越来越疲惫",
        "Again and again, the clever pair makes the hare believe he has been beaten.",
        "一次又一次，聪明的夫妻让野兔相信自己被超越了。",
      ),
      scene(
        5,
        "The hedgehog couple gently celebrate with a gold coin and bottle while the exhausted hare rests safely in a distant meadow",
        "刺猬夫妻拿着金币和瓶子温和庆祝，筋疲力尽的野兔在远处草地安全休息",
        "The wager goes to the hedgehogs, and the tale reminds everyone not to mock others.",
        "赌注归了刺猬，这个故事提醒大家不要嘲笑别人。",
      ),
    ],
  },
} satisfies Record<string, PictureBook>;
