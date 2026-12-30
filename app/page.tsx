import Image from "next/image";
import {
  ArrowDownRight,
  ArrowUpRight,
  Camera,
  Home as HomeIcon,
  Image as ImageIcon,
  Mail,
  Palette,
  Play,
  Sparkles,
  User,
} from "lucide-react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ThemeControls } from "@/components/theme-controls";
import { ShrineBackground } from "@/components/ui/shrine-background";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { FlipWords } from "@/components/ui/flip-words";
import { FloatingDock, type DockItem } from "@/components/ui/floating-dock";
import { Highlight } from "@/components/ui/hero-highlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { profile } from "@/data/profile";
import { toCssAspectRatio } from "@/lib/utils";

function getSocialIcon(
  kind: "youtube" | "x" | "discord" | "instagram" | "mail",
) {
  switch (kind) {
    case "youtube":
      return <Play className="h-4 w-4" aria-hidden="true" />;
    case "discord":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-4 w-4"
        >
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );
    case "instagram":
      return <Camera className="h-4 w-4" aria-hidden="true" />;
    case "mail":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
    case "x":
      return (
        <span
          aria-hidden="true"
          className="font-mono text-xs font-semibold leading-none"
        >
          X
        </span>
      );
  }
}

export default function Home() {
  const dockItems: DockItem[] = [
    {
      title: "Home",
      icon: <HomeIcon className="h-full w-full" aria-hidden="true" />,
      href: "#top",
    },
    {
      title: "About",
      icon: <User className="h-full w-full" aria-hidden="true" />,
      href: "#about",
    },
    {
      title: "Artwork",
      icon: <ImageIcon className="h-full w-full" aria-hidden="true" />,
      href: "#artwork",
    },
    {
      title: "Commission",
      icon: <Palette className="h-full w-full" aria-hidden="true" />,
      href: "#commissions",
    },
    {
      title: "Connect",
      icon: <Mail className="h-full w-full" aria-hidden="true" />,
      href: "#contact",
    },
  ];

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <ShrineBackground fullPage className="w-full">
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col px-6 pb-20 pt-8 sm:px-8 sm:pb-28 sm:pt-10">
          <header className="flex items-center justify-between gap-3">
            <a
              href="#top"
              className="group inline-flex min-h-11 items-center gap-3 text-sm font-medium text-stone-900 dark:text-zinc-100"
            >
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-stone-300/80 bg-white/85 font-serif text-sm italic text-stone-800 shadow-xs transition-transform duration-200 group-hover:scale-105 dark:border-[#A7A4FC]/25 dark:bg-[#14112A]/85 dark:text-[#F9D3C8]">
                {profile.avatarImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarImage}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  profile.initials
                )}
              </span>
              <span className="tracking-tight">{profile.name}</span>
            </a>

            <div className="flex items-center gap-2.5">
              <div className="hidden min-h-11 items-center rounded-full border border-stone-300/80 bg-white/80 px-3.5 text-xs text-stone-700 backdrop-blur-sm md:inline-flex dark:border-[#A7A4FC]/20 dark:bg-[#14112A]/75 dark:text-zinc-200">
                <span>{profile.availability}</span>
              </div>
              <ThemeControls />
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center rounded-full border border-stone-300/85 bg-white/85 px-4 text-xs font-medium text-stone-800 backdrop-blur-sm transition-colors hover:bg-white hover:text-stone-950 active:scale-[0.98] dark:border-[#A7A4FC]/25 dark:bg-[#14112A]/80 dark:text-zinc-100 dark:hover:bg-white/10 dark:hover:text-white"
              >
                Say hello
              </a>
            </div>
          </header>

          <div className="mt-20 max-w-3xl sm:mt-28">
            <p className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/80 px-3.5 py-1 text-xs font-medium text-stone-700 backdrop-blur-sm dark:border-[#A7A4FC]/25 dark:bg-[#14112A]/80 dark:text-zinc-200">
              <Sparkles
                className="h-3.5 w-3.5 text-[#24173D] dark:text-[#F9D3C8]"
                aria-hidden="true"
              />
              <span>{profile.greeting}</span>
            </p>

            <h1 className="mt-6 text-4xl font-semibold leading-[1.18] tracking-tight text-stone-900 sm:text-5xl sm:leading-[1.16] dark:text-zinc-50">
              {profile.headlinePrefix}{" "}
              <Highlight>{profile.headlineHighlight}</Highlight>,{" "}
              <FlipWords words={profile.headlineWords} />{" "}
              {profile.headlineSuffix}
            </h1>

            <div className="mt-6 max-w-2xl text-base text-stone-700 sm:text-lg dark:text-zinc-200">
              <TextGenerateEffect words={profile.intro} />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#about"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#24173D] px-6 text-sm font-medium text-[#F6EDE6] shadow-sm transition-all hover:bg-[#312052] active:scale-[0.98] dark:bg-[#F9D3C8] dark:text-[#14112A] dark:hover:bg-[#fbe0d8]"
              >
                <span>About me</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center rounded-full border border-stone-300/90 bg-white/85 px-6 text-sm font-medium text-stone-800 backdrop-blur-sm transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-950 active:scale-[0.98] dark:border-[#A7A4FC]/25 dark:bg-[#14112A]/75 dark:text-zinc-100 dark:hover:border-[#A7A4FC]/45 dark:hover:text-white"
              >
                Connect
              </a>
            </div>
          </div>
        </div>

        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 py-12 sm:gap-24 sm:px-8 sm:py-16">
          <section id="about" className="scroll-mt-16">
            <div className="mb-8 max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-zinc-100">
                About{" "}
                <span className="font-serif font-normal italic text-stone-700 dark:text-zinc-200">
                  me
                </span>
              </h2>
            </div>

            <BentoGrid className="md:grid-cols-1">
              <BentoGridItem
                icon={<User className="h-4 w-4" aria-hidden="true" />}
                title="A bit about me"
                header={
                  profile.aboutBannerImage ? (
                    <div
                      style={{
                        aspectRatio: toCssAspectRatio(profile.aboutBannerAspect),
                      }}
                      className="relative w-full overflow-hidden rounded-2xl"
                    >
                      <Image
                        src={profile.aboutBannerImage}
                        alt={`${profile.name} character banner`}
                        fill
                        sizes="(max-width: 768px) 100vw, 896px"
                        style={{
                          objectFit: profile.aboutBannerImageFit ?? "cover",
                          objectPosition:
                            profile.aboutBannerImagePosition ?? "center",
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        aspectRatio: toCssAspectRatio(profile.aboutBannerAspect),
                      }}
                      className="flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-dashed border-stone-300 bg-gradient-to-br from-[#A7A4FC]/25 via-[#F6EDE6]/80 to-[#F9D3C8]/35 text-stone-700 dark:border-[#A7A4FC]/25 dark:from-[#14112A]/70 dark:via-[#1d1633]/70 dark:to-[#2A1924]/70 dark:text-zinc-300"
                    >
                      <ImageIcon
                        className="h-8 w-8 stroke-[1.5]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs">
                        {profile.aboutBannerLabel}
                      </span>
                    </div>
                  )
                }
                description={profile.aboutStory}
              />
            </BentoGrid>
          </section>

          <section id="artwork" className="scroll-mt-16">
            <div className="mb-8 max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-zinc-100">
                Artwork
              </h2>
            </div>

            <HoverEffect items={profile.artworks} />
          </section>

          <section id="commissions" className="scroll-mt-16">
            <div className="mb-8 max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-zinc-100">
                <span className="font-serif font-normal italic text-stone-700 dark:text-zinc-200">
                  Commission
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-zinc-200">
                {profile.commissionDescription}
              </p>
            </div>

            <HoverEffect items={profile.commissions} variant="commission" />

            <div className="mt-8 rounded-[2rem] border border-dashed border-[#A7A4FC]/55 bg-white/75 p-6 backdrop-blur-sm sm:p-8 dark:border-[#A7A4FC]/30 dark:bg-[#14112A]/70">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <h3 className="text-lg font-semibold tracking-tight text-stone-900 dark:text-zinc-100">
                    Ready to commission Haruka?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-zinc-200">
                    Start with the commission info, then reach out through
                    one of these channels.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={profile.commissionInfoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#24173D] px-6 text-sm font-medium text-[#F6EDE6] shadow-sm transition-all hover:bg-[#312052] active:scale-[0.98] dark:bg-[#F9D3C8] dark:text-[#14112A] dark:hover:bg-[#fbe0d8]"
                  >
                    <Palette className="h-4 w-4" aria-hidden="true" />
                    <span>Commission Info</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  {profile.socials
                    .filter((social) =>
                      profile.commissionContactKinds.includes(
                        social.kind as (typeof profile.commissionContactKinds)[number]
                      )
                    )
                    .map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-stone-300/90 bg-white/85 px-5 text-sm font-medium text-stone-800 backdrop-blur-sm transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-950 active:scale-[0.98] dark:border-[#A7A4FC]/25 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-[#A7A4FC]/45 dark:hover:bg-white/10 dark:hover:text-white"
                      >
                        {getSocialIcon(social.kind)}
                        <span>{social.label}</span>
                      </a>
                    ))}

                  {profile.email && (
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-stone-300/90 bg-white/85 px-5 text-sm font-medium text-stone-800 backdrop-blur-sm transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-950 active:scale-[0.98] dark:border-[#A7A4FC]/25 dark:bg-white/5 dark:text-zinc-100 dark:hover:border-[#A7A4FC]/45 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section id="contact" className="scroll-mt-16">
            <div className="relative overflow-hidden rounded-[2rem] border border-stone-200/85 bg-white/85 p-8 backdrop-blur-sm sm:p-12 dark:border-[#A7A4FC]/20 dark:bg-[#14112A]/75">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#A7A4FC]/50 via-[#E8C7FE]/45 to-[#F9D3C8]/45 blur-3xl dark:from-[#A673FC]/22 dark:via-[#E8C7FE]/15 dark:to-[#2A1924]/35"
              />
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl dark:text-zinc-100">
                  Let&apos;s{" "}
                  <span className="font-serif font-normal italic text-stone-700 dark:text-zinc-200">
                    connect
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-zinc-200">
                  Come hang out on stream, share fan art, or reach out for
                  collabs and inquiries
                  {profile.email ? ", my inbox is always open." : "."}
                </p>

                {profile.email && (
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#24173D] px-6 text-sm font-medium text-[#F6EDE6] transition-colors hover:bg-[#312052] active:scale-[0.98] dark:bg-[#F9D3C8] dark:text-[#14112A] dark:hover:bg-[#fbe0d8]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send an email</span>
                    </a>
                    <CopyEmailButton email={profile.email} />
                  </div>
                )}

                {profile.supportLinks.length > 0 && (
                  <p className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-stone-700 dark:text-zinc-200">
                    <span>Support me on</span>
                    {profile.supportLinks.map((link, index) => (
                      <span
                        key={link.label}
                        className="inline-flex items-center gap-2"
                      >
                        {index > 0 && <span>and</span>}
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 items-center justify-center rounded-full border border-[#A7A4FC]/70 bg-[#A7A4FC]/20 px-3 text-xs font-semibold text-[#24173D] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#A7A4FC] hover:bg-[#F9D3C8]/70 active:scale-[0.98] dark:border-[#A7A4FC]/35 dark:bg-[#A7A4FC]/10 dark:text-[#F9D3C8] dark:hover:border-[#F9D3C8]/60 dark:hover:bg-[#F9D3C8]/15"
                        >
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-200/80 pt-6 dark:border-[#A7A4FC]/15">
                  {profile.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.kind === "mail" ? undefined : "_blank"}
                      rel={
                        social.kind === "mail"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300/80 bg-stone-50/90 px-4 text-xs font-medium text-stone-700 transition-colors hover:bg-white hover:text-stone-950 active:scale-[0.98] dark:border-[#A7A4FC]/20 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
                    >
                      {getSocialIcon(social.kind)}
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="mx-auto w-full max-w-5xl px-6 pb-28 pt-8 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-3 border-t border-stone-300/80 pt-6 text-xs text-stone-700 sm:flex-row sm:items-center dark:border-[#A7A4FC]/20 dark:text-zinc-300">
            <p>
              {profile.name} · {profile.handle}
            </p>
            <p>{profile.role}</p>
          </div>
        </footer>

        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
          <div className="pointer-events-auto">
            <FloatingDock items={dockItems} />
          </div>
        </div>
      </ShrineBackground>
    </div>
  );
}
