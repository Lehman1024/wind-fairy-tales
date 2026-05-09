import { notFound } from "next/navigation";
import { StoryReader } from "../../../../components/StoryReader";
import { getStaticStoryParams, getStory, type StorySource } from "../../../../lib/stories";

type StoryPageProps = {
  params: Promise<{
    source: string;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getStaticStoryParams();
}

export async function generateMetadata({ params }: StoryPageProps) {
  const { source, slug } = await params;
  const story = getStory(source as StorySource, slug);

  if (!story) {
    return {};
  }

  return {
    title: `${story.title.zh ?? story.title.en} | Wind Fairy Tales`,
    description: `${story.sourceLabel} fairy tale in Chinese and English.`
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { source, slug } = await params;
  const story = getStory(source as StorySource, slug);

  if (!story) {
    notFound();
  }

  return <StoryReader story={story} />;
}
