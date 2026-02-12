import { RevenueRange, OrdersRange, RepeatRateRange } from './store'

const REVENUE_MIDPOINTS: Record<RevenueRange, number> = {
    '$5K-$15K': 10000,
    '$15K-$30K': 22500,
    '$30K-$50K': 40000,
    '$50K+': 60000,
}

const ORDERS_MIDPOINTS: Record<OrdersRange, number> = {
    '50-100': 75,
    '100-200': 150,
    '200-500': 350,
    '500+': 600,
}

export function calculateAOV(revenue: RevenueRange, orders: OrdersRange): number {
    const rev = REVENUE_MIDPOINTS[revenue]
    const ord = ORDERS_MIDPOINTS[orders]
    return rev / ord
}

export function calculateCartMetrics(orders: OrdersRange, aov: number) {
    const ordersMid = ORDERS_MIDPOINTS[orders]
    const totalCarts = ordersMid / 0.3
    const abandonedCarts = totalCarts - ordersMid
    const abandonedRevenue = abandonedCarts * aov

    return {
        totalCarts,
        abandonedCarts,
        abandonedRevenue,
        recoverableConservative: abandonedRevenue * 0.25,
        recoverableRealistic: abandonedRevenue * 0.35
    }
}

export function calculateRetentionMetrics(orders: OrdersRange, repeatRate: RepeatRateRange, aov: number) {
    const ordersMid = ORDERS_MIDPOINTS[orders]
    let newCustomerRate = 0.75

    if (repeatRate === 'Less than 20%') {
        newCustomerRate = 0.80
    } else if (repeatRate === '20-40%') {
        newCustomerRate = 0.65
    }

    const newCustomers = ordersMid * newCustomerRate
    const potentialRepeatCustomers = newCustomers * 0.30
    const repeatRevenueMonthly = potentialRepeatCustomers * aov

    return {
        newCustomers,
        potentialRepeatCustomers,
        repeatRevenueMonthly,
        repeatRevenueAnnual: repeatRevenueMonthly * 12
    }
}
