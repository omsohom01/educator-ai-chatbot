"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, Lightbulb, BookOpen, Zap } from "lucide-react"
import ChatMessage from "@/components/chat-message"
import ChatInput from "@/components/chat-input"
import Sidebar from "@/components/sidebar"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    }

    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput("")
    setIsLoading(true)

    try {
      // Call the Gemini API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to get response")
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error sending message:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I apologize, but I encountered an error while processing your request. Please make sure the API is configured correctly and try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const suggestedTopics = [
    { icon: Lightbulb, label: "Explain Concepts", description: "Break down complex topics" },
    { icon: BookOpen, label: "Create Study Guide", description: "Organize learning materials" },
    { icon: Zap, label: "Practice Questions", description: "Test your knowledge" },
  ]

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                L
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Lumina</h1>
                <p className="text-sm text-muted-foreground">Your AI Learning Companion</p>
              </div>
            </div>
          </div>
        </header>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center px-4 py-12">
              <div className="text-center max-w-2xl">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-2">Welcome to Lumina</h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Your intelligent learning companion. Ask me anything about any subject, and I'll help you understand
                  it deeply with clear explanations and examples.
                </p>

                {/* Suggested Topics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                  {suggestedTopics.map((topic, idx) => {
                    const Icon = topic.icon
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(topic.label)}
                        className="p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all text-left group"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className="w-5 h-5 text-primary group-hover:text-secondary transition-colors" />
                          <span className="font-semibold text-foreground">{topic.label}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{topic.description}</p>
                      </button>
                    )
                  })}
                </div>

                {/* Quick Start */}
                <div className="inline-block">
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all">
                    <MessageCircle className="w-5 h-5" />
                    Start Learning
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex-shrink-0 flex items-center justify-center">
                    <span className="text-white text-sm font-bold">L</span>
                  </div>
                  <div className="flex-1">
                    <div className="bg-muted rounded-xl p-4">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-bounce" />
                        <div
                          className="w-2 h-2 rounded-full bg-primary animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <div
                          className="w-2 h-2 rounded-full bg-primary animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Chat Input */}
        <ChatInput input={input} setInput={setInput} onSend={handleSendMessage} isLoading={isLoading} />
      </main>
    </div>
  )
}
