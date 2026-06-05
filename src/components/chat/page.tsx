"use client";

import { useState, useRef, useEffect } from "react";
import {
    Send,
    Bot,
    User,
    X,
    Sparkles,
} from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
    role: "user" | "assistant";
    content: string;
}

interface ChatBotProps {
    onClose: () => void;
}

export default function ChatBot({
    onClose,
}: ChatBotProps) {
    const [messages, setMessages] = useState<Message[]>(([
        {
            role: "assistant",
            content:
                "👋 Hello! I'm your AI Task Assistant.\n\nI can help you create, update, organize and manage tasks.",
        },
    ]));

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, loading]);

    const sendMessage = async () => {
        const trimmed = input.trim();

        if (!trimmed || loading) return;

        const userMessage = {
            role: "user" as const,
            content: trimmed,
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        try {
            setLoading(true);

            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: trimmed,
                }),
            });

            const data = await response.json();

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content:
                        data.reply ||
                        "Sorry, I couldn't generate a response.",
                },
            ]);
        } catch (error) {
            console.error(error);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content:
                        "⚠️ Something went wrong. Please try again.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-full w-full flex-col bg-[#0f172a] text-white">

            {/* Header */}
            <div className="sticky top-0 z-10 border-b border-white/10 bg-black/20 backdrop-blur-xl">
                <div className="flex items-center justify-between p-4">

                    <div className="flex items-center gap-3">
                        <div className="relative">

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                                <Sparkles size={18} />
                            </div>

                            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-900 bg-green-500" />
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                AI Assistant
                            </h3>

                            <p className="text-xs text-green-400">
                                Online
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 transition hover:bg-white/10"
                    >
                        <X size={20} />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-6">

                <div className="mx-auto max-w-4xl space-y-6">

                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`flex ${msg.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                }`}
                        >
                            <div
                                className={`flex max-w-[85%] gap-3 ${msg.role === "user"
                                        ? "flex-row-reverse"
                                        : ""
                                    }`}
                            >
                                <div className="mt-1 flex-shrink-0">

                                    {msg.role === "user" ? (
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-700">
                                            <User size={16} />
                                        </div>
                                    ) : (
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                                            <Bot size={16} />
                                        </div>
                                    )}

                                </div>

                                <div
                                    className={`rounded-3xl px-5 py-3 shadow-lg ${msg.role === "user"
                                            ? "bg-gradient-to-r from-blue-600 to-blue-500"
                                            : "border border-white/10 bg-white/5 backdrop-blur-md"
                                        }`}
                                >
                                    <div className="prose prose-invert max-w-none text-sm leading-7">

                                        <ReactMarkdown>
                                            {msg.content}
                                        </ReactMarkdown>

                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="flex gap-3">

                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                                <Bot size={16} />
                            </div>

                            <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
                                <div className="flex gap-1">
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-white"></span>
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-white delay-100"></span>
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-white delay-200"></span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>
            </div>

            <div className="sticky bottom-0 border-t border-white/10 bg-[#0f172a]/90 p-4 backdrop-blur-xl">

                <div className="mx-auto max-w-4xl">

                    <div className="flex items-end gap-3 rounded-3xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl">

                        <textarea
                            value={input}
                            rows={1}
                            placeholder="Message AI Assistant..."
                            onChange={(e) =>
                                setInput(e.target.value)
                            }
                            onKeyDown={(e) => {
                                if (
                                    e.key === "Enter" &&
                                    !e.shiftKey
                                ) {
                                    e.preventDefault();
                                    sendMessage();
                                }
                            }}
                            className="max-h-40 flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-none"
                        />

                        <button
                            onClick={sendMessage}
                            disabled={!input.trim() || loading}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Send size={18} />
                        </button>

                    </div>

                    <p className="mt-2 text-center text-xs text-zinc-500">
                        AI can make mistakes. Verify important information.
                    </p>

                </div>
            </div>

        </div>
    );
}