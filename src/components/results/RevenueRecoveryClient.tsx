"use client"

import { useQuizStore, type RevenueRange, type OrdersRange } from "@/lib/store"
import { calculateAOV, calculateCartMetrics } from "@/lib/calculations"
import { ResultHeader } from "@/components/results/ResultHeader"
import { RevenueBreakdown } from "@/components/results/RevenueBreakdown"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Calendar, AlertTriangle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function RevenueRecoveryClient() {
    const { answers } = useQuizStore()
    const router = useRouter()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        if (!answers.revenue || !answers.orders) {
            router.push('/quiz')
        }
    }, [answers, router])

    if (!mounted || !answers.revenue || !answers.orders) return null

    const aov = calculateAOV(answers.revenue as RevenueRange, answers.orders as OrdersRange)
    const metrics = calculateCartMetrics(answers.orders as OrdersRange, aov)

    const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                <ResultHeader
                    headline={`You're Losing ${formatCurrency(metrics.abandonedRevenue)} Every Month`}
                    subheadline="Here's how much you could recover (and how we'll do it for free if you qualify)"
                />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <RevenueBreakdown
                        title="The Math (Based on Your Numbers)"
                        items={[
                            { label: "Monthly Orders", value: answers.orders },
                            { label: "Estimated AOV", value: formatCurrency(aov) },
                            { label: "Abandoned Carts", value: Math.round(metrics.abandonedCarts).toString(), highlight: true },
                            { label: "Lost Revenue (Monthly)", value: formatCurrency(metrics.abandonedRevenue), highlight: true },
                            { label: "Lost Revenue (Yearly)", value: formatCurrency(metrics.abandonedRevenue * 12), highlight: true },
                        ]}
                    />

                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle>Potential Recovery</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-slate-600">With a proper Revenue Recovery System, industry benchmarks show you can recover 25-35% of abandoned carts.</p>
                            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                                <p className="text-sm text-green-800 font-medium mb-1">Your Recoverable Revenue</p>
                                <p className="text-3xl font-bold text-green-700">{formatCurrency(metrics.recoverableRealistic)}<span className="text-lg font-normal text-green-600">/mo</span></p>
                                <p className="text-sm text-green-600 mt-1">That's {formatCurrency(metrics.recoverableRealistic * 12)} extra per year</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-12">
                    <h2 className="text-2xl font-bold mb-6">The Solution: Revenue Recovery System</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            "Multi-step abandoned cart recovery (email + SMS)",
                            "Browse abandonment retargeting",
                            "Back-in-stock alerts",
                            "Smart discount logic"
                        ].map((item, i) => (
                            <div key={i} className="flex items-start space-x-3">
                                <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                                <span className="text-slate-700">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900 text-white rounded-2xl shadow-xl p-8 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
                    <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

                    <div className="relative z-10 text-center">
                        <h2 className="text-3xl font-bold mb-4">We'll Build This For You For Free</h2>
                        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                            We're building case studies for US wellness brands. If you qualify (requires $5k+/mo revenue), we'll implement this entire system at zero cost.
                        </p>

                        <div className="inline-block bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 mb-8">
                            <div className="text-left space-y-2">
                                <p className="flex items-center text-sm font-medium text-red-300"><AlertTriangle className="mr-2 h-4 w-4" /> Only 2 case study spots left this month</p>
                                <p className="text-sm text-slate-300">Every day you wait costs you {formatCurrency(metrics.abandonedRevenue / 30)}</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="https://calendly.com/moshe-simpliflow-automation/15min" target="_blank">
                                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 h-auto bg-white text-slate-900 hover:bg-slate-100 hover:scale-105 transition-all">
                                    <Calendar className="mr-2 h-5 w-5" />
                                    Book Strategy Call
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="text-center text-slate-500 text-sm max-w-2xl mx-auto">
                    <p className="mb-4">
                        <strong>About Us:</strong> We're specific in e-commerce automation. We've built systems for dozens of brands and are now expanding to the US market. This offer is our way of proving our value.
                    </p>
                </div>
            </div>
        </div>
    )
}
