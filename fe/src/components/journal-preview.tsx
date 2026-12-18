"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { articles as allArticles, type Article } from "@/lib/articles";
import { Arrow } from "./icons";
import "./journal.css";

type Props = {
  /** "home": latest three + link to all. "index": every article, page title. */
  variant?: "home" | "index";
};

/** Split into rows of three: one feature card beside two side cards. */
const toRows = (list: Article[]) =>
  Array.from({ length: Math.ceil(list.length / 3) }, (_, i) =>
    list.slice(i * 3, i * 3 + 3),
  );

export default function JournalPreview({ variant = "home" }: Props) {
  const root = useRef<HTMLElement>(null);
  const isIndex = variant === "index";
  const articles = isIndex ? allArticles : allArticles.slice(0, 3);
  const Heading = isIndex ? "h1" : "h2";
  const CardTitle = isIndex ? "h2" : "h3";
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add(
        {
          mobile: "(max-width: 760px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (match) => {
          if (!match.conditions?.motion) return;
          const mobile = Boolean(match.conditions.mobile);
          gsap.utils.toArray<HTMLElement>(".journal-card").forEach((card) => {
            if (mobile) {
              const image = card.querySelector(".journal-image");
              const copy = card.querySelector(".journal-copy");
              const entrance = gsap.timeline({
                scrollTrigger: {
                  trigger: card,
                  start: "top 93%",
                  end: "bottom top",
                  toggleActions: "restart reset restart reset",
                },
              });
              if (image)
                entrance.fromTo(
                  image,
                  { y: 24, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
                  0,
                );
              if (copy)
                entrance.fromTo(
                  copy,
                  { y: 18, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
                  0.16,
                );
              return;
            }
            const image = card.querySelector(".journal-image");
            const copy = card.querySelector(".journal-copy");
            if (!image || !copy) return;
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: card,
                  start: "top 91%",
                  end: "bottom top",
                  toggleActions: "restart reset restart reset",
                },
              })
              .fromTo(
                image,
                { clipPath: "inset(0 0 100% 0)" },
                {
                  clipPath: "inset(0 0 0% 0)",
                  duration: 1.1,
                  ease: "power3.inOut",
                },
              )
              .fromTo(
                copy,
                { y: 22, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.85,
                  ease: "power3.out",
                },
                0.3,
              );
          });
        },
      );
    }, element);
    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      id={isIndex ? undefined : "artikel"}
      className={`journal-section${isIndex ? " journal-index" : ""}`}
      aria-labelledby="journal-heading"
    >
      <div className="container journal-inner">
        <header className="journal-heading">
          <div>
            <span className="journal-kicker">ARTIKEL &amp; INSPIRASI</span>
            <Heading id="journal-heading">
              Catatan
              <br />
              <em>dari dapur.</em>
            </Heading>
          </div>
          <p>
            Tentang bahan yang dipilih,
            <br />
            sajian yang dirancang,
            <br />
            dan usaha yang terus tumbuh.
          </p>
        </header>
        {toRows(articles).map((row, rowIndex) => (
          <div className="journal-grid" key={row[0].slug}>
            {row.map((article, indexInRow) => {
              const index = rowIndex * 3 + indexInRow;
              return (
                <article
                  key={article.slug}
                  className={`journal-card ${indexInRow === 0 ? "journal-feature" : "journal-side"}`}
                >
                  <Link
                    className="journal-card-link"
                    href={`/artikel/${article.slug}`}
                  >
                    <div className="journal-image">
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        width={1200}
                        height={900}
                        sizes={
                          indexInRow === 0
                            ? "(max-width: 760px) 100vw, 48vw"
                            : "(max-width: 760px) 35vw, 22vw"
                        }
                      />
                      <span className="journal-number" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="journal-copy">
                      <div className="journal-meta">
                        <span>{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <CardTitle>{article.title}</CardTitle>
                      <p>{article.excerpt}</p>
                      <span className="journal-read">
                        Baca cerita{" "}
                        <span>
                          <Arrow diagonal />
                        </span>
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ))}
        {!isIndex && (
          <Link className="journal-all" href="/artikel">
            Lihat semua artikel
            <span>
              <Arrow diagonal />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
