"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Facebook,
  Gauge,
  Hammer,
  Mail,
  MapPin,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  SquareStack,
  TimerReset,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const assets = (name: string) => `${basePath}/assets/${name}`;

const businessName = "Kody Floors LLC";
const fallbackEmail = "enquiries@siteforge.local";
const facebookUrl = "https://www.facebook.com/profile.php?id=100091951639199";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Kody%20Floors%20LLC%20Fulshear%20TX";
const mapEmbedUrl = "https://maps.google.com/maps?ll=29.6938,-95.8999&z=11&t=m&hl=en&output=embed";

const services = [
  {
    icon: Sparkles,
    title: "Garage epoxy floors",
    body: "Turn a plain concrete garage into a cleaner, brighter and easier-to-maintain space with a hard-wearing epoxy finish.",
  },
  {
    icon: Building2,
    title: "Shop and commercial floors",
    body: "Durable flooring enquiries for workshops, light commercial units and spaces that need to look tidy while handling daily use.",
  },
  {
    icon: Gauge,
    title: "Concrete preparation",
    body: "A better finish starts with the surface underneath: condition, cracks, moisture and prep are handled before the coating goes down.",
  },
  {
    icon: SquareStack,
    title: "Flake and coating systems",
    body: "Decorative flake looks, protective coating options and practical finishes shaped around how the space will be used.",
  },
];

const proofPoints = [
  "Built on a family epoxy background, with 40+ years of combined trade experience behind the work.",
  "Helpful for garages, workshops and light commercial spaces that need cleaner, stronger concrete protection.",
  "Clear project details make quoting easier: floor size, current condition, preferred finish, access and timing.",
  "The Facebook profile is linked for recent updates and direct contact with Kody Floors.",
];

const gallery = [
  {
    src: "kody-project-shipley.jpg",
    title: "Concrete floor prep",
    body: "A cleaner starting point for turning plain concrete into a tougher finished surface.",
    alt: "Concrete floor preparation and coating project from Kody Floors LLC public activity",
    label: "Floor prep",
  },
  {
    src: "kody-gallery-flake.png",
    title: "Flake epoxy garages",
    body: "A brighter garage floor with texture, depth and a finish designed for everyday use.",
    alt: "Finished flake epoxy garage floor service visual",
    label: "Garage enquiry",
  },
  {
    src: "kody-gallery-prep.png",
    title: "Prepared concrete",
    body: "Grinding, surface checks and prep details that support a stronger coating result.",
    alt: "Concrete garage floor being prepared before epoxy coating",
    label: "Prep detail",
  },
  {
    src: "kody-gallery-commercial.png",
    title: "Commercial coating",
    body: "A clean floor surface for shops, work bays and practical business spaces.",
    alt: "Finished commercial epoxy floor service visual",
    label: "Commercial enquiry",
  },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Page() {
  const main = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.28], [0, -72]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState("Garage epoxy floor");
  const [details, setDetails] = useState("");

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.02, smoothWheel: true, syncTouch: false });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 74%" },
      });
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(".gallery-track", {
          x: () => {
            const stage = document.querySelector(".gallery-stage") as HTMLElement | null;
            const track = document.querySelector(".gallery-track") as HTMLElement | null;
            if (!stage || !track) return 0;
            return -(track.scrollWidth - stage.clientWidth + 32);
          },
          ease: "none",
          scrollTrigger: { trigger: "#work", start: "top top", end: "+=760", scrub: 0.28, pin: true, invalidateOnRefresh: true },
        });
      });
    }, main);
    return () => ctx.revert();
  }, []);

  const subject = encodeURIComponent(`Epoxy flooring enquiry for Kody Floors from ${name || "website visitor"}`);
  const body = encodeURIComponent(
    `Hi Kody Floors,\n\nName: ${name}\nContact: ${contact}\nArea: ${area}\nProject type: ${service}\nDetails: ${details}\n\nPlease contact me about this flooring enquiry.`
  );
  const mailHref = `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: businessName,
    image: `${basePath}/assets/kody-logo.jpg`,
    url: "https://deanooooooooo.github.io/kody-floors-llc/",
    sameAs: [facebookUrl],
    areaServed: ["Fulshear", "Texas"],
    address: { "@type": "PostalAddress", addressLocality: "Fulshear", addressRegion: "TX", addressCountry: "US" },
    description: "Epoxy flooring enquiries in Fulshear, TX, including garage floors, concrete preparation, flake systems and commercial coating work.",
  };

  return (
    <main ref={main} className="min-h-screen overflow-hidden bg-[#f4efe4] text-[#15130f]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#090806] text-white shadow-[0_12px_44px_rgba(9,8,6,0.34)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#d8b84e]/35 bg-white shadow-[0_12px_34px_rgba(0,0,0,0.28)]">
              <Image src={assets("kody-logo.jpg")} alt="Kody Floors LLC logo" fill sizes="56px" className="object-cover" priority />
            </span>
            <span>
              <span className="block text-lg font-black leading-tight">{businessName}</span>
              <span className="block text-sm font-semibold text-white/68">Epoxy floors in Fulshear, TX</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-base font-black lg:flex">
            <a className="transition hover:text-[#f1d261]" href="#services">Services</a>
            <a className="transition hover:text-[#f1d261]" href="#work">Work</a>
            <a className="transition hover:text-[#f1d261]" href="#proof">Why Kody</a>
            <a className="transition hover:text-[#f1d261]" href="#contact">Contact</a>
          </nav>
          <a href={facebookUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#f1d261] px-4 py-3 text-base font-black text-[#11100c] transition hover:bg-white">
            <Facebook size={18} />
            <span className="hidden sm:inline">Message</span>
          </a>
        </div>
      </header>

      <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-[#090806] px-4 pb-14 pt-28 text-white sm:px-8">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image src={assets("kody-hero-epoxy.png")} alt="Glossy flake epoxy floor in a clean garage and workshop space" fill sizes="100vw" priority className="object-cover opacity-88" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,8,6,0.98)_0%,rgba(9,8,6,0.78)_43%,rgba(9,8,6,0.25)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090806] to-transparent" />
        </motion.div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.96fr_0.84fr]">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f1d261]/30 bg-[#f1d261]/12 px-4 py-2 text-sm font-black text-[#ffe79a]">
              <ShieldCheck size={18} /> Family epoxy trade experience
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-[1.02] sm:text-6xl lg:text-[4.55rem]">
              Epoxy flooring in Fulshear TX for garages, shops and concrete spaces.
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-medium leading-8 text-white/78 sm:text-xl">
              Kody Floors LLC helps homeowners and local businesses improve concrete with clean, durable epoxy flooring and practical coating finishes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center gap-2 rounded-xl bg-[#f1d261] px-6 py-4 text-base font-black text-[#11100c] transition hover:bg-white">
                <Facebook size={20} /> Message on Facebook
              </a>
              <a href="#services" className="inline-flex min-h-14 items-center gap-2 rounded-xl border border-white/18 bg-white/10 px-6 py-4 text-base font-black text-white transition hover:bg-white hover:text-[#11100c]">
                <ArrowUpRight size={20} /> See flooring options
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="w-full max-w-xl rounded-2xl border border-white/16 bg-white/[0.11] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.50)] backdrop-blur-2xl sm:p-6" onSubmit={(event) => event.preventDefault()}>
              <p className="text-sm font-black uppercase text-[#ffe79a]">Flooring enquiry</p>
              <h2 className="mt-2 text-3xl font-black leading-tight text-white">Tell Kody about your floor.</h2>
              <div className="mt-5 grid gap-3">
                <input value={name} onChange={(e) => setName(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#15130f]" placeholder="Name" />
                <input value={contact} onChange={(e) => setContact(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#15130f]" placeholder="Phone or email" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <select value={service} onChange={(e) => setService(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#15130f]">
                    <option>Garage epoxy floor</option>
                    <option>Commercial shop floor</option>
                    <option>Concrete prep</option>
                    <option>Flake coating system</option>
                    <option>Other concrete coating</option>
                  </select>
                  <input value={area} onChange={(e) => setArea(e.target.value)} className="min-h-13 rounded-xl bg-white/94 px-4 font-semibold text-[#15130f]" placeholder="City / ZIP" />
                </div>
                <textarea value={details} onChange={(e) => setDetails(e.target.value)} className="min-h-28 rounded-xl bg-white/94 px-4 py-3 font-semibold text-[#15130f]" placeholder="Floor size, current condition, finish you like and when you want it done..." />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a href={mailHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[#f1d261] px-5 text-base font-black text-[#11100c] transition hover:bg-white">
                  <Mail size={20} /> Send enquiry
                </a>
                <a href={facebookUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/16 px-5 text-base font-black text-white transition hover:bg-white hover:text-[#11100c]">
                  <MessageSquareText size={19} /> Facebook
                </a>
              </div>
              <p className="mt-4 text-sm font-semibold leading-6 text-white/64">Share the floor type, rough size and condition so Kody can follow up with the right questions.</p>
            </form>
          </Reveal>
        </div>
      </section>

      <section id="services" className="px-4 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <p className="mb-3 text-sm font-black uppercase text-[#8b6815]">Services</p>
            <h2 className="text-4xl font-black leading-none sm:text-6xl">Flooring work built around the spaces customers actually want upgraded.</h2>
          </Reveal>
          <div className="services-grid mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map((item) => (
              <article key={item.title} className="service-card rounded-2xl border border-[#15130f]/10 bg-white p-6 shadow-[0_18px_60px_rgba(21,19,15,0.08)]">
                <item.icon className="mb-7 text-[#a77b16]" size={34} />
                <h3 className="text-2xl font-black leading-tight">{item.title}</h3>
                <p className="mt-4 text-base font-medium leading-7 text-[#625d51]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 bg-[#090806] py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <p className="mb-3 text-sm font-black uppercase text-[#f1d261]">Floors and finishes</p>
            <h2 className="max-w-4xl text-4xl font-black leading-none sm:text-6xl">See the kind of floor finish you can ask Kody Floors about.</h2>
          </Reveal>
        </div>
        <div className="gallery-stage mt-12 w-screen overflow-x-auto overflow-y-hidden md:overflow-hidden">
          <div className="gallery-track flex w-max snap-x snap-mandatory gap-4 px-4 sm:px-8 md:pr-28">
            {gallery.map((item) => (
              <figure key={item.src} className="relative h-[500px] w-[86vw] max-w-[790px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] shadow-[0_24px_90px_rgba(0,0,0,0.34)] sm:h-[540px]">
                <Image src={assets(item.src)} alt={item.alt} fill sizes="(min-width: 1024px) 790px, 86vw" className="object-cover transition duration-700 hover:scale-[1.035]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/62 to-transparent p-5 sm:p-8">
                  <h3 className="text-2xl font-black leading-tight sm:text-3xl">{item.title}</h3>
                  <p className="mt-3 max-w-xl text-base font-semibold leading-7 text-white/78">{item.body}</p>
                  <span className="mt-5 inline-flex rounded-full border border-white/16 bg-white/10 px-3 py-1 text-xs font-black uppercase text-[#ffe79a]">{item.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="bg-white px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1fr]">
          <Reveal>
            <p className="mb-3 text-sm font-black uppercase text-[#8b6815]">Why Kody Floors</p>
            <h2 className="text-4xl font-black leading-none sm:text-6xl">A clearer way to start an epoxy floor project.</h2>
          </Reveal>
          <div className="grid gap-4">
            {proofPoints.map((point) => (
              <Reveal key={point}>
                <div className="flex gap-4 rounded-2xl border border-[#15130f]/10 bg-[#f4efe4] p-5">
                  <BadgeCheck className="mt-1 shrink-0 text-[#a77b16]" />
                  <p className="text-base font-bold leading-7 text-[#504a3f]">{point}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4efe4] px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
          {[
            ["1", "Send the floor details", "Share the space type, rough square footage, current concrete condition and the finish you have in mind."],
            ["2", "Talk through the options", "Kody can follow up on prep, coating style, timing and any site details that affect the result."],
            ["3", "Plan the floor properly", "A stronger quote starts with a clear understanding of the space before the coating work begins."],
          ].map(([step, title, body]) => (
            <Reveal key={step}>
              <article className="h-full rounded-2xl border border-[#15130f]/10 bg-white p-6 shadow-[0_18px_60px_rgba(21,19,15,0.08)]">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#15130f] text-lg font-black text-[#f1d261]">{step}</span>
                <h3 className="mt-6 text-2xl font-black leading-tight">{title}</h3>
                <p className="mt-4 text-base font-medium leading-7 text-[#625d51]">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-white px-4 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-[#15130f]/10 bg-[#f8f5ed] shadow-[0_24px_90px_rgba(21,19,15,0.12)] lg:grid-cols-[0.88fr_1.12fr]">
          <div className="p-6 sm:p-9 lg:p-12">
            <p className="mb-3 text-sm font-black uppercase text-[#8b6815]">Contact</p>
            <h2 className="text-4xl font-black leading-none sm:text-5xl">Send Kody Floors your floor details.</h2>
            <p className="mt-5 max-w-xl text-base font-semibold leading-7 text-[#625d51]">
              Include the space type, rough size, current concrete condition and where the project is based around Fulshear.
            </p>
            <div className="mt-8 grid gap-4">
              <a href={mailHref} className="flex items-center gap-4 rounded-xl bg-[#15130f] p-4 text-white transition hover:-translate-y-1 hover:bg-[#2a2419] hover:shadow-[0_14px_34px_rgba(21,19,15,0.20)]">
                <Mail className="text-[#f1d261]" />
                <span className="font-black">Send flooring enquiry</span>
              </a>
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-white p-4 transition hover:-translate-y-1 hover:bg-[#fff8df] hover:shadow-[0_14px_34px_rgba(21,19,15,0.10)]">
                <Facebook className="text-[#a77b16]" />
                <span className="font-black">Facebook profile</span>
              </a>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-white p-4 transition hover:-translate-y-1 hover:bg-[#fff8df] hover:shadow-[0_14px_34px_rgba(21,19,15,0.10)]">
                <MapPin className="text-[#a77b16]" />
                <span className="font-black">Fulshear, TX service area</span>
              </a>
            </div>
          </div>
          <iframe title="Kody Floors Fulshear Texas service area map" src={mapEmbedUrl} width="100%" height="520" loading="lazy" className="h-[420px] w-full border-0 lg:h-full" />
        </div>
      </section>

      <footer className="bg-[#090806] px-4 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#f1d261]/30 bg-white">
              <Image src={assets("kody-logo.jpg")} alt="Kody Floors LLC logo" fill sizes="56px" className="object-cover" />
            </span>
            <div>
              <p className="text-xl font-black">{businessName}</p>
              <p className="mt-2 max-w-2xl text-sm font-semibold leading-6 text-white/60">
                Epoxy flooring enquiries for garages, shops and concrete coating projects around Fulshear, TX.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={mailHref} aria-label="Send Kody Floors an enquiry" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 transition hover:-translate-y-1 hover:border-[#f1d261]/70 hover:bg-[#f1d261] hover:text-[#11100c] hover:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
              <Mail size={20} />
            </a>
            <a href={facebookUrl} target="_blank" rel="noreferrer" aria-label="Kody Floors on Facebook" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 transition hover:-translate-y-1 hover:border-[#f1d261]/70 hover:bg-[#f1d261] hover:text-[#11100c] hover:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
              <Facebook size={20} />
            </a>
            <a href={mapsUrl} target="_blank" rel="noreferrer" aria-label="Kody Floors Fulshear map search" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 transition hover:-translate-y-1 hover:border-[#f1d261]/70 hover:bg-[#f1d261] hover:text-[#11100c] hover:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
              <MapPin size={20} />
            </a>
            <a href="#top" aria-label="Back to top" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/10 transition hover:-translate-y-1 hover:border-[#f1d261]/70 hover:bg-[#f1d261] hover:text-[#11100c] hover:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
              <TimerReset size={20} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
