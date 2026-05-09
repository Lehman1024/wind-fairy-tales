import { HomeCatalog } from "../components/HomeCatalog";
import { getAllStories, getStats } from "../lib/stories";

export default function Home() {
  const stories = getAllStories();
  const stats = getStats();

  return <HomeCatalog stories={stories} stats={stats} />;
}
