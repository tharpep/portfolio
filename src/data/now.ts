export interface NowEntry {
  title: string;
  by?: string;
}

export const watching: NowEntry[] = [{ title: "Abbott Elementary" }];

export const reading: NowEntry[] = [
  { title: "The Eye of the World", by: "The Wheel of Time 1, Robert Jordan" },
  { title: "A Court of Mist and Fury", by: "A Court of Thorns and Roses 2, Sarah J. Maas" },
];

export const readingNext: NowEntry = { title: "Dungeon Crawler Carl", by: "Matt Dinniman" };
