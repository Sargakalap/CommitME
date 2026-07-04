import { GitCommitHorizontal } from 'lucide-react'
import { CommitGenerator } from '@/components/commit-generator'

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-12">
      <header className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-card">
          <GitCommitHorizontal className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Commit<span className="text-primary">ME</span>
        </h1>
        <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
          Generate your next commit message. Guaranteed to be at least as honest as your last one.
        </p>
      </header>

      <CommitGenerator />

      <footer className="mt-10 text-center">
        <p className="font-mono text-xs text-muted-foreground">
          {'made with <3 for developers who hate writing commit messages'}
        </p>
      </footer>
    </main>
  )
}
