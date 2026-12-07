// src/lib/queries/teamCta.ts — global "Talk to the Ark team" block; comes from the shared getSite() query
import { getSite } from "@/lib/queries/site";
import type { TeamCtaAcf } from "@/types/teamCta";

// null when the ACF group is missing, the component then falls back to its built-in defaults
export async function getTeamCta(): Promise<TeamCtaAcf | null> {
  return (await getSite()).teamCta;
}
