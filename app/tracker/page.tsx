"use client";

import { useState, useEffect } from "react";
import { SummaryCards } from "@/components/SummaryCards";
import { ProfitCalendar } from "@/components/ProfitCalendar";
import { AddEntryModal } from "@/components/AddEntryModal";
import { Plus } from "lucide-react";

interface DayData {
    date: number;
    amount: number;
    trades: number;
}

interface StoredEntry {
    date: string; // YYYY-MM-DD format
    amount: number;
    trades: number;
}

export default function Tracker() {
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [showModal, setShowModal] = useState(false);
    const [editingEntry, setEditingEntry] = useState<StoredEntry | null>(null);
    const [entries, setEntries] = useState<StoredEntry[]>([]);

    // Load entries from localStorage
    useEffect(() => {
        const stored = localStorage.getItem("plEntries");
        if (stored) {
            setEntries(JSON.parse(stored));
        }
    }, []);

    const handlePrevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const handleDayClick = (date: number) => {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`;
        const existingEntry = entries.find(e => e.date === dateStr);

        if (existingEntry) {
            setEditingEntry(existingEntry);
        } else {
            setEditingEntry({ date: dateStr, amount: 0, trades: 0 });
        }
        setShowModal(true);
    };

    const handleSaveEntry = (entry: { date: string; amount: number; trades: number }) => {
        const newEntries = [...entries];

        // Check if entry for this date exists
        const existingIndex = newEntries.findIndex(e => e.date === entry.date);

        if (existingIndex >= 0) {
            // Update existing entry
            newEntries[existingIndex] = entry;
        } else {
            // Add new entry
            newEntries.push(entry);
        }

        // Sort by date descending
        newEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        setEntries(newEntries);
        localStorage.setItem("plEntries", JSON.stringify(newEntries));
        setEditingEntry(null);
    };

    const handleDeleteEntry = (date: string) => {
        const newEntries = entries.filter(e => e.date !== date);
        setEntries(newEntries);
        localStorage.setItem("plEntries", JSON.stringify(newEntries));
        setEditingEntry(null);
    };

    const handleAddNew = () => {
        setEditingEntry(null);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingEntry(null);
    };

    // Convert stored entries to current month data
    const monthData: DayData[] = entries
        .filter(entry => {
            const entryDate = new Date(entry.date);
            return entryDate.getMonth() === currentMonth && entryDate.getFullYear() === currentYear;
        })
        .map(entry => ({
            date: new Date(entry.date).getDate(),
            amount: entry.amount,
            trades: entry.trades,
        }));

    // Calculate summaries
    const today = new Date();
    const isCurrentMonth = currentMonth === today.getMonth() && currentYear === today.getFullYear();

    const todayData = isCurrentMonth ? monthData.find(d => d.date === today.getDate()) : undefined;

    const last7Days = entries
        .filter(entry => {
            const entryDate = new Date(entry.date);
            const diff = Math.floor((today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
            return diff >= 0 && diff < 7;
        });

    const weekTotal = last7Days.reduce((sum, d) => sum + d.amount, 0);
    const weekTrades = last7Days.reduce((sum, d) => sum + d.trades, 0);
    const weekWins = last7Days.filter(d => d.amount > 0).length;
    const weekWinRate = last7Days.length > 0 ? Math.round((weekWins / last7Days.length) * 100) : 0;

    const monthTotal = monthData.reduce((sum, d) => sum + d.amount, 0);
    const monthTrades = monthData.reduce((sum, d) => sum + d.trades, 0);
    const monthWins = monthData.filter(d => d.amount > 0).length;
    const monthWinRate = monthData.length > 0 ? Math.round((monthWins / monthData.length) * 100) : 0;

    // Get recent entries for display
    const recentEntries = entries.slice(0, 5);

    return (
        <div className="flex flex-col pb-20 md:pb-0">
            <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-md border-b border-border">
                <div className="px-6 py-4 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold">P&L Tracker</h1>
                        <p className="text-muted-foreground text-sm mt-1">Track your daily trading performance</p>
                    </div>
                    <button
                        onClick={handleAddNew}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold shadow-md hover:opacity-90 transition flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Add Entry
                    </button>
                </div>

                <div className="flex border-b border-border">
                    <div className="px-6 py-3 font-bold border-b-2 border-primary text-primary">
                        Calendar
                    </div>
                    <div className="px-6 py-3 text-muted-foreground hover:bg-secondary/10 cursor-pointer transition">
                        Recent
                    </div>
                    <div className="px-6 py-3 text-muted-foreground hover:bg-secondary/10 cursor-pointer transition">
                        Win vs Loss
                    </div>
                    <div className="px-6 py-3 text-muted-foreground hover:bg-secondary/10 cursor-pointer transition">
                        Analytics
                    </div>
                </div>
            </div>

            <div className="px-6 py-8 space-y-6 w-full">
                <SummaryCards
                    daily={{
                        amount: todayData?.amount || 0,
                        trades: todayData?.trades || 0,
                        winRate: todayData && todayData.amount > 0 ? 100 : 0,
                    }}
                    weekly={{
                        amount: weekTotal,
                        trades: weekTrades,
                        winRate: weekWinRate,
                    }}
                    monthly={{
                        amount: monthTotal,
                        trades: monthTrades,
                        winRate: monthWinRate,
                    }}
                />

                <ProfitCalendar
                    month={currentMonth}
                    year={currentYear}
                    data={monthData}
                    onPrevMonth={handlePrevMonth}
                    onNextMonth={handleNextMonth}
                    onDayClick={handleDayClick}
                />

                {recentEntries.length > 0 ? (
                    <div className="bg-secondary/10 rounded-xl border border-border p-6">
                        <h3 className="font-bold text-lg mb-4">Recent Trades</h3>
                        <div className="space-y-3">
                            {recentEntries.map((entry) => {
                                const entryDate = new Date(entry.date);
                                return (
                                    <div
                                        key={entry.date}
                                        onClick={() => {
                                            setEditingEntry(entry);
                                            setShowModal(true);
                                        }}
                                        className="flex items-center justify-between p-3 bg-background/50 rounded-lg hover:bg-background/80 cursor-pointer transition"
                                    >
                                        <div>
                                            <div className="font-medium">
                                                {entryDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                                            </div>
                                            <div className="text-sm text-muted-foreground">{entry.trades} trades</div>
                                        </div>
                                        <div className={`font-bold text-lg ${entry.amount >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                                            {entry.amount >= 0 ? "+" : ""}${entry.amount >= 1000 || entry.amount <= -1000
                                                ? (entry.amount / 1000).toFixed(1) + "k"
                                                : entry.amount}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="bg-secondary/10 rounded-xl border border-border p-12 text-center">
                        <p className="text-muted-foreground text-lg">No entries yet. Click "Add Entry" to start tracking your P&L!</p>
                    </div>
                )}
            </div>

            {showModal && (
                <AddEntryModal
                    onClose={handleCloseModal}
                    onSave={handleSaveEntry}
                    onDelete={handleDeleteEntry}
                    existingEntry={editingEntry}
                />
            )}
        </div>
    );
}
