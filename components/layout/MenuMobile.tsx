"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Lien = { href: string; libelle: string };

/** Sous 1100 px : un bouton ouvre le menu dans un panneau plein écran. */
export function MenuMobile({ liens }: { liens: readonly Lien[] }) {
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const fermer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ouvert) return;
    const auClavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOuvert(false);
        bouton.current?.focus();
      }
    };
    document.addEventListener("keydown", auClavier);
    document.body.style.overflow = "hidden";
    fermer.current?.focus();
    return () => {
      document.removeEventListener("keydown", auClavier);
      document.body.style.overflow = "";
    };
  }, [ouvert]);

  return (
    <div className="menu:hidden">
      <button
        ref={bouton}
        type="button"
        aria-expanded={ouvert}
        aria-label="Ouvrir le menu"
        onClick={() => setOuvert(true)}
        className="flex size-11 items-center justify-center rounded-full border border-or-clair/30 bg-transparent text-clair"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {/* Rendu à la racine de la page : placé dans l'en-tête, dont le fond est flouté, le panneau
          ne couvrirait que la pilule du menu au lieu de tout l'écran. */}
      {ouvert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-fond px-6 pb-10 pt-[26px] text-clair"
          >
            <div className="flex justify-end pr-3 pt-2.5">
              <button
                ref={fermer}
                type="button"
                aria-label="Fermer le menu"
                onClick={() => {
                  setOuvert(false);
                  bouton.current?.focus();
                }}
                className="flex size-11 items-center justify-center rounded-full border border-or-clair/30 bg-transparent text-clair"
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <nav
              aria-label="Navigation principale"
              className="mt-6 flex flex-col"
            >
              {liens.map((lien) => (
                <a
                  key={lien.href}
                  href={lien.href}
                  onClick={() => setOuvert(false)}
                  className="border-t border-filet py-5 font-serif text-[34px] leading-none last:border-b"
                >
                  {lien.libelle}
                </a>
              ))}
            </nav>
          </div>,
          document.body,
        )}
    </div>
  );
}
