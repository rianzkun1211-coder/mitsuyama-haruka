export interface ArtworkItem {
  title?: string;
  credit?: string;
  href?: string;
  aspectRatio?: string;
  /** Path under public/, e.g. "/images/key-visual.webp". Placeholder shows while empty. */
  image?: string;
  imageAlt?: string;
  /** "cover" crops to fill the card; "contain" shows the whole image. */
  imageFit?: "cover" | "contain";
  /** CSS object-position, e.g. "center", "top", "50% 30%". */
  imagePosition?: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  /** Square avatar/icon under public/, e.g. "/images/icon.webp". Initials show while empty. */
  avatarImage?: string;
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
  /** Path under public/, e.g. "/images/about-banner.webp". Placeholder shows while empty. */
  aboutBannerImage?: string;
  aboutBannerImageFit?: "cover" | "contain";
  aboutBannerImagePosition?: string;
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
  avatarImage: "/images/icon.webp",
  handle: "@mitsuyamaharuka",
  role: "Indie VTuber",
  availability: "Live streams · Gaming · Freetalk",
  email: "shironekouwu15@gmail.com",
  greeting: "Hello, I'm Mitsuyama Haruka",
  headlinePrefix: "Welcome to my",
  headlineHighlight: "cozy, pastel",
  headlineWords: ["quiet", "warm", "dreamy", "gentle"],
  headlineSuffix: "Hideouts.",
  intro: "Protecting u is my job! Hi my name is Mitsuyama Haruka! Your cutest Nekomata Nyaa~ Nice to meet you!. ",
  aboutBannerLabel: "About Banner",
  aboutBannerAspect: "16:9",
  aboutBannerImage: "/images/about-banner.webp",
  aboutBannerImageFit: "cover",
  aboutBannerImagePosition: "center",
  aboutStory:
    "I'm Mitsuyama Haruka, your cutest Nekomata Nyaa~! Welcome to my page and I hope you all can enjoy all of my livestreaming content!",
  artworks: [
    {
      title: "Key Visual",
      href: "#artwork",
      aspectRatio: "1129:1600",
      image: "/images/key-visual.webp",
      imageAlt: "Mitsuyama Haruka key visual",
      imageFit: "cover",
      imagePosition: "center",
    },
    {
      title: "Character Sheet",
      href: "#artwork",
      aspectRatio: "12:5",
      image: "/images/character-sheet.webp",
      imageAlt: "Mitsuyama Haruka character sheet",
      imageFit: "contain",
      imagePosition: "center",
    },
  ],
  commissions: [
    {
      title: "Commission Sample 1",
      aspectRatio: "1244:1600",
      href: "#commissions",
      image: "/images/commission-1.webp",
      imageAlt: "Mitsuyama Haruka commission sample 1",
      imageFit: "cover",
      imagePosition: "center",
    },
    {
      title: "Commission Sample 2",
      aspectRatio: "3:5",
      href: "#commissions",
      image: "/images/commission-2.webp",
      imageAlt: "Mitsuyama Haruka commission sample 2",
      imageFit: "cover",
      imagePosition: "center",
    },
    {
      title: "Commission Sample 3",
      aspectRatio: "1:1",
      href: "#commissions",
      image: "/images/commission-3.webp",
      imageAlt: "Mitsuyama Haruka commission sample 3",
      imageFit: "cover",
      imagePosition: "center",
    },
    {
      title: "Commission Sample 4",
      aspectRatio: "3:5",
      href: "#commissions",
      image: "/images/commission-4.webp",
      imageAlt: "Mitsuyama Haruka commission sample 4",
      imageFit: "cover",
      imagePosition: "center",
    },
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
    {
      label: "Email",
      href: "mailto:shironekouwu15@gmail.com",
      kind: "mail",
    },
  ],
};
