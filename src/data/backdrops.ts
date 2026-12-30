export interface Backdrop {
  photo: string;
  box: string;
  crop: string;
  sizes: string;
  fadeDown: string;
  fadeAcross?: string;
}

export type BackdropPage = "projects" | "learned" | "about" | "resume";

export const backdrops: Record<BackdropPage, Backdrop> = {
  projects: {
    photo: "bamboo-van.jpg",
    box: "-top-20 left-0 h-[460px] w-full md:h-[720px] md:w-[78%]",
    crop: "object-[25%_60%] md:-translate-x-[12%] md:-translate-y-[17%]",
    sizes: "(min-width: 1386px) 78vw, (min-width: 768px) 1080px, max(100vw, 690px)",
    fadeDown: "projects-down.png",
    fadeAcross: "projects-across.png",
  },
  learned: {
    photo: "denver-dusk.jpg",
    box: "-top-20 inset-x-0 h-[440px] md:h-[520px]",
    crop: "object-[50%_100%] md:object-[50%_54%]",
    sizes: "100vw",
    fadeDown: "learned-down.png",
  },
  about: {
    photo: "red-panda.jpg",
    box: "-top-20 right-0 h-[330px] w-full md:h-[430px] md:w-[76%] min-[87.5rem]:h-[760px]",
    crop: "object-[100%_40%] translate-x-[28%] md:translate-x-[22%]",
    sizes: "(min-width: 1500px) 76vw, (min-width: 1400px) 1140px, (min-width: 768px) max(76vw, 645px), max(100vw, 495px)",
    fadeDown: "about-down.png",
    fadeAcross: "about-across.png",
  },
  resume: {
    photo: "fuji-sunset.jpg",
    box: "bottom-0 inset-x-0 h-[420px] md:h-[640px]",
    crop: "object-[30%_70%]",
    sizes: "(min-width: 960px) 100vw, (min-width: 768px) 960px, max(100vw, 630px)",
    fadeDown: "resume-down.png",
  },
};
