export type Outcome = "oops" | "calm" | "cheer";
export type Tone = "coral" | "sky" | "sprout" | "sunny" | "lavender";
export type SceneKind = "blocks" | "crayons" | "game" | "queue" | "words" | "cookies";
export type ChoiceIcon =
  | "grab"
  | "breath"
  | "ask"
  | "trade"
  | "stomp"
  | "highfive"
  | "push"
  | "shout"
  | "kind"
  | "thumb";

export type LessonChoice = {
  id: string;
  label: string;
  tone: Tone;
  icon: ChoiceIcon;
  outcome: Outcome;
  reply: string;
};

export type Lesson = {
  id: string;
  title: string;
  reason: string;
  props: string;
  scene: SceneKind;
  /** What GG says to open the story. */
  story: string;
  choices: readonly [LessonChoice, LessonChoice, LessonChoice];
  rhyme: readonly [string, string];
  backup: readonly [string, string, string];
  quest: { title: string; steps: readonly [string, string, string] };
  transcript: string;
  summary: string;
  aaravNote: string;
  anayaNote: string;
};

export const MOODS = [
  { id: "fired-up", label: "Fired Up", tone: "coral" },
  { id: "left-out", label: "Left Out", tone: "sky" },
  { id: "impatient", label: "Impatient", tone: "sunny" },
] as const;
export type MoodId = (typeof MOODS)[number]["id"];

export const MOOD_REPLY = "Yeah! That feels super annoying. What should I do?";
export const MOVE_PROMPT = "Squad, what's the move?";

export const LESSONS: readonly Lesson[] = [
  {
    id: "shared-blocks",
    title: "Shared Blocks & Handling a Loss",
    reason: "Last week's waiting-turns session got a little tricky.",
    props: "Classroom blocks / crayons",
    scene: "blocks",
    story: "Oof, my tower crashed! Squad, how is GG feeling?",
    choices: [
      {
        id: "snatch",
        label: "Snatch a block",
        tone: "coral",
        icon: "grab",
        outcome: "oops",
        reply: "Oops… that hurt my friend's feelings. Wanna rewind?",
      },
      {
        id: "reset",
        label: "Take a quick reset",
        tone: "sky",
        icon: "breath",
        outcome: "calm",
        reply: "Smart move! Quick reset keeps us cool.",
      },
      {
        id: "ask",
        label: "Ask for a turn",
        tone: "sprout",
        icon: "ask",
        outcome: "cheer",
        reply: "Pro move! That's actual teamwork.",
      },
    ],
    rhyme: ["Tower fell? Take a beat —", "breathe in slow, keep it sweet."],
    backup: [
      "Build a small block tower on your desk and let it fall. Ask: “How would you feel if this was yours?”",
      "Show three moves with your hands — snatch, slow breath, ask for a turn. The class gives a thumbs-up for the kind one.",
      "Pairs build one tower with 10 blocks, taking turns. When it falls, everyone says “Good game!” and rebuilds.",
    ],
    quest: {
      title: "Wobble Tower",
      steps: [
        "Pick 10 blocks or spoons at dinner",
        "Take turns placing one each",
        "When it wobbles, high-five & say 'Good Game!'",
      ],
    },
    transcript:
      "Today we did the Shared Blocks game. Most of the class did great. Aarav got upset when his tower fell, so we used the Quick Calm Reset and he bounced back. Anaya was super helpful sharing her pieces.",
    summary:
      "Today Class 1-B played the Shared Blocks game and practised what to do when something we built falls down. The class tried a slow balloon breath and asking for a turn instead of grabbing. Most children handled it really well.",
    aaravNote:
      "Aarav felt big frustration when his tower fell today. He joined our Quick Calm Reset, took three balloon breaths and bounced back to rebuild with a friend. A calm high-five at home would mean a lot.",
    anayaNote:
      "Anaya was a wonderful teammate today. She shared her blocks without being asked and helped a friend rebuild after a fall.",
  },
  {
    id: "fair-trades",
    title: "Sharing & Fair Trades",
    reason: "A few crayon tug-of-wars popped up at art time this week.",
    props: "Crayons / any two toys",
    scene: "crayons",
    story: "My friend has the only purple crayon and I need it! Squad, how is GG feeling?",
    choices: [
      {
        id: "grab",
        label: "Grab the purple",
        tone: "coral",
        icon: "grab",
        outcome: "oops",
        reply: "Oops… now my friend can't finish their drawing. Wanna rewind?",
      },
      {
        id: "breathe",
        label: "Breathe, then wait",
        tone: "sky",
        icon: "breath",
        outcome: "calm",
        reply: "Nice. A slow breath makes waiting way easier.",
      },
      {
        id: "trade",
        label: "Offer a trade",
        tone: "sprout",
        icon: "trade",
        outcome: "cheer",
        reply: "Fair trade! Now we both get to finish.",
      },
    ],
    rhyme: ["Want a turn? Make a trade —", "that's how a good deal is made."],
    backup: [
      "Hold up two crayons. Ask: “What can I do if my friend has the colour I want?”",
      "Act out grabbing, then a fair trade (“Can I swap my green for your purple?”). Ask which one felt better.",
      "Pairs draw one picture with only four crayons between them, trading with the words “Swap with me?”",
    ],
    quest: {
      title: "Swap Shop",
      steps: [
        "Each pick 3 small things from around the house",
        "Trade one at a time using “Swap with me?”",
        "Shake hands on every fair trade",
      ],
    },
    transcript:
      "Today we did the Fair Trades game with crayons. The class picked up swapping really quickly. Aarav wanted the purple crayon and got upset, but after a slow breath he offered a trade all by himself. Anaya reminded her table to say swap with me.",
    summary:
      "Today Class 1-B practised sharing with fair trades. Instead of grabbing, the children tried asking “Swap with me?” and offering something in return. Lots of happy swaps at the art table.",
    aaravNote:
      "Aarav really wanted the purple crayon today and felt upset at first. After one slow breath he offered a trade on his own, and it worked. He looked very proud of that.",
    anayaNote:
      "Anaya helped her whole table remember the words “Swap with me?” today. She was patient and kind with every trade.",
  },
  {
    id: "losing-cool",
    title: "Losing Without Losing Cool",
    reason: "Game time ended with a few big feelings last session.",
    props: "A dice or any quick game",
    scene: "game",
    story: "I just lost the game and it feels so unfair! Squad, how is GG feeling?",
    choices: [
      {
        id: "flip",
        label: "Flip the board",
        tone: "coral",
        icon: "push",
        outcome: "oops",
        reply: "Oops… now nobody gets to play. Wanna rewind?",
      },
      {
        id: "breathe",
        label: "Balloon breath",
        tone: "sky",
        icon: "breath",
        outcome: "calm",
        reply: "Good call. The big feeling shrinks when I breathe.",
      },
      {
        id: "gg",
        label: "Say 'Good game!'",
        tone: "sprout",
        icon: "highfive",
        outcome: "cheer",
        reply: "GG! Losing happens. Being a good sport is the real win.",
      },
    ],
    rhyme: ["Lost the round? That's okay —", "say 'Good game' and play away."],
    backup: [
      "Play one round of rock-paper-scissors with a child. Lose on purpose and ask: “What could I do now?”",
      "Show two endings — stomping off, or a breath and “Good game!” The class picks the one that keeps the game going.",
      "Pairs play three quick rounds. After each one, both players high-five and say “Good game!”",
    ],
    quest: {
      title: "Good Game Round",
      steps: [
        "Play 3 rounds of rock-paper-scissors",
        "Whoever loses takes one slow breath",
        "Both say 'Good Game!' and high-five",
      ],
    },
    transcript:
      "Today we did the Losing Without Losing Cool game. The class loved the good game high-fives. Aarav lost a round and was upset, so we did the Quick Calm Reset together and he came back to play again. Anaya cheered for her partner even when she lost.",
    summary:
      "Today Class 1-B practised losing a game and staying cool. The children played quick rounds and finished each one with a breath, a high-five and “Good game!”",
    aaravNote:
      "Aarav lost a round today and felt upset. He joined the Quick Calm Reset with the class and then chose to come back and play again, which took real courage.",
    anayaNote:
      "Anaya cheered for her partner today even when she lost the round. She set a lovely example of being a good sport.",
  },
  {
    id: "waiting-turn",
    title: "Waiting Your Turn",
    reason: "Lining up has been the trickiest part of the day lately.",
    props: "A ball or beanbag",
    scene: "queue",
    story: "The line for the ball is SO long and I want my turn now! Squad, how is GG feeling?",
    choices: [
      {
        id: "cut",
        label: "Cut the line",
        tone: "coral",
        icon: "push",
        outcome: "oops",
        reply: "Oops… my friends were waiting too. Wanna rewind?",
      },
      {
        id: "count",
        label: "Breathe and count",
        tone: "sky",
        icon: "breath",
        outcome: "calm",
        reply: "Counting breaths makes the wait feel shorter.",
      },
      {
        id: "cheer",
        label: "Cheer for a friend",
        tone: "sprout",
        icon: "highfive",
        outcome: "cheer",
        reply: "Yes! Cheering makes waiting fun, and my turn came anyway.",
      },
    ],
    rhyme: ["Line is long? Count to three —", "your turn's coming, wait and see."],
    backup: [
      "Hold a ball and ask: “Everyone wants a turn. What can we do while we wait?”",
      "Practise together: three slow breaths, then quietly cheer for whoever has the ball.",
      "Sit in a circle and pass the ball. Whoever is waiting counts breaths or cheers. Stop when all have had a turn.",
    ],
    quest: {
      title: "Pass & Cheer",
      steps: [
        "Sit in a circle with one ball or soft toy",
        "Pass it round — only the holder speaks",
        "Everyone waiting cheers for the holder",
      ],
    },
    transcript:
      "Today we did the Waiting Your Turn game with the ball. The line stayed calm for most of the class. Aarav found the wait hard and stepped out of line, so we used the Quick Calm Reset and he rejoined. Anaya counted breaths with the children next to her.",
    summary:
      "Today Class 1-B practised waiting for a turn. The children tried counting slow breaths and cheering for the friend whose turn it was. The line stayed calm and friendly.",
    aaravNote:
      "Aarav found the wait hard today and stepped out of line. After the Quick Calm Reset he rejoined and waited for his turn, counting his breaths.",
    anayaNote:
      "Anaya counted breaths with the children next to her in line today, which helped everyone wait a little more easily.",
  },
  {
    id: "kind-tone",
    title: "Cool Words, Kind Tone",
    reason: "Voices got loud during group work this week.",
    props: "No props needed",
    scene: "words",
    story: "Someone bumped my drawing and I want to yell! Squad, how is GG feeling?",
    choices: [
      {
        id: "yell",
        label: "Yell at them",
        tone: "coral",
        icon: "shout",
        outcome: "oops",
        reply: "Oops… yelling made my friend feel small. Wanna rewind?",
      },
      {
        id: "pause",
        label: "Pause and breathe",
        tone: "sky",
        icon: "breath",
        outcome: "calm",
        reply: "Pausing first helps me find better words.",
      },
      {
        id: "say",
        label: "Say it kindly",
        tone: "sprout",
        icon: "kind",
        outcome: "cheer",
        reply: "“Please be careful.” Clear words, kind tone. Nailed it.",
      },
    ],
    rhyme: ["Words get hot? Slow them down —", "kind and clear will turn it round."],
    backup: [
      "Say “Stop it!” in a loud voice, then “Please be careful” in a calm one. Ask which is easier to listen to.",
      "The class repeats three cool phrases: “Please stop.” “I don't like that.” “Can we fix it?”",
      "Pairs take turns practising one cool phrase in a calm voice while the partner gives a thumbs-up.",
    ],
    quest: {
      title: "Cool Voice Swap",
      steps: [
        "Pick one thing that bugged you today",
        "Say it once in a calm, clear voice",
        "The listener answers 'Thanks for telling me'",
      ],
    },
    transcript:
      "Today we did the Cool Words, Kind Tone game. The class practised three calm phrases and did really well. Aarav raised his voice when someone bumped his drawing, so we used the Quick Calm Reset and he tried again with please be careful. Anaya used a calm voice all through group work.",
    summary:
      "Today Class 1-B practised using cool words and a kind tone when something bothers us. The children learned three calm phrases: “Please stop,” “I don't like that,” and “Can we fix it?”",
    aaravNote:
      "Aarav raised his voice today when his drawing got bumped. After the Quick Calm Reset he tried again and said “Please be careful” in a calm voice.",
    anayaNote:
      "Anaya kept a calm, kind voice all through group work today, even when the table got noisy.",
  },
  {
    id: "hearing-no",
    title: "Hearing 'No' Calmly",
    reason: "“Not right now” moments were tough for a few friends.",
    props: "Snack plate or a favourite toy",
    scene: "cookies",
    story: "I asked for one more cookie and the answer was no! Squad, how is GG feeling?",
    choices: [
      {
        id: "stomp",
        label: "Stomp and shout",
        tone: "coral",
        icon: "stomp",
        outcome: "oops",
        reply: "Oops… stomping didn't change the answer. Wanna rewind?",
      },
      {
        id: "breathe",
        label: "Take a slow breath",
        tone: "sky",
        icon: "breath",
        outcome: "calm",
        reply: "A slow breath helps a 'no' feel smaller.",
      },
      {
        id: "okay",
        label: "Say 'Okay, later'",
        tone: "sprout",
        icon: "thumb",
        outcome: "cheer",
        reply: "“Okay, maybe later.” That's how the pros handle a no.",
      },
    ],
    rhyme: ["Heard a no? That's alright —", "breathe it out and hold on light."],
    backup: [
      "Ask a child to request something silly. Answer “Not right now,” and ask the class how that feels.",
      "Practise together: one slow breath, then “Okay, maybe later.”",
      "Pairs take turns asking and hearing “Not right now,” answering with a breath and “Okay, maybe later.”",
    ],
    quest: {
      title: "Okay, Later",
      steps: [
        "Pick a treat or game for later today",
        "Practise hearing 'Not right now' once",
        "Answer with a breath and 'Okay, later' — then enjoy it later!",
      ],
    },
    transcript:
      "Today we did the Hearing No Calmly game. The class practised okay maybe later and it went well. Aarav was upset when he heard no at snack time, so we used the Quick Calm Reset and he settled. Anaya said okay later straight away and helped her friend try it too.",
    summary:
      "Today Class 1-B practised hearing “no” or “not right now” calmly. The children tried one slow breath followed by “Okay, maybe later.”",
    aaravNote:
      "Aarav felt upset when he heard “no” at snack time today. After the Quick Calm Reset he settled and managed an “Okay, maybe later.”",
    anayaNote:
      "Anaya answered “Okay, later” straight away today and helped a friend try it too.",
  },
];

export const DEFAULT_LESSON_ID = "shared-blocks";

export function getLesson(id: string): Lesson {
  const found = LESSONS.find((l) => l.id === id);
  if (found) return found;
  const first = LESSONS[0];
  if (!first) throw new Error("No lessons configured");
  return first;
}
