import { QuizState } from './store'

export function determineResultPage(answers: QuizState['answers']): string {
    const { cartRecovery, revenue, orders, repeatRate, lifetimeBehavior, postPurchase } = answers

    // Check Result 3 (Leaky Bucket)
    const isCartRecoveryIssue = cartRecovery === 'No' || cartRecovery === 'I don\'t know'
    const isRetentionIssue = repeatRate === 'I have no idea' || repeatRate === 'Less than 20%'

    if (isCartRecoveryIssue && isRetentionIssue) {
        return '/result-leaky-bucket'
    }

    // Check Result 1 (Revenue Recovery)
    const hasMeaningfulVolume = revenue === '$15K-$30K' || revenue === '$30K-$50K' || revenue === '$50K+' ||
        orders === '100-200' || orders === '200-500' || orders === '500+' // Logic says "revenue >= 15-30 OR orders >= 100-200"

    if (isCartRecoveryIssue && hasMeaningfulVolume) {
        return '/result-revenue-recovery'
    }

    // Default to Result 2 (Customer Retention)
    // Or check specific retention conditions, but prompt says "Everything else -> Result 2"
    return '/result-customer-retention'
}
