/** Picture-book metadata for Grimm: The Sea-hare. */
import type { PictureBook } from "../pictureBooks";
const style =
  "2-to-3-head-tall big-head chibi characters, exaggerated expressions, thick black cel outlines, bright warm flat colors, simple Japanese storybook background, strictly no watercolor, no photorealism, no words, no watermark";
const zhStyle =
  "2-3头身大头卡通、夸张表情、粗黑赛璐珞线、明亮暖色平涂、简约日式故事背景，绝非水彩、无写实、无文字、无水印";
const rangePlan = [
  {
    en: [{ paragraphIndex: 0, paragraphEnd: 1 }],
    zh: [{ paragraphIndex: 0, paragraphEnd: 1 }],
  },
  {
    en: [{ paragraphIndex: 1, paragraphEnd: 2 }],
    zh: [{ paragraphIndex: 1, paragraphEnd: 3 }],
  },
  {
    en: [{ paragraphIndex: 2, paragraphEnd: 3 }],
    zh: [{ paragraphIndex: 3, paragraphEnd: 4 }],
  },
  {
    en: [{ paragraphIndex: 3, paragraphEnd: 4 }],
    zh: [{ paragraphIndex: 4, paragraphEnd: 5 }],
  },
  {
    en: [{ paragraphIndex: 4, paragraphEnd: 7 }],
    zh: [{ paragraphIndex: 5, paragraphEnd: 8 }],
  },
];
const scene = (
  n: number,
  en: string,
  zh: string,
  captionEn: string,
  captionZh: string,
) => ({
  imageSrc: `/picture-books/grimm/the_sea-hare/scene-${String(n).padStart(2, "0")}.webp`,
  textRangesByLanguage: rangePlan[n - 1],
  alt: { en: `${en}; ${style}.`, zh: `${zh}；${zhStyle}。` },
  caption: { en: captionEn, zh: captionZh },
});
export const theSeaHarePictureBookMetadata = {
  "grimm/the_sea-hare": {
    scenes: [
      scene(
        1,
        "A proud princess in a twelve-window tower looks over her kingdom while a brave young suitor asks for three chances",
        "傲慢公主在十二窗高塔中俯瞰王国，勇敢年轻求婚者请求三次机会",
        "The princess can see almost everything, but the youngest brother asks for a fair trial.",
        "公主几乎无所不见，最小的兄弟却请求公平的考验。",
      ),
      scene(
        2,
        "The kind young hunter spares a raven, a giant fish, and a fox with a thorn in its paw",
        "善良年轻猎人放过乌鸦、大鱼，并帮狐狸拔出爪中刺",
        "On his way home, the young man earns three grateful animal friends.",
        "年轻人在路上赢得三位感恩的动物朋友。",
      ),
      scene(
        3,
        "A raven guards a magical egg hiding the young man high above a bright castle tower",
        "乌鸦守着一枚魔法蛋，年轻人藏在其中，高高面对明亮城堡塔楼",
        "The raven's egg hides him nearly perfectly, but the princess finds it at the eleventh window.",
        "乌鸦的蛋几乎完美藏住他，但公主在第十一扇窗发现了他。",
      ),
      scene(
        4,
        "A smiling giant fish gently carries the young man deep below a clear blue lake as the princess searches her windows",
        "大鱼温和地把年轻人带到清澈蓝湖深处，公主在窗前寻找",
        "The fish's hiding place lasts longer, yet the princess sees it at the twelfth window.",
        "大鱼的藏身处坚持得更久，公主仍在第十二扇窗看见了他。",
      ),
      scene(
        5,
        "A clever fox merchant presents a tiny sea-hare to the princess, who later finds it tucked beneath her braid",
        "聪明狐狸变成商人向公主展示小海兔，公主后来发现它藏在自己发辫下",
        "The fox's plan wins the final round, and the princess accepts the brave young king.",
        "狐狸的计策赢下最后一局，公主接受了勇敢的年轻国王。",
      ),
    ],
  },
} satisfies Record<string, PictureBook>;
