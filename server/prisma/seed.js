const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const products = [
  {
    name: "Back 2 School Blind Box",
    category: "blind box",
    priceCents: 1800,
    image: "",
    description: "One mystery club member in every box.",
    about:
      "Each figure is about 3 in. tall, 3D printed and hand-finished, with a matching stand. A collectible, not a toy. Not for kids under 14.",
    includes: [
      "1 mystery club member figure",
      "1 member card",
      "1 figure stand",
    ],
    stock: 50,
  },
  {
    name: "Club Backpack",
    category: "merch",
    priceCents: 4200,
    image: "",
    description: "A roomy everyday pack with the Sound Stitch logo patch.",
    includes: [],
    stock: 20,
  },
  {
    name: "School Supplies Kit",
    category: "merch",
    priceCents: 1600,
    image: "",
    description: "A notebook, gel pens and a sticker sheet, all on theme.",
    includes: [],
    stock: 30,
  },
  {
    name: "Music Note Pin",
    category: "merch",
    priceCents: 900,
    image: "",
    description: "A glossy enamel pin for your bag, jacket or lanyard.",
    includes: [],
    stock: 40,
  },
];

const members = [
  {
    number: 1,
    slug: "neveah",
    name: "Neveah",
    greeting: "Hello, I'm",
    image: "/images/members/neveah.svg",
    folderColor: "#FF8FD9",
    accentColor: "#FF63CF",
    intro:
      "Lead vocals and the reason every rehearsal turns into a full performance. If there's a mirror, a mic or a spotlight, I'm already there.",
    year: "Sophomore",
    role: "Lead vocals",
    listeningTo: "Pink Static by Velvet Arcade",
    signaturePiece: "Gold hoop earrings",
    major: "Music Performance",
    signatureSound: "R&B pop",
    favArtists: "Velvet Arcade, Honey Circuit",
    likes: [
      "Glitter lip gloss",
      "Late-night karaoke",
      "Sold-out shows",
      "Butterfly clips",
      "Strawberry boba",
    ],
    dislikes: [
      "Off-key harmonies",
      "Group projects",
      "8 a.m. classes",
      "Dead mic batteries",
    ],
    traits: ["Dramatic", "Loyal", "Main character"],
    tracks: [
      {
        side: "A1",
        position: 1,
        title: "Pink Static",
        artist: "Velvet Arcade",
        duration: "3:12",
        audioUrl: null,
      },
      {
        side: "A2",
        position: 2,
        title: "Lip Gloss Love",
        artist: "Honey Circuit",
        duration: "2:58",
        audioUrl: null,
      },
      {
        side: "A3",
        position: 3,
        title: "Spotlight Season",
        artist: "Velvet Arcade",
        duration: "3:34",
        audioUrl: null,
      },
      {
        side: "B1",
        position: 4,
        title: "Hoops & Heartbreak",
        artist: "Lux Avenue",
        duration: "3:05",
        audioUrl: null,
      },
      {
        side: "B2",
        position: 5,
        title: "Encore (Again)",
        artist: "Honey Circuit",
        duration: "2:47",
        audioUrl: null,
      },
      {
        side: "B3",
        position: 6,
        title: "Mirror Talk",
        artist: "Lux Avenue",
        duration: "3:21",
        audioUrl: null,
      },
    ],
  },
  {
    number: 2,
    slug: "saint",
    name: "Saint",
    greeting: "Hey, I'm",
    image: "/images/members/saint.svg",
    folderColor: "#76DDE5",
    accentColor: "#28B5BC",
    intro:
      "Producer, beatmaker and the club's resident tech guy. Give me a laptop and a pair of headphones and I'll build you a whole song from a door slam.",
    year: "Junior",
    role: "Producer",
    listeningTo: "Chrome Hearts Online by Static Pilot",
    signaturePiece: "Chrome shield goggles",
    major: "Audio Engineering",
    signatureSound: "Electronic",
    favArtists: "Static Pilot, Neon Relay",
    likes: [
      "Synths",
      "Sampling weird sounds",
      "All-nighters in the studio",
      "Retro tech",
      "Energy drinks",
    ],
    dislikes: ["Laggy software", "Low battery", "Small talk", "Bad speakers"],
    traits: ["Focused", "Inventive", "Night owl"],
    tracks: [
      {
        side: "A1",
        position: 1,
        title: "Chrome Hearts Online",
        artist: "Static Pilot",
        duration: "3:40",
        audioUrl: null,
      },
      {
        side: "A2",
        position: 2,
        title: "Loading Screen",
        artist: "Neon Relay",
        duration: "2:55",
        audioUrl: null,
      },
      {
        side: "A3",
        position: 3,
        title: "Goggles On",
        artist: "Static Pilot",
        duration: "3:18",
        audioUrl: null,
      },
      {
        side: "B1",
        position: 4,
        title: "Signal Lost",
        artist: "Byte Bloom",
        duration: "4:02",
        audioUrl: null,
      },
      {
        side: "B2",
        position: 5,
        title: "Night Bus Bass",
        artist: "Neon Relay",
        duration: "3:27",
        audioUrl: null,
      },
      {
        side: "B3",
        position: 6,
        title: "Save File",
        artist: "Byte Bloom",
        duration: "2:49",
        audioUrl: null,
      },
    ],
  },
  {
    number: 3,
    slug: "imani",
    name: "Imani",
    greeting: "Hihii, I'm",
    image: "/images/members/imani.svg",
    folderColor: "#D9F896",
    accentColor: "#F6D808",
    intro:
      "Bass player and the club's DJ. I'm the calm one until the beat drops, then I'm the loudest person in the room.",
    year: "Freshman",
    role: "Bass + DJ",
    listeningTo: "Sunday Groove by Marigold Room",
    signaturePiece: "Platform sneakers",
    major: "Graphic Design",
    signatureSound: "Neo-soul",
    favArtists: "Marigold Room, Lemon Static",
    likes: [
      "Crate digging",
      "Thrift stores",
      "Funky basslines",
      "Sunflowers",
      "Mango smoothies",
    ],
    dislikes: [
      "Skipping songs",
      "Rainy commutes",
      "Untied laces",
      "Loud chewing",
    ],
    traits: ["Chill", "Creative", "Secretly hype"],
    tracks: [
      {
        side: "A1",
        position: 1,
        title: "Sunday Groove",
        artist: "Marigold Room",
        duration: "3:22",
        audioUrl: null,
      },
      {
        side: "A2",
        position: 2,
        title: "Lemon Drop",
        artist: "Lemon Static",
        duration: "2:51",
        audioUrl: null,
      },
      {
        side: "A3",
        position: 3,
        title: "Bassline Bloom",
        artist: "Marigold Room",
        duration: "3:45",
        audioUrl: null,
      },
      {
        side: "B1",
        position: 4,
        title: "Platform Step",
        artist: "Soft Tempo",
        duration: "3:09",
        audioUrl: null,
      },
      {
        side: "B2",
        position: 5,
        title: "Crate Diggin'",
        artist: "Lemon Static",
        duration: "2:38",
        audioUrl: null,
      },
      {
        side: "B3",
        position: 6,
        title: "Golden Hour",
        artist: "Soft Tempo",
        duration: "3:56",
        audioUrl: null,
      },
    ],
  },
];

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.track.deleteMany();
  await prisma.member.deleteMany();
  await prisma.product.deleteMany();

  await prisma.product.createMany({ data: products });
  console.log(`Seeded ${products.length} products.`);

  for (const { tracks, ...member } of members) {
    await prisma.member.create({
      data: {
        ...member,
        tracks: { create: tracks },
      },
    });
  }
  console.log(`Seeded ${members.length} members with their playlists.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
