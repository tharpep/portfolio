export interface Lesson {
  id: string;
  title: string;
  text: string[];
}

export interface LessonGroup {
  name: string;
  lessons: Lesson[];
}

export const lessonGroups: LessonGroup[] = [
  {
    name: "Getting an AI to do what you want",
    lessons: [
      {
        id: "context-over-rules",
        title: "A stricter rule didn't help, but real context did",
        text: [
          "An AI sorting my notes kept splitting one note into several. I added a stricter rule and it kept splitting them. Giving it the real list of my projects fixed the project notes, though personal ones got slightly worse.",
          "Separately, 3 of its 84 replies couldn't be read by the program. Enforcing the reply format in code took that to 0 of 84.",
        ],
      },
      {
        id: "stop-with-code",
        title: "To make an AI stop, use code, not wording",
        text: ["An AI asked for something it had already been refused 144 times in one turn. With a clearer refusal it still reached 186. Then I had the program end the turn at the second refusal, and it never went past 2."],
      },
      {
        id: "look-it-up-first",
        title: "If a fact matters, have code put it in front of the AI",
        text: ["I asked an AI ten things it could have looked up. It looked once and made up seven answers. When the program did the lookup first and passed in the results, it had an answer for 8 of the 10."],
      },
      {
        id: "could-it-do-anything-else",
        title: "Before blaming the AI, check that it could do anything else",
        text: ["In one test an AI was free to choose when to finish, and it carried on in 34 of 35 runs. The cause was my program: it only ran the AI right after a new message came in, so it always had something to reply to."],
      },
      {
        id: "instructions-that-do-nothing",
        title: "Extra instructions can do nothing",
        text: ["I had four blocks of guidance in every prompt. I removed them one at a time across 24 test cases and couldn't detect a difference. Without them, prompts were 37% smaller. The test was too small to rule out a slight effect."],
      },
      {
        id: "less-thinking",
        title: "More thinking isn't always better",
        text: ["Turning off an AI's reasoning step cut filler by 53% and repeated phrases by 82% in everyday replies, and made them 17% shorter."],
      },
      {
        id: "hiding-context",
        title: "Showing an AI less to avoid confusion backfired",
        text: ["An AI was mixing up facts, so I hid its saved notes in case it was seeing too much. Wrong claims went up from 30% (21 of 70) to 58% (23 of 40). I dropped the idea."],
      },
    ],
  },
  {
    name: "Knowing whether it worked",
    lessons: [
      {
        id: "check-the-test",
        title: "When a test brings good news, check the test",
        text: ["Of 17 faults I found in one project, eight were in the measuring tools. Four of those had been reporting zero problems."],
      },
      {
        id: "one-run",
        title: "One run can fool you",
        text: ["A model passed four of six cases when I ran each once. With three runs of each, it passed 8 of 18."],
      },
      {
        id: "check-the-judge",
        title: "Check an AI judge as hard as what it judges",
        text: ["I used one AI to mark another's work with a yes or no. The judge was wrong on 21 of 30. Now it has to copy out the words it's counting, so I can check them."],
      },
      {
        id: "what-else-is-running",
        title: "Before blaming a slow tool, check what else is running",
        text: ["A program suddenly got slow. Something else was being installed on the same machine."],
      },
    ],
  },
  {
    name: "Working with several agents",
    lessons: [
      {
        id: "shared-parts-first",
        title: "Ten agents can build at once, if the shared parts come first",
        text: ["Ten coding agents built parts of one app in about 26 minutes with no conflicts. The shared parts were settled before they started, and each agent had its own file."],
      },
      {
        id: "facts-and-opinions",
        title: "Give a new session the facts, and label old plans as opinions",
        text: ["A new AI session can't tell what exists from what someone once planned, unless the notes say which is which."],
      },
    ],
  },
  {
    name: "Deciding what to build",
    lessons: [
      {
        id: "experiment",
        title: "Build things to find out if they're practical",
        text: ["I like ideating, and building is fun, so I'm always adding and removing things in Sazed to test what would actually be practical. Some of it may never end up being used."],
      },
      {
        id: "because-ai-can",
        title: "Don't build a feature just because AI can do it",
        text: ["Building it is quick. I still have to understand it and maintain it."],
      },
      {
        id: "the-setup-trap",
        title: "It's easy to build your AI setup instead of the thing it was for",
        text: ["There's always another prompt or tool to improve, and that time comes out of the actual project."],
      },
    ],
  },
];

const homeLessonIds = ["stop-with-code", "check-the-test", "experiment"];

export const getHomeLessons = () => {
  const all = lessonGroups.flatMap((group) => group.lessons);
  return homeLessonIds.map((id) => {
    const lesson = all.find((item) => item.id === id);
    if (!lesson) throw new Error(`[lessons] no lesson "${id}" for the home page`);
    return lesson;
  });
};
