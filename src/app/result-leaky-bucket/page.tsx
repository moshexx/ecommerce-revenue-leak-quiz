import { Metadata } from "next"
import LeakyBucketClient from "@/components/results/LeakyBucketClient"

export const metadata: Metadata = {
    title: "Comprehensive Revenue Audit | Your Diagnostic Results",
    description: "Your comprehensive revenue leak audit and 3-phase recovery roadmap.",
}

export default function LeakyBucketPage() {
    return <LeakyBucketClient />
}
