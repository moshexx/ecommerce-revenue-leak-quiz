import { Metadata } from "next"
import CustomerRetentionClient from "@/components/results/CustomerRetentionClient"

export const metadata: Metadata = {
    title: "Customer Retention Plan | Your Diagnostic Results",
    description: "Your personalized customer retention plan and repeat revenue potential.",
}

export default function CustomerRetentionPage() {
    return <CustomerRetentionClient />
}
