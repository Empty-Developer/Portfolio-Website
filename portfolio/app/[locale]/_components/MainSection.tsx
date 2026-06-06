"use client";

import DotField from "@/components/DotField";
import ProfileInfo from "./ProfileInfo";
import ActionGrid from "./ActionGrid";
import { LaptopList, PhoneList } from "./ProjectFeed";

export default function MainSection() {
  return (
    <main className="flex flex-1 w-full bg-white min-h-screen">
      <section className="w-1/2 border-r border-border flex flex-col justify-start items-stretch">
        <div className="relative p-12 md:p-16 border-b border-border flex flex-col items-start justify-start select-none">
          <div className="absolute inset-0 w-full h-full z-0">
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
            <ProfileInfo />
            <ActionGrid />
          </div>
        </div>
        <div className="bg-white p-12 md:p-16 flex justify-center items-start flex-1">
          <div className="w-full max-w-xl">
            <LaptopList />
          </div>
        </div>
      </section>
      <section className="w-1/2 bg-background p-12 md:p-16 flex flex-col items-center justify-start">
        <div className="w-full max-w-sm">
          <PhoneList />
        </div>
      </section>
    </main>
  );
}