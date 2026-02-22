import { Wind, Hand, Heart } from "lucide-react"

export type ModuleType = "calm" | "do"

export interface ModuleStep {
  icon: typeof Wind
  instruction: string
}

export interface ComprehensionCheck {
  question: string
  choices: string[]
  correctIndex: number
}

export interface TransferScenario {
  text: string
}

export interface PracticeModule {
  id: string
  title: string
  type: ModuleType
  icon: typeof Wind
  steps: ModuleStep[]
  comprehension: ComprehensionCheck
  transferScenarios: TransferScenario[]
  xpReward: number
}

export const modules: PracticeModule[] = [
  {
    id: "box-breathing",
    title: "Box Breathing",
    type: "calm",
    icon: Wind,
    steps: [
      { icon: Wind, instruction: "Breathe in slowly for 4 counts" },
      { icon: Wind, instruction: "Hold your breath for 4 counts" },
      { icon: Wind, instruction: "Breathe out slowly for 4 counts" },
      { icon: Wind, instruction: "Hold again for 4 counts" },
    ],
    comprehension: {
      question: "How many counts do you breathe in?",
      choices: ["2 counts", "4 counts"],
      correctIndex: 1,
    },
    transferScenarios: [
      { text: "Before a test at school" },
      { text: "When you feel angry at home" },
      { text: "Waiting at the doctor" },
    ],
    xpReward: 10,
  },
  {
    id: "ask-for-break",
    title: "Ask for a Break",
    type: "do",
    icon: Hand,
    steps: [
      { icon: Hand, instruction: "Notice that you feel upset or tired" },
      { icon: Hand, instruction: "Raise your hand or walk to your teacher" },
      { icon: Hand, instruction: "Say: Can I take a break, please?" },
    ],
    comprehension: {
      question: "What should you do first?",
      choices: ["Notice how you feel", "Walk away"],
      correctIndex: 0,
    },
    transferScenarios: [
      { text: "During a hard class at school" },
      { text: "When chores feel too much" },
    ],
    xpReward: 10,
  },
  {
    id: "feelings-check",
    title: "Feelings Check",
    type: "calm",
    icon: Heart,
    steps: [
      { icon: Heart, instruction: "Stop and close your eyes" },
      { icon: Heart, instruction: "Put your hand on your chest" },
      { icon: Heart, instruction: "Ask yourself: How do I feel right now?" },
      { icon: Heart, instruction: "Pick a word for your feeling" },
      { icon: Heart, instruction: "Tell someone or write it down" },
    ],
    comprehension: {
      question: "Where do you put your hand?",
      choices: ["On your head", "On your chest"],
      correctIndex: 1,
    },
    transferScenarios: [
      { text: "At lunch with friends" },
      { text: "Before going to bed" },
      { text: "When you feel confused" },
    ],
    xpReward: 10,
  },
]
