// src/components/team/TeamMemberCard.tsx
import Image from "next/image";
import type { ParsedTeamMember } from "@/lib/parseTeamPage";

export default function TeamMemberCard({ member, index = 0 }: { member: ParsedTeamMember; index?: number }) {
  return (
    <article
      style={{ animationDelay: `${index * 0.08}s` }}
      className="animate-fade-up flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm"
    >
      <div className="relative h-40 w-40 overflow-hidden rounded-full bg-bg-alt">
        <Image src={member.image} alt={member.name} fill sizes="160px" className="object-cover" />
      </div>
      <h2 className="mt-4 text-lg font-bold uppercase text-ink-dark">{member.name}</h2>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary">{member.role}</p>
      <p className="mt-3 text-sm text-muted">{member.bio}</p>
      {member.more && (
        <details className="mt-3 text-sm text-muted">
          <summary className="cursor-pointer font-semibold text-primary">Read more</summary>
          <p className="mt-2">{member.more}</p>
        </details>
      )}
    </article>
  );
}
