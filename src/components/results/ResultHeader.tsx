interface ResultHeaderProps {
    headline: string
    subheadline: string
}

export function ResultHeader({ headline, subheadline }: ResultHeaderProps) {
    return (
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
                {headline}
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                {subheadline}
            </p>
        </div>
    )
}
