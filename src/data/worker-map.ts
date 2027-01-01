import { defineMap } from "@/lib/systemMap";

export const workerMap = defineMap({
  labels: { client: "Me", home: "Runs at home", outside: "Outside services" },
  nodes: [
    { id: "me", name: "Me", sub: "I approve code jobs", kind: "client", place: { row: 0, col: 0 } },
    { id: "sazed", name: "Sazed", sub: "Queue, prompts and limits", kind: "home", place: { row: 0, col: 1.5 },
      text: "Holds the queue, writes the prompts, sets the daily limits and waits for my approval. The worker decides none of that." },
    { id: "worker", name: "Worker", sub: "One job at a time", kind: "home", place: { row: 0, col: 3 },
      text: "Takes a job, runs the agent in a fresh workspace, streams its steps back and returns the result." },
    { id: "gemini", name: "Gemini", sub: "Research, second opinions", kind: "outside", place: { row: 1, col: 1.5 },
      text: "Does the research, with Google search, and gives second opinions on other agents' work." },
    { id: "claude", name: "Claude Code", sub: "Code and reviews", kind: "outside", place: { row: 1, col: 3 },
      text: "Edits a copy of the repo with no shell and no way to push." },
    { id: "pr", name: "Pull request", sub: "I review it on GitHub", kind: "outside", place: { row: 2, col: 1.5 },
      text: "Sazed opens it. If a new test failure is left, it opens as a draft." },
    { id: "checks", name: "Checks and tests", sub: "Sandboxed, one fix round", kind: "home", place: { row: 2, col: 3 },
      text: "The repo's own tests run with no internet. If the edit broke something, the agent gets one round to fix it." },
    { id: "dispatch", name: "Parallel runs", kind: "home",
      text: "A bigger plan can be split into tasks. Several agents work at once, each in its own copy, and the pieces land in order." },
  ],
  links: [
    ["me", "sazed"],
    ["sazed", "worker"],
    ["worker", "gemini"],
    ["worker", "claude"],
    ["claude", "checks"],
    ["checks", "pr"],
  ],
});
