import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-white text-center">
      <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
          Find Out Where Your Store Is <span className="text-red-600">Bleeding Money</span> (And How Much)
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Most wellness brands are leaving <span className="font-semibold text-slate-900">$5K-15K/month</span> on the table.
          Take this 3-minute diagnostic to find out where YOUR biggest leak is.
        </p>

        <div className="pt-8">
          <Link href="/quiz">
            <Button size="lg" className="text-lg px-8 py-6 h-auto bg-slate-900 hover:bg-slate-800 transition-all hover:scale-105 shadow-xl">
              Start My Free Diagnostic
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        <p className="text-sm text-slate-400 pt-8">
          Takes 3 minutes • 100% Free • Personalized Report
        </p>
      </div>
    </main>
  )
}
