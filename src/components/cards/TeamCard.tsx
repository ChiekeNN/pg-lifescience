import { LinkedInIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export type TeamMemberData = {
  name: string;
  role: string;
  image: string;
  imageIsIllustrative?: boolean;
  bio: string;
  linkedin: string;
};

export function TeamCard({ member, index }: { member: TeamMemberData; index: number }) {
  return (
    <Reveal delay={index * 0.07}>
      <article className="group h-full overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-[0_1px_0_rgba(10,37,64,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgba(10,37,64,0.4)]">
        <div className="relative aspect-4/5 overflow-hidden bg-sand-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={member.image}
            alt={member.imageIsIllustrative ? `Illustrative placeholder portrait for ${member.name}` : `${member.name}, ${member.role}`}
            loading="lazy"
            width={800}
            height={1000}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent"
          />
          {member.imageIsIllustrative ? (
            <span className="absolute right-3 top-3 rounded-full bg-ink-950/80 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white">
              Illustrative
            </span>
          ) : null}
          <p className="absolute bottom-4 left-5 right-5 font-display text-[1.3rem] leading-tight text-white">
            {member.name}
          </p>
        </div>
        <div className="p-6">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-accent-700">
            {member.role}
          </p>
          <p className="mt-3 text-[0.92rem] leading-relaxed text-graphite-600">{member.bio}</p>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-sand-200 px-4 py-2 text-[0.8rem] font-semibold text-ink-900 transition-colors duration-300 hover:border-accent-500 hover:text-accent-700"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>
        </div>
      </article>
    </Reveal>
  );
}
