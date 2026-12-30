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
    box: "-top-20 left-0 right-0 h-[560px] md:-left-[20%] md:h-[max(400px,50vw)]",
    crop: "object-[22%_100%] md:object-bottom",
    sizes: "(min-width: 768px) 120vw, max(100vw, 840px)",
    fadeDown: "projects-down.png",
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
    photo: "brick-walker.jpg",
    box: "inset-x-0 -bottom-[100px] h-[560px] sm:-bottom-[68px] md:h-[max(640px,44vw)]",
    crop: "object-[30%_40%]",
    sizes: "(min-width: 960px) 100vw, (min-width: 768px) 960px, max(100vw, 840px)",
    fadeDown: "resume-down.png",
  },
};
