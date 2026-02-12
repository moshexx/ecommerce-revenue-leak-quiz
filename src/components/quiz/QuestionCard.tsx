"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface QuestionCardProps {
    question: string
    children: React.ReactNode
}

export function QuestionCard({ question, children }: QuestionCardProps) {
    return (
        <Card className="border-none shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl md:text-3xl font-bold text-center text-slate-900">
                    {question}
                </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                {children}
            </CardContent>
        </Card>
    )
}
