import MainSection from "./_components/MainSection";

export const metadata = {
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