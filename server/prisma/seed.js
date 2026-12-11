const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const products = [
  {
    name: "Back 2 School Blind Box",
    category: "blind box",
    priceCents: 1800,
    image: "/images/products/blind-box.webp",
    description: "One mystery club member in every box.",
    about:
      "Each figure is about 3 in. tall, 3D resin printed and hand-finished, with a matching stand. A collectible, not a toy. Not for kids under 14.",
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
    image: "/images/products/club-backpack.webp",
    description: "A roomy everyday pack with the Sound Stitch logo patch.",
    includes: [],
    stock: 20,
  },
  {
    name: "School Supplies Kit",
    category: "merch",
    priceCents: 1600,
    image: "/images/products/school-supplies-kit.webp",
    description: "A notebook, gel pens and a sticker sheet, all on theme.",
    includes: [],
    stock: 30,
  },
  {
    name: "Music Note Pin",
    category: "merch",
    priceCents: 900,
    image: "/images/products/music-note-pin.webp",
    description: "A cute pin for your bag, jacket or lanyard.",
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
    role: "Club president + PR",
    intro:
      "Self-appointed club president and the club's biggest hype girl. I keep one earbud in during every meeting, and every playlist I make is sorted, labeled and perfect.",
    likes: [
      "Organizing playlists",
      "Hyping up the club",
      "Her iPod",
      "Rhinestones + lip gloss",
    ],
    dislikes: ["Messy playlists", "Shuffle mode", "Dead batteries"],
    traits: [
      "The curator",
      "Self-appointed president",
      "Hype + PR",
      "Super organized",
    ],
    year: "Sophomore",
    listeningTo: "Crazy in Love by Beyoncé",
    signaturePiece: "Gold hoop earrings",
    major: "Marketing",
    signatureSound: "R&B pop",
    favArtists: "Destiny's Child, Beyoncé, Ciara",
    tracks: [
      {
        side: "A1",
        position: 1,
        title: "Crazy in Love",
        artist: "Beyoncé ft. Jay-Z",
        duration: "3:56",
        audioUrl: null,
      },
      {
        side: "A2",
        position: 2,
        title: "Bootylicious",
        artist: "Destiny's Child",
        duration: "3:27",
        audioUrl: null,
      },
      {
        side: "A3",
        position: 3,
        title: "Case of the Ex",
        artist: "Mýa",
        duration: "3:56",
        audioUrl: null,
      },
      {
        side: "B1",
        position: 4,
        title: "AM to PM",
        artist: "Christina Milian",
        duration: "3:51",
        audioUrl: null,
      },
      {
        side: "B2",
        position: 5,
        title: "Foolish",
        artist: "Ashanti",
        duration: "3:47",
        audioUrl: null,
      },
      {
        side: "B3",
        position: 6,
        title: "1, 2 Step",
        artist: "Ciara ft. Missy Elliott",
        duration: "3:22",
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
    role: "Club archivist",
    intro:
      "Self-declared archivist of the club. Physical media only: if it's not on a CD, does it even count? Also, this club seriously needs better equipment.",
    likes: [
      "CDs + liner notes",
      "Physical media",
      "Good speakers",
      "Chrome everything",
    ],
    dislikes: [
      "Scratched discs",
      "Low-quality MP3s",
      "The club's old equipment",
    ],
    year: "Junior",
    listeningTo: "Get Ur Freak On by Missy Elliott",
    signaturePiece: "Chrome visor shades",
    major: "Audio engineering",
    signatureSound: "Futuristic hip-hop + reggaeton",
    favArtists: "Missy Elliott, Daft Punk, Tego Calderón",
    traits: [
      "The purist",
      "Self-declared archivist",
      "Physical media only",
      "Picky about sound",
    ],
    tracks: [
      {
        side: "A1",
        position: 1,
        title: "Get Ur Freak On",
        artist: "Missy Elliott",
        duration: "3:31",
        audioUrl: null,
      },
      {
        side: "A2",
        position: 2,
        title: "One More Time",
        artist: "Daft Punk",
        duration: "5:20",
        audioUrl: null,
      },
      {
        side: "A3",
        position: 3,
        title: "Frontin'",
        artist: "Pharrell ft. Jay-Z",
        duration: "4:00",
        audioUrl: null,
      },
      {
        side: "B1",
        position: 4,
        title: "Milkshake",
        artist: "Kelis",
        duration: "3:03",
        audioUrl: null,
      },
      {
        side: "B2",
        position: 5,
        title: "Pa' Que Retozen",
        artist: "Tego Calderón",
        duration: "3:50",
        audioUrl: null,
      },
      {
        side: "B3",
        position: 6,
        title: "Gasolina",
        artist: "Daddy Yankee",
        duration: "3:12",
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
    role: "Unofficial club DJ",
    intro:
      "The club's unofficial DJ. Music is meant to be shared, so I burn a mixtape for everyone I meet, and I just know the next one will be your favorite.",
    year: "Freshman",
    listeningTo: "Hey Ya! by OutKast",
    signaturePiece: "Butterfly hair clips",
    major: "Communications",
    signatureSound: "Neo-soul + upbeat hip-hop",
    favArtists: "OutKast, Erykah Badu, India.Arie",
    likes: [
      "Burning mixtapes",
      "Sharing music",
      "Her boombox",
      "Making new friends",
    ],
    dislikes: ["Gatekeeping music", "Quiet rooms", "Bad vibes"],
    traits: [
      "The sharer",
      "Unofficial DJ",
      "Mixtape maker",
      "Overly optimistic",
    ],
    tracks: [
      {
        side: "A1",
        position: 1,
        title: "Hey Ya!",
        artist: "OutKast",
        duration: "3:55",
        audioUrl: null,
      },
      {
        side: "A2",
        position: 2,
        title: "Video",
        artist: "India.Arie",
        duration: "4:24",
        audioUrl: null,
      },
      {
        side: "A3",
        position: 3,
        title: "Bag Lady",
        artist: "Erykah Badu",
        duration: "5:48",
        audioUrl: null,
      },
      {
        side: "B1",
        position: 4,
        title: "Just Friends (Sunny)",
        artist: "Musiq Soulchild",
        duration: "4:05",
        audioUrl: null,
      },
      {
        side: "B2",
        position: 5,
        title: "Say Yes",
        artist: "Floetry",
        duration: "4:32",
        audioUrl: null,
      },
      {
        side: "B3",
        position: 6,
        title: "The Light",
        artist: "Common",
        duration: "4:52",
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
