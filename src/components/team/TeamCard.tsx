"use client";

// src/components/team/TeamCard.tsx — one person; "Read More" toggles the extra text
import Image from "next/image";
import { useState } from "react";
import { clean } from "@/lib/wpLink";
import type { TeamMember } from "@/types/team";

export default function TeamCard({ member }: { member: TeamMember }) {
  const [open, setOpen] = useState(false);
  const photo = member.memberPhoto?.node;
  const more = clean(member.memberMore);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-warm/60 p-6 shadow-xl shadow-ink/5 sm:p-7">
      <div className="relative mx-auto h-48 w-48 shrink-0 overflow-hidden rounded-2xl bg-warm">
        {photo && (
          <Image
            src={photo.sourceUrl}
            alt={photo.altText || clean(member.memberName)}
            fill
            sizes="192px"
            className="object-cover object-top"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <h2 className="text-center text-xl font-bold tracking-tight text-ink-dark uppercase">{clean(member.memberName)}</h2>
        <p className="mt-2 text-center text-xs font-semibold tracking-wider text-primary uppercase">{clean(member.memberRole)}</p>
        <p className="mt-4 leading-7 text-muted">{clean(member.memberIntro)}</p>
        {more && (
          <>
            {open && (
              <div className="mt-3 space-y-3 leading-7 text-muted">
                {more.split(/\n\s*\n/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="mt-auto self-start pt-4 text-sm font-semibold text-primary hover:underline"
            >
              {open ? "Read Less" : "Read More"}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
