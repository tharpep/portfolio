import { defineMap } from "@/lib/systemMap";

export const knowledgeMap = defineMap({
  labels: { client: "Where I use it" },
  nodes: [
    { id: "uploads", name: "Uploads", sub: "Files and pasted text", kind: "client", place: { row: 0, col: 0 } },
    { id: "web", name: "Web pages", sub: "Added by link", kind: "outside", place: { row: 0, col: 1 } },
    { id: "sazed", name: "Sazed", sub: "Asks the questions", kind: "client", place: { row: 0, col: 2.75 } },
    { id: "ingest", name: "Ingestion", sub: "Reads and splits text", kind: "home", place: { row: 1, col: 0.5 },
      text: "Turns documents and web pages into short pieces of text." },
    { id: "search", name: "Search", sub: "Two searches, one list", kind: "home", place: { row: 1, col: 2.75 },
      text: "Searches by meaning and by exact words, merges the two lists, then has Voyage re-rank the best ones." },
    { id: "database", name: "PostgreSQL", sub: "Text and vectors", kind: "home", place: { row: 2, col: 0.5 },
      text: "Keeps each piece of text with a vector, a list of numbers that stands for its meaning." },
    { id: "voyage", name: "Voyage AI", sub: "Vectors and re-ranking", kind: "outside", place: { row: 2, col: 2.75 },
      text: "The outside service that makes the vectors and does the final ranking." },
  ],
  links: [
    ["uploads", "ingest"],
    ["web", "ingest"],
    ["sazed", "search"],
    ["ingest", "database"],
    ["ingest", "voyage"],
    ["search", "database"],
    ["search", "voyage"],
  ],
});
