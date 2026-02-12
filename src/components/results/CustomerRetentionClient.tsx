"use client"

import { useQuizStore, type RevenueRange, type OrdersRange, type RepeatRateRange } from "@/lib/store"
import { calculateAOV, calculateRetentionMetrics } from "@/lib/calculations"
import { ResultHeader } from "@/components/results/ResultHeader"
import { RevenueBreakdown } from "@/components/results/RevenueBreakdown"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Calendar, AlertTriangle, ArrowRight, UserPlus, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function CustomerRetentionClient() {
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
    const metrics = calculateRetentionMetrics(answers.orders as OrdersRange, answers.repeatRate as RepeatRateRange, aov)

    const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                <ResultHeader
                    headline="Your Customers Buy Once, Then Disappear"
                    subheadline="You're spending 7X more to replace them than it would cost to keep them (here's how to fix it for free)"
                />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center"><UserPlus className="mr-2 h-5 w-5 text-indigo-500" /> The Reality Check</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-slate-600">
                                You're acquiring approximately <span className="font-bold text-slate-900">{Math.round(metrics.newCustomers)}</span> new customers every month.
                            </p>
                            <p className="text-slate-600">
                                Most of them buy once and never come back because you don't have a system to engage them post-purchase.
                            </p>
                            <div className="p-4 bg-orange-50 rounded-lg border border-orange-100 mt-4">
                                <p className="text-sm text-orange-800 font-medium mb-1">Missed Opportunity</p>
                                <p className="text-slate-700 text-sm">If just 30% bought one more time, you'd make an extra <span className="font-bold">{formatCurrency(metrics.repeatRevenueMonthly)}/mo</span>.</p>
                            </div>
                        </CardContent>
                    </Card>

                    <RevenueBreakdown
                        title="The Cost of Low Retention"
                        items={[
                            { label: "New Customers/Mo", value: Math.round(metrics.newCustomers).toString() },
                            { label: "Potential Repeat Orders", value: Math.round(metrics.potentialRepeatCustomers).toString() },
                            { label: "Lost Repeat Revenue (Mo)", value: formatCurrency(metrics.repeatRevenueMonthly), highlight: true },
                            { label: "Lost Repeat Revenue (Year)", value: formatCurrency(metrics.repeatRevenueAnnual), highlight: true },
                        ]}
                    />
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-12">
                    <h2 className="text-2xl font-bold mb-6 flex items-center"><RefreshCw className="mr-2 h-6 w-6 text-blue-500" /> The Solution: Customer Retention Engine</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            "Welcome series (build relationship from day 1)",
                            "Post-purchase education (teach them how to get results)",
                            "Replenishment reminders (automated triggers)",
                            "VIP/at-risk segmentation"
                        ].map((item, i) => (
                            <div key={i} className="flex items-start space-x-3">
                                <CheckCircle2 className="h-6 w-6 text-blue-500 shrink-0" />
                                <span className="text-slate-700">{item}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                        <p className="text-slate-600 text-sm"><strong>Industry Benchmark:</strong> Wellness brands see 40-50% repeat purchase rate with proper automation.</p>
                    </div>
                </div>

                <div className="bg-slate-900 text-white rounded-2xl shadow-xl p-8 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
                    <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

                    <div className="relative z-10 text-center">
                        <h2 className="text-3xl font-bold mb-4">We'll Build This For You For Free</h2>
                        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                            We're building case studies for US wellness brands. If you qualify, we'll implement this entire system at zero cost to build our portfolio.
                        </p>

                        <div className="inline-block bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 mb-8">
                            <div className="text-left space-y-2">
                                <p className="flex items-center text-sm font-medium text-red-300"><AlertTriangle className="mr-2 h-4 w-4" /> Only 2 case study spots left</p>
                                <p className="text-sm text-slate-300">Another month's cohort of customers is about to disappear forever.</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="https://calendly.com/moshe-simpliflow-automation/15min" target="_blank">
                                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 h-auto bg-white text-slate-900 hover:bg-slate-100 hover:scale-105 transition-all">
                                    <Calendar className="mr-2 h-5 w-5" />
                                    Book Retention Audit
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="text-center text-slate-500 text-sm max-w-2xl mx-auto">
                    <p className="mb-4">
                        <strong>About Us:</strong> We're Shirley, Moshe, and Nadav. We've built automation systems for dozens of brands. We're offering this free implementation to build our US case study portfolio.
                    </p>
                </div>
            </div>
        </div>
    )
}
