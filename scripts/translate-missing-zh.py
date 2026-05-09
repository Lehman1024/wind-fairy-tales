from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

import argostranslate.translate


ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content"
INDEX = CONTENT / "stories.index.json"
SELF_TRANSLATED_SOURCE = "Self-translated"

ANDERSEN_ZH_TITLES = {
    "a_good_humor": "好心境",
    "a_leaf_from_heaven": "天上落下来的一片叶子",
    "a_picture_from_the_ramparts": "城堡上的一幅画",
    "a_rose_from_homers_grave": "荷马墓上的一朵玫瑰",
    "a_story": "一个故事",
    "a_story_from_the_sand_dunes": "沙丘的故事",
    "a_string_of_pearls": "一串珍珠",
    "a_view_from_vartous_window": "瓦尔都窗前的一瞥",
    "anne_lisbeth": "安妮·莉斯贝",
    "at_the_uttermost_parts_of_the_sea": "在辽远的海极",
    "aunty": "姑妈",
    "aunty_toothache": "牙痛姑妈",
    "beautiful": "“美”",
    "chicken_grethes_family": "家禽麦格的一家",
    "childrens_prattle": "孩子们的闲话",
    "clumsy_hans": "笨汉汉斯",
    "croak": "哇哇报",
    "dance_dance_doll_of_mine": "舞吧，舞吧，我的玩偶",
    "everything_in_its_proper_place": "各得其所",
    "five_peas_from_a_pod": "一个豆荚里的五粒豆",
    "folks_say_": "请你去问牙买加的女人",
    "god_can_never_die": "老上帝还没有灭亡",
    "godfathers_picture_book": "干爸爸的画册",
    "golden_treasure": "金黄的宝贝",
    "grandmother": "祖母",
    "greatgrandfather": "曾祖父",
    "heartache": "伤心事",
    "holger_danske": "丹麦人荷尔格",
    "ib_and_little_christine": "依卜和小克丽斯玎",
    "in_the_childrens_room": "在小宝宝的房间里",
    "in_the_duck_yard": "在养鸭场里",
    "its_quite_true": "完全是真的",
    "kept_secret_but_not_forgotten": "藏着并不等于遗忘",
    "little_claus_and_big_claus": "小克劳斯和大克劳斯",
    "little_idas_flowers": "小意达的花儿",
    "little_tuck": "小杜克",
    "luck_may_lie_in_a_pin": "幸运可能就在一根棒上",
    "lucky_peer": "幸运的贝儿",
    "moving_day": "迁居的日子",
    "ole_lukoie": "梦神",
    "ole_the_tower_keeper": "守塔人奥列",
    "on_judgment_day": "最后的一天",
    "peiter_peter_and_peer": "贝脱、比脱和比尔",
    "pen_and_inkstand": "笔和墨水壶",
    "picturebook_without_pictures": "没有画的画册",
    "she_was_good_for_nothing": "她是一个废物",
    "something": "一点成绩",
    "soup_on_a_sausage_peg": "香肠栓熬的汤",
    "sunshine_stories": "阳光的故事",
    "the_abc_book": "识字课本",
    "the_angel": "安琪儿",
    "the_beetle": "甲虫",
    "the_bell": "钟声",
    "the_bell_deep": "钟渊",
    "the_bird_of_folklore": "民歌的鸟儿",
    "the_bishop_of_börglum_and_his_men": "波尔格龙的主教和他的亲族",
    "the_bond_of_friendship": "永恒的友情",
    "the_bottle_neck": "瓶颈",
    "the_buckwheat": "荞麦",
    "the_butterfly": "蝴蝶",
    "the_candles": "烛",
    "the_child_in_the_grave": "墓里的孩子",
    "the_comet": "彗星",
    "the_court_cards": "纸牌",
    "the_cripple": "跛子",
    "the_daisy": "雏菊",
    "the_darning_needle": "织补针",
    "the_days_of_the_week": "一星期的日子",
    "the_drop_of_water": "一滴水",
    "the_dryad": "树精",
    "the_eldertree_mother": "接骨木树妈妈",
    "the_elf_mound": "妖山",
    "the_emperors_new_clothes": "皇帝的新装",
    "the_farmyard_cock_and_the_weathercock": "两只公鸡",
    "the_fir_tree": "枞树",
    "the_flax": "亚麻",
    "the_flea_and_the_professor": "跳蚤和教授",
    "the_flying_trunk": "飞箱",
    "the_galoshes_of_fortune": "幸运的套鞋",
    "the_garden_of_paradise": "天国花园",
    "the_gardener_and_the_noble_family": "园丁和主人",
    "the_gate_key": "开门的钥匙",
    "the_girl_who_trod_on_the_loaf": "踩着面包走的女孩",
    "the_goblin_and_the_grocer": "小鬼和小商人",
    "the_goblin_and_the_woman": "小鬼和太太",
    "the_great_sea_serpent": "海蟒",
    "the_happy_family": "幸福的家庭",
    "the_ice_maiden": "冰姑娘",
    "the_jewish_girl": "犹太女子",
    "the_jumpers": "跳高者",
    "the_last_pearl": "最后的珠子",
    "the_little_green_ones": "小小的绿东西",
    "the_little_match_girl": "卖火柴的小女孩",
    "the_little_mermaid": "海的女儿",
    "the_marsh_kings_daughter": "沼泽王的女儿",
    "the_metal_pig": "铜猪",
    "the_money_pig": "钱猪",
    "the_most_incredible_thing": "最难使人相信的事情",
    "the_naughty_boy": "顽皮的孩子",
    "the_neighboring_families": "邻居们",
    "the_new_centurys_goddess": "新世纪的女神",
    "the_nightcap_of_the_pebersvend": "单身汉的睡帽",
    "the_nightingale": "夜莺",
    "the_old_church_bell": "古教堂的钟——为席勒纪念册而作",
    "the_old_house": "老房子",
    "the_old_oak_trees_last_dream": "老栎树的梦——一个圣诞节的童话",
    "the_old_street_lamp": "老路灯",
    "the_old_tombstone": "老墓碑",
    "the_penman": "书法家",
    "the_phoenix_bird": "凤凰",
    "the_poor_woman_and_the_little_canary_bird": "穷女人和她的小金丝鸟",
    "the_porters_son": "看门人的儿子",
    "the_princess_on_the_pea": "豌豆上的公主",
    "the_psyche": "素琪",
    "the_puppetshow_man": "演木偶戏的人",
    "the_racers": "赛跑者",
    "the_rags": "烂布片",
    "the_red_shoes": "红鞋",
    "the_rose_elf": "玫瑰花精",
    "the_shadow": "影子",
    "the_shepherdess_and_the_chimneysweep": "牧羊女和扫烟囱的人",
    "the_shirt_collar": "衬衫领子",
    "the_silent_book": "一本不说话的书",
    "the_silver_shilling": "一枚银毫",
    "the_snail_and_the_rosebush": "蜗牛和玫瑰树",
    "the_snow_man": "雪人",
    "the_snow_queen": "白雪皇后",
    "the_snowdrop": "夏日痴",
    "the_steadfast_tin_soldier": "坚定的锡兵",
    "the_stone_of_the_wise_man": "聪明人的宝石",
    "the_storks": "鹳鸟",
    "the_storm_shifts_the_signboards": "风暴把招牌换了",
    "the_story_of_a_mother": "母亲的故事",
    "the_story_of_the_year": "一年的故事",
    "the_swans_nest": "天鹅的窝",
    "the_sweetheartsorthe_top_and_the_ball": "恋人",
    "the_swineherd": "猪倌",
    "the_talisman": "神方",
    "the_teapot": "茶壶",
    "the_thorny_road_of_honor": "光荣的荆棘路",
    "the_tinder_box": "打火匣",
    "the_toad": "癞蛤蟆",
    "the_traveling_companion": "旅伴",
    "the_ugly_duckling": "丑小鸭",
    "the_wicked_prince": "恶毒的王子——一个传说",
    "the_wild_swans": "野天鹅",
    "the_willothewisps_are_in_town": "鬼火进城了",
    "the_wind_tells_about_valdemar_daae_and_his_daughters": "一个贵族和他的女儿们",
    "the_windmill": "风车",
    "the_worlds_fairest_rose": "世上最美丽的一朵玫瑰花",
    "there_is_a_difference": "区别",
    "this_fable_is_intended_for_you": "寓言说这就是你呀",
    "thousands_of_years_from_now": "一千年之内",
    "thumbelina": "拇指姑娘",
    "twelve_by_the_mail": "乘邮车来的十二位旅客",
    "two_brothers": "两兄弟",
    "two_maidens": "两个姑娘",
    "under_the_willow_tree": "柳树下的梦",
    "urbanus": "乌兰纽斯",
    "vänö_and_glänö": "两个海岛",
    "what_happened_to_the_thistle": "蓟的遭遇",
    "what_old_johanne_told": "老约翰妮讲的故事",
    "what_one_can_invent": "创造",
    "what_the_old_man_does_is_always_right": "老头子做事总不会错",
    "what_the_whole_family_said": "全家人讲的话",
    "which_was_the_happiest": "谁是最幸运的",
}


def split_paragraphs(text: str) -> list[str]:
    return [item.strip() for item in re.split(r"\n{2,}|\n", text.replace("\r\n", "\n")) if item.strip()]


def escape_yaml(value: str) -> str:
    return value.replace("\\", "\\\\").replace('"', '\\"')


def parse_frontmatter(markdown: str) -> tuple[dict[str, str], str]:
    if not markdown.startswith("---\n"):
        return {}, markdown.strip()

    end = markdown.find("\n---", 4)
    if end == -1:
        return {}, markdown.strip()

    raw = markdown[4:end].strip()
    body = markdown[end + 4 :].strip()
    data: dict[str, str] = {}

    for line in raw.splitlines():
        match = re.match(r'^([A-Za-z0-9_-]+):\s*"?([^"]*)"?$', line.strip())
        if match:
            data[match.group(1)] = match.group(2)

    return data, body


def normalize_existing(path: Path) -> bool:
    if not path.exists():
        return False

    data, body = parse_frontmatter(path.read_text(encoding="utf-8"))
    return bool(data.get("title") and body.strip())


def should_overwrite(source: str, overwrite_all: bool, overwrite_sources: set[str]) -> bool:
    return overwrite_all or source in overwrite_sources


def title_for_story(story: dict) -> str:
    source = story["source"]
    slug = story["slug"]

    if source == "andersen" and slug in ANDERSEN_ZH_TITLES:
        return ANDERSEN_ZH_TITLES[slug]

    if story.get("title", {}).get("zh"):
        return story["title"]["zh"]

    return translate_chunk(story["title"]["en"])


def cleanup_unreferenced_andersen_translations(index: dict) -> int:
    referenced = {
        (ROOT / story["paths"]["zh"]).resolve()
        for story in index["stories"]
        if story["source"] == "andersen"
    }
    directory = CONTENT / "translations" / "zh" / "andersen"

    if not directory.exists():
        return 0

    removed = 0
    for path in directory.glob("*.md"):
        if path.resolve() not in referenced:
            path.unlink()
            removed += 1

    return removed


def translate_chunk(text: str) -> str:
    return argostranslate.translate.translate(text, "en", "zh").strip()


def chunk_paragraphs(paragraphs: list[str], limit: int = 3200) -> list[str]:
    chunks: list[str] = []
    current = ""

    for paragraph in paragraphs:
        if len(paragraph) > limit:
            if current:
                chunks.append(current)
                current = ""
            sentences = re.split(r"(?<=[.!?])\s+", paragraph)
            sentence_buffer = ""
            for sentence in sentences:
                candidate = f"{sentence_buffer} {sentence}".strip()
                if len(candidate) > limit and sentence_buffer:
                    chunks.append(sentence_buffer)
                    sentence_buffer = sentence
                else:
                    sentence_buffer = candidate
            if sentence_buffer:
                chunks.append(sentence_buffer)
            continue

        candidate = f"{current}\n\n{paragraph}".strip()
        if len(candidate) > limit and current:
            chunks.append(current)
            current = paragraph
        else:
            current = candidate

    if current:
        chunks.append(current)

    return chunks


def translate_body(paragraphs: list[str]) -> str:
    return "\n\n".join(translate_chunk(chunk) for chunk in chunk_paragraphs(paragraphs))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=0, help="Translate at most N missing stories.")
    parser.add_argument("--overwrite", action="store_true", help="Regenerate existing Chinese files.")
    parser.add_argument(
        "--overwrite-source",
        action="append",
        default=[],
        choices=["andersen", "grimm"],
        help="Regenerate existing Chinese files for one source without touching the other source.",
    )
    parser.add_argument("--shard-index", type=int, default=0, help="Zero-based shard index.")
    parser.add_argument("--shard-total", type=int, default=1, help="Total number of shards.")
    args = parser.parse_args()

    index = json.loads(INDEX.read_text(encoding="utf-8"))
    overwrite_sources = set(args.overwrite_source)
    translated = 0
    skipped = 0
    removed = cleanup_unreferenced_andersen_translations(index)

    for story_index, story in enumerate(index["stories"]):
        if args.shard_total > 1 and story_index % args.shard_total != args.shard_index:
            continue

        source = story["source"]
        slug = story["slug"]
        output_path = ROOT / story.get("paths", {}).get("zh", f"content/translations/zh/{source}/{slug}.md")
        temp_path = output_path.with_suffix(".tmp")
        output_path.parent.mkdir(parents=True, exist_ok=True)

        if output_path.exists() and not should_overwrite(source, args.overwrite, overwrite_sources):
            if normalize_existing(output_path):
                skipped += 1
                continue

        if args.limit and translated >= args.limit:
            break

        english_path = ROOT / story.get("paths", {}).get("en", f"content/source/{source}/{slug}.txt")
        _, english = parse_frontmatter(english_path.read_text(encoding="utf-8").strip())
        paragraphs = split_paragraphs(english)
        title_zh = title_for_story(story)
        body_zh = translate_body(paragraphs)

        temp_path.write_text(
            "\n".join(
                [
                    "---",
                    f'title: "{escape_yaml(title_zh)}"',
                    'language: "zh"',
                    'status: "complete"',
                    "sourceUrl: null",
                    f'sourceName: "{SELF_TRANSLATED_SOURCE}"',
                    'style: "child-friendly-self-translation"',
                    "---",
                    "",
                    body_zh,
                    "",
                ]
            ),
            encoding="utf-8",
        )
        temp_path.replace(output_path)
        translated += 1
        safe_id = f"{source}/{slug}".encode("ascii", "backslashreplace").decode("ascii")
        print(f"[{translated}] translated {safe_id}", flush=True)

    print(f"Done. translated={translated} skipped={skipped} removed_orphans={removed}", flush=True)


if __name__ == "__main__":
    main()
