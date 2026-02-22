"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Wind, Hand, Heart, Brain, Shield } from "lucide-react"

interface GeneratedModule {
  titleEn: string
  titleEs: string
  type: "calm" | "do"
  steps: { icon: string; instructionEn: string; instructionEs: string }[]
  comprehension: { question: string; choices: string[]; correctIndex: number }
  transferScenarios: string[]
}

const sampleModules: Record<string, GeneratedModule> = {
  calm: {
    titleEn: "Body Scan Relaxation",
    titleEs: "Relajacion del cuerpo",
    type: "calm",
    steps: [
      { icon: "Brain", instructionEn: "Sit or lie down in a comfy spot", instructionEs: "Sientate o acuestate en un lugar comodo" },
      { icon: "Hand", instructionEn: "Close your eyes and breathe slowly", instructionEs: "Cierra los ojos y respira despacio" },
      { icon: "Heart", instructionEn: "Think about your toes. Are they tense? Let them relax", instructionEs: "Piensa en tus dedos de los pies. Relajalos" },
      { icon: "Shield", instructionEn: "Move up to your legs, belly, arms, and face", instructionEs: "Sube a tus piernas, barriga, brazos y cara" },
      { icon: "Wind", instructionEn: "Take one big breath and open your eyes", instructionEs: "Respira hondo y abre los ojos" },
    ],
    comprehension: {
      question: "What is the first thing you do?",
      choices: ["Run around", "Sit or lie down in a comfy spot"],
      correctIndex: 1,
    },
    transferScenarios: [
      "Before bed when you feel restless",
      "After a long school day",
      "When you feel tense or worried",
    ],
  },
  do: {
    titleEn: "Asking for Help",
    titleEs: "Pedir ayuda",
    type: "do",
    steps: [
      { icon: "Brain", instructionEn: "Notice you are stuck or confused", instructionEs: "Nota que estas atascado o confundido" },
      { icon: "Hand", instructionEn: "Find a trusted person nearby", instructionEs: "Busca a una persona de confianza" },
      { icon: "Heart", instructionEn: "Say: I need help with this, please", instructionEs: "Di: Necesito ayuda con esto, por favor" },
    ],
    comprehension: {
      question: "Who should you ask for help?",
      choices: ["A trusted person", "A stranger on the street"],
      correctIndex: 0,
    },
    transferScenarios: [
      "When homework is too hard",
      "When you get lost in a store",
    ],
  },
}

const iconMap: Record<string, typeof Wind> = {
  Wind,
  Hand,
  Heart,
  Brain,
  Shield,
}

export function GenerateModuleTab() {
  const [goal, setGoal] = useState("")
  const [moduleType, setModuleType] = useState<string>("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generated, setGenerated] = useState<GeneratedModule | null>(null)
  const [isSaved, setIsSaved] = useState(false)

  const handleGenerate = () => {
    if (!goal || !moduleType) return
    setIsGenerating(true)
    setIsSaved(false)
    setGenerated(null)
    setTimeout(() => {
      setGenerated(sampleModules[moduleType] || sampleModules.calm)
      setIsGenerating(false)
    }, 2000)
  }

  const handleRegenerate = () => {
    setGenerated(null)
    setIsSaved(false)
    handleGenerate()
  }

  const handleSave = () => {
    setIsSaved(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <Card className="rounded-2xl bg-card p-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="clinical-goal" className="text-sm font-semibold text-card-foreground">
              Clinical Goal
            </label>
            <Input
              id="clinical-goal"
              placeholder="e.g., Box breathing for acute anxiety"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="rounded-xl"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="module-type" className="text-sm font-semibold text-card-foreground">
              Module Type
            </label>
            <Select value={moduleType} onValueChange={setModuleType}>
              <SelectTrigger id="module-type" className="w-full rounded-xl">
                <SelectValue placeholder="Select type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="calm">Calm (Regulation)</SelectItem>
                <SelectItem value="do">Do (Skill Building)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={handleGenerate}
            disabled={!goal || !moduleType || isGenerating}
            className="h-12 rounded-2xl text-base font-semibold"
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <Spinner className="size-5" /> Generating...
              </span>
            ) : (
              "Generate with AI 🤖"
            )}
          </Button>
        </div>
      </Card>

      {/* Preview */}
      {generated && (
        <Card className="rounded-2xl bg-card p-6">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-card-foreground">{generated.titleEn}</h3>
                <Badge
                  className={`rounded-lg ${
                    generated.type === "calm"
                      ? "bg-[#dcfce7] text-[#16a34a]"
                      : "bg-[#dbeafe] text-[#3b82f6]"
                  }`}
                >
                  {generated.type}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground italic">{generated.titleEs}</p>
            </div>

            {/* Steps */}
            <div className="flex flex-col gap-3">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Steps</h4>
              {generated.steps.map((step, i) => {
                const StepIcon = iconMap[step.icon] || Wind
                return (
                  <div key={i} className="flex items-start gap-3 rounded-xl bg-muted p-3">
                    <StepIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div className="flex flex-col gap-0.5">
                      <p className="text-sm font-medium text-foreground">{step.instructionEn}</p>
                      <p className="text-xs text-muted-foreground italic">{step.instructionEs}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Comprehension */}
            <div className="flex flex-col gap-2">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Comprehension Check</h4>
              <p className="text-sm font-medium text-foreground">{generated.comprehension.question}</p>
              <div className="flex flex-col gap-1">
                {generated.comprehension.choices.map((c, i) => (
                  <span
                    key={i}
                    className={`text-sm ${
                      i === generated.comprehension.correctIndex
                        ? "font-semibold text-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {i === generated.comprehension.correctIndex ? "✓ " : "  "}{c}
                  </span>
                ))}
              </div>
            </div>

            {/* Transfer */}
            <div className="flex flex-col gap-2">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Transfer Scenarios</h4>
              <ul className="flex flex-col gap-1">
                {generated.transferScenarios.map((s, i) => (
                  <li key={i} className="text-sm text-foreground">• {s}</li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                disabled={isSaved}
                className="h-12 flex-1 rounded-2xl text-base font-semibold"
              >
                {isSaved ? "Saved ✓" : "Save Module"}
              </Button>
              <Button
                variant="outline"
                onClick={handleRegenerate}
                className="h-12 flex-1 rounded-2xl border-2 border-primary text-base font-semibold text-primary hover:bg-accent hover:text-primary"
              >
                Regenerate
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
