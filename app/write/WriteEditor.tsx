"use client";

import { MoreHorizontal, Check, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RichTextEditor } from "@/components/RichTextEditor";
import Link from "next/link";

export default function WriteEditor() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const editId = searchParams?.get("edit");

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);

    useEffect(() => {
        if (editId) {
            // Load article for editing
            const stored = localStorage.getItem("articles");
            if (stored) {
                const articles = JSON.parse(stored);
                const article = articles.find((a: any) => a.id === editId);
                if (article) {
                    setTitle(article.title);
                    setContent(article.contentHTML || article.content);
                    setIsEditMode(true);
                }
            }
        }
    }, [editId]);

    const handlePublish = () => {
        if (!title.trim() || !content.trim()) {
            alert("Please add a title and content before publishing!");
            return;
        }

        // Get existing articles
        const stored = localStorage.getItem("articles");
        const articles = stored ? JSON.parse(stored) : [];

        if (isEditMode && editId) {
            // Update existing article
            const index = articles.findIndex((a: any) => a.id === editId);
            if (index >= 0) {
                articles[index] = {
                    ...articles[index],
                    title: title.trim(),
                    contentHTML: content.trim(),
                    content: stripHTML(content.trim()),
                    excerpt: stripHTML(content.trim()).substring(0, 200) + (content.length > 200 ? "..." : ""),
                    readTime: `${Math.max(1, Math.ceil(stripHTML(content).split(" ").length / 200))} min read`,
                };
            }
        } else {
            // Create new article
            const article = {
                id: Date.now().toString(),
                title: title.trim(),
                contentHTML: content.trim(),
                content: stripHTML(content.trim()),
                excerpt: stripHTML(content.trim()).substring(0, 200) + (content.length > 200 ? "..." : ""),
                author: "My Journal",
                date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
                readTime: `${Math.max(1, Math.ceil(stripHTML(content).split(" ").length / 200))} min read`,
                tags: ["Trading", "Journal"],
            };
            articles.unshift(article);
        }

        // Save back to localStorage
        localStorage.setItem("articles", JSON.stringify(articles));

        // Show success and redirect
        setShowSuccess(true);

        setTimeout(() => {
            router.push("/");
        }, 1500);
    };

    const stripHTML = (html: string) => {
        const tmp = document.createElement("div");
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || "";
    };

    return (
        <div className="flex flex-col min-h-screen">
            <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Link href="/" className="p-2 hover:bg-secondary/50 rounded-lg transition">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <span className="text-muted-foreground">
                        {isEditMode ? "Editing Draft" : "Draft"}
                    </span>
                </div>
                <div className="flex gap-4">
                    <button className="text-muted-foreground hover:text-primary transition">
                        <MoreHorizontal />
                    </button>
                    <button
                        onClick={handlePublish}
                        disabled={showSuccess}
                        className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full font-bold text-sm shadow-sm hover:opacity-90 disabled:opacity-50 transition flex items-center gap-2"
                    >
                        {showSuccess ? (
                            <>
                                <Check className="w-4 h-4" />
                                {isEditMode ? "Updated!" : "Published!"}
                            </>
                        ) : (
                            isEditMode ? "Update" : "Publish"
                        )}
                    </button>
                </div>
            </div>

            <div className="max-w-3xl mx-auto w-full p-8 flex flex-col gap-6">
                <input
                    type="text"
                    placeholder="Article Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="text-5xl font-bold bg-transparent border-none outline-none placeholder:text-muted-foreground/50 leading-tight"
                    autoFocus
                />

                <RichTextEditor
                    content={content}
                    onChange={setContent}
                    placeholder="Tell your story... Use the toolbar to format text, add images, code blocks, and more."
                />
            </div>
        </div>
    );
}
