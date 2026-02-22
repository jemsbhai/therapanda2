"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

const moods = [
  { emoji: "😢", label: "Very sad", value: 1 },
  { emoji: "😟", label: "Sad", value: 2 },
  { emoji: "😐", label: "Okay", value: 3 },
  { emoji: "🙂", label: "Good", value: 4 },
  { emoji: "😊", label: "Great", value: 5 },
]

const phases = ["Breathe In...", "Hold...", "Breathe Out...", "Hold..."]
const PHASE_DURATION = 4000 // 4 seconds per phase
const TOTAL_CYCLES = 4

interface HelpNowTabProps {
  onLeave: () => void
}

export function HelpNowTab({ onLeave }: HelpNowTabProps) {
  const [currentPhase, setCurrentPhase] = useState(0)
  const [cycleCount, setCycleCount] = useState(1)
  const [isComplete, setIsComplete] = useState(false)
  const [postMood, setPostMood] = useState<number | null>(null)

  const advancePhase = useCallback(() => {
    setCurrentPhase((prev) => {
      const next = (prev + 1) % 4
      if (next === 0) {
        setCycleCount((c) => {
          if (c >= TOTAL_CYCLES) {
            setIsComplete(true)
            return c
          }
          return c + 1
        })
      }
      return next
    })
  }, [])

  useEffect(() => {
    if (isComplete) return
    const timer = setInterval(advancePhase, PHASE_DURATION)
    return () => clearInterval(timer)
  }, [isComplete, advancePhase])

  if (isComplete) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-[#f0fdf4] px-6 text-center">
        <span className="text-6xl" role="img" aria-label="Celebration">🎉</span>
        <h2 className="text-2xl font-bold text-foreground">
          You did great!
        </h2>
        <p className="text-lg text-muted-foreground">Feeling better?</p>
        <div className="flex items-center gap-3">
          {moods.map((mood) => (
            <button
              key={mood.value}
              onClick={() => setPostMood(mood.value)}
              className={`flex size-14 items-center justify-center rounded-2xl text-2xl transition-all ${
                postMood === mood.value
                  ? "ring-3 ring-primary bg-accent scale-110"
                  : "bg-card hover:bg-accent"
              }`}
              aria-label={mood.label}
            >
              {mood.emoji}
            </button>
          ))}
        </div>
        <Button
          onClick={onLeave}
          className="mt-4 h-14 w-full max-w-xs rounded-2xl text-lg font-semibold"
        >
          Back to My Day
        </Button>
      </div>
    )
  }

  // Determine circle animation: phase 0 = expand, 1 = hold expanded, 2 = contract, 3 = hold contracted
  const isExpanded = currentPhase === 0 || currentPhase === 1

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center bg-[#f0fdf4] px-6">
      {/* Leave button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onLeave}
        className="absolute top-4 right-4 rounded-2xl text-muted-foreground"
        aria-label="Leave"
      >
        <X className="size-5" />
      </Button>

      <div className="flex flex-col items-center gap-8 text-center">
        <h2 className="text-2xl font-bold text-foreground">
          {"Let's calm down together 🐼"}
        </h2>

        {/* Breathing Circle */}
        <div className="flex items-center justify-center" style={{ width: 200, height: 200 }}>
          <div
            className="rounded-full bg-primary/20 transition-all ease-in-out"
            style={{
              width: isExpanded ? 200 : 100,
              height: isExpanded ? 200 : 100,
              transitionDuration: `${PHASE_DURATION}ms`,
              boxShadow: isExpanded
                ? "0 0 60px rgba(22, 163, 74, 0.3)"
                : "0 0 20px rgba(22, 163, 74, 0.15)",
            }}
          >
            <div
              className="flex size-full items-center justify-center rounded-full bg-primary/40 transition-all ease-in-out"
              style={{
                transitionDuration: `${PHASE_DURATION}ms`,
              }}
            >
              <div
                className="flex items-center justify-center rounded-full bg-primary transition-all ease-in-out"
                style={{
                  width: isExpanded ? 80 : 40,
                  height: isExpanded ? 80 : 40,
                  transitionDuration: `${PHASE_DURATION}ms`,
                }}
              />
            </div>
          </div>
        </div>

        <p className="text-xl font-bold text-primary">
          {phases[currentPhase]}
        </p>

        <p className="text-sm text-muted-foreground">
          Breath {cycleCount} of {TOTAL_CYCLES}
        </p>
      </div>
    </div>
  )
}
