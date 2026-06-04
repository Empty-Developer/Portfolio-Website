"use client";

import { Button } from "@/components/ui/button";
import DotField from "@/components/DotField";
import {
  DiscordLogo,
  FacebookLogo,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  MagnifyingGlass,
  TelegramLogo,
  XLogo,
} from "@phosphor-icons/react/dist/ssr";
import React from "react";
import { cn } from "@/lib/utils";

const transitionClasses = "transition-all duration-500 ease-out";

const iconClasses = cn(
  "text-current transform",
  transitionClasses,
  "group-hover:-rotate-12 group-hover:scale-120",
);

const TwitterIcon = () => <XLogo size={18} className={iconClasses} />;
const TelegramIcon = () => <TelegramLogo size={18} className={iconClasses} />;
const InstagramIcon = () => <InstagramLogo size={18} className={iconClasses} />;
const LinkedinIcon = () => (
  <LinkedinLogo size={18} className={cn(iconClasses)} weight="fill" />
);
const GithubIcon = () => <GithubLogo size={18} className={iconClasses} />;
const DiscordIcon = () => <DiscordLogo size={18} className={iconClasses} />;
const FacebookIcon = () => <FacebookLogo size={18} className={iconClasses} />;
const HeadHunterIcon = () => (
  <MagnifyingGlass size={18} className={iconClasses} />
);

function MainSection() {
  const socialLinks = [
    { name: "Twitter", icon: TwitterIcon, href: "https://x.com/empty_dev_" },
    { name: "Telegram", icon: TelegramIcon, href: "https://t.me/empty_work"},
    { name: "Instagram", icon: InstagramIcon, href: "https://www.instagram.com/valera_cvirti?igsh=YXQyeXYxeTR2dmp5&utm_source=qr"},
    { name: "Discord", icon: DiscordIcon, href: "https://discord.gg/py8kWCKfVu"},
    { name: "LinkedIn", icon: LinkedinIcon, href: "https://www.linkedin.com/in/valery-leontv-021830402/"},
    { name: "Facebook", icon: FacebookIcon, href: "https://www.facebook.com/profile.php?id=61589865013849"},
    { name: "GitHub", icon: GithubIcon, href: "https://github.com/Empty-Developer"},
  ];

  return (
    <main className="flex flex-1 w-full bg-white overflow-hidden">
      <section className="relative w-1/2 border-r border-border p-12 md:p-16 flex justify-center items-center select-none">
        <div className="absolute inset-0 w-full h-full">
          <DotField
            dotRadius={1.8}
            dotSpacing={14}
            bulgeStrength={67}
            glowRadius={160}
            sparkle={false}
            waveAmplitude={0}
            cursorRadius={100}
            cursorForce={0.1}
            bulgeOnly
            gradientFrom="#4A4842"
            gradientTo="#8B8880"
            glowColor="rgba(22, 21, 19, 0.05)"
          />
        </div>

        <div className="relative z-10 w-full max-w-xl space-y-12">
          <div className="space-y-4 bg-white">
            <h1 className="font-sans font-extrabold text-[32px] md:text-4xl leading-tight tracking-tight text-foreground">
              Full-Stack Developer
            </h1>
            <h1 className="font-sans font-extrabold text-[32px] md:text-4xl leading-tight tracking-tight text-foreground">
              Web applications built with Next.js, & React, as well as mobile
              applications built with React Native
            </h1>

            <p className="font-mono text-text-paragraph leading-relaxed text-[13px] md:text-sm">
              I have{" "}
              <span className="font-semibold text-text-highlight">5 years</span>
              {" "}
              of experience in software development. My journey began back in
              high school, when I first became interested in{" "}
              <span className="font-semibold text-text-highlight">
                building websites.
              </span>{" "}
              Today,{" "}
              <span className="font-semibold text-text-highlight">
                I use a modern stack of technologies
              </span>{" "}
              and a wide range of libraries.
            </p>

            <p className="font-mono text-text-paragraph text-[13px] md:text-sm">
              <span className="font-semibold text-text-highlight">links</span>
              {" "}
              to my social media accounts
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-end gap-6 w-full">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 w-full max-w-xs md:max-w-md">
                {socialLinks.map((link) => (
                  <Button
                    key={link.name}
                    variant="secondary"
                    className={cn(
                      "group w-full justify-start gap-3 rounded-full font-medium text-sm border border-input transform",
                      "h-11 md:h-12 px-4 md:px-5",
                      "bg-secondary/90 backdrop-blur-xs text-secondary-foreground",
                      transitionClasses,
                      "hover:bg-foreground hover:text-background hover:border-transparent hover:scale-[1.03] hover:shadow-sm",
                    )}
                  >
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 w-full h-full"
                    >
                      <link.icon />
                      {link.name}
                    </a>
                  </Button>
                ))}
              </div>

              <div className="flex-shrink-0">
                <Button
                  variant="default"
                  className={cn(
                    "rounded-full bg-foreground text-background font-medium text-sm",
                    "h-11 md:h-12 px-6 md:px-8",
                    "hover:bg-foreground/90 active:scale-95 transform",
                    transitionClasses,
                  )}
                >
                  English
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-1/2 bg-background flex items-center justify-center">
        <div className="text-muted-foreground font-mono text-sm">

        </div>
      </section>
    </main>
  );
}

export default MainSection;
