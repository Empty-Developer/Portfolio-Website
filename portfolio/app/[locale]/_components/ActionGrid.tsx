"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import {
  DiscordLogo,
  FacebookLogo,
  IndustrialLogo,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TelegramLogo,
  XLogo,
} from "@phosphor-icons/react";

const transitionClasses = "transition-all duration-500 ease-out";
const iconClasses = cn("text-current transform", transitionClasses, "group-hover:-rotate-12 group-hover:scale-120");

const SOCIAL_CONFIG = [
  { name: "Twitter", icon: <XLogo size={18} className={iconClasses} />, href: "https://x.com/empty_dev_" },
  { name: "Telegram", icon: <TelegramLogo size={18} className={iconClasses} />, href: "https://t.me/empty_work" },
  { name: "Instagram", icon: <InstagramLogo size={18} className={iconClasses} />, href: "https://www.instagram.com/valera_cvirti?igsh=YXQyeXYxeTR2dmp5&utm_source=qr" },
  { name: "Discord", icon: <DiscordLogo size={18} className={iconClasses} />, href: "https://discord.gg/py8kWCKfVu" },
  { name: "LinkedIn", icon: <LinkedinLogo size={18} className={iconClasses} weight="fill" />, href: "https://www.linkedin.com/in/valery-leontv-021830402/" },
  { name: "Facebook", icon: <FacebookLogo size={18} className={iconClasses} />, href: "https://www.facebook.com/profile.php?id=61589865013849" },
  { name: "GitHub", icon: <GithubLogo size={18} className={iconClasses} />, href: "https://github.com/Empty-Developer" },
];

export default function ActionGrid() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === "en" ? "ru" : "en";
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end gap-6 w-full">
        <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 w-full max-w-xs md:max-w-md">
          {SOCIAL_CONFIG.map((link) => (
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
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 w-full h-full">
                {link.icon}
                {link.name}
              </a>
            </Button>
          ))}
        </div>

        <div className="flex-shrink-0">
          <Button
            onClick={toggleLanguage}
            className={cn(
              "rounded-full font-medium text-sm min-w-[100px] border border-input",
              "h-11 md:h-12 px-6 md:px-8",
              "active:scale-95 transform shadow-xs",
              transitionClasses,
              locale === "en" 
                ? "bg-foreground text-background hover:bg-foreground/90" 
                : "bg-white text-foreground hover:bg-neutral-100"
            )}
          >
            {locale === "en" ? "English" : "Русский"}
          </Button>
        </div>
      </div>
    </div>
  );
}