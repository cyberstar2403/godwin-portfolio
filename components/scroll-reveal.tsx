"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;

    const pending = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        element.classList.replace("reveal-pending", "reveal-enter");
        pending.delete(element);
        observer.unobserve(element);
      }
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.08 });

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
      if (element.dataset.reveal !== "gallery" && element.getBoundingClientRect().top < innerHeight - 24) return;
      pending.add(element);
      element.classList.add("reveal-pending");
      observer.observe(element);
    });

    function showPending() {
      if (!preference.matches) return;
      observer.disconnect();
      for (const element of pending) element.classList.remove("reveal-pending");
      pending.clear();
    }

    preference.addEventListener("change", showPending);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", showPending);
      for (const element of pending) element.classList.remove("reveal-pending");
    };
  }, []);

  return null;
}
