"use client"

import type React from "react"

import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ChatInputProps {
  input: string
  setInput: (value: string) => void
  onSend: (message: string) => void
  isLoading: boolean
}

export default function ChatInput({ input, setInput, onSend, isLoading }: ChatInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSend(input)
    }
  }

  return (
    <div className="border-t border-border bg-card p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything about any subject..."
            disabled={isLoading}
            className="flex-1 rounded-lg bg-input border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-ring disabled:opacity-50 transition-colors"
          />
          <Button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-4 py-3 font-semibold flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-primary/20 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </Button>
        </form>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Lumina can help explain concepts, create study guides, and answer questions
        </p>
      </div>
    </div>
  )
}
