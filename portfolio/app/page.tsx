import type { Metadata } from "next";
import MainSection from "./_components/MainSection";

export const metadata: Metadata = {
  title: "Empty.Dev | Portfolio",
  description: "Web and Mobile Developer Portfolio",
};

export default function Home() {
  return (

    <div className="min-h-screen mr-15 ml-15 flex flex-col">
      <MainSection />
    </div>
  );
}