"use client";

import { useState, useEffect } from "react";
import { Plus, X, Check, ChevronLeft, ChevronRight } from "lucide-react";

interface TodoItem {
    id: string;
    text: string;
    completed: boolean;
}

interface DayTodos {
    [date: string]: {
        priorities: TodoItem[];
        todo: TodoItem[];
        appointments: TodoItem[];
        notes: TodoItem[];
    };
}

const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function TodoList() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [allTodos, setAllTodos] = useState<DayTodos>({});

    const dateKey = (date: Date) => date.toISOString().split("T")[0];

    useEffect(() => {
        const stored = localStorage.getItem("dailyTodos");
        if (stored) {
            setAllTodos(JSON.parse(stored));
        }
    }, []);

    const saveTodos = (newTodos: DayTodos) => {
        setAllTodos(newTodos);
        localStorage.setItem("dailyTodos", JSON.stringify(newTodos));
    };

    const getCurrentDayTodos = () => {
        const key = dateKey(selectedDate);
        return allTodos[key] || {
            priorities: [],
            todo: [],
            appointments: [],
            notes: [],
        };
    };

    const addItem = (section: keyof DayTodos[string]) => {
        const key = dateKey(selectedDate);
        const newTodos = { ...allTodos };
        if (!newTodos[key]) {
            newTodos[key] = { priorities: [], todo: [], appointments: [], notes: [] };
        }
        newTodos[key][section] = [
            ...newTodos[key][section],
            { id: Date.now().toString(), text: "", completed: false },
        ];
        saveTodos(newTodos);
    };

    const updateItem = (section: keyof DayTodos[string], id: string, text: string) => {
        const key = dateKey(selectedDate);
        const newTodos = { ...allTodos };
        if (newTodos[key]) {
            const item = newTodos[key][section].find((i) => i.id === id);
            if (item) {
                item.text = text;
                saveTodos(newTodos);
            }
        }
    };

    const toggleItem = (section: keyof DayTodos[string], id: string) => {
        const key = dateKey(selectedDate);
        const newTodos = { ...allTodos };
        if (newTodos[key]) {
            const item = newTodos[key][section].find((i) => i.id === id);
            if (item) {
                item.completed = !item.completed;
                saveTodos(newTodos);
            }
        }
    };

    const deleteItem = (section: keyof DayTodos[string], id: string) => {
        const key = dateKey(selectedDate);
        const newTodos = { ...allTodos };
        if (newTodos[key]) {
            newTodos[key][section] = newTodos[key][section].filter((i) => i.id !== id);
            saveTodos(newTodos);
        }
    };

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

    const getDaysInMonth = () => {
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const days = [];

        for (let i = 0; i < firstDay; i++) {
            days.push(null);
        }

        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i);
        }

        return days;
    };

    const hasTasks = (day: number) => {
        const date = new Date(currentYear, currentMonth, day);
        const key = dateKey(date);
        const todos = allTodos[key];
        if (!todos) return false;

        return (
            todos.priorities.length > 0 ||
            todos.todo.length > 0 ||
            todos.appointments.length > 0 ||
            todos.notes.length > 0
        );
    };

    const isSelectedDate = (day: number) => {
        return (
            selectedDate.getDate() === day &&
            selectedDate.getMonth() === currentMonth &&
            selectedDate.getFullYear() === currentYear
        );
    };

    const isToday = (day: number) => {
        const today = new Date();
        return (
            today.getDate() === day &&
            today.getMonth() === currentMonth &&
            today.getFullYear() === currentYear
        );
    };

    const dayTodos = getCurrentDayTodos();

    const renderSection = (
        title: string,
        section: keyof DayTodos[string],
        placeholder: string
    ) => (
        <div className="bg-black/80 rounded-xl border border-border p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold uppercase tracking-wide">{title}</h2>
                <button
                    onClick={() => addItem(section)}
                    className="p-1.5 hover:bg-secondary/50 rounded-lg transition"
                    title="Add item"
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>
            <div className="space-y-2">
                {dayTodos[section].map((item) => (
                    <div key={item.id} className="flex items-center gap-2 group">
                        <button
                            onClick={() => toggleItem(section, item.id)}
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition ${item.completed
                                    ? "bg-primary border-primary"
                                    : "border-muted-foreground hover:border-primary"
                                }`}
                        >
                            {item.completed && <Check className="w-3 h-3" />}
                        </button>
                        <input
                            type="text"
                            value={item.text}
                            onChange={(e) => updateItem(section, item.id, e.target.value)}
                            placeholder={placeholder}
                            className={`flex-1 bg-transparent border-none outline-none text-sm py-1 placeholder:text-muted-foreground/50 ${item.completed ? "line-through text-muted-foreground" : ""
                                }`}
                        />
                        <button
                            onClick={() => deleteItem(section, item.id)}
                            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/10 text-red-400 rounded transition"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ))}
                {dayTodos[section].length === 0 && (
                    <p className="text-muted-foreground text-sm italic py-2">
                        No items yet. Click + to add.
                    </p>
                )}
            </div>
        </div>
    );

    return (
        <div className="flex flex-col pb-20 md:pb-0 min-h-screen">
            <div className="sticky top-0 z-10 bg-black/95 backdrop-blur-md border-b border-border">
                <div className="px-6 py-4">
                    <h1 className="text-2xl font-bold">📋 To-Do List & Calendar</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Manage your daily tasks and appointments
                    </p>
                </div>
            </div>

            <div className="px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <div className="lg:col-span-1">
                    <div className="bg-black/80 rounded-xl border border-border p-4 backdrop-blur-sm sticky top-24">
                        <div className="flex items-center justify-between mb-4">
                            <button
                                onClick={handlePrevMonth}
                                className="p-2 hover:bg-secondary/50 rounded-lg transition"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <h2 className="font-bold text-lg">
                                {MONTHS[currentMonth]} {currentYear}
                            </h2>
                            <button
                                onClick={handleNextMonth}
                                className="p-2 hover:bg-secondary/50 rounded-lg transition"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {DAYS.map((day) => (
                                <div
                                    key={day}
                                    className="text-center text-xs font-medium text-muted-foreground py-1"
                                >
                                    {day}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1">
                            {getDaysInMonth().map((day, idx) => {
                                if (!day) {
                                    return <div key={`empty-${idx}`} />;
                                }

                                return (
                                    <button
                                        key={day}
                                        onClick={() => setSelectedDate(new Date(currentYear, currentMonth, day))}
                                        className={`aspect-square rounded-lg text-sm font-medium transition relative ${isSelectedDate(day)
                                                ? "bg-primary text-primary-foreground"
                                                : isToday(day)
                                                    ? "bg-secondary/50 hover:bg-secondary"
                                                    : "hover:bg-secondary/30"
                                            }`}
                                    >
                                        {day}
                                        {hasTasks(day) && (
                                            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-emerald-400 rounded-full" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-4 pt-4 border-t border-border">
                            <p className="text-sm font-medium mb-2">
                                Selected: {selectedDate.toLocaleDateString("en-US", {
                                    weekday: "long",
                                    month: "long",
                                    day: "numeric",
                                })}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                                <span>Has tasks</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tasks */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {renderSection("🎯 Top 3 Priorities", "priorities", "Add a priority task...")}
                    {renderSection("✅ To Do", "todo", "Add a task...")}
                    {renderSection("📅 Appointments / Dates", "appointments", "Add an appointment...")}
                    {renderSection("📝 Random Notes", "notes", "Add a note...")}
                </div>
            </div>
        </div>
    );
}
