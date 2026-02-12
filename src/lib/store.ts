import { create } from 'zustand'

export type RevenueRange = '$5K-$15K' | '$15K-$30K' | '$30K-$50K' | '$50K+'
export type OrdersRange = '50-100' | '100-200' | '200-500' | '500+'
export type RepeatRateRange = 'I have no idea' | 'Less than 20%' | '20-40%' | '40%+'
export type CartRecoveryOption = 'No' | 'Yes, but it\'s basic (just one email)' | 'Yes, I have a full sequence' | 'I don\'t know'
export type PostPurchaseOption = 'Order confirmation email' | 'Shipping tracking updates' | 'Education on how to use the product' | 'Reminder to reorder when supply runs low' | 'Cross-sell recommendations for complementary products' | 'Nothing else - they just get their order'
export type LifetimeBehavior = 'Most buy once and never come back' | 'Some buy 2-3 times' | 'Many customers reorder regularly' | 'I don\'t track this'

export interface QuizState {
    step: number
    answers: {
        revenue?: RevenueRange
        orders?: OrdersRange
        repeatRate?: RepeatRateRange
        cartRecovery?: CartRecoveryOption
        postPurchase: PostPurchaseOption[]
        lifetimeBehavior?: LifetimeBehavior
        name?: string
        email?: string
        phone?: string
        marketingConsent?: boolean
    }
    setStep: (step: number) => void
    setAnswer: (key: string, value: any) => void
    nextStep: () => void
    prevStep: () => void
}

export const useQuizStore = create<QuizState>((set) => ({
    step: 0,
    answers: {
        postPurchase: []
    },
    setStep: (step) => set({ step }),
    setAnswer: (key, value) => set((state) => ({ answers: { ...state.answers, [key]: value } })),
    nextStep: () => set((state) => ({ step: state.step + 1 })),
    prevStep: () => set((state) => ({ step: Math.max(0, state.step - 1) })),
}))
