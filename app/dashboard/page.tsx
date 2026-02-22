"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GenerateModuleTab } from "@/components/dashboard/generate-module-tab"
import { MyClientsTab } from "@/components/dashboard/my-clients-tab"

export default function DashboardPage() {
  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto max-w-3xl px-4 py-6 lg:px-6">
        {/* Header */}
        <div className="flex flex-col gap-4 pb-6">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="w-fit rounded-xl text-muted-foreground"
          >
            <Link href="/">
              <ArrowLeft className="mr-1 size-4" />
              Home
            </Link>
          </Button>
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold text-foreground">
              Therapanda Dashboard
            </h1>
            <p className="text-base text-muted-foreground">
              {"Manage modules & track progress"}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="generate" className="flex flex-col gap-4">
          <TabsList className="w-full">
            <TabsTrigger value="generate" className="flex-1">Generate Module</TabsTrigger>
            <TabsTrigger value="clients" className="flex-1">My Clients</TabsTrigger>
          </TabsList>
          <TabsContent value="generate">
            <GenerateModuleTab />
          </TabsContent>
          <TabsContent value="clients">
            <MyClientsTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
