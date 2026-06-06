"use client";

export function LaptopList() {
  const laptopProjects = [
    { 
      id: 1, 
      title: "Oasis Web App", 
      year: "2026",
      videoSrc: "/videos/oasis.mov"
    },
    { id: 2, title: "Docs Web App", year: "2026", videoSrc: null },
    { id: 3, title: "Shop Web App", year: "2026", videoSrc: null },
  ];

  return (
    <div className="w-full flex flex-col gap-16">
      {laptopProjects.map((project) => (
        <div key={project.id} className="space-y-4 w-full">
          <div className="w-full aspect-[16/10] bg-neutral-100 rounded-2xl flex items-center justify-center border border-neutral-200 shadow-xs overflow-hidden relative group">
            {project.videoSrc ? (
              <video
                src={project.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs text-neutral-400 font-mono">
              </span>
            )}
          </div>

          <div>
            <h3 className="font-sans font-bold text-base text-foreground">{project.title}</h3>
            <p className="font-mono text-xs text-muted-foreground">{project.year}</p>
          </div>

        </div>
      ))}
    </div>
  );
}

export function PhoneList() {
  const phoneProjects = [
    { id: 1, title: "UpSpoke Mobile App", year: "2026" },
    { id: 2, title: "Spoke Mobile App", year: "2026" },
    { id: 3, title: "Shop Mobile App", year: "2026" },
  ];

  return (
    <div className="w-full flex flex-col gap-16">
      {phoneProjects.map((project) => (
        <div key={project.id} className="space-y-4 w-full max-w-[340px]">
          <div className="w-full aspect-[9/19] bg-neutral-100 rounded-[40px] flex items-center justify-center border border-neutral-200 shadow-xs overflow-hidden relative group">
            <span className="text-xs text-neutral-400 font-mono"></span>
          </div>
          <div className="px-2">
            <h3 className="font-sans font-bold text-base text-foreground">{project.title}</h3>
            <p className="font-mono text-xs text-muted-foreground">{project.year}</p>
          </div>
          
        </div>
      ))}
    </div>
  );
}

export default function DummyFeed() {
  return null;
}