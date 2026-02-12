"use client"

import { useQuizStore, type RevenueRange, type OrdersRange, type RepeatRateRange } from "@/lib/store"
import { calculateAOV, calculateCartMetrics, calculateRetentionMetrics } from "@/lib/calculations"
import { ResultHeader } from "@/components/results/ResultHeader"
import { RevenueBreakdown } from "@/components/results/RevenueBreakdown"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Calendar, AlertTriangle, ArrowRight, Droplets, ShoppingCart, UserX, Clock } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function LeakyBucketClient() {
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
    const cartMetrics = calculateCartMetrics(answers.orders as OrdersRange, aov)
    const retentionMetrics = calculateRetentionMetrics(answers.orders as OrdersRange, answers.repeatRate as RepeatRateRange, aov)

    const totalLeaks = cartMetrics.abandonedRevenue + retentionMetrics.repeatRevenueMonthly
    const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
            <div className="max-w-4xl mx-auto">
                <ResultHeader
                    headline="You Have 3 Revenue Leaks (They're All Costing You)"
                    subheadline="Here's which one to fix first (and how we'll do it for free if you qualify)"
                />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <Card className="border-red-200 bg-red-50/50">
                        <CardHeader>
                            <CardTitle className="flex items-center text-red-700"><Droplets className="mr-2 h-5 w-5" /> The Total Damage</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-slate-700 font-medium">Combined Monthly Loss:</p>
                            <p className="text-4xl font-extrabold text-red-600">{formatCurrency(totalLeaks)}<span className="text-lg font-normal text-slate-600">/mo</span></p>

                            <div className="pt-4 border-t border-red-100 space-y-2">
                                <p className="flex justify-between text-sm text-slate-600"><span>This Year:</span> <span className="font-bold">{formatCurrency(totalLeaks * 12)}</span></p>
                                <p className="flex justify-between text-sm text-slate-600"><span>Next 3 Years:</span> <span className="font-bold">{formatCurrency(totalLeaks * 36)}</span></p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-4">
                        <Card>
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <ShoppingCart className="h-8 w-8 text-orange-500 mr-3 p-1.5 bg-orange-100 rounded-lg" />
                                    <div>
                                        <p className="font-bold text-slate-900">Leak #1: Abandoned Carts</p>
                                        <p className="text-sm text-slate-500">{Math.round(cartMetrics.abandonedCarts)} carts/mo</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-red-600">{formatCurrency(cartMetrics.abandonedRevenue)}</p>
                                    <p className="text-xs text-green-600">Could recover {formatCurrency(cartMetrics.recoverableRealistic)}</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <UserX className="h-8 w-8 text-blue-500 mr-3 p-1.5 bg-blue-100 rounded-lg" />
                                    <div>
                                        <p className="font-bold text-slate-900">Leak #2: One-Time Customers</p>
                                        <p className="text-sm text-slate-500">{answers.repeatRate} repeat rate</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-red-600">{formatCurrency(retentionMetrics.repeatRevenueMonthly)}</p>
                                    <p className="text-xs text-slate-500">In lost repeat sales</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-4 flex items-center justify-between">
                                <div className="flex items-center">
                                    <Clock className="h-8 w-8 text-purple-500 mr-3 p-1.5 bg-purple-100 rounded-lg" />
                                    <div>
                                        <p className="font-bold text-slate-900">Leak #3: Forgotten Reorders</p>
                                        <p className="text-sm text-slate-500">No replenishment triggers</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-red-600">Unquantifiable</p>
                                    <p className="text-xs text-slate-500">But significant</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-12">
                    <h2 className="text-2xl font-bold mb-6">The Solution: 3-Phase Roadmap</h2>
                    <div className="space-y-6">
                        <div className="flex items-start">
                            <div className="bg-slate-100 text-slate-600 font-bold rounded-full w-8 h-8 flex items-center justify-center mr-4 shrink-0">1</div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900">Revenue Recovery System (Weeks 1-3)</h3>
                                <p className="text-slate-600">Fix the abandoned cart leak first because it has the fastest ROI. (Recover {formatCurrency(cartMetrics.recoverableRealistic)}/mo immediately)</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="bg-slate-100 text-slate-600 font-bold rounded-full w-8 h-8 flex items-center justify-center mr-4 shrink-0">2</div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900">Customer Retention Engine (Weeks 4-7)</h3>
                                <p className="text-slate-600">Then fix the repeat customer problem. Welcome series, post-purchase education, VIP segments.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="bg-slate-100 text-slate-600 font-bold rounded-full w-8 h-8 flex items-center justify-center mr-4 shrink-0">3</div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900">Replenishment Automation (Weeks 8-9)</h3>
                                <p className="text-slate-600">Finally, optimize reorder frequency with product-specific reminders.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900 text-white rounded-2xl shadow-xl p-8 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
                    <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>

                    <div className="relative z-10 text-center">
                        <h2 className="text-3xl font-bold mb-4">We'll Build All 3 Phases For Free</h2>
                        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                            We're building comprehensive case studies. We implement all 3 phases (normally $8k-$12k) for free if you let us document the results.
                        </p>

                        <div className="inline-block bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 mb-8">
                            <div className="text-left space-y-2">
                                <p className="flex items-center text-sm font-medium text-red-300"><AlertTriangle className="mr-2 h-4 w-4" /> Only 1 comprehensive spot left</p>
                                <p className="text-sm text-slate-300">Each day you wait loses you {formatCurrency(totalLeaks / 30)}</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="https://calendly.com/moshe-simpliflow-automation/30min" target="_blank">
                                <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 h-auto bg-white text-slate-900 hover:bg-slate-100 hover:scale-105 transition-all">
                                    <Calendar className="mr-2 h-5 w-5" />
                                    Book Comprehensive Audit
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
