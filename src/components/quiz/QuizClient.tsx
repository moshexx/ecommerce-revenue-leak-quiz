"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useQuizStore, type RevenueRange, type OrdersRange, type RepeatRateRange } from "@/lib/store"
import { QuizLayout } from "@/components/quiz/QuizLayout"
import { QuestionCard } from "@/components/quiz/QuestionCard"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { determineResultPage } from "@/lib/quiz-logic"
import { calculateAOV, calculateCartMetrics, calculateRetentionMetrics } from "@/lib/calculations"
import { ArrowRight, Loader2 } from "lucide-react"

const QUESTIONS = [
    {
        id: 'revenue',
        question: "What's your average monthly revenue?",
        type: 'single',
        options: ['$5K-$15K', '$15K-$30K', '$30K-$50K', '$50K+']
    },
    {
        id: 'orders',
        question: "How many orders do you get per month?",
        type: 'single',
        options: ['50-100', '100-200', '200-500', '500+']
    },
    {
        id: 'repeatRate',
        question: "What percentage of your orders come from repeat customers?",
        type: 'single',
        options: ['I have no idea', 'Less than 20%', '20-40%', '40%+']
    },
    {
        id: 'cartRecovery',
        question: "Do you currently have automated abandoned cart recovery set up?",
        type: 'single',
        options: ['No', 'Yes, but it\'s basic (just one email)', 'Yes, I have a full sequence', 'I don\'t know']
    },
    {
        id: 'postPurchase',
        question: "After someone buys from you, what happens? (Select all that apply)",
        type: 'multi',
        options: [
            'Order confirmation email',
            'Shipping tracking updates',
            'Education on how to use the product',
            'Reminder to reorder when supply runs low',
            'Cross-sell recommendations for complementary products',
            'Nothing else - they just get their order'
        ]
    },
    {
        id: 'lifetimeBehavior',
        question: "On average, how many times does a customer buy from you?",
        type: 'single',
        options: ['Most buy once and never come back', 'Some buy 2-3 times', 'Many customers reorder regularly', 'I don\'t track this']
    },
    {
        id: 'contact',
        question: "Where should we send your Custom Revenue Leak Report?",
        type: 'form'
    }
]

export default function QuizClient() {
    const router = useRouter()
    const { step, answers, setAnswer, nextStep } = useQuizStore()
    const [loading, setLoading] = useState(false)

    const currentQ = QUESTIONS[step]

    const handleNext = async () => {
        // Validation
        if (currentQ.type === 'single' && !answers[currentQ.id as keyof typeof answers]) return
        if (currentQ.type === 'multi' && (answers.postPurchase.length === 0)) return
        if (currentQ.type === 'form' && (!answers.name || !answers.email || !answers.marketingConsent)) return

        if (step < QUESTIONS.length - 1) {
            nextStep()
        } else {
            // Final submit
            setLoading(true)

            try {
                const resultPage = determineResultPage(answers)

                // Calculate metrics
                const aov = calculateAOV(answers.revenue as RevenueRange, answers.orders as OrdersRange)
                const cartMetrics = calculateCartMetrics(answers.orders as OrdersRange, aov)
                const retentionMetrics = calculateRetentionMetrics(answers.orders as OrdersRange, answers.repeatRate as RepeatRateRange, aov)

                const payload = {
                    ...answers,
                    resultPage,
                    calculated: {
                        aov,
                        ...cartMetrics,
                        ...retentionMetrics
                    }
                }

                // Send to n8n (via internal proxy to avoid CORS)
                await fetch('/api/submit-quiz', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                })

                router.push(resultPage)
            } catch (e) {
                console.error("Error submitting quiz:", e)
                // Fallback to result page even if webhook fails
                const resultPageFallback = determineResultPage(answers)
                router.push(resultPageFallback)
            }
        }
    }

    const renderInput = () => {
        if (currentQ.type === 'single') {
            return (
                <RadioGroup
                    onValueChange={(val) => {
                        setAnswer(currentQ.id, val)
                        setTimeout(() => {
                            // Only auto-advance if it's not the last step (because last step submits)
                            // But handleNext handles submission too, so we can just call it.
                            // However, we need to be careful about closure staleness if handleNext uses state.
                            // handleNext uses `step` and `answers`. `answers` will be updated in store, but `step` is from const.
                            // Since complete re-render happens on setAnswer, we might need a ref or just rely on the fact that handleNext uses current scope variables which might be stale if not careful.
                            // Actually, handleNext uses `step` from `useQuizStore()` hook return, which is constant for this render. 
                            // But `setAnswer` triggers re-render? Yes.
                            // The timeout selection will run in the *current* render's closure.
                            // So `step` will be correct for the current step.
                            // `answers` might be stale in the closure, but `useQuizStore` answers are from the hook.
                            // Let's verify `handleNext` logic.
                            // It checks `answers[currentQ.id]`. 
                            // `setAnswer` updates the store. 
                            // In the timeout, we call a function that reads `answers`. 
                            // If `answers` comes from scope, it is stale (pre-update).
                            // We should pass the value manually or simply trust that user clicked so value is there.
                            // But `handleNext` has validation `if (!answers[currentQ.id]) return`.
                            // This validation will fail if `answers` is stale.
                            // A better approach is to modify `handleNext` to accept an optional override or just bypass validation if we know we just set it.
                            // OR, simpliest way: trigger the button click programmatically? No, that's hacky.
                            // We can just create a specific auto-advance handler that calls setAnswer then nextStep directly (skipping handleNext validation or ensuring it passes).

                            // Actually, let's just trigger the click on the "Next" button? 
                            // Or better:
                            document.getElementById('next-button')?.click()
                        }, 400)
                    }}
                    value={answers[currentQ.id as keyof typeof answers] as string}
                    className="space-y-3"
                >
                    {currentQ.options?.map((opt) => (
                        <div key={opt} className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-slate-50 transition-colors [&:has(:checked)]:bg-slate-100 [&:has(:checked)]:border-slate-400">
                            <RadioGroupItem value={opt} id={opt} />
                            <Label htmlFor={opt} className="flex-1 cursor-pointer text-lg">{opt}</Label>
                        </div>
                    ))}
                </RadioGroup>
            )
        }

        if (currentQ.type === 'multi') {
            return (
                <div className="space-y-3">
                    {currentQ.options?.map((opt) => {
                        const isChecked = answers.postPurchase.includes(opt as any)
                        return (
                            <div key={opt} className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-slate-50 transition-colors [&:has(:checked)]:bg-slate-100 [&:has(:checked)]:border-slate-400">
                                <Checkbox
                                    id={opt}
                                    checked={isChecked}
                                    onCheckedChange={(checked) => {
                                        if (checked) {
                                            setAnswer('postPurchase', [...answers.postPurchase, opt])
                                        } else {
                                            setAnswer('postPurchase', answers.postPurchase.filter((i) => i !== opt))
                                        }
                                    }}
                                />
                                <Label htmlFor={opt} className="flex-1 cursor-pointer text-lg">{opt}</Label>
                            </div>
                        )
                    })}
                </div>
            )
        }

        if (currentQ.type === 'form') {
            return (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                            id="name"
                            placeholder="John Doe"
                            value={answers.name || ''}
                            onChange={(e) => setAnswer('name', e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            value={answers.email || ''}
                            onChange={(e) => setAnswer('email', e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number (Optional)</Label>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            value={answers.phone || ''}
                            onChange={(e) => setAnswer('phone', e.target.value)}
                        />
                    </div>
                    <div className="flex flex-row items-start space-x-3 space-y-0 pt-2">
                        <Checkbox
                            id="marketing-consent"
                            checked={answers.marketingConsent === true}
                            onCheckedChange={(checked) => setAnswer('marketingConsent', checked === true)}
                        />
                        <div className="grid gap-1.5 leading-none">
                            <Label
                                htmlFor="marketing-consent"
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                I verify that I own the store I'm auditing and I agree to receive marketing communications about fixing my revenue leaks.
                            </Label>
                        </div>
                    </div>
                </div>
            )
        }
    }

    return (
        <QuizLayout currentStep={step} totalSteps={QUESTIONS.length}>
            <QuestionCard question={currentQ.question}>
                <div className="space-y-8">
                    {renderInput()}

                    <Button
                        id="next-button"
                        onClick={handleNext}
                        disabled={loading}
                        className="w-full text-lg py-6 bg-slate-900 hover:bg-slate-800"
                    >
                        {loading ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : step === QUESTIONS.length - 1 ? (
                            "See My Results"
                        ) : (
                            <>
                                Next Step <ArrowRight className="ml-2 h-4 w-4" />
                            </>
                        )}
                    </Button>
                </div>
            </QuestionCard>
        </QuizLayout>
    )
}
