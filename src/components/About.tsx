import Image from "next/image";
import Reveal from "./Reveal";
import type { SiteContent } from "@/content/types";

type Person = {
  label: string;
  photo: string;
  name: string;
  nameSub: string;
  role: string;
  timeline: { date: string; title: string; body: string; href?: string }[];
};

function PersonBlock({ p }: { p: Person }) {
  return (
    <div className="flex flex-col gap-5">
        <span className="text-[15px] font-bold text-accent">{p.role}</span>
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[240px_minmax(0,1fr)] md:gap-12">
        <Reveal>
        <Image
          src={p.photo}
          alt={p.name}
          width={360}
          height={450}
          className="h-[200px] w-[160px] rounded object-cover object-[center_20%] ring-1 ring-line md:h-[300px] md:w-[240px]"
          priority={false}
        />
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline gap-3.5">
            <span className="text-[26px] font-bold">{p.name}</span>
            <span className="font-en text-sm text-ink">{p.nameSub}</span>
          </div>
        </div>
        <ul className="flex flex-col border-t border-line">
          {p.timeline.map((item) => (
            <li key={item.date + item.title} className="flex items-start gap-3 border-b border-line py-4">
              <span aria-hidden className="mt-[0.7em] size-[5px] shrink-0 rounded-full bg-ink" />
              <p className="text-[15px] font-medium leading-[1.7] text-ink [word-break:auto-phrase]">
                {item.date && <span className="mr-2.5">{item.date}</span>}
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-70">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </p>
            </li>
          ))}
        </ul>
        </Reveal>
      </div>
    </div>
  );
}

export default function About({ t }: { t: SiteContent }) {
  const a = t.about;
  const r = a.representative;
  return (
    <section id="about" className="scroll-mt-[72px] bg-paper py-[56px] md:py-[80px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-5 md:gap-16 md:px-10">
        <PersonBlock
          p={{ label: "Representative", photo: "/images/kon-portrait.jpg", name: r.name, nameSub: r.nameSub, role: r.role, timeline: r.timeline }}
        />
        <PersonBlock
          p={{ label: "Founder", photo: "/images/miyata-portrait.jpg", name: a.name, nameSub: a.nameSub, role: a.role, timeline: a.timeline }}
        />
      </div>
    </section>
  );
}
