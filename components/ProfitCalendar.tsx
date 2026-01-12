import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface DayData {
    date: number;
    amount: number;
    trades: number;
}

interface ProfitCalendarProps {
    month: number;
    year: number;
    data: DayData[];
    onPrevMonth: () => void;
    onNextMonth: () => void;
    onDayClick?: (date: number) => void;
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export function ProfitCalendar({ month, year, data, onPrevMonth, onNextMonth, onDayClick }: ProfitCalendarProps) {
    // Get days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1; // Monday = 0

    // Create calendar grid
    const calendarDays = [];
    for (let i = 0; i < adjustedFirstDay; i++) {
        calendarDays.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        const dayData = data.find(d => d.date === i);
        calendarDays.push({
            date: i,
            amount: dayData?.amount || 0,
            trades: dayData?.trades || 0,
        });
    }

    return (
        <div className="bg-secondary/10 rounded-xl border border-border overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-secondary/20">
                <button
                    onClick={onPrevMonth}
                    className="p-2 hover:bg-secondary/50 rounded-lg transition"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="font-bold text-xl">
                    {MONTHS[month]} {year}
                </h2>
                <button
                    onClick={onNextMonth}
                    className="p-2 hover:bg-secondary/50 rounded-lg transition"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            {/* Calendar Grid */}
            <div className="p-4">
                {/* Day headers */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                    {DAYS.map(day => (
                        <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar days */}
                <div className="grid grid-cols-7 gap-2">
                    {calendarDays.map((day, idx) => {
                        if (!day) {
                            return <div key={`empty-${idx}`} className="aspect-square" />;
                        }

                        const isProfit = day.amount > 0;
                        const isLoss = day.amount < 0;
                        const isZero = day.amount === 0 && day.trades > 0;
                        const hasData = day.trades > 0;

                        return (
                            <div
                                key={day.date}
                                onClick={() => hasData && onDayClick?.(day.date)}
                                className={cn(
                                    "aspect-square rounded-lg border flex flex-col items-center justify-center p-2 transition hover:scale-105",
                                    hasData && "cursor-pointer",
                                    isProfit && "bg-emerald-900/30 border-emerald-700/50 hover:bg-emerald-900/40",
                                    isLoss && "bg-red-900/30 border-red-700/50 hover:bg-red-900/40",
                                    isZero && "bg-secondary/20 border-border hover:bg-secondary/30",
                                    !hasData && "bg-background border-border/30 opacity-50 hover:opacity-70 hover:border-border/60 cursor-pointer"
                                )}
                            >
                                <div className="text-xs font-medium">{day.date}</div>
                                {day.trades > 0 && (
                                    <>
                                        <div className={cn(
                                            "text-xs font-bold mt-1",
                                            isProfit && "text-emerald-400",
                                            isLoss && "text-red-400",
                                            isZero && "text-muted-foreground"
                                        )}>
                                            {isProfit ? "+" : ""}{day.amount >= 1000 || day.amount <= -1000
                                                ? `$${(day.amount / 1000).toFixed(1)}k`
                                                : `$${day.amount}`}
                                        </div>
                                        <div className="text-[10px] text-muted-foreground">
                                            {day.trades}T
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
