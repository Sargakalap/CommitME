'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Check, Copy, GitCommitHorizontal, RefreshCw } from 'lucide-react'
import { categories, messages, type CommitCategory } from '@/lib/messages'

export function CommitGenerator() {
  const [category, setCategory] = useState<CommitCategory>('all')
  const [message, setMessage] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [spinning, setSpinning] = useState(false)
  const copyTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  const generate = useCallback(
    (cat: CommitCategory) => {
      const pool = cat === 'all' ? messages : messages.filter((m) => m.type === cat)
      const next = pool[Math.floor(Math.random() * pool.length)]
      setMessage((prev) => {
        if (pool.length > 1 && next.text === prev) {
          const others = pool.filter((m) => m.text !== prev)
          return others[Math.floor(Math.random() * others.length)].text
        }
        return next.text
      })
      setCopied(false)
      setSpinning(true)
      setTimeout(() => setSpinning(false), 400)
    },
    []
  )

  useEffect(() => {
    generate('all')
  }, [generate])

  useEffect(() => {
    return () => {
      if (copyTimeout.current) clearTimeout(copyTimeout.current)
    }
  }, [])

  const handleCategory = (cat: CommitCategory) => {
    setCategory(cat)
    generate(cat)
  }

  const handleCopy = async () => {
    if (!message) return
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      if (copyTimeout.current) clearTimeout(copyTimeout.current)
      copyTimeout.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <div className="w-full max-w-2xl">
      {/* Category filters */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Commit type filter">
        {categories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => handleCategory(cat.value)}
            aria-pressed={category === cat.value}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
              category === cat.value
                ? 'border-primary bg-accent text-accent-foreground'
                : 'border-border bg-card text-muted-foreground hover:border-muted-foreground hover:text-foreground'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Terminal card */}
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-border" />
            <span className="h-3 w-3 rounded-full bg-border" />
            <span className="h-3 w-3 rounded-full bg-border" />
          </div>
          <span className="font-mono text-xs text-muted-foreground">~/commitme — git</span>
          <GitCommitHorizontal className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        </div>

        {/* Output */}
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <p className="mb-3 font-mono text-xs text-muted-foreground">
            <span className="text-primary">$</span> git commit -m
          </p>
          <div className="flex min-h-16 items-start justify-between gap-3 rounded-md border border-border bg-background px-4 py-4">
            <p className="text-pretty break-words font-mono text-sm leading-relaxed text-foreground sm:text-base">
              <span className="text-primary">&quot;</span>
              {message || '...'}
              <span className="text-primary">&quot;</span>
            </p>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? 'Copied' : 'Copy commit message'}
              className="mt-0.5 shrink-0 rounded-md border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground"
            >
              {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => generate(category)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <RefreshCw className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} aria-hidden="true" />
            Generate Commit Message
          </button>
        </div>
      </div>

      {copied && (
        <p className="mt-3 text-center font-mono text-xs text-primary" role="status">
          copied to clipboard
        </p>
      )}
    </div>
  )
}
