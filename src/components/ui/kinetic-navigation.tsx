"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
}

interface NavLink {
  label: string;
  href: string;
}

interface KineticNavigationProps {
  links: NavLink[];
  onNavigate?: () => void;
}

export function KineticNavigation({
  links,
  onNavigate,
}: KineticNavigationProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Block body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // GSAP setup (hover effects only - runs once after mount)
  useEffect(() => {
    if (!overlayRef.current) return;

    try {
      if (!gsap.parseEase("main")) {
        CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
        gsap.defaults({ ease: "main", duration: 0.7 });
      }
    } catch {
      gsap.defaults({ ease: "power2.out", duration: 0.7 });
    }

    const el = overlayRef.current;

    const ctx = gsap.context(() => {
      const menuItems = el.querySelectorAll(".menu-list-item[data-shape]");
      const shapesContainer = el.querySelector(".ambient-background-shapes");

      menuItems.forEach((item) => {
        const shapeIndex = item.getAttribute("data-shape");
        const shape = shapesContainer
          ? shapesContainer.querySelector(`.bg-shape-${shapeIndex}`)
          : null;

        if (!shape) return;

        const shapeEls = shape.querySelectorAll(".shape-element");

        const onEnter = () => {
          if (shapesContainer) {
            shapesContainer
              .querySelectorAll(".bg-shape")
              .forEach((s) => s.classList.remove("active"));
          }
          shape.classList.add("active");
          gsap.fromTo(
            shapeEls,
            { scale: 0.5, opacity: 0, rotation: -10 },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "back.out(1.7)",
              overwrite: "auto",
            }
          );
        };

        const onLeave = () => {
          gsap.to(shapeEls, {
            scale: 0.8,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
            onComplete: () => shape.classList.remove("active"),
            overwrite: "auto",
          });
        };

        item.addEventListener("mouseenter", onEnter);
        item.addEventListener("mouseleave", onLeave);

        (item as any)._cleanup = () => {
          item.removeEventListener("mouseenter", onEnter);
          item.removeEventListener("mouseleave", onLeave);
        };
      });
    }, el);

    return () => {
      ctx.revert();
      const items = el.querySelectorAll(".menu-list-item[data-shape]");
      items.forEach((item: any) => item._cleanup && item._cleanup());
    };
  }, [mounted]);

  // Open / close animation
  useEffect(() => {
    if (!overlayRef.current) return;
    if (isAnimatingRef.current) return;

    const el = overlayRef.current;
    const navWrap = el.querySelector<HTMLElement>(".nav-overlay-wrapper");
    const menu = el.querySelector<HTMLElement>(".menu-content");
    const overlay = el.querySelector<HTMLElement>(".overlay");
    const bgPanels = el.querySelectorAll<HTMLElement>(".backdrop-layer");
    const menuLinks = el.querySelectorAll<HTMLElement>(".kinetic-nav-link");
    const fadeTargets = el.querySelectorAll<HTMLElement>("[data-menu-fade]");

    if (!navWrap || !menu || !overlay) return;

    // Kill any running timeline
    if (tlRef.current) {
      tlRef.current.kill();
    }

    const tl = gsap.timeline({
      onStart: () => { isAnimatingRef.current = true; },
      onComplete: () => { isAnimatingRef.current = false; },
    });
    tlRef.current = tl;

    if (isMenuOpen) {
      // Reset elements to starting position before animating in
      gsap.set(navWrap, { display: "block" });
      gsap.set(menu, { xPercent: 0 });
      gsap.set(overlay, { autoAlpha: 0 });
      gsap.set(bgPanels, { xPercent: 101 });
      gsap.set(menuLinks, { yPercent: 140, rotate: 10 });

      tl.to(overlay, { autoAlpha: 1, duration: 0.5 })
        .to(
          bgPanels,
          { xPercent: 0, stagger: 0.12, duration: 0.575 },
          "<"
        )
        .to(
          menuLinks,
          { yPercent: 0, rotate: 0, stagger: 0.05, duration: 0.6 },
          "<+=0.35"
        );

      if (fadeTargets.length) {
        gsap.set(fadeTargets, { autoAlpha: 0, yPercent: 50 });
        tl.to(
          fadeTargets,
          { autoAlpha: 1, yPercent: 0, stagger: 0.04 },
          "<+=0.2"
        );
      }
    } else {
      tl.to(overlay, { autoAlpha: 0, duration: 0.4 })
        .to(menu, { xPercent: 120, duration: 0.5 }, "<")
        .call(() => {
          gsap.set(navWrap, { display: "none" });
        });
    }
  }, [isMenuOpen]);

  // Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isMenuOpen]);

  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  const handleLinkClick = useCallback(() => {
    closeMenu();
    onNavigate?.();
  }, [closeMenu, onNavigate]);

  // MARSE brand colors for SVG shapes
  const orange = "rgba(242,107,43,";
  const amber = "rgba(245,158,11,";
  const darkOrange = "rgba(212,87,26,";

  const menuOverlay = (
    <div ref={overlayRef}>
      <section className="fullscreen-menu-container">
        <div data-nav="closed" className="nav-overlay-wrapper">
          <div className="overlay" onClick={closeMenu}></div>
          <nav className="menu-content">
            <div className="menu-bg">
              <div className="backdrop-layer first"></div>
              <div className="backdrop-layer second"></div>
              <div className="backdrop-layer"></div>

              <div className="ambient-background-shapes">
                <svg className="bg-shape bg-shape-1" viewBox="0 0 400 400" fill="none">
                  <circle className="shape-element" cx="80" cy="120" r="40" fill={`${orange}0.15)`} />
                  <circle className="shape-element" cx="300" cy="80" r="60" fill={`${amber}0.12)`} />
                  <circle className="shape-element" cx="200" cy="300" r="80" fill={`${darkOrange}0.1)`} />
                  <circle className="shape-element" cx="350" cy="280" r="30" fill={`${orange}0.15)`} />
                </svg>

                <svg className="bg-shape bg-shape-2" viewBox="0 0 400 400" fill="none">
                  <path className="shape-element" d="M0 200 Q100 100, 200 200 T 400 200" stroke={`${orange}0.2)`} strokeWidth="60" fill="none" />
                  <path className="shape-element" d="M0 280 Q100 180, 200 280 T 400 280" stroke={`${amber}0.15)`} strokeWidth="40" fill="none" />
                </svg>

                <svg className="bg-shape bg-shape-3" viewBox="0 0 400 400" fill="none">
                  <circle className="shape-element" cx="50" cy="50" r="8" fill={`${orange}0.3)`} />
                  <circle className="shape-element" cx="150" cy="50" r="8" fill={`${amber}0.3)`} />
                  <circle className="shape-element" cx="250" cy="50" r="8" fill={`${darkOrange}0.3)`} />
                  <circle className="shape-element" cx="350" cy="50" r="8" fill={`${orange}0.3)`} />
                  <circle className="shape-element" cx="100" cy="150" r="12" fill={`${amber}0.25)`} />
                  <circle className="shape-element" cx="200" cy="150" r="12" fill={`${darkOrange}0.25)`} />
                  <circle className="shape-element" cx="300" cy="150" r="12" fill={`${orange}0.25)`} />
                  <circle className="shape-element" cx="50" cy="250" r="10" fill={`${darkOrange}0.3)`} />
                  <circle className="shape-element" cx="150" cy="250" r="10" fill={`${orange}0.3)`} />
                  <circle className="shape-element" cx="250" cy="250" r="10" fill={`${amber}0.3)`} />
                  <circle className="shape-element" cx="350" cy="250" r="10" fill={`${darkOrange}0.3)`} />
                  <circle className="shape-element" cx="100" cy="350" r="6" fill={`${orange}0.3)`} />
                  <circle className="shape-element" cx="200" cy="350" r="6" fill={`${amber}0.3)`} />
                  <circle className="shape-element" cx="300" cy="350" r="6" fill={`${darkOrange}0.3)`} />
                </svg>

                <svg className="bg-shape bg-shape-4" viewBox="0 0 400 400" fill="none">
                  <path className="shape-element" d="M100 100 Q150 50, 200 100 Q250 150, 200 200 Q150 250, 100 200 Q50 150, 100 100" fill={`${orange}0.12)`} />
                  <path className="shape-element" d="M250 200 Q300 150, 350 200 Q400 250, 350 300 Q300 350, 250 300 Q200 250, 250 200" fill={`${darkOrange}0.1)`} />
                </svg>

                <svg className="bg-shape bg-shape-5" viewBox="0 0 400 400" fill="none">
                  <line className="shape-element" x1="0" y1="100" x2="300" y2="400" stroke={`${orange}0.15)`} strokeWidth="30" />
                  <line className="shape-element" x1="100" y1="0" x2="400" y2="300" stroke={`${amber}0.12)`} strokeWidth="25" />
                  <line className="shape-element" x1="200" y1="0" x2="400" y2="200" stroke={`${darkOrange}0.1)`} strokeWidth="20" />
                </svg>
              </div>
            </div>

            <div className="menu-content-wrapper">
              <button
                className="absolute top-5 right-5 z-10 inline-flex items-center justify-center rounded-md p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                onClick={closeMenu}
                aria-label="Cerrar menú"
              >
                <X className="w-6 h-6" />
              </button>
              <ul className="menu-list">
                {links.map((link, index) => (
                  <li
                    key={link.href}
                    className="menu-list-item"
                    data-shape={String((index % 5) + 1)}
                  >
                    <a
                      href={link.href}
                      className="kinetic-nav-link w-inline-block"
                      onClick={handleLinkClick}
                    >
                      <p className="kinetic-nav-link-text">{link.label}</p>
                      <div className="nav-link-hover-bg"></div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </section>
    </div>
  );

  return (
    <>
      {/* Hamburger / X toggle button — stays in the navbar */}
      <button
        className="relative z-[1001] inline-flex items-center justify-center rounded-md p-2 hover:bg-white/10 transition-colors"
        onClick={toggleMenu}
        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
      >
        {isMenuOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Menu className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Overlay rendered via portal directly in body — escapes navbar stacking context */}
      {mounted && createPortal(menuOverlay, document.body)}
    </>
  );
}
