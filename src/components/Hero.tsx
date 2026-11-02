// import { site } from "@/config/site";
// import { FormButton, wrap } from "./ui";
// import HeroVisual from "./HeroVisual";

// export default function Hero() {
//   const e = site.event;
//   const facts = [
//     `${e.dates}`,
//     e.cost,
//     e.audience,
//     `${e.level}, ${e.levelNote}`,
//   ];
//   return (
//     <section id="top" className="bg-ink text-white">
//       <div className={`${wrap} grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24`}>
//         <div>
//           <p className="text-sm font-bold uppercase tracking-widest text-sun">{e.presenter}</p>
//           <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl">{e.headline}</h1>
//           <p className="mt-4 font-display text-xl font-semibold text-white/90">{e.title}</p>
//           <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
//             Discover how artificial intelligence can help you design, build, and improve websites. Join HackathonGirls for a practical introduction to AI-assisted web development.
//           </p>
//           <ul className="mt-6 grid max-w-xl gap-x-6 gap-y-2 text-base sm:grid-cols-2">
//             {facts.map((f) => (
//               <li key={f} className="flex gap-2"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sun" />{f}</li>
//             ))}
//           </ul>
//           <div className="mt-8 flex flex-wrap gap-3">
//             <FormButton url={site.links.participantRegistrationUrl} fallbackHref="#register">Register for Free</FormButton>
//             <FormButton url={site.links.coachApplicationUrl} fallbackHref="#coaches" variant="outline-light">Apply to Be a Coach</FormButton>
//           </div>
//         </div>
//         <HeroVisual />
//       </div>
//     </section>
//   );
// }

import Image from "next/image";
import { site } from "@/config/site";
import { FormButton, wrap } from "./ui";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  const e = site.event;
  const facts = [
    e.datesNote ? `${e.dates} (${e.datesNote})` : e.dates,
    e.venueNote ? `${e.venue}, ${e.venueNote}` : e.venue,
    e.cost,
    e.audience,
    e.levelNote ? `${e.level}, ${e.levelNote}` : e.level,
  ].filter(Boolean);
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      {site.heroImage && (
        <>
          <Image src={site.heroImage} alt="" fill priority sizes="100vw" className="object-cover" />
          {/* Dark layer so the text stays readable. Raise /80 to /90 for darker, lower to /60 for lighter. */}
          <div aria-hidden className="absolute inset-0 bg-ink/75" />
        </>
      )}
      <div className={`${wrap} relative grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24`}>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-sun">{e.presenter}</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl">{e.headline}</h1>
          <p className="mt-4 font-display text-xl font-semibold text-white/90">{e.title}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
            Discover how artificial intelligence can help you design, build, and improve websites. Join HackathonGirls for a practical introduction to AI-assisted web development.
          </p>
          <ul className="mt-6 grid max-w-xl gap-x-6 gap-y-2 text-base sm:grid-cols-2">
            {facts.map((f) => (
              <li key={f} className="flex gap-2"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sun" />{f}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <FormButton url={site.links.participantRegistrationUrl} fallbackHref="#register">Register for Free</FormButton>
            <FormButton url={site.links.coachApplicationUrl} fallbackHref="#coaches" variant="outline-light">Apply to Be a Coach</FormButton>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}