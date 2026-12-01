import Demo from "@/components/ui/demo"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Liquid Sculpture Hero Demo",
  description: "Interactive liquid particle WebGL sculpture hero component demo.",
  robots: { index: false, follow: false },
}

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[#111110]">
      <Demo />
    </main>
  )
}
