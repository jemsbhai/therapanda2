"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronDown, ChevronUp } from "lucide-react"

interface ClientModule {
  name: string
  completion: number
}

interface ClientData {
  name: string
  mood: string
  lastPractice: string
  streak: number
  modulesCompleted: number
  assignedModules: ClientModule[]
  comprehensionRate: string
  weeklyActivity: boolean[]
}

const clients: ClientData[] = [
  {
    name: "Alex M.",
    mood: "🙂",
    lastPractice: "Today",
    streak: 5,
    modulesCompleted: 12,
    assignedModules: [
      { name: "Box Breathing", completion: 100 },
      { name: "Feelings Check", completion: 80 },
      { name: "Ask for a Break", completion: 40 },
    ],
    comprehensionRate: "4/5 passed",
    weeklyActivity: [true, true, false, true, true, false, false],
  },
  {
    name: "Jordan R.",
    mood: "😟",
    lastPractice: "Yesterday",
    streak: 2,
    modulesCompleted: 7,
    assignedModules: [
      { name: "Box Breathing", completion: 100 },
      { name: "Body Scan", completion: 50 },
    ],
    comprehensionRate: "3/4 passed",
    weeklyActivity: [false, true, true, false, false, false, false],
  },
  {
    name: "Sam T.",
    mood: "😊",
    lastPractice: "Today",
    streak: 8,
    modulesCompleted: 23,
    assignedModules: [
      { name: "Box Breathing", completion: 100 },
      { name: "Ask for a Break", completion: 100 },
      { name: "Feelings Check", completion: 90 },
      { name: "Body Scan", completion: 60 },
    ],
    comprehensionRate: "5/5 passed",
    weeklyActivity: [true, true, true, true, true, true, false],
  },
]

const weekLabels = ["M", "T", "W", "T", "F", "S", "S"]

export function MyClientsTab() {
  const [expandedClient, setExpandedClient] = useState<string | null>(null)

  const toggleClient = (name: string) => {
    setExpandedClient(expandedClient === name ? null : name)
  }

  return (
    <div className="flex flex-col gap-4">
      {clients.map((client) => {
        const isExpanded = expandedClient === client.name
        return (
          <Card key={client.name} className="rounded-2xl bg-card overflow-hidden">
            {/* Client summary */}
            <button
              className="flex w-full items-center gap-4 p-4 text-left"
              onClick={() => toggleClient(client.name)}
              aria-expanded={isExpanded}
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-2xl">
                {client.mood}
              </div>
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-base font-bold text-card-foreground">{client.name}</span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span>Last: {client.lastPractice}</span>
                  <span>Streak: {client.streak}d</span>
                  <span>{client.modulesCompleted} done</span>
                </div>
              </div>
              {isExpanded ? (
                <ChevronUp className="size-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="size-5 text-muted-foreground" />
              )}
            </button>

            {/* Expanded details */}
            {isExpanded && (
              <div className="flex flex-col gap-5 border-t border-border px-4 py-4">
                {/* Assigned Modules */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Assigned Modules
                  </h4>
                  {client.assignedModules.map((mod) => (
                    <div key={mod.name} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">{mod.name}</span>
                        <span className="text-xs text-muted-foreground">{mod.completion}%</span>
                      </div>
                      <Progress value={mod.completion} className="h-2" />
                    </div>
                  ))}
                </div>

                {/* Comprehension */}
                <div className="flex flex-col gap-1">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    Comprehension Check
                  </h4>
                  <span className="text-sm font-medium text-foreground">{client.comprehensionRate}</span>
                </div>

                {/* Weekly Activity */}
                <div className="flex flex-col gap-2">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                    This Week
                  </h4>
                  <div className="flex items-center gap-2">
                    {weekLabels.map((day, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div
                          className={`size-8 rounded-lg ${
                            client.weeklyActivity[i]
                              ? "bg-primary"
                              : "bg-muted"
                          }`}
                        />
                        <span className="text-xs text-muted-foreground">{day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="h-10 rounded-2xl text-sm font-semibold">
                  Assign New Module
                </Button>
              </div>
            )}
          </Card>
        )
      })}
    </div>
  )
}
