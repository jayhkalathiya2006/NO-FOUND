import Demo from "@/components/ui/demo"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Liquid Sculpture Hero Demo | NO FOUND",
  description: "Interactive liquid particle WebGL sculpture hero component demo.",
}

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[#111110]">
      <Demo />
    </main>
  )
}
