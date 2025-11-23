"use client"

import { Menu, X, Plus, Clock, Trash2, Settings } from "lucide-react"

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const conversations = [
    { id: 1, title: "Quantum Physics Basics", date: "Today" },
    { id: 2, title: "Photosynthesis Explained", date: "Yesterday" },
    { id: 3, title: "Python Programming Tips", date: "This Week" },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-40 p-2 rounded-lg bg-primary text-primary-foreground lg:hidden"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-screen w-64 bg-card border-r border-border p-4 transform transition-transform duration-300 z-30 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="space-y-4 h-full flex flex-col pt-12 lg:pt-0">
          {/* New Chat Button */}
          <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-lg px-4 py-3 font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all">
            <Plus className="w-5 h-5" />
            New Chat
          </button>

          {/* Divider */}
          <div className="border-t border-border" />

          {/* Conversation History */}
          <div className="flex-1 overflow-y-auto">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Recent Conversations
            </p>
            <div className="space-y-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  className="w-full text-left p-3 rounded-lg hover:bg-muted transition-colors group"
                >
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-primary">{conv.title}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" />
                    {conv.date}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="border-t border-border pt-4 space-y-2">
            <button className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted text-foreground transition-colors text-sm">
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted text-destructive transition-colors text-sm">
              <Trash2 className="w-4 h-4" />
              Clear History
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={onToggle} />}
    </>
  )
}
