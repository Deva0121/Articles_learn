"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import {
    Bold, Italic, Strikethrough, Code, Heading1, Heading2,
    List, ListOrdered, Quote, Image as ImageIcon, Code as CodeBlock
} from "lucide-react";
import { useCallback } from "react";

interface RichTextEditorProps {
    content: string;
    onChange: (content: string) => void;
    placeholder?: string;
}

export function RichTextEditor({ content, onChange, placeholder }: RichTextEditorProps) {
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Image.configure({
                HTMLAttributes: {
                    class: "rounded-lg max-w-full my-4",
                },
            }),
            Placeholder.configure({
                placeholder: placeholder || "Start writing your story... (Paste images with Ctrl+V)",
            }),
        ],
        content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "prose prose-lg prose-invert max-w-none focus:outline-none min-h-[400px]",
            },
            handlePaste: (view, event) => {
                const items = event.clipboardData?.items;
                if (!items) return false;

                for (let i = 0; i < items.length; i++) {
                    if (items[i].type.indexOf("image") !== -1) {
                        event.preventDefault();

                        const file = items[i].getAsFile();
                        if (file) {
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                const src = e.target?.result as string;
                                if (src && editor) {
                                    editor.chain().focus().setImage({ src }).run();
                                }
                            };
                            reader.readAsDataURL(file);
                        }
                        return true;
                    }
                }
                return false;
            },
        },
    });

    const addImage = useCallback(() => {
        const url = window.prompt("Enter image URL:");
        if (url && editor) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    }, [editor]);

    const handleImageUpload = useCallback(() => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        input.onchange = (e) => {
            const file = (e.target as HTMLInputElement).files?.[0];
            if (file && editor) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const src = e.target?.result as string;
                    if (src) {
                        editor.chain().focus().setImage({ src }).run();
                    }
                };
                reader.readAsDataURL(file);
            }
        };
        input.click();
    }, [editor]);

    if (!editor) {
        return null;
    }

    return (
        <div className="w-full">
            {/* Toolbar */}
            <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-md border border-border rounded-lg p-2 mb-4 flex flex-wrap gap-1">
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("heading", { level: 1 }) ? "bg-secondary" : ""
                        }`}
                    title="Heading 1"
                >
                    <Heading1 className="w-4 h-4" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("heading", { level: 2 }) ? "bg-secondary" : ""
                        }`}
                    title="Heading 2"
                >
                    <Heading2 className="w-4 h-4" />
                </button>
                <div className="w-px bg-border mx-1" />
                <button
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("bold") ? "bg-secondary" : ""
                        }`}
                    title="Bold"
                >
                    <Bold className="w-4 h-4" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("italic") ? "bg-secondary" : ""
                        }`}
                    title="Italic"
                >
                    <Italic className="w-4 h-4" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("strike") ? "bg-secondary" : ""
                        }`}
                    title="Strikethrough"
                >
                    <Strikethrough className="w-4 h-4" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleCode().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("code") ? "bg-secondary" : ""
                        }`}
                    title="Inline Code"
                >
                    <Code className="w-4 h-4" />
                </button>
                <div className="w-px bg-border mx-1" />
                <button
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("bulletList") ? "bg-secondary" : ""
                        }`}
                    title="Bullet List"
                >
                    <List className="w-4 h-4" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("orderedList") ? "bg-secondary" : ""
                        }`}
                    title="Numbered List"
                >
                    <ListOrdered className="w-4 h-4" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("codeBlock") ? "bg-secondary" : ""
                        }`}
                    title="Code Block"
                >
                    <CodeBlock className="w-4 h-4" />
                </button>
                <button
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    className={`p-2 rounded hover:bg-secondary/50 transition ${editor.isActive("blockquote") ? "bg-secondary" : ""
                        }`}
                    title="Quote"
                >
                    <Quote className="w-4 h-4" />
                </button>
                <div className="w-px bg-border mx-1" />
                <button
                    onClick={handleImageUpload}
                    className="p-2 rounded hover:bg-secondary/50 transition"
                    title="Upload Image (or paste with Ctrl+V)"
                >
                    <ImageIcon className="w-4 h-4" />
                </button>
            </div>

            {/* Editor */}
            <EditorContent editor={editor} />

            <div className="text-xs text-muted-foreground mt-2">
                💡 Tip: You can paste images directly with Ctrl+V or click the image icon to upload
            </div>
        </div>
    );
}
