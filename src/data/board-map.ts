import { defineMap } from "@/lib/systemMap";

export const boardMap = defineMap({
  labels: { client: "Who uses it", home: "On the board", outside: "Outside services" },
  nodes: [
    { id: "me", name: "Me", sub: "Plan, approve, review", kind: "client", place: { row: 0, col: 0.5 },
      text: "I set the order, approve plans and decide what merges, usually from my phone." },
    { id: "agents", name: "Coding agents", sub: "Start and finish cards", kind: "client", place: { row: 0, col: 2.5 },
      text: "Each session takes a card before it edits anything and says how it ended, so the board stays current without me typing." },
    { id: "board", name: "The board", sub: "Kept by Sazed", kind: "home", place: { row: 1, col: 0, span: 4 } },
    { id: "projects", name: "Projects", sub: "A map and its steps", kind: "home", place: { row: 2, col: 0 },
      text: "Each project has a road of steps and a map of its parts, with the cards on the part they change." },
    { id: "plans", name: "Plans", sub: "Approved before work", kind: "home", place: { row: 2, col: 1 },
      text: "A written plan for a step, kept in versions. Work waits until I approve it." },
    { id: "cards", name: "Cards", sub: "One piece of work each", kind: "home", place: { row: 2, col: 2 },
      text: "A card carries its branch, its pull request and what it's waiting for." },
    { id: "worker", name: "Worker", sub: "Builds approved cards", kind: "home", place: { row: 2, col: 3 },
      text: "Runs the jobs I approve while I'm away from my desk.", slug: "agents-and-worker" },
    { id: "github", name: "GitHub", sub: "Pull requests, checks", kind: "outside", place: { row: 3, col: 2.5 },
      text: "Tests and merges move the cards." },
  ],
  links: [
    ["me", "board"],
    ["agents", "board"],
    ["board", "projects"],
    ["board", "plans"],
    ["board", "cards"],
    ["board", "worker"],
    ["worker", "github"],
    ["github", "cards"],
  ],
});
