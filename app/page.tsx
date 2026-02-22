import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-background px-6">
      <div className="flex w-full max-w-sm flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-3">
          <span className="text-7xl" role="img" aria-label="Panda">
            🐼
          </span>
          <h1 className="text-5xl font-bold text-foreground text-balance">
            Therapanda
          </h1>
          <p className="text-lg text-muted-foreground">
            Therapy skills that stick
          </p>
        </div>

        <div className="flex w-full flex-col gap-4">
          <Button
            asChild
            size="lg"
            className="h-14 rounded-2xl text-lg font-semibold"
          >
            <Link href="/client">{"I'm a Learner"}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 rounded-2xl border-2 border-primary text-lg font-semibold text-primary hover:bg-accent hover:text-primary"
          >
            <Link href="/dashboard">{"I'm a Therapist"}</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
