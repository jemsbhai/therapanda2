"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { modules, type PracticeModule } from "@/lib/modules-data"

const moods = [
  { emoji: "😢", label: "Very sad", value: 1 },
  { emoji: "😟", label: "Sad", value: 2 },
  { emoji: "😐", label: "Okay", value: 3 },
  { emoji: "🙂", label: "Good", value: 4 },
  { emoji: "😊", label: "Great", value: 5 },
]

interface MyDayTabProps {
  selectedMood: number | null
  onMoodSelect: (mood: number) => void
  completedModules: string[]
  onModuleSelect: (module: PracticeModule) => void
}

export function MyDayTab({
  selectedMood,
  onMoodSelect,
  completedModules,
  onModuleSelect,
}: MyDayTabProps) {
  return (
    <div className="flex flex-col gap-6 px-4 pb-6 pt-4">
      <h2 className="text-2xl font-bold text-foreground">
        {"Hi there! 🐼"}
      </h2>

      {/* Mood Check-in */}
      <div className="flex flex-col gap-3">
        <p className="text-base font-medium text-muted-foreground">
          How are you feeling?
        </p>
        <div className="flex items-center justify-between gap-2">
          {moods.map((mood) => (
            <button
              key={mood.value}
              onClick={() => onMoodSelect(mood.value)}
              className={`flex size-14 items-center justify-center rounded-2xl text-2xl transition-all ${
                selectedMood === mood.value
                  ? "ring-3 ring-primary bg-accent scale-110"
                  : "bg-card hover:bg-accent"
              }`}
              aria-label={mood.label}
            >
              {mood.emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Today's Practice */}
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-bold text-foreground">
          {"Today's Practice"}
        </h3>
        <div className="flex flex-col gap-3">
          {modules.map((mod) => {
            const isCompleted = completedModules.includes(mod.id)
            const progressValue = isCompleted
              ? 100
              : 0
            const Icon = mod.icon

            return (
              <Card
                key={mod.id}
                className="cursor-pointer rounded-2xl border-2 border-transparent bg-card p-4 transition-all hover:border-primary/30 active:scale-[0.98]"
                onClick={() => onModuleSelect(mod)}
                role="button"
                tabIndex={0}
                aria-label={`Start ${mod.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    onModuleSelect(mod)
                  }
                }}
              >
                <div className="flex items-center gap-4">
                  <div className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${
                    mod.type === "calm" ? "bg-[#dcfce7]" : "bg-[#dbeafe]"
                  }`}>
                    <Icon className={`size-6 ${
                      mod.type === "calm" ? "text-[#16a34a]" : "text-[#3b82f6]"
                    }`} />
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-card-foreground">
                        {mod.title}
                      </span>
                      <Badge
                        className={`rounded-lg text-xs ${
                          mod.type === "calm"
                            ? "bg-[#dcfce7] text-[#16a34a]"
                            : "bg-[#dbeafe] text-[#3b82f6]"
                        }`}
                      >
                        {mod.type}
                      </Badge>
                      {isCompleted && (
                        <span className="ml-auto text-lg text-primary" aria-label="Completed">✓</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={progressValue}
                        className={`h-2 flex-1 ${
                          mod.type === "calm" ? "[&_[data-slot=progress-indicator]]:bg-[#16a34a]" : "[&_[data-slot=progress-indicator]]:bg-[#3b82f6]"
                        }`}
                      />
                      <span className="text-xs text-muted-foreground">
                        {isCompleted ? `${mod.steps.length}/${mod.steps.length}` : `0/${mod.steps.length}`} steps
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
