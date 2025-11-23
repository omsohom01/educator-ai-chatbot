"use client"

import { format } from "date-fns"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function ChatMessage({ message }: { message: Message }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isAssistant = message.role === "assistant"

  return (
    <div className={`flex gap-3 ${isAssistant ? "" : "flex-row-reverse"}`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-sm font-bold ${
          isAssistant ? "bg-gradient-to-br from-primary to-secondary" : "bg-gradient-to-br from-accent to-orange-400"
        }`}
      >
        {isAssistant ? "L" : "You"}
      </div>

      {/* Message Bubble */}
      <div className="flex-1 max-w-2xl group">
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed transition-colors ${
            isAssistant ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
          }`}
        >
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>

        {/* Message Actions */}
        {isAssistant && (
          <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="Copy message"
            >
              {copied ? <Check className="w-4 h-4 text-accent" /> : <Copy className="w-4 h-4" />}
            </button>
            <span className="text-xs text-muted-foreground">{format(message.timestamp, "HH:mm")}</span>
          </div>
        )}
      </div>
    </div>
  )
}
