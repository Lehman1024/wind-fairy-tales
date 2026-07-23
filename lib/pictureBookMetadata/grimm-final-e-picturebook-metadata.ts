/** Picture-book metadata. Each range covers source prose once; paragraphEnd is exclusive when used. */
import type { PictureBook } from "../pictureBooks";
const pair = (slug: string, en: string, zh: string) => ({
  scenes: [{ imageSrc: `/picture-books/grimm/${slug}/scene-01.webp`, textRangesByLanguage: { en: [{ paragraphIndex: 0 }], zh: [{ paragraphIndex: 0 }] }, alt: { en, zh }, caption: { en, zh } }]
});
export const grimmFinalEPictureBookMetadata = {
  "grimm/gods_food": pair("gods_food", "A humble cottage meal and a loaf become a gentle symbol of compassion.", "朴素小屋与面包成为温柔的怜悯象征。"),
  "grimm/our_ladys_little_glass": pair("our_ladys_little_glass", "A white flower with red stripes becomes a tiny cup beside a freed wine cart.", "红纹白花变成小酒杯，帮车夫解开陷住的酒车。"),
  "grimm/the_aged_mother": pair("the_aged_mother", "An old mother finds peace in a softly glowing early-morning church.", "老妈妈在柔和晨光的教堂中得到安慰。"),
  "grimm/the_hazel-branch": pair("the_hazel-branch", "A hazel bush shelters a mother gathering strawberries in the woods.", "母亲在森林摘草莓时得到榛树丛保护。"),
  "grimm/the_twelve_apostles": pair("the_twelve_apostles", "A glowing little guide leads a weary brother to twelve golden cradles.", "发光的小向导带疲惫的兄长来到十二只金色摇篮前。"),
  "grimm/the_ear_of_corn": { scenes: [
    { imageSrc: "/picture-books/grimm/the_ear_of_corn/scene-01.webp", textRangesByLanguage: { en: [{ paragraphIndex: 0 }], zh: [{ paragraphIndex: 0 }] }, alt: { en: "An abundant field of tall golden corn surrounds a mother and child.", zh: "高高的金色麦田环绕着母亲和孩子。" }, caption: { en: "In the old days the corn grew wonderfully tall.", zh: "很久以前，麦子长得格外丰盛。" } },
    { imageSrc: "/picture-books/grimm/the_ear_of_corn/scene-02.webp", textRangesByLanguage: { en: [{ paragraphIndex: 1 }], zh: [{ paragraphIndex: 1, paragraphEnd: 2 }] }, alt: { en: "Birds and villagers look hopefully at the remaining ears of corn.", zh: "鸟儿和村民满怀希望地望着留下的麦穗。" }, caption: { en: "Mercy leaves grain for people and birds.", zh: "仁慈为人们和鸟儿留下麦穗。" } }
  ] },
  "grimm/the_peasant_and_the_devil": { scenes: [
    { imageSrc: "/picture-books/grimm/the_peasant_and_the_devil/scene-01.webp", textRangesByLanguage: { en: [{ paragraphIndex: 0 }], zh: [{ paragraphIndex: 0, paragraphEnd: 2 }] }, alt: { en: "A clever farmer meets a tiny comic black devil on glowing coals beside a turnip field.", zh: "聪明农夫在萝卜地旁遇见坐在发光煤堆上的滑稽小魔鬼。" }, caption: { en: "The farmer makes a bargain, already planning a trick.", zh: "农夫谈成交易，心里已想好妙计。" } },
    { imageSrc: "/picture-books/grimm/the_peasant_and_the_devil/scene-02.webp", textRangesByLanguage: { en: [{ paragraphIndex: 1 }], zh: [{ paragraphIndex: 2, paragraphEnd: 3 }] }, alt: { en: "The farmer gathers golden wheat while the comic devil finds only stubble.", zh: "农夫收获金黄小麦，滑稽小魔鬼只找到麦茬。" }, caption: { en: "A second clever crop sends the devil away empty-handed.", zh: "第二次聪明种植让魔鬼空手离开。" } }
  ] }
} satisfies Record<string, PictureBook>;
