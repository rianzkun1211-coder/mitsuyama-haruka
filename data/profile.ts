export interface ArtworkItem {
  title?: string;
  credit?: string;
  href?: string;
  aspectRatio?: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  handle: string;
  role: string;
  availability: string;
  email: string;
  greeting: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineWords: string[];
  headlineSuffix: string;
  intro: string;
  aboutBannerLabel: string;
  aboutBannerAspect: string;
  aboutStory: string;
  artworks: ArtworkItem[];
  commissions: ArtworkItem[];
  commissionInfoUrl: string;
  commissionDescription: string;
  commissionContactKinds: ("x" | "discord" | "instagram" | "mail")[];
  supportLinks: {
    label: string;
    href: string;
  }[];
  socials: {
    label: string;
    href: string;
    kind: "youtube" | "x" | "discord" | "instagram" | "mail";
  }[];
}

/**
 * Single source of truth for the VTuber introduction landing page.
 * Replace these placeholders with your character info, artwork, and links.
 */
export const profile: ProfileData = {
  name: "Mitsuyama Haruka",
  initials: "MH",
  handle: "@mitsuyamaharuka",
  role: "Indie VTuber",
  availability: "Live streams · Gaming · Freetalk",
  email: "",
  greeting: "Hello, I'm Mitsuyama Haruka",
  headlinePrefix: "Welcome to my",
  headlineHighlight: "cozy, pastel",
  headlineWords: ["quiet", "warm", "dreamy", "gentle"],
  headlineSuffix: "Hideouts.",
  intro: "Protecting u is my job! Hi my name is Mitsuyama Haruka! Your cutest Nekomata Nyaa~ Nice to meet you!. ",
  aboutBannerLabel: "16:9 Character Sheet / Banner Placeholder",
  aboutBannerAspect: "16:9",
  aboutStory:
    "I'm Mitsuyama Haruka, your cutest Nekomata Nyaa~! Welcome to my page and I hope you all can enjoy all of my livestreaming content!",
  artworks: [
    {
      title: "Key Visual",
      credit: "4:3 Artwork Placeholder",
      href: "#artwork",
      aspectRatio: "4:3",
    },
    {
      title: "Character Sheet",
      credit: "4:3 Artwork Placeholder",
      href: "#artwork",
      aspectRatio: "4:3",
    },
  ],
  commissions: [
    { aspectRatio: "4:3", href: "#commissions" },
    { aspectRatio: "4:3", href: "#commissions" },
    { aspectRatio: "4:3", href: "#commissions" },
    { aspectRatio: "4:3", href: "#commissions" },
  ],
  commissionInfoUrl: "https://mitsuyamacomms.carrd.co/",
  commissionDescription:
    "Interested in commissioning Haruka? Check the commission Carrd for the pricelist, DO/DON'T list, payment methods, and terms before reaching out.",
  commissionContactKinds: ["x", "discord"],
  // Trakteer is intentionally left out until Haruka confirms the link.
  supportLinks: [{ label: "Tako", href: "https://tako.id/mitsuyamaharuka" }],
  socials: [
    { label: "YouTube", href: "https://youtube.com/@mitsuyamaharuka", kind: "youtube" },
    { label: "Discord", href: "https://discord.gg/MtAGbYBHs4", kind: "discord" },
    { label: "X / Twitter", href: "https://x.com/mitsuyamaharuka", kind: "x" },
    {
      label: "Instagram",
      href: "https://www.instagram.com/mitsuyamaharuka15",
      kind: "instagram",
    },
  ],
};
