/** Picture-book metadata for Grimm: The Boots of Buffalo-leather. */
import type { PictureBook } from "../pictureBooks";
const style =
  "2-to-3-head-tall big-head chibi characters, exaggerated expressions, thick black cel outlines, bright warm flat colors, simple Japanese storybook background, strictly no watercolor, no photorealism, no words, no watermark";
const zhStyle =
  "2-3头身大头卡通、夸张表情、粗黑赛璐珞线、明亮暖色平涂、简约日式故事背景，绝非水彩、无写实、无文字、无水印";
const rangePlan = [
  {
    en: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 13 }],
    zh: [{ paragraphIndex: 0, sentenceStart: 0, sentenceEnd: 14 }],
  },
  {
    en: [{ paragraphIndex: 0, sentenceStart: 13, sentenceEnd: 23 }],
    zh: [{ paragraphIndex: 0, sentenceStart: 14 }],
  },
  {
    en: [{ paragraphIndex: 0, sentenceStart: 23, sentenceEnd: 38 }],
    zh: [{ paragraphIndex: 1, sentenceStart: 0, sentenceEnd: 16 }],
  },
  {
    en: [{ paragraphIndex: 0, sentenceStart: 38, sentenceEnd: 53 }],
    zh: [{ paragraphIndex: 1, sentenceStart: 16 }, { paragraphIndex: 2 }],
  },
  {
    en: [{ paragraphIndex: 0, sentenceStart: 53 }],
    zh: [{ paragraphIndex: 3 }],
  },
];
const scene = (
  n: number,
  en: string,
  zh: string,
  captionEn: string,
  captionZh: string,
) => ({
  imageSrc: `/picture-books/grimm/the_boots_of_buffalo-leather/scene-${String(n).padStart(2, "0")}.webp`,
  textRangesByLanguage: rangePlan[n - 1],
  alt: { en: `${en}; ${style}.`, zh: `${zh}；${zhStyle}。` },
  caption: { en: captionEn, zh: captionZh },
});
export const theBootsOfBuffaloLeatherPictureBookMetadata = {
  "grimm/the_boots_of_buffalo-leather": {
    scenes: [
      scene(
        1,
        "A fearless hungry soldier in worn buffalo-leather boots meets a cheerful green-coated hunter on a forest log",
        "穿旧牛皮靴、饥饿却无畏的士兵在森林树桩旁遇到绿衣猎人",
        "A discharged soldier and a lost hunter decide to travel together.",
        "退役士兵和迷路猎人决定结伴同行。",
      ),
      scene(
        2,
        "An old woman hides the two chibi travelers behind a stove as twelve comic robbers enter their stone house",
        "老妇人把两位大头旅人藏在炉后，十二个滑稽强盗走进石屋",
        "They find a robber house, but the bold soldier refuses to leave hungry.",
        "他们来到强盗屋，但大胆士兵不肯饿着肚子离开。",
      ),
      scene(
        3,
        "The soldier happily eats roast at the robbers' table while the anxious hunter peeks from behind the stove",
        "士兵在强盗餐桌前开心吃烤肉，紧张猎人从炉后探头",
        "The soldier asks for food, then a toast, astonishing every robber.",
        "士兵先要吃饭，又要敬酒，惊呆了所有强盗。",
      ),
      scene(
        4,
        "The soldier swings a magic wine bottle as the twelve robbers freeze with open mouths and raised hands",
        "士兵挥舞魔法酒瓶，十二个强盗张嘴举手僵在原地",
        "One comic toast freezes the robbers long enough for a proper meal and plan.",
        "一声滑稽祝酒让强盗全都定住，士兵从容吃饱并想出计划。",
      ),
      scene(
        5,
        "Friendly soldiers bind the revived robbers beside a cart while the hunter smiles with a secret royal cape",
        "友军在板车旁捆住恢复动作的强盗，猎人露出藏着的皇家披风",
        "The soldier brings help, captures the robbers, and learns his companion is the king.",
        "士兵找来帮手擒住强盗，也发现同伴原来就是国王。",
      ),
    ],
  },
} satisfies Record<string, PictureBook>;
