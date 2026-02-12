import { Metadata } from "next"
import QuizClient from "@/components/quiz/QuizClient"

export const metadata: Metadata = {
    title: "Revenue Diagnostic Quiz | 3 Minute Assessment",
    description: "Find out where your store is losing money in less than 3 minutes.",
}

export default function QuizPage() {
    return <QuizClient />
}
