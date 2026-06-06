"use client";

import { useTranslations } from "next-intl";

export default function ProfileInfo() {
  const t = useTranslations("Main");

  return (
    <div className="space-y-4 bg-white">
      <h1 className="font-sans font-extrabold text-[32px] md:text-4xl leading-tight tracking-tight text-foreground">
        {t("role")}
      </h1>
      <h1 className="font-sans font-extrabold text-[32px] md:text-4xl leading-tight tracking-tight text-foreground">
        {t("subRole")}
      </h1>

      <p className="font-mono text-text-paragraph leading-relaxed text-[13px] md:text-sm">
        {t.rich("experience", {
          years: (chunks) => <span className="font-semibold text-text-highlight">{chunks}</span>,
          hobby: (chunks) => <span className="font-semibold text-text-highlight">{chunks}</span>,
          stack: (chunks) => <span className="font-semibold text-text-highlight">{chunks}</span>,
        })}
      </p>

      <p className="font-mono text-text-paragraph text-[13px] md:text-sm">
        <span className="font-semibold text-text-highlight">{t("links")}</span>{" "}
        {t("socialsText")}
      </p>
    </div>
  );
}