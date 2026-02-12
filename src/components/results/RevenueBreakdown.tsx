import { Card, CardContent } from "@/components/ui/card"

interface BreakdownItem {
    label: string
    value: string
    highlight?: boolean
}

interface RevenueBreakdownProps {
    title: string
    items: BreakdownItem[]
}

export function RevenueBreakdown({ title, items }: RevenueBreakdownProps) {
    return (
        <Card className="bg-slate-50 border-slate-200 mb-12">
            <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4 text-slate-900">{title}</h3>
                <div className="space-y-3">
                    {items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b border-slate-200 last:border-0">
                            <span className="text-slate-600">{item.label}</span>
                            <span className={`font-mono font-medium ${item.highlight ? 'text-red-600 font-bold' : 'text-slate-900'}`}>
                                {item.value}
                            </span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
