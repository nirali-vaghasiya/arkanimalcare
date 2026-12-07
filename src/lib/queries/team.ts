// src/lib/queries/team.ts
import { cacheLife, cacheTag } from "next/cache";
import { fetchWPRest } from "@/lib/wpRest";
import { TAG_ALL } from "@/lib/cacheTags";
import { parseTeamPage } from "@/lib/parseTeamPage";
import type { TeamMember } from "@/types/team";

// One cached call; the page content is parsed into members here so the component only gets props
export async function getTeamPage(): Promise<TeamMember[]> {
  "use cache";
  cacheTag(TAG_ALL, "page:our-team");
  cacheLife("weeks");

  const pages = await fetchWPRest<{ content: { rendered: string } }[]>("/wp/v2/pages?slug=our-team&_fields=content");
  return parseTeamPage(pages[0]?.content.rendered ?? "");
}
