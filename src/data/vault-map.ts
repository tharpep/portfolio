import { defineMap } from "@/lib/systemMap";

export const vaultMap = defineMap({
  labels: { client: "Where I read and write", home: "Runs at home" },
  nodes: [
    { id: "console", name: "Console", sub: "Notes, links and photos", kind: "client", place: { row: 0, col: 0 },
      text: "Where I drop things in, mostly from my phone. A saved link keeps the page's title, picture and text." },
    { id: "sazed", name: "Sazed", sub: "Files each note", kind: "home", place: { row: 0, col: 1.5 },
      text: "Puts each new note under a topic and says why. If it's wrong, one tap moves the note." },
    { id: "claude-code", name: "Claude Code", sub: "Uses it as memory", kind: "client", place: { row: 0, col: 3 },
      text: "Reads my notes for context and writes up what it did and decided." },
    { id: "gateway", name: "API gateway", sub: "The way in for the console and every agent", kind: "home", place: { row: 1, col: 0, span: 4 } },
    { id: "search", name: "Search", sub: "By words, then meaning", kind: "home", place: { row: 2, col: 0.5 },
      text: "Looks for the words first, then for notes that mean something close." },
    { id: "rules", name: "Write rules", sub: "Who can change what", kind: "home", place: { row: 2, col: 2.5 },
      text: "Agents write in their own folder. On my notes they can only change details like tags and dates, so the folder tells you who wrote a note." },
    { id: "obsidian", name: "Obsidian", sub: "On all my devices", kind: "client", place: { row: 3, col: 0 },
      text: "The same notes, synced to my phone and computers." },
    { id: "notes", name: "Notes", sub: "Markdown files", kind: "home", place: { row: 3, col: 1.5 } },
    { id: "history", name: "Git history", sub: "Every change is kept", kind: "home", place: { row: 3, col: 3 },
      text: "Each write is a commit, so anything an agent changes can be undone." },
  ],
  links: [
    ["console", "gateway"],
    ["sazed", "gateway"],
    ["claude-code", "gateway"],
    ["gateway", "search"],
    ["gateway", "rules"],
    ["search", "notes"],
    ["rules", "notes"],
    ["notes", "obsidian"],
    ["notes", "history"],
  ],
});
