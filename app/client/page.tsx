"use client"

import { useState } from "react"
import { Home, Heart, Trophy } from "lucide-react"
import { MyDayTab } from "@/components/client/my-day-tab"
import { HelpNowTab } from "@/components/client/help-now-tab"
import { MyWinsTab } from "@/components/client/my-wins-tab"
import { ModulePlayer } from "@/components/client/module-player"
import type { PracticeModule } from "@/lib/modules-data"

type Tab = "myday" | "helpnow" | "mywins"

export default function ClientPage() {
  const [activeTab, setActiveTab] = useState<Tab>("myday")
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [completedModules, setCompletedModules] = useState<string[]>([])
  const [xp, setXp] = useState(45)
  const [level, setLevel] = useState(2)
  const [activeModule, setActiveModule] = useState<PracticeModule | null>(null)

  const handleModuleComplete = (earnedXp: number) => {
    if (activeModule) {
      setCompletedModules((prev) =>
        prev.includes(activeModule.id) ? prev : [...prev, activeModule.id]
      )
      const newXp = xp + earnedXp
      if (newXp >= 100) {
        setLevel((l) => l + 1)
        setXp(newXp - 100)
      } else {
        setXp(newXp)
      }
    }
    setActiveModule(null)
  }

  const handleModuleBack = () => {
    setActiveModule(null)
  }

  // If a module is active, show the module player
  if (activeModule) {
    return (
      <div className="flex min-h-svh flex-col bg-background">
        <ModulePlayer
          module={activeModule}
          onComplete={handleModuleComplete}
          onBack={handleModuleBack}
        />
      </div>
    )
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      {/* Content area */}
      <div className="flex flex-1 flex-col overflow-y-auto pb-20">
        {activeTab === "myday" && (
          <MyDayTab
            selectedMood={selectedMood}
            onMoodSelect={setSelectedMood}
            completedModules={completedModules}
            onModuleSelect={setActiveModule}
          />
        )}
        {activeTab === "helpnow" && (
          <HelpNowTab onLeave={() => setActiveTab("myday")} />
        )}
        {activeTab === "mywins" && (
          <MyWinsTab xp={xp} level={level} completedModules={completedModules} />
        )}
      </div>

      {/* Bottom Nav */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-border bg-card px-2 py-2 safe-bottom"
        role="navigation"
        aria-label="Main navigation"
      >
        <button
          onClick={() => setActiveTab("myday")}
          className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 transition-colors ${
            activeTab === "myday"
              ? "text-primary"
              : "text-muted-foreground"
          }`}
          aria-label="My Day"
          aria-current={activeTab === "myday" ? "page" : undefined}
        >
          <Home className="size-6" />
          <span className="text-xs font-semibold">My Day</span>
        </button>
        <button
          onClick={() => setActiveTab("helpnow")}
          className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 transition-colors ${
            activeTab === "helpnow"
              ? "bg-[#ef4444] text-white"
              : "bg-[#fef2f2] text-[#ef4444]"
          }`}
          aria-label="Help Now"
        >
          <Heart className="size-6" />
          <span className="text-xs font-bold">Help Now</span>
        </button>
        <button
          onClick={() => setActiveTab("mywins")}
          className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-1.5 transition-colors ${
            activeTab === "mywins"
              ? "text-primary"
              : "text-muted-foreground"
          }`}
          aria-label="My Wins"
          aria-current={activeTab === "mywins" ? "page" : undefined}
        >
          <Trophy className="size-6" />
          <span className="text-xs font-semibold">My Wins</span>
        </button>
      </nav>
    </div>
  )
}
