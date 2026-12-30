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
    photo: "red-rocks.jpg",
    box: "-top-20 inset-x-0 h-[520px] md:h-[max(560px,54vw)]",
    crop: "brightness-[.65] object-[24%_40%] md:object-[50%_40%]",
    sizes: "(min-width: 840px) 100vw, max(100vw, 840px)",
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
    photo: "new-york-above.jpg",
    box: "inset-x-0 -bottom-26 h-[560px] sm:-bottom-17 md:h-[max(640px,44vw)]",
    crop: "object-[20%_50%] md:object-center",
    sizes: "(min-width: 960px) 100vw, (min-width: 768px) 960px, max(100vw, 840px)",
    fadeDown: "resume-down.png",
  },
};
