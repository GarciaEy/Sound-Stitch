import { useEffect } from "react";
import Window from "../components/Window";

// ---------- Page content ----------
// This page doesn't need the database: it's the same for everyone,
// so the text lives here in plain arrays and the JSX maps over them.

const CLUB = [
  {
    name: "Neveah",
    color: "#FF8FD9",
    image: "/images/members/neveah.svg",
    tag: "No.01 · iPod / MP3",
    title: "the curator",
    style: "McBling",
    facts: [
      "Self-appointed club president",
      "Keeps one earbud in during meetings",
      "Handles PR and hype for the club",
      "Multiple strictly organized playlists",
    ],
  },
  {
    name: "Saint",
    color: "#76DDE5",
    image: "/images/members/saint.svg",
    tag: "No.02 · CD archivist",
    title: "the purist",
    style: "Y2K futurism / chromecore",
    facts: [
      'Self-declared "archivist"',
      "Physical media only",
      "Complains the club needs better equipment",
    ],
  },
  {
    name: "Imani",
    color: "#D9F896",
    image: "/images/members/imani.svg",
    tag: "No.03 · Boombox",
    title: "the sharer",
    style: "Frutiger Metro",
    facts: [
      "Burns mixtapes for everyone she sees",
      "Insists music is meant to be shared",
      "The club's unofficial DJ",
      "Overly optimistic",
    ],
  },
];

const MAKERS = [
  {
    window: "maker · eyanla",
    variant: "", // plain pink window
    color: "#FFE3F1",
    photo: "/images/story/Image (2) 1 (1) (1).png", // add later, e.g. "/images/story/eyanla.jpg"
    role: "Designer + developer",
    name: "Eyanla Garcia",
    skills: [
      "Brand identity",
      "Packaging",
      "Web design + dev",
      "Character story",
    ],
    about:
      "Eyanla built Sound Stitch as a brand from the ground up: the logo, colour palette and brand guideline, the box packaging, social graphics, and this full e-commerce site, from wireframes and Figma mockups to the finished code.",
    goal: "grow across packaging, web, graphic and character design, and polish web development skills by building a store that simulates the complete shopping experience.",
  },
  {
    window: "maker · brielle",
    variant: "aqua",
    color: "#E6FAFB",
    photo: "/images/story/1760025948132.png",
    role: "3D artist",
    name: "Brielle Dickens",
    skills: [
      "Character illustration",
      "Character story",
      "3D modeling",
      "3D printing",
      "Hand painting",
    ],
    about:
      "Brielle hand-illustrated all of the character artwork, then brought the club to life in 3D: modeling and texturing each member with their clothing and props, printing every figure herself and hand-painting them.",
    goal: "get more practice modeling and simulating clothes across different characters, and make a portfolio piece to be proud of.",
  },
];

const STEPS = [
  {
    title: "Research",
    who: "Both",
    tint: "pink",
    photo: "/images/story/research.jpg",
    alt: "Everskies outfit tests for the three members",
    text: "Researching the 2000s aesthetic, toy trends and the blind box market, and building moodboards.",
    tools: [
      "Skullpanda",
      "Sonny Angel",
      "Hirono",
      "Peach Riot",
      "Everskies",
      "Bratz",
      "MyScene",
      "Sicknote",
    ],
  },
  {
    title: "Character story",
    who: "Both",
    tint: "lemon",
    photo: "/images/story/character-story.jpg",
    alt: "Picrew character style tests",
    text: "Writing the club together: who each member is, their 2000s style and the way they listen to music.",
    tools: ["Picrew", "Everskies", "Roblox (style exploring)"],
  },
  {
    title: "Character illustration",
    who: "Brielle",
    tint: "lime",
    photo: "/images/story/illustration.jpg",
    alt: "Official character art for Neveah, Saint and Imani",
    text: "Hand-illustrating all of the character artwork, from outfits and props to the official member art.",
    tools: ["crita", "zbrush"], // waiting on Brielle's tools: the line hides while this is empty
  },
  {
    title: "3D modeling, printing + painting",
    who: "Brielle",
    tint: "aqua",
    photo: "/images/story/printing.jpg",
    alt: "Printing a figure on the resin printer",
    text: "Modeling and texturing each member, sized using Funko Pop figures as a reference. Then printing every figure on her own resin printer and hand-painting each one.",
    tools: ["ZBrush", "Maya", "Substance", "resin printer"],
  },
  {
    title: "Brand + packaging",
    who: "Eyanla",
    tint: "pink",
    photo: "/images/story/brand.jpg",
    alt: "Logo sketches and the box design in progress",
    text: "Building the brand around four words: youthful, energetic, bright, Y2K nostalgia. Then the logo, palette, brand guideline and the box, tested with mockups.",
    tools: ["Figma", "Photoshop", "Adobe Express"],
  },
  {
    title: "The storefront",
    who: "Eyanla",
    tint: "lemon",
    photo: "/images/story/storefront.jpg",
    alt: "The Sound Stitch home page in Figma",
    text: "Wireframes, then a Figma layout, then this full e-commerce site with accounts, a bag and checkout.",
    tools: ["Figma", "Visual Studio Code"],
  },
];

const PALETTE = [
  { name: "Java", hex: "#28B5BC" },
  { name: "Pearl Aqua", hex: "#76DDE5" },
  { name: "Sulu", hex: "#D9F896" },
  { name: "Hot Pink", hex: "#FF63CF" },
  { name: "Violet Red", hex: "#EF2894" },
  { name: "Candlelight", hex: "#F6D808" },
];

// Swap "#" for the real links
const LINKS = [
  {
    label: "Portfolio",
    href: "https://eyanlagarcia-portfolio.onrender.com/",
    style: "pill",
  },
  {
    label: "Eyanla on LinkedIn",
    href: "https://www.linkedin.com/in/eyanla-garcia/",
    style: "pill pill-blue",
  },
  {
    label: "Brielle on LinkedIn",
    href: "https://www.linkedin.com/in/brielledickens/",
    style: "pill pill-green",
  },
  {
    label: "ArtStation",
    href: "https://bdad.artstation.com/",
    style: "pill pill-white",
  },
];

// ---------- The page ----------
export default function OurStoryPage() {
  // This page fades from pink to lime (from the wireframe),
  // using the same --page-end trick as the member pages.
  useEffect(() => {
    document.body.style.setProperty("--page-end", "#D9F896");
    return () => document.body.style.removeProperty("--page-end");
  }, []);

  return (
    <>
      <Window title="our story">
        <div className="panel story-hero">
          <div className="story-hero-text">
            <p className="tag">N499 Capstone Experience · 2026</p>
            <h1>How we made Sound Stitch</h1>
            <p>
              Sound Stitch is our capstone project: a 2000s-inspired blind box
              line with a set of three characters, built from the first concept
              all the way to this online store. We made the characters, the 3D
              figures, the packaging, the brand and its digital graphics, and
              this website.
            </p>
            <p className="byline">by Eyanla Garcia &amp; Brielle Dickens</p>
          </div>

          <div className="story-polaroids">
            {CLUB.map((m) => (
              <img
                key={m.name}
                className="story-polaroid"
                src={m.image}
                alt={`${m.name}'s polaroid`}
              />
            ))}
          </div>
        </div>
      </Window>

      <Window title="the club">
        <div className="panel">
          <p className="tag">The story</p>
          <h2>A rag-tag school music club</h2>
          <p className="club-intro">
            Three members share a devotion to music, but each one expresses it
            through a different 2000s style and a different way of listening:
            the curator, the purist and the sharer.
          </p>

          <div className="club-grid">
            {CLUB.map((m) => (
              <article
                key={m.name}
                className="folder"
                style={{ "--folder": m.color }}
              >
                <span className="folder-tab">{m.name}</span>
                <div className="folder-body">
                  <div className="club-card">
                    <div className="club-card-head">
                      <span className="avatar" style={{ background: m.color }}>
                        <img src={m.image} alt="" />
                      </span>
                      <div>
                        <p className="tag">{m.tag}</p>
                        <h3>{m.title}</h3>
                      </div>
                    </div>
                    <span className="chip">{m.style}</span>
                    <ul className="dot-list">
                      {m.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Window>

      <div className="maker-grid">
        {MAKERS.map((m) => (
          <Window key={m.name} title={m.window} variant={m.variant}>
            <div className="panel" style={{ "--folder": m.color }}>
              <div className="maker-head">
                {m.photo ? (
                  <img className="maker-photo" src={m.photo} alt={m.name} />
                ) : (
                  <div
                    className={`maker-photo product-placeholder tint-${m.variant === "aqua" ? "aqua" : "pink"}`}
                  >
                    <span>photo</span>
                  </div>
                )}
                <div>
                  <p className="tag">{m.role}</p>
                  <h2>{m.name}</h2>
                </div>
              </div>
              <ul className="chip-list">
                {m.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
              <p>{m.about}</p>
              <p className="goal">
                <strong>Goal:</strong> {m.goal}
              </p>
            </div>
          </Window>
        ))}
      </div>

      <Window title="concept → storefront · 6 steps">
        <div className="panel">
          <ol className="step-grid">
            {STEPS.map((step, i) => (
              <li key={step.title} className="step">
                <div className={`step-head tint-${step.tint}`}>
                  <span className="step-no">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <span className="step-who">{step.who}</span>
                </div>
                <div className="step-body">
                  {step.photo ? (
                    <img
                      className="product-img"
                      src={step.photo}
                      alt={step.alt}
                    />
                  ) : (
                    <div
                      className={`product-img product-placeholder tint-${step.tint}`}
                    >
                      <span>process photo</span>
                    </div>
                  )}
                  <p>{step.text}</p>
                  {step.tools.length > 0 && (
                    <p className="tools">
                      <strong>Tools + refs:</strong> {step.tools.join(" · ")}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Window>

      <div className="story-lower">
        <Window title="the sound stitch palette">
          <div className="panel">
            <ul className="swatches">
              {PALETTE.map((c) => (
                <li key={c.hex}>
                  <span className="swatch" style={{ background: c.hex }} />
                  <p>{c.name}</p>
                  <code>{c.hex}</code>
                </li>
              ))}
            </ul>
          </div>
        </Window>

        <Window title="see more of our work" variant="aqua">
          <div className="panel">
            <p>See the full process and say hi.</p>
            <div className="button-row">
              {LINKS.map((link) => (
                <a
                  key={link.label}
                  className={link.style}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </Window>
      </div>
    </>
  );
}
