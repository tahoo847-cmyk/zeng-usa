"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Brand = {
  name: string;
  src: string;
  /** Rendered logo width as a share of the cell — tuned so every mark carries equal optical weight. */
  w: number;
};

const BRANDS: Brand[] = [
  { name: "NVIDIA", src: "/brands/nvidia.svg", w: 62 },
  { name: "Microsoft", src: "/brands/microsoft.svg", w: 60 },
  { name: "Google", src: "/brands/google.svg", w: 46 },
  { name: "Amazon Web Services", src: "/brands/aws.svg", w: 30 },
  { name: "Oracle", src: "/brands/oracle.svg", w: 62 },
  { name: "Meta", src: "/brands/meta.svg", w: 56 },
];

export default function Brands({ className = "pb-[4vh]" }: { className?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".br-fade",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: ".br-head", start: "top 92%", end: "top 62%", scrub: 0.6 },
        }
      );
      gsap.fromTo(
        ".br-cell",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: { trigger: ".br-grid", start: "top 92%", end: "top 58%", scrub: 0.6 },
        }
      );
    },
    { scope: root }
  );

  return (
    <section id="worked-with" ref={root} aria-labelledby="brands-title" className={`relative z-10 ${className}`}>
      <div className="mx-auto max-w-[1680px] px-5 md:px-10">
        {/* Label row */}
        <div className="br-head flex items-center justify-between border-t border-line pt-4">
          <p className="br-fade label flex items-center gap-2.5">
            <span className="h-[7px] w-[7px] bg-signal" /> Worked with
          </p>
          <p className="br-fade label text-mute">Industry leaders</p>
        </div>

        <div className="mt-8 grid gap-4 md:mt-10 lg:grid-cols-12 lg:items-end">
          <h2
            id="brands-title"
            className="br-fade text-[clamp(1.7rem,2.8vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em] lg:col-span-7"
          >
            Brands we&rsquo;ve worked with, <span className="text-signal">at the frontier of AI.</span>
          </h2>
          <p className="br-fade max-w-[42ch] text-[clamp(14px,1.05vw,16px)] leading-[1.5] text-ink/70 lg:col-span-4 lg:col-start-9 lg:pb-1">
            Hardware, cloud and AI platforms our teams work with on client projects.
          </p>
        </div>

        {/* Logo wall */}
        <ul className="br-grid mt-10 grid grid-cols-2 border-l border-t border-line md:mt-12 md:grid-cols-3 lg:grid-cols-6">
          {BRANDS.map((b, i) => (
            <li
              key={b.name}
              className="br-cell group relative grid h-[clamp(118px,10.5vw,176px)] place-items-center border-b border-r border-line transition-colors duration-500 hover:bg-card"
            >
              <span className="label absolute left-3 top-3 text-[10px] text-mute/70 transition-colors duration-500 group-hover:text-mute">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute right-3 top-3 h-[6px] w-[6px] scale-0 bg-signal transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-100" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={b.src}
                alt={b.name}
                loading="lazy"
                draggable={false}
                style={{ width: `${b.w}%` }}
                className="h-auto max-h-[46%] select-none object-contain opacity-60 [filter:grayscale(1)_brightness(0)] transition-[filter,opacity,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-hover:opacity-100 group-hover:[filter:none]"
              />
            </li>
          ))}
        </ul>
        <p className="br-fade label mt-4 text-[10px] leading-[1.6] text-mute">
          Names and marks belong to their owners. Listing them does not mean they endorse or partner with ZenG.
        </p>
      </div>
    </section>
  );
}
