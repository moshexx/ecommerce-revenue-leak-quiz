import { Metadata } from "next"
import RevenueRecoveryClient from "@/components/results/RevenueRecoveryClient"

export const metadata: Metadata = {
    title: "Revenue Recovery Plan | Your Diagnostic Results",
    description: "Your personalized revenue recovery plan and estimated lost revenue calculation.",
}

export default function RevenueRecoveryPage() {
    return <RevenueRecoveryClient />
}
