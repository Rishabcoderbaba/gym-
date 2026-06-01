import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Send, Sparkles, Minimize2 } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import {
  getBotResponse,
  WELCOME_MESSAGE,
  QUICK_PROMPTS,
  type ChatMessage,
} from '@/lib/chatbot-data'
import { cn } from '@/lib/utils'

function formatMessage(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g)
    return (
      <span key={i}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={j} className="text-red-400 font-semibold">
                {part.slice(2, -2)}
              </strong>
            )
          }
          return <span key={j}>{part}</span>
        })}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    )
  })
}

export function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'assistant', content: WELCOME_MESSAGE },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getBotResponse(trimmed),
      }
      setMessages((prev) => [...prev, botMsg])
      setTyping(false)
    }, 600 + Math.random() * 400)
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.6, type: 'spring' }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full',
          'bg-gradient-to-br from-red-600 to-red-800 text-white neon-red',
          open && 'pointer-events-none opacity-0'
        )}
        aria-label="Open AI Fitness Assistant"
      >
        <Bot className="h-7 w-7" />
        <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-white animate-pulse" />
      </motion.button>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <AnimatePresence>
          {open && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none md:pointer-events-none"
                />
              </Dialog.Overlay>
              <Dialog.Content asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="fixed z-50 bottom-0 right-0 md:bottom-24 md:right-6 w-full md:w-[400px] h-[85vh] md:h-[560px] flex flex-col glass-strong rounded-t-2xl md:rounded-2xl overflow-hidden shadow-2xl shadow-red-900/20 border-red-500/20"
                >
                  <div className="relative px-4 py-4 border-b border-red-500/20 bg-gradient-to-r from-red-950/80 to-black">
                    <div className="absolute inset-0 grid-pattern opacity-30" />
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-red-500/20">
                          <Sparkles className="h-5 w-5 text-red-400" />
                        </div>
                        <div>
                          <Dialog.Title className="font-semibold text-white text-sm">
                            FITGENIX AI
                          </Dialog.Title>
                          <p className="text-xs text-red-400/80">Fitness Assistant • Online</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => setOpen(false)}
                          className="p-2 rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
                          aria-label="Minimize chat"
                        >
                          <Minimize2 className="h-4 w-4" />
                        </button>
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            className="p-2 rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
                            aria-label="Close chat"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </Dialog.Close>
                      </div>
                    </div>
                  </div>

                  <div
                    ref={scrollRef}
                    className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/40"
                  >
                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          'flex',
                          msg.role === 'user' ? 'justify-end' : 'justify-start'
                        )}
                      >
                        <div
                          className={cn(
                            'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                            msg.role === 'user'
                              ? 'bg-red-600 text-white rounded-br-md'
                              : 'glass text-zinc-300 rounded-bl-md border-red-500/10'
                          )}
                        >
                          {msg.role === 'assistant' ? formatMessage(msg.content) : msg.content}
                        </div>
                      </motion.div>
                    ))}
                    {typing && (
                      <div className="flex gap-1.5 px-4 py-3 glass rounded-2xl w-fit rounded-bl-md">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                            className="h-2 w-2 rounded-full bg-red-500"
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="p-3 border-t border-red-500/10 bg-black/60">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendMessage(prompt)}
                          className="text-[11px] px-2.5 py-1 rounded-full border border-red-500/20 text-zinc-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/40 transition-colors"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        sendMessage(input)
                      }}
                      className="flex gap-2"
                    >
                      <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about plans, training, diet..."
                        className="flex-1 rounded-xl bg-zinc-900/80 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500/40"
                      />
                      <button
                        type="submit"
                        disabled={!input.trim() || typing}
                        className="p-2.5 rounded-xl bg-red-600 text-white hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        aria-label="Send message"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </form>
                  </div>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  )
}
