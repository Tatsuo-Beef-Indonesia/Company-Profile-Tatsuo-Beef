"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow, Asterisk } from "./icons";
import MobileOptimizedImage from "./mobile-optimized-image";
import { company, whatsapp } from "@/lib/company";

const founderPrinciples = [
  {
    title: "Berkontribusi untuk negeri.",
    text: "Berkontribusi pada kemajuan ekonomi nasional, dengan cita-cita jangka panjang untuk turut memberi manfaat bagi dunia.",
  },
  {
    title: "Pelayanan prima untuk pelanggan.",
    text: "Menempatkan kebutuhan pelanggan di pusat pelayanan dan setiap hubungan kerja sama.",
  },
  {
    title: "Terus berkembang dan berbenah.",
    text: "Menjadikan perbaikan berkelanjutan sebagai kebiasaan, dari langkah kecil hingga kemajuan berikutnya.",
  },
];
const missions = [
  {
    title: "Distribusi bahan pangan berkualitas.",
    text: "Menghadirkan bahan pilihan untuk kebutuhan dapur dan usaha kuliner.",
  },
  {
    title: "Pelayanan dengan semangat PRIMA.",
    text: "Memegang komitmen, mendengarkan kebutuhan, dan terus meningkatkan pelayanan.",
  },
  {
    title: "Kemitraan yang adil dan berkelanjutan.",
    text: "Menjalankan bisnis secara fair untuk tumbuh bersama pelanggan, supplier, dan tim.",
  },
];
const kaizenSteps = [
  ["Dengarkan", "Pengalaman pelanggan & supplier."],
  ["Evaluasi", "Kenali ruang untuk berbenah."],
  ["Perbaiki", "Mulai dari langkah kecil."],
  ["Bertumbuh", "Bawa perbaikan ke langkah berikutnya."],
];
const principles = [
  [
    "P",
    "Peduli",
    "Memahami kebutuhan pelanggan dan memberi perhatian dalam setiap pelayanan.",
  ],
  [
    "R",
    "Respek",
    "Menghargai setiap orang dan hubungan kerja sama yang terjalin.",
  ],
  [
    "I",
    "Integritas",
    "Menjaga kejujuran, tanggung jawab, dan keselarasan antara ucapan dan tindakan.",
  ],
  [
    "M",
    "Mutu Terjamin",
    "Menjaga kualitas bahan pangan yang kami hadirkan untuk dapur Anda.",
  ],
  [
    "A",
    "Aman Bertransaksi",
    "Membangun kepercayaan melalui proses transaksi yang jelas dan terbuka.",
  ],
];
const peoplePrinciples = [
  [
    "SDM unggul",
    "Bakat terbaik di tempat yang sesuai, dengan penghargaan dan tindakan tegas yang adil bagi setiap individu.",
  ],
  [
    "Peningkatan nilai",
    "Mengembangkan individu yang berpengaruh dan bernilai, menjaga arus kas, serta memperkuat struktur bisnis.",
  ],
  ["Komitmen kerja", "Selalu PRIMA dalam setiap pelayanan dan kinerja tim."],
];
const partners = [
  ["Aerofood ACS — Garuda Indonesia Group", "aerofood-acs"],
  ["Waroeng Steak & Shake", "waroeng-steak"],
  ["JW Marriott — Marriott International", "jwmarriot"],
  ["Daima Hotel", "daimahotel"],
  ["BW Kemayoran Hotel & Convention", "bwhotel"],
  ["Artisan Kuliner Group", "artisankulinergroup"],
  ["Kanzler", "kanzler"],
  ["Mie Gacoan", "mie-gacoan"],
  ["Waroeng SS", "waroeng-ss"],
  ["Dkriuk Fried Chicken", "dkriuk"],
  ["Steak Moen-Moen", "steak-moen-moen"],
  ["Bale Bebakaran", "bale-bebakaran"],
];

function AboutDragon({ variant }: { variant: "kaizen" | "prima" }) {
  return (
    <span className={`about-dragon about-dragon-${variant}`} aria-hidden="true">
      <Image
        src="/images/about-dragon-gold-v1.webp"
        alt=""
        width={1086}
        height={1448}
        sizes="(max-width: 760px) 110vw, 70vw"
      />
    </span>
  );
}

export default function AboutExperience() {
  const root = useRef<HTMLElement>(null);
  const [activePrima, setActivePrima] = useState(0);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 760px)",
          desktop: "(min-width: 761px)",
        },
        (match) => {
          // Reading state also works when the user prefers reduced motion.
          gsap.utils
            .toArray<HTMLElement>(".tatsuo-about-principle")
            .forEach((row, index) => {
              ScrollTrigger.create({
                trigger: row,
                start: "top 58%",
                end: "bottom 58%",
                onEnter: () => setActivePrima(index),
                onEnterBack: () => setActivePrima(index),
              });
            });
          if (!match.conditions?.motion) return;
          const mobile = Boolean(match.conditions.mobile);
          const reveal = (
            targets: gsap.TweenTarget,
            trigger: Element,
            vars = {},
          ) =>
            gsap.fromTo(
              targets,
              { y: mobile ? 22 : 38, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: mobile ? 0.7 : 0.9,
                stagger: 0.09,
                ease: "power3.out",
                ...vars,
                scrollTrigger: {
                  trigger,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              },
            );

          const opening = gsap.timeline();
          opening
            .from(".about-manifesto-title b", {
              yPercent: 110,
              rotation: mobile ? 0 : 3,
              duration: 1.1,
              stagger: 0.14,
              ease: "power4.out",
            })
            .from(
              ".tatsuo-about-enter",
              {
                y: 18,
                opacity: 0,
                duration: 0.7,
                stagger: 0.1,
              },
              0.35,
            );

          // Animate the photograph inside each frame, keeping scroll transforms separate.
          const film = element.querySelector(".about-filmstrip")!;
          reveal(".about-filmstrip figure", film);
          gsap.fromTo(
            ".about-film-main img",
            { scale: 1.14 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: film,
                start: "top 95%",
                end: "center 40%",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            ".about-film-side:first-child img",
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: film,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            ".about-film-side:last-child img",
            { yPercent: 5 },
            {
              yPercent: -5,
              ease: "none",
              scrollTrigger: {
                trigger: film,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
          gsap.fromTo(
            ".about-film-seal",
            { rotation: -12, scale: 0.85 },
            {
              rotation: 3,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: film,
                start: "top 85%",
                end: "bottom 30%",
                scrub: true,
              },
            },
          );

          // A single staggered reading timeline replaces one trigger per word.
          gsap.fromTo(
            ".about-read-word",
            { opacity: 0.25 },
            {
              opacity: 1,
              stagger: 0.15,
              ease: "none",
              scrollTrigger: {
                trigger: "#about-vision-heading",
                start: "top 80%",
                end: "bottom 55%",
                scrub: true,
              },
            },
          );
          gsap.to(".tatsuo-about-vision > svg", {
            rotation: 150,
            ease: "none",
            scrollTrigger: {
              trigger: ".tatsuo-about-purpose",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          // General reveals exclude sections that have their own choreography.
          gsap.utils
            .toArray<HTMLElement>(".tatsuo-about-reveal")
            .forEach((item) => {
              if (
                item.matches(
                  ".tatsuo-about-story-copy, .tatsuo-about-vision, .tatsuo-about-mission, .tatsuo-about-principle, .tatsuo-about-halal-document, .tatsuo-about-partners, .tatsuo-about-outro-inner",
                )
              )
                return;
              reveal(item, item);
            });
          const story = element.querySelector(".tatsuo-about-story-copy")!;
          reveal(story.children, story);
          const vision = element.querySelector(".tatsuo-about-vision")!;
          reveal(vision.querySelectorAll(".tatsuo-about-label, p"), vision);
          gsap.utils
            .toArray<HTMLElement>(".tatsuo-about-mission")
            .forEach((row) => {
              reveal(row.children, row);
              gsap.fromTo(
                row,
                { "--about-rule": 0 },
                {
                  "--about-rule": 1,
                  duration: 0.9,
                  ease: "power3.inOut",
                  scrollTrigger: {
                    trigger: row,
                    start: "top 90%",
                    toggleActions: "play none none reverse",
                  },
                },
              );
            });
          const kaizen = element.querySelector(".tatsuo-about-kaizen")!;
          gsap.utils
            .toArray<HTMLElement>(".about-dragon")
            .forEach((ornament) => {
              gsap.fromTo(
                ornament.querySelector("img"),
                { y: mobile ? -20 : -45 },
                {
                  y: mobile ? 20 : 65,
                  ease: "none",
                  scrollTrigger: {
                    trigger: ornament.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                },
              );
            });
          reveal(
            kaizen.querySelectorAll(
              ".tatsuo-about-kaizen-signature > :not(.about-kaizen-kanji)",
            ),
            kaizen,
          );
          reveal(
            kaizen.querySelectorAll(".tatsuo-about-kaizen-story > *"),
            kaizen,
          );
          const workflow = element.querySelector(".about-kaizen-workflow")!;
          reveal(workflow.children, workflow, { stagger: 0.12 });
          const founders = element.querySelector(".about-founder-note")!;
          reveal(founders.querySelectorAll("article"), founders);
          gsap.utils
            .toArray<HTMLElement>(".about-kaizen-photo, .about-people-photo")
            .forEach((frame) => {
              gsap.fromTo(
                frame.querySelector("img"),
                { yPercent: -6, scale: 1.2 },
                {
                  yPercent: 6,
                  scale: 1.16,
                  ease: "none",
                  scrollTrigger: {
                    trigger: frame,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                },
              );
            });
          gsap.fromTo(
            ".about-kaizen-kanji",
            { y: 40, rotation: -5 },
            {
              y: -35,
              rotation: 3,
              ease: "none",
              scrollTrigger: {
                trigger: kaizen,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
          gsap.utils
            .toArray<HTMLElement>(".tatsuo-about-principle")
            .forEach((row) => {
              reveal(row.querySelector(".about-prima-value-copy"), row);
              gsap.fromTo(
                row.querySelector(".tatsuo-about-prima-letter"),
                { yPercent: 12 },
                {
                  yPercent: -12,
                  ease: "none",
                  scrollTrigger: {
                    trigger: row,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                  },
                },
              );
            });
          const people = element.querySelector(".tatsuo-about-people-grid")!;
          reveal(people.children, people);
          const documentCard = element.querySelector(
            ".tatsuo-about-halal-document",
          )!;
          gsap.fromTo(
            documentCard,
            { y: mobile ? 28 : 50, rotation: mobile ? -2 : -5, opacity: 0 },
            {
              y: 0,
              rotation: 0,
              opacity: 1,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: documentCard,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            },
          );
          const partnerGrid = element.querySelector(".tatsuo-about-partners")!;
          reveal(partnerGrid.children, partnerGrid, {
            stagger: mobile ? 0.08 : 0.12,
          });
          const outro = element.querySelector(".tatsuo-about-outro-inner")!;
          reveal(outro.children, outro, { stagger: 0.16 });
          gsap.fromTo(
            ".tatsuo-about-outro",
            { "--about-curtain": 0 },
            {
              "--about-curtain": 1,
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: ".tatsuo-about-outro",
                start: "top 92%",
                toggleActions: "play none none reverse",
              },
            },
          );
        },
      );
    }, element);
    return () => {
      media.revert();
      context.revert();
    };
  }, []);
  return (
    <main id="main" className="tatsuo-about" ref={root}>
      <section className="about-manifesto-hero" aria-labelledby="about-title">
        <div className="container">
          <div className="about-manifesto-meta tatsuo-about-enter">
            <span>PT. TATSUO BEEF INDONESIA</span>
            <span>BERMULA DI 2020 — BERTUMBUH BERSAMA.</span>
          </div>
          <h1 id="about-title" className="about-manifesto-title">
            <span>
              <b>Good meat.</b>
            </span>
            <span>
              <b>
                Great <em>people.</em>
              </b>
            </span>
          </h1>
          <div className="about-manifesto-intro tatsuo-about-enter">
            <span>
              TENTANG KAMI <Arrow />
            </span>
            <p>
              Bahan pilihan mempertemukan kita.
              <br />
              Kepercayaan membuat kita tumbuh bersama.
            </p>
            <a href="#cerita-kami" aria-label="Baca cerita Tatsuo">
              <Arrow />
            </a>
          </div>
        </div>
        <div className="about-filmstrip">
          <figure className="about-film-side">
            <Image
              src="/images/distribution/dock-restored-v1.webp"
              alt="Dokumentasi area distribusi Tatsuo"
              width={1600}
              height={736}
              sizes="(max-width: 760px) 25vw, 25vw"
            />
            <figcaption>01 / DARI TEMPAT KAMI</figcaption>
          </figure>
          <figure className="about-film-main">
            <MobileOptimizedImage
              src="/images/craft-butcher-hands-v1.webp"
              alt="Ilustrasi ketelitian dalam menyiapkan bahan pilihan"
              width={1672}
              height={941}
              priority
              sizes="(max-width: 760px) 52vw, 60vw"
            />
            <figcaption>02 / DENGAN PERHATIAN</figcaption>
            <span className="about-film-seal">
              <Asterisk />
              <span>
                GOOD THINGS
                <br />
                START HERE.
              </span>
            </span>
          </figure>
          <figure className="about-film-side">
            <Image
              src="/images/catalog/client-20261104/shortplate-beef.webp"
              alt="Irisan daging pilihan Tatsuo"
              width={1000}
              height={1000}
              sizes="25vw"
            />
            <figcaption>03 / UNTUK DAPUR ANDA</figcaption>
          </figure>
        </div>
      </section>

      <section
        id="cerita-kami"
        className="container tatsuo-about-story"
        aria-labelledby="about-story-heading"
      >
        <div className="tatsuo-about-story-aside tatsuo-about-reveal">
          <span className="tatsuo-about-label">01 / CERITA KAMI</span>
          <div className="tatsuo-about-identity">
            <Image
              src="/images/logo-vertical-original.png"
              alt="Tatsuo Beef"
              width={300}
              height={300}
              sizes="140px"
            />
            <span>
              PT. Tatsuo Beef Indonesia
              <br />
              Solo · Jakarta
            </span>
          </div>
          <div className="about-location-list">
            {Object.values(company.locations).map((location) => (
              <a
                key={location.city}
                href={location.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{location.city}</span>
                <small>{location.role}</small>
                <Arrow diagonal />
              </a>
            ))}
          </div>
        </div>
        <div className="tatsuo-about-story-copy tatsuo-about-reveal">
          <h2 id="about-story-heading">
            Lebih dekat dengan dapur.
            <br />
            <em>Lebih jauh dalam kemitraan.</em>
          </h2>
          <p>
            Bergerak dalam pengadaan bahan pangan sejak 2020 dan menjadi PT pada
            2025, Tatsuo Beef Indonesia hadir untuk membantu usaha kuliner
            memenuhi kebutuhan dapur. Kami menyediakan ayam, daging sapi impor,
            dan daging sapi lokal untuk beragam kebutuhan dapur.
          </p>
          <p>
            Dari pelanggan hingga supplier, setiap hubungan mengajarkan kami
            cara melayani lebih baik. Kami ingin tumbuh bersama Anda, membangun
            ekosistem usaha yang adil dan berkelanjutan.
          </p>
          <div className="tatsuo-about-selection">
            <span>Daging sapi impor &amp; lokal</span>
            <span>Daging ayam</span>
            <span>Bahan pangan pilihan</span>
          </div>
          <a
            className="tatsuo-about-halal-id"
            href="#halal"
            aria-label={`Lihat informasi sertifikat halal ${company.halal.certificateId}`}
          >
            <span>BERSERTIFIKAT HALAL</span>
            <strong>{company.halal.certificateId}</strong>
            <Arrow diagonal />
          </a>
        </div>
      </section>

      <section
        className="about-kaizen-chapter"
        aria-labelledby="about-kaizen-heading"
      >
        <div className="about-kaizen-photo">
          <MobileOptimizedImage
            src="/images/craft-butcher-hands-v1.webp"
            alt="Ilustrasi ketelitian dalam menyiapkan potongan daging"
            width={1672}
            height={941}
            sizes="100vw"
          />
          <div className="container about-kaizen-photo-caption">
            <span>THE TATSUO WAY</span>
            <span>PERBAIKAN KECIL. KEMAJUAN BERARTI.</span>
          </div>
        </div>
        <div className="container tatsuo-about-kaizen">
          <AboutDragon variant="kaizen" />
          <div className="tatsuo-about-kaizen-signature">
            <span className="tatsuo-about-label">02 / SEMANGAT KAIZEN</span>
            <span className="about-kaizen-kanji" lang="ja" aria-hidden="true">
              改善
            </span>
            <h2 id="about-kaizen-heading" lang="ja">
              持続的改善に向かって
            </h2>
            <p className="tatsuo-about-kaizen-romaji" lang="ja-Latn">
              Jizokuteki kaizen ni mukatte
            </p>
            <p className="tatsuo-about-kaizen-translation" lang="en">
              Towards Continuous Improvement
            </p>
            <p className="tatsuo-about-kaizen-meaning">
              Menuju perbaikan yang berkelanjutan.
            </p>
          </div>
          <div className="tatsuo-about-kaizen-story">
            <h3>
              Belajar.
              <br />
              Berbenah.
              <br />
              <em>Bertumbuh.</em>
            </h3>
            <p>
              Pengalaman bersama pelanggan dan supplier mengajarkan kami di mana
              harus berbenah. Dari perbaikan kecil yang terus dilakukan, Tatsuo
              tumbuh hingga hari ini.
            </p>
            <p>
              Untuk kepuasan pelanggan, nilai SDM yang terus meningkat, dan masa
              depan bisnis yang lebih baik.
            </p>
          </div>
          <ol
            className="about-kaizen-workflow"
            aria-label="Semangat perbaikan berkelanjutan"
          >
            {kaizenSteps.map(([title, text], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <h4>{title}</h4>
                <p>{text}</p>
                <Arrow diagonal />
              </li>
            ))}
          </ol>
          <div className="about-founder-note">
            <span className="tatsuo-about-label">FILOSOFI PENDIRI</span>
            <div>
              {founderPrinciples.map((item, index) => (
                <article key={item.title}>
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="tatsuo-about-purpose"
        aria-labelledby="about-vision-heading"
      >
        <div className="container">
          <div className="tatsuo-about-vision tatsuo-about-reveal">
            <span className="tatsuo-about-label">03 / VISI KAMI</span>
            <Asterisk />
            <span className="about-vision-caption">TUJUAN YANG KAMI TUJU</span>
            <h2
              id="about-vision-heading"
              aria-label="Menjadi perusahaan terdepan dalam distribusi bahan pangan berkualitas dan terbaik dalam pelayanan."
            >
              {"Menjadi perusahaan terdepan dalam distribusi bahan pangan berkualitas dan terbaik dalam pelayanan."
                .split(" ")
                .map((word, index) => (
                  <span
                    className="about-read-word"
                    aria-hidden="true"
                    key={index}
                  >
                    {word}{" "}
                  </span>
                ))}
            </h2>
            <p>
              Inilah arah yang kami tuju. Langkahnya dimulai dari cara kami
              bekerja setiap hari.
            </p>
          </div>
        </div>
      </section>
      <section
        className="about-mission-chapter"
        aria-labelledby="about-mission-heading"
      >
        <div className="container tatsuo-about-missions">
          <div className="tatsuo-about-reveal">
            <span className="tatsuo-about-label">04 / MISI KAMI</span>
            <h3 id="about-mission-heading">
              Langkah nyata.
              <br />
              <em>Setiap hari.</em>
            </h3>
            <p className="about-mission-intro">
              Cara kami membawa visi menjadi pelayanan dan kemitraan yang
              berarti.
            </p>
          </div>
          <div>
            {missions.map((item, index) => (
              <article
                className="tatsuo-about-mission tatsuo-about-reveal"
                key={item.title}
              >
                <span>0{index + 1}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <Arrow diagonal />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="tatsuo-about-principles"
        aria-labelledby="about-values-heading"
      >
        <AboutDragon variant="prima" />
        <div className="container about-prima-layout">
          <header className="about-prima-sticky">
            <span className="tatsuo-about-label">05 / NILAI PERUSAHAAN</span>
            <div className="tatsuo-about-prima-heading">
              <Image
                src="/images/prima-values-hd.webp"
                alt="Prima, nilai perusahaan Tatsuo Beef"
                width={2048}
                height={768}
                sizes="220px"
              />
              <h2 id="about-values-heading">
                Lima nilai.
                <br />
                Satu cara
                <br />
                <em>bekerja.</em>
              </h2>
            </div>
            <nav className="about-prima-nav" aria-label="Jelajahi nilai PRIMA">
              {principles.map(([letter, title], index) => (
                <a
                  key={letter}
                  href={`#nilai-${letter.toLowerCase()}`}
                  aria-label={`Nilai ${title}`}
                  aria-current={activePrima === index ? "location" : undefined}
                >
                  {letter}
                </a>
              ))}
            </nav>
            <span className="about-prima-progress" aria-hidden="true">
              <span
                style={{
                  transform: `scaleX(${(activePrima + 1) / principles.length})`,
                }}
              />
            </span>
          </header>
          <div className="tatsuo-about-principles-grid">
            {principles.map(([letter, title, text], index) => (
              <article
                id={`nilai-${letter.toLowerCase()}`}
                className={`tatsuo-about-principle${activePrima === index ? " is-active" : ""}`}
                key={title}
              >
                <span className="about-prima-count">0{index + 1} / 05</span>
                <span className="tatsuo-about-prima-letter" aria-hidden="true">
                  {letter}
                </span>
                <div className="about-prima-value-copy">
                  <h3>
                    {title}
                    <em>.</em>
                  </h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="container tatsuo-about-people"
        aria-labelledby="about-people-heading"
      >
        <figure className="about-people-photo">
          <MobileOptimizedImage
            src="/images/craft-chef-plating-v1.webp"
            alt="Ilustrasi ketelitian dan keterampilan dalam menyajikan makanan"
            width={1672}
            height={941}
            sizes="(max-width: 760px) 100vw, 42vw"
          />
          <figcaption>
            SELALU PRIMA. DALAM PELAYANAN &amp; KINERJA TIM.
          </figcaption>
        </figure>
        <div className="about-people-content">
          <div className="tatsuo-about-people-heading">
            <span className="tatsuo-about-label">
              06 / MASA DEPAN TATSUO &amp; TALENTA SDM
            </span>
            <h2 id="about-people-heading">
              Bisnis yang baik.
              <br />
              <em>Dimulai dari manusianya.</em>
            </h2>
          </div>
          <div className="tatsuo-about-people-grid">
            {peoplePrinciples.map(([title, text], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="halal"
        className="tatsuo-about-halal"
        aria-labelledby="about-halal-heading"
      >
        <div className="container tatsuo-about-halal-inner">
          <div className="tatsuo-about-halal-copy tatsuo-about-reveal">
            <span className="tatsuo-about-label">07 / KOMITMEN HALAL</span>
            <h2 id="about-halal-heading">
              Bukan sekadar pilihan.
              <br />
              <em>Soal ketenangan.</em>
            </h2>
            <p>
              Kepercayaan berawal dari informasi yang jelas. Berikut informasi
              sertifikasi halal produk Tatsuo Beef, dengan dokumen yang bisa
              Anda lihat langsung.
            </p>
            <div className="tatsuo-about-certificate-number">
              <span>NOMOR SERTIFIKAT HALAL</span>
              <strong>{company.halal.certificateId}</strong>
            </div>
            <a
              className="tatsuo-about-link"
              href={whatsapp(
                "Halo Tatsuo Beef, saya ingin meminta informasi dan dokumen sertifikasi halal untuk kebutuhan pengadaan usaha saya.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tanyakan dokumen halal <Arrow diagonal />
            </a>
          </div>
          <figure className="tatsuo-about-halal-document tatsuo-about-reveal">
            <div className="tatsuo-about-document-header">
              <span>INFORMASI SERTIFIKASI HALAL</span>
              <span>TATSUO BEEF</span>
            </div>
            <Image
              src={company.halal.certificateImage}
              alt={`Sertifikat halal PT. Tatsuo Beef Indonesia nomor ${company.halal.certificateId}`}
              width={1191}
              height={1684}
              unoptimized
            />
            <figcaption>
              PT. Tatsuo Beef Indonesia
              <br />
              {company.halal.certificateId}
            </figcaption>
            <a
              href={company.halal.certificateImage}
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat sertifikat halal <Arrow diagonal />
            </a>
          </figure>
        </div>
      </section>

      <section
        className="container tatsuo-about-company"
        aria-labelledby="about-partners-heading"
      >
        <div className="tatsuo-about-company-heading tatsuo-about-reveal">
          <span className="tatsuo-about-label">BERTUMBUH BERSAMA</span>
          <h2 id="about-partners-heading">
            Dalam lingkaran
            <br />
            <em>kemitraan yang baik.</em>
          </h2>
        </div>
        <div className="tatsuo-about-partners tatsuo-about-reveal">
          {partners.map(([name, slug]) => (
            <div key={slug} data-partner={slug}>
              <Image
                src={`/images/partners/${slug}.webp`}
                alt={name}
                width={500}
                height={500}
                sizes="(max-width: 600px) 38vw, 15vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="tatsuo-about-outro">
        <div className="container tatsuo-about-outro-inner tatsuo-about-reveal">
          <span className="tatsuo-about-label">
            CERITA BERIKUTNYA, KITA TULIS BERSAMA.
          </span>
          <h2>
            Good meat.
            <br />
            <em>Great partnership.</em>
          </h2>
          <div>
            <a
              className="tatsuo-about-button"
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Mulai percakapan <Arrow diagonal />
            </a>
            <Link className="tatsuo-about-link" href="/produk">
              Kenali pilihan produk <Arrow diagonal />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
