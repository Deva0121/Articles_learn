interface SummaryCardProps {
    title: string;
    amount: number;
    trades: number;
    period: "day" | "week" | "month";
    winRate?: number;
}

export function SummaryCard({ title, amount, trades, period, winRate }: SummaryCardProps) {
    const isProfit = amount >= 0;
    const iconColor = isProfit ? "text-emerald-500" : "text-red-500";
    const bgColor = isProfit
        ? "from-emerald-900/20 to-green-900/10"
        : "from-red-900/20 to-rose-900/10";
    const borderColor = isProfit ? "border-emerald-700/30" : "border-red-700/30";

    return (
        <div className={`bg-gradient-to-br ${bgColor} rounded-xl border ${borderColor} p-6`}>
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-muted-foreground font-medium text-sm uppercase tracking-wide">
                    {title}
                </h3>
                <span className={`text-2xl ${iconColor}`}>
                    {isProfit ? "📈" : "📉"}
                </span>
            </div>

            <div className="space-y-2">
                <div className={`text-3xl font-bold ${iconColor}`}>
                    {isProfit ? "+" : ""}{amount >= 1000 ? `$${(amount / 1000).toFixed(1)}k` : `$${amount}`}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{trades} trades</span>
                    {winRate !== undefined && (
                        <>
                            <span>·</span>
                            <span className="font-medium">{winRate}% win rate</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

interface SummaryCardsProps {
    daily: { amount: number; trades: number; winRate?: number };
    weekly: { amount: number; trades: number; winRate?: number };
    monthly: { amount: number; trades: number; winRate?: number };
}

export function SummaryCards({ daily, weekly, monthly }: SummaryCardsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SummaryCard
                title="Today"
                amount={daily.amount}
                trades={daily.trades}
                winRate={daily.winRate}
                period="day"
            />
            <SummaryCard
                title="This Week"
                amount={weekly.amount}
                trades={weekly.trades}
                winRate={weekly.winRate}
                period="week"
            />
            <SummaryCard
                title="This Month"
                amount={monthly.amount}
                trades={monthly.trades}
                winRate={monthly.winRate}
                period="month"
            />
        </div>
    );
}
