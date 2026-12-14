/**
 * Client motion plugin
 *  - Lenis smooth scroll + ScrollTrigger sync
 *  - v-reveal / v-reveal:stagger, v-split (word masks), v-count, v-magnetic directives
 *  - refreshes triggers after every page transition
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default defineNuxtPlugin((nuxt) => {
  gsap.registerPlugin(ScrollTrigger);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis: Lenis | null = null;
  if (!reduce) {
    lenis = new Lenis({ duration: 1.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis!.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  nuxt.hook("page:finish", () => { lenis?.scrollTo(0, { immediate: true }); setTimeout(() => ScrollTrigger.refresh(), 350); });

  const onView = (el: Element, from: gsap.TweenVars, to: gsap.TweenVars, targets: gsap.TweenTarget = el) => {
    if (reduce) return;
    gsap.fromTo(targets, from, { ...to, clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  };
  nuxt.vueApp.directive("reveal", { mounted: (el, b) => onView(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08 }, b.arg === "stagger" ? Array.from(el.children) : el) });
  nuxt.vueApp.directive("split", {
    mounted(el: HTMLElement) {
      if (reduce) return;
      el.setAttribute("aria-label", el.textContent!.trim());
      // keep <em> styling: split text nodes word by word, preserving inline elements
      const wrap = (node: Node): void => {
        Array.from(node.childNodes).forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent!.split(/(\s+)/).forEach((w) => {
              if (!w.trim()) return frag.append(w);
              const m = document.createElement("span"); m.className = "wm"; m.setAttribute("aria-hidden", "true");
              const i = document.createElement("span"); i.textContent = w; m.append(i); frag.append(m);
            });
            n.replaceWith(frag);
          } else wrap(n);
        });
      };
      wrap(el);
      gsap.fromTo(el.querySelectorAll(".wm > span"), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.04, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    },
  });
  nuxt.vueApp.directive("count", {
    mounted(el: HTMLElement) {
      const raw = el.textContent!.trim(); const m = raw.match(/[\d.]+/); if (!m || reduce) return;
      const end = parseFloat(m[0]), dec = (m[0].split(".")[1] || "").length, o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => (el.textContent = raw.replace(m[0], o.v.toFixed(dec))) });
    },
  });
  nuxt.vueApp.directive("magnetic", {
    mounted(el: HTMLElement) {
      if (reduce || !matchMedia("(pointer: fine)").matches) return;
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 }); });
      el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.4)" }));
    },
  });
});
