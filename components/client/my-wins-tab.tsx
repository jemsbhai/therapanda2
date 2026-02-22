"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const weekDays = ["M", "T", "W", "T", "F", "S", "S"]
const streakData = [true, true, true, true, true, false, false] // Mon-Fri practiced

const badges = [
  { label: "First Practice", icon: "⭐", earned: true },
  { label: "3-Day Streak", icon: "🔥", earned: true },
  { label: "Calm Master", icon: "🧘", earned: false },
]

interface MyWinsTabProps {
  xp: number
  level: number
  completedModules: string[]
}

export function MyWinsTab({ xp, level, completedModules }: MyWinsTabProps) {
  const xpForNextLevel = 100
  const xpProgress = (xp % xpForNextLevel)

  return (
    <div className="flex flex-col gap-6 px-4 pb-6 pt-4">
      <h2 className="text-2xl font-bold text-foreground">
        {"My Wins 🏆"}
      </h2>

      {/* Level / XP */}
      <Card className="rounded-2xl bg-card p-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-card-foreground">
              Level {level}
            </span>
            <span className="text-sm text-muted-foreground">
              {xpProgress} / {xpForNextLevel} XP
            </span>
          </div>
          <Progress value={(xpProgress / xpForNextLevel) * 100} className="h-3" />
        </div>
      </Card>

      {/* Today */}
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-bold text-foreground">Today</h3>
        {completedModules.length === 0 ? (
          <Card className="rounded-2xl bg-card p-4">
            <p className="text-center text-base text-muted-foreground">
              No modules done yet. Go practice!
            </p>
          </Card>
        ) : (
          completedModules.map((id) => (
            <Card key={id} className="flex items-center gap-3 rounded-2xl bg-card p-4">
              <span className="text-lg text-primary" aria-hidden="true">✓</span>
              <span className="text-base font-medium text-card-foreground capitalize">
                {id.replace(/-/g, " ")}
              </span>
            </Card>
          ))
        )}
      </div>

      {/* This Week - Streak */}
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-bold text-foreground">This Week</h3>
        <Card className="rounded-2xl bg-card p-4">
          <div className="flex items-center justify-between">
            {weekDays.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex size-10 items-center justify-center rounded-full text-sm font-bold ${
                    streakData[i]
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {streakData[i] ? "✓" : ""}
                </div>
                <span className="text-xs text-muted-foreground">{day}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Badges */}
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-bold text-foreground">Badges</h3>
        <div className="flex flex-col gap-3">
          {badges.map((badge) => (
            <Card
              key={badge.label}
              className={`flex items-center gap-3 rounded-2xl p-4 ${
                badge.earned ? "bg-card" : "bg-muted opacity-50"
              }`}
            >
              <span className="text-2xl">{badge.icon}</span>
              <span className={`text-base font-medium ${
                badge.earned ? "text-card-foreground" : "text-muted-foreground"
              }`}>
                {badge.label}
              </span>
              {!badge.earned && (
                <span className="ml-auto text-xs text-muted-foreground">Locked</span>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
