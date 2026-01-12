"use client";

import { Clock, Bookmark, PenSquare, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Article {
  id: string;
  title: string;
  content: string;
  contentHTML?: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
}

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = () => {
    const stored = localStorage.getItem("articles");
    if (stored) {
      setArticles(JSON.parse(stored));
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this article?")) {
      const stored = localStorage.getItem("articles");
      if (stored) {
        const articles = JSON.parse(stored);
        const filtered = articles.filter((a: Article) => a.id !== id);
        localStorage.setItem("articles", JSON.stringify(filtered));
        loadArticles();
      }
    }
  };

  if (articles.length === 0) {
    return (
      <div className="flex flex-col pb-20 md:pb-0">
        <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-md border-b border-border">
          <div className="px-6 py-4">
            <h1 className="text-2xl font-bold">Wealth Journal</h1>
            <p className="text-muted-foreground text-sm mt-1">Stories, insights, and lessons from the trading floor</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-32 px-6">
          <div className="max-w-md text-center space-y-4">
            <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <PenSquare className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-bold">No articles yet</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Start writing your first article to share your trading insights and experiences.
            </p>
            <Link
              href="/write"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold shadow-md hover:opacity-90 transition mt-6"
            >
              Write Your First Article
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col pb-20 md:pb-0">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold">Wealth Journal</h1>
          <p className="text-muted-foreground text-sm mt-1">Stories, insights, and lessons from the trading floor</p>
        </div>
      </div>

      <div className="w-full px-6 py-8">
        <div className="flex flex-col gap-12">
          {articles.map((article) => (
            <article key={article.id} className="flex flex-col gap-4 pb-12 border-b border-border last:border-0 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium">{article.author}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{article.date}</span>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition">
                  <Link
                    href={`/write?edit=${article.id}`}
                    className="p-2 hover:bg-secondary/50 rounded-lg transition"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="p-2 hover:bg-red-500/10 text-red-400 rounded-lg transition"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-8">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2 hover:underline leading-tight cursor-pointer">
                    {article.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime}</span>
                      </div>
                      {article.tags.length > 0 && (
                        <div className="flex gap-2">
                          {article.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="px-2 py-1 bg-secondary/50 rounded-full text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button className="text-muted-foreground hover:text-foreground transition">
                      <Bookmark className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
