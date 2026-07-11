import { Video, Comment, Channel } from "@/types";

export const categories: string[] = [
  "All",
  "Music",
  "Gaming",
  "News",
  "Live",
  "React",
  "Next.js",
  "Cooking",
  "Travel",
  "Podcasts",
  "Design",
  "Sports",
  "Comedy",
  "Science",
  "Fitness",
  "Photography",
];

const channelNames = [
  "Northwind Studio",
  "Bytecode Labs",
  "Wanderlust Weekly",
  "The Kitchen Bench",
  "Pixel & Pen",
  "Analog Future",
  "Deep Focus",
  "Terra Trails",
  "Quiet Riot Gaming",
  "Field Notes",
  "Sunday Cinema",
  "Loop Theory",
];

function makeChannel(i: number): Channel {
  const name = channelNames[i % channelNames.length];
  return {
    id: `channel-${i}`,
    name,
    avatar: `https://i.pravatar.cc/150?u=channel-${i}`,
    subscribers: `${(0.5 + ((i * 37) % 90) / 10).toFixed(1)}${
      i % 3 === 0 ? "M" : "K"
    } subscribers`,
    verified: i % 3 === 0,
  };
}

const titles = [
  "Building a full-stack app in a weekend",
  "This changed how I think about design systems",
  "24 hours in the world's quietest town",
  "The perfect weeknight pasta, no recipe needed",
  "Why every developer should learn typography",
  "I tried the $1 vs $1000 camera challenge",
  "Ambient study session — 3 hours of deep focus",
  "How mountain towns survive the off season",
  "Speedrunning explained for total beginners",
  "Field recording the sounds of a rainforest",
  "A love letter to practical effects in film",
  "The algorithm that quietly runs your life",
  "Renovating a van with a $2,000 budget",
  "What nobody tells you about freelancing",
  "Testing every keyboard switch so you don't have to",
  "The science of why bread rises",
  "A city built entirely underground",
  "Grid systems: the invisible backbone of design",
  "I let strangers plan my entire trip",
  "Chess openings that actually work at any level",
  "Home studio setup for under $500",
  "Why this bridge has stood for 600 years",
  "Slow mornings, fast deadlines: a creator's routine",
  "The most underrated national park in the country",
];

function durationFor(i: number) {
  const mins = (i * 7) % 42;
  const secs = (i * 13) % 60;
  if (mins === 0 && secs < 90) return `${(i % 9) + 1}:${(secs % 60)
    .toString()
    .padStart(2, "0")}`;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export const videos: Video[] = titles.map((title, i) => ({
  id: `v${i + 1}`,
  title,
  thumbnail: `https://picsum.photos/seed/ytclone-${i + 1}/640/360`,
  duration: durationFor(i + 1),
  views: `${(12 + i * 17) % 900}K views`,
  timeAgo: `${(i % 11) + 1} ${i % 2 === 0 ? "days" : "weeks"} ago`,
  channel: makeChannel(i),
  category: categories[(i % (categories.length - 1)) + 1],
  description:
    "A closer look at the ideas, tools, and process behind this one — thanks for watching, and let me know your thoughts down in the comments below. Don't forget to subscribe for more videos like this every week.",
  likes: `${(1 + i * 3) % 60}K`,
}));

export function getVideoById(id: string): Video | undefined {
  return videos.find((v) => v.id === id);
}

export function getRelatedVideos(id: string): Video[] {
  return videos.filter((v) => v.id !== id).slice(0, 12);
}

const commentAuthors = [
  "Jordan Reyes",
  "Priya Nair",
  "Marcus Webb",
  "Elena Frost",
  "Tomás Rivera",
  "Aki Tanaka",
  "Sam O'Leary",
  "Nina Kowalski",
];

export function getComments(id: string): Comment[] {
  const seed = parseInt(id.replace("v", ""), 10) || 1;
  const texts = [
    "This is genuinely one of the clearest explanations I've seen on this topic.",
    "Been waiting for a video like this, saving it for later!",
    "The editing on this one is next level. What do you use?",
    "Respectfully disagree with the third point but loved the rest.",
    "Watched this three times already, so much good detail packed in.",
    "Underrated channel, the algorithm needs to push this harder.",
    "Can you do a follow-up on the tools you mentioned at 4:20?",
    "This is exactly what I needed to see today, thank you.",
  ];
  return texts.map((text, i) => ({
    id: `${id}-c${i}`,
    author: commentAuthors[(seed + i) % commentAuthors.length],
    avatar: `https://i.pravatar.cc/150?u=${id}-comment-${i}`,
    text,
    likes: ((seed + i) * 13) % 400,
    timeAgo: `${((seed + i) % 9) + 1} days ago`,
    replies: i % 3 === 0 ? ((seed + i) % 5) + 1 : 0,
  }));
}
