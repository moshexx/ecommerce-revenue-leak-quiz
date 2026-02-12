"use client"

import { ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Progress } from "@/components/ui/progress"

interface QuizLayoutProps {
    currentStep: number
    totalSteps: number
    children: ReactNode
}

export function QuizLayout({ currentStep, totalSteps, children }: QuizLayoutProps) {
    const progress = ((currentStep + 1) / totalSteps) * 100

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
            <div className="w-full max-w-2xl mb-8">
                <div className="flex justify-between text-sm text-slate-500 mb-2">
                    <span>Step {currentStep + 1} of {totalSteps}</span>
                    <span>{Math.round(progress)}% Completed</span>
                </div>
                <Progress value={progress} className="h-2" />
            </div>

            <div className="w-full max-w-2xl">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}
