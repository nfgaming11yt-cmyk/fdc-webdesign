"use client";

import { useEffect, useRef } from "react";
import Nav from "./Nav";

/**
 * Home intro: the real home page sits inside a laptop (a phone on small
 * screens). Scrolling zooms into the screen until it becomes the page,
 * then the page's own content scrolls on as normal.
 *
 * Children are rendered once, inside the screen: they are the real hero,
 * not a picture of it. Without JS or under reduced motion, the device
 * disappears and the hero is shown flat (see .intro rules in globals.css).
 */
export default function DeviceIntro({ children }: { children: React.ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const page = pageRef.current;
    if (!section || !stage || !page) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let zoom = 0; // scroll distance spent zooming in
    let rest = 0; // extra scroll for the part of the page taller than the screen

    const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const measure = () => {
      if (reduce.matches) {
        section.style.height = "";
        return;
      }
      const vh = stage.clientHeight;
      zoom = Math.round(vh * 1.1);
      rest = Math.max(0, page.scrollHeight - vh);
      section.style.height = `${vh + zoom + rest}px`;
      const phone = window.innerWidth < 640;
      // Start scale: the device fits below the intro line, with room for the base.
      const s0 = phone ? 0.58 : 0.56;
      section.style.setProperty("--s0", String(s0));
      section.style.setProperty("--ty0", `${Math.round(vh * (phone ? 0.27 : 0.26))}px`);
    };

    const update = () => {
      frame = 0;
      if (reduce.matches) return;
      const y = -section.getBoundingClientRect().top;
      const p = clamp(y / zoom);
      const e = ease(p);
      section.style.setProperty("--p", p.toFixed(4));
      section.style.setProperty("--e", e.toFixed(4));
      section.style.setProperty("--tilt", clamp(p / 0.65).toFixed(4));
      section.style.setProperty("--c", `${-Math.round(clamp(y - zoom, 0, rest))}px`);
      section.dataset.state = p >= 1 ? "in" : "out";
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    section.dataset.ready = "true";

    const ro = new ResizeObserver(onResize);
    ro.observe(page);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={sectionRef} className="intro">
      <div ref={stageRef} className="intro-stage">
        {/* Soft brand shapes floating around the device */}
        <div className="intro-shapes" aria-hidden="true">
          <span className="shape shape-a" />
          <span className="shape shape-b" />
          <span className="shape shape-c" />
          <span className="shape shape-d" />
          <span className="shape shape-e" />
        </div>

        <div className="intro-lead container-x">
          <p className="display text-[clamp(34px,5vw,72px)]">Entrez. On s’occupe du reste.</p>
          <p className="mt-3 inline-flex items-center gap-2 text-[15px] text-steel" aria-hidden="true">
            <span className="intro-cue" />
            Faites défiler
          </p>
        </div>

        <div className="intro-device">
          <div className="intro-lid">
            <span className="intro-bezel" aria-hidden="true" />
            <div className="intro-screen">
              <div ref={pageRef} className="intro-page">
                {/* Decorative copy of the site nav, so the screen reads as the full page. */}
                <div className="intro-nav" aria-hidden="true" inert>
                  <Nav />
                </div>
                {children}
              </div>
            </div>
          </div>
          <div className="intro-base" aria-hidden="true">
            <span className="intro-notch" />
          </div>
        </div>
      </div>
    </div>
  );
}
