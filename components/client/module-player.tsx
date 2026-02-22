"use client"

import { useState } from "react"
import { ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { PracticeModule } from "@/lib/modules-data"

type Phase = "steps" | "comprehension" | "transfer" | "complete"

interface ModulePlayerProps {
  module: PracticeModule
  onComplete: (xp: number) => void
  onBack: () => void
}

export function ModulePlayer({ module, onComplete, onBack }: ModulePlayerProps) {
  const [phase, setPhase] = useState<Phase>("steps")
  const [currentStep, setCurrentStep] = useState(0)
  const [showCheck, setShowCheck] = useState(false)
  const [comprehensionResult, setComprehensionResult] = useState<"correct" | "wrong" | null>(null)

  const handleStepDone = () => {
    setShowCheck(true)
    setTimeout(() => {
      setShowCheck(false)
      if (currentStep < module.steps.length - 1) {
        setCurrentStep(currentStep + 1)
      } else {
        setPhase("comprehension")
      }
    }, 600)
  }

  const handleComprehensionAnswer = (index: number) => {
    if (index === module.comprehension.correctIndex) {
      setComprehensionResult("correct")
      setTimeout(() => setPhase("transfer"), 1200)
    } else {
      setComprehensionResult("wrong")
      setTimeout(() => setComprehensionResult(null), 1500)
    }
  }

  const handleFinish = () => {
    setPhase("complete")
  }

  if (phase === "complete") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-12 text-center">
        <span className="text-6xl" role="img" aria-label="Star">🌟</span>
        <h2 className="text-2xl font-bold text-foreground">You did it!</h2>
        <div className="flex items-center gap-2 rounded-2xl bg-accent px-4 py-2">
          <span className="text-lg font-bold text-primary">+{module.xpReward} XP</span>
        </div>
        <Button
          onClick={() => onComplete(module.xpReward)}
          className="h-14 w-full max-w-xs rounded-2xl text-lg font-semibold"
        >
          Back to My Day
        </Button>
      </div>
    )
  }

  if (phase === "transfer") {
    return (
      <div className="flex flex-1 flex-col px-4 pb-6">
        <div className="flex items-center gap-3 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="rounded-2xl"
            aria-label="Go back"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <h2 className="text-lg font-bold text-foreground">{module.title}</h2>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
          <h3 className="text-xl font-bold text-foreground">
            Where else can you use this?
          </h3>
          <div className="flex w-full flex-col gap-3">
            {module.transferScenarios.map((scenario, i) => (
              <Card key={i} className="rounded-2xl border-2 border-accent bg-card p-4">
                <p className="text-base font-medium text-card-foreground">{scenario.text}</p>
              </Card>
            ))}
          </div>
          <Button
            onClick={handleFinish}
            className="mt-4 h-14 w-full max-w-xs rounded-2xl text-lg font-semibold"
          >
            {"Done!"}
          </Button>
        </div>
      </div>
    )
  }

  if (phase === "comprehension") {
    return (
      <div className="flex flex-1 flex-col px-4 pb-6">
        <div className="flex items-center gap-3 py-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="rounded-2xl"
            aria-label="Go back"
          >
            <ArrowLeft className="size-5" />
          </Button>
          <h2 className="text-lg font-bold text-foreground">{module.title}</h2>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
          {comprehensionResult === "correct" ? (
            <div className="flex flex-col items-center gap-4">
              <span className="text-6xl" role="img" aria-label="Celebration">🎉</span>
              <h3 className="text-2xl font-bold text-primary">Great job!</h3>
            </div>
          ) : (
            <>
              <h3 className="text-xl font-bold text-foreground">
                {module.comprehension.question}
              </h3>
              {comprehensionResult === "wrong" && (
                <p className="text-base font-medium text-destructive">
                  {"Let's try again"}
                </p>
              )}
              <div className="flex w-full flex-col gap-3">
                {module.comprehension.choices.map((choice, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    onClick={() => handleComprehensionAnswer(i)}
                    className="h-14 rounded-2xl border-2 text-lg font-semibold"
                  >
                    {choice}
                  </Button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  // Steps phase
  const step = module.steps[currentStep]
  const StepIcon = step.icon

  return (
    <div className="flex flex-1 flex-col px-4 pb-6">
      <div className="flex items-center gap-3 py-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-2xl"
          aria-label="Go back"
        >
          <ArrowLeft className="size-5" />
        </Button>
        <h2 className="text-lg font-bold text-foreground">{module.title}</h2>
        <span className="ml-auto text-sm text-muted-foreground">
          {currentStep + 1}/{module.steps.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
        {showCheck ? (
          <div className="flex size-16 items-center justify-center rounded-full bg-primary">
            <Check className="size-8 text-primary-foreground" />
          </div>
        ) : (
          <StepIcon className="size-16 text-primary" />
        )}
        <p className="text-xl font-bold text-foreground">{step.instruction}</p>
        <Button
          onClick={handleStepDone}
          disabled={showCheck}
          className="h-14 w-full max-w-xs rounded-2xl text-lg font-semibold"
        >
          {"Done ✓"}
        </Button>
      </div>
    </div>
  )
}
