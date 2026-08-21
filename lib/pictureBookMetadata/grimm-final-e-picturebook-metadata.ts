/** Picture-book metadata. Each range covers source prose once; paragraphEnd is exclusive when used. */
import type { PictureBook } from "../pictureBooks";
const pair = (slug: string, en: string, zh: string) => ({
  scenes: [{ imageSrc: `/picture-books/grimm/${slug}/scene-01.webp`, textRangesByLanguage: { en: [{ paragraphIndex: 0 }], zh: [{ paragraphIndex: 0 }] }, alt: { en, zh }, caption: { en, zh } }]
});
export const grimmFinalEPictureBookMetadata = {
  "grimm/the_aged_mother": pair("the_aged_mother", "An old mother finds peace in a softly glowing early-morning church.", "老妈妈在柔和晨光的教堂中得到安慰。"),
  "grimm/the_twelve_apostles": pair("the_twelve_apostles", "A glowing little guide leads a weary brother to twelve golden cradles.", "发光的小向导带疲惫的兄长来到十二只金色摇篮前。"),
  "grimm/the_peasant_and_the_devil": { scenes: [
    { imageSrc: "/picture-books/grimm/the_peasant_and_the_devil/scene-01.webp", textRangesByLanguage: { en: [{ paragraphIndex: 0 }], zh: [{ paragraphIndex: 0, paragraphEnd: 2 }] }, alt: { en: "A clever farmer meets a tiny comic black devil on glowing coals beside a turnip field.", zh: "聪明农夫在萝卜地旁遇见坐在发光煤堆上的滑稽小魔鬼。" }, caption: { en: "The farmer makes a bargain, already planning a trick.", zh: "农夫谈成交易，心里已想好妙计。" } },
    { imageSrc: "/picture-books/grimm/the_peasant_and_the_devil/scene-02.webp", textRangesByLanguage: { en: [{ paragraphIndex: 1 }], zh: [{ paragraphIndex: 2, paragraphEnd: 3 }] }, alt: { en: "The farmer gathers golden wheat while the comic devil finds only stubble.", zh: "农夫收获金黄小麦，滑稽小魔鬼只找到麦茬。" }, caption: { en: "A second clever crop sends the devil away empty-handed.", zh: "第二次聪明种植让魔鬼空手离开。" } }
  ] }
} satisfies Record<string, PictureBook>;
