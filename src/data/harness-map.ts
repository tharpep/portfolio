import { defineMap } from "@/lib/systemMap";

export const harnessMap = defineMap({
  labels: { client: "Me", home: "On my PC", outside: "On the internet" },
  nodes: [
    { id: "me", name: "Me", sub: "In a terminal", kind: "client", place: { row: 0, col: 1.5 } },
    { id: "harness", name: "harness", sub: "One command", kind: "home", place: { row: 1, col: 1.5 },
      text: "Starts the model server and the assistant together, and stops the server when the last session closes." },
    { id: "pi", name: "Pi", sub: "The assistant", kind: "home", place: { row: 2, col: 0.5 },
      text: "An open-source assistant that I set up to work with local models." },
    { id: "server", name: "llama.cpp", sub: "The model server", kind: "home", place: { row: 2, col: 2.5 },
      text: "Loads one model at a time onto my graphics card." },
    { id: "files", name: "My files", sub: "The folder I open", kind: "home", place: { row: 3, col: 0 } },
    { id: "web", name: "Web search", sub: "A separate command", kind: "outside", place: { row: 3, col: 1 },
      text: "A research command that asks before each search goes out. It isn't part of the everyday setup yet." },
    { id: "models", name: "Qwen models", sub: "4B, 9B and 35B", kind: "home", place: { row: 3, col: 2.5 },
      text: "A small one, an everyday one and a larger one for coding. The number is the model's size, in billions of parameters." },
    { id: "guard", name: "Coding guard", kind: "home",
      text: "In the coding profile, edits stay in one folder and it asks before any command that could change something." },
    { id: "benches", name: "Benches", kind: "home",
      text: "My own tests for choosing which model and settings to use." },
    { id: "agent-box", name: "Agent Box", kind: "home",
      text: "A sandbox for running agents on their own. Commands can only write to their own folder, and there's no internet unless I allow a site." },
  ],
  links: [
    ["me", "harness"],
    ["harness", "pi"],
    ["harness", "server"],
    ["pi", "server"],
    ["pi", "files"],
    ["pi", "web"],
    ["server", "models"],
  ],
});
