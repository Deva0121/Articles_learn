"use client";

import { X } from "lucide-react";
import { useState, useEffect } from "react";

interface AddEntryModalProps {
    onClose: () => void;
    onSave: (entry: { date: string; amount: number; trades: number }) => void;
    onDelete?: (date: string) => void;
    existingEntry?: { date: string; amount: number; trades: number } | null;
}

export function AddEntryModal({ onClose, onSave, onDelete, existingEntry }: AddEntryModalProps) {
    const [date, setDate] = useState(existingEntry?.date || new Date().toISOString().split("T")[0]);
    const [amount, setAmount] = useState(existingEntry?.amount.toString() || "");
    const [trades, setTrades] = useState(existingEntry?.trades.toString() || "");

    useEffect(() => {
        if (existingEntry) {
            setDate(existingEntry.date);
            setAmount(existingEntry.amount.toString());
            setTrades(existingEntry.trades.toString());
        }
    }, [existingEntry]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!date || !amount || !trades) {
            alert("Please fill in all fields");
            return;
        }

        onSave({
            date,
            amount: parseFloat(amount),
            trades: parseInt(trades, 10),
        });

        onClose();
    };

    const handleDelete = () => {
        if (onDelete && existingEntry) {
            if (confirm("Are you sure you want to delete this entry?")) {
                onDelete(existingEntry.date);
                onClose();
            }
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-background border border-border rounded-xl max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">
                        {existingEntry ? "Edit P&L Entry" : "Add P&L Entry"}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-secondary/50 rounded-lg transition"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full bg-secondary/20 border border-border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Profit/Loss ($)
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="e.g., 1500 or -800"
                            className="w-full bg-secondary/20 border border-border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                            Use positive for profit, negative for loss
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Number of Trades
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={trades}
                            onChange={(e) => setTrades(e.target.value)}
                            placeholder="e.g., 5"
                            className="w-full bg-secondary/20 border border-border rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        {existingEntry && onDelete && (
                            <button
                                type="button"
                                onClick={handleDelete}
                                className="px-4 py-2.5 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/10 transition font-medium"
                            >
                                Delete
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 border border-border rounded-lg hover:bg-secondary/20 transition font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-bold"
                        >
                            {existingEntry ? "Update" : "Add Entry"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
