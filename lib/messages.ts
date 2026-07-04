export type CommitCategory = 'all' | 'fix' | 'feat' | 'chore' | 'docs' | 'refactor' | 'style' | 'revert'

export interface CommitMessage {
  type: Exclude<CommitCategory, 'all'>
  text: string
}

export const messages: CommitMessage[] = [
  { type: 'fix', text: 'fix: it works on my machine' },
  { type: 'feat', text: 'feat: added AI that writes commit messages for me' },
  { type: 'fix', text: 'fix: removed console.log that should never have been there' },
  { type: 'refactor', text: 'refactor: renamed variables so I can understand my own code' },
  { type: 'fix', text: 'fix: fixed the fix that broke the previous fix' },
  { type: 'feat', text: "feat: added semicolons back since we're not animals" },
  { type: 'fix', text: 'fix: it was a floating point error (it was always a floating point error)' },
  { type: 'docs', text: 'docs: added comments so future me can blame past me' },
  { type: 'fix', text: 'fix: typo (yes, in the production database migration)' },
  { type: 'chore', text: 'chore: deleted node_modules and reinstalled, it fixes everything' },
  { type: 'fix', text: 'fix: off-by-one error that caused the universe to misalign' },
  { type: 'feat', text: 'feat: procrastination as a service' },
  { type: 'fix', text: 'fix: undefined is not a function (how did this ever work)' },
  { type: 'style', text: 'style: formatted code to look like we know what we are doing' },
  { type: 'fix', text: 'fix: accidentally the whole thing' },
  { type: 'revert', text: 'revert: never mind, the old way was worse' },
  { type: 'feat', text: 'feat: commit message generator (meta)' },
  { type: 'fix', text: 'fix: null pointer exception in the null check' },
  { type: 'chore', text: 'chore: renamed master to main, renamed main to primary' },
  { type: 'fix', text: "fix: it was DNS (it's always DNS)" },
  { type: 'chore', text: 'chore: bumped dependencies and prayed' },
  { type: 'docs', text: 'docs: updated README nobody will read' },
  { type: 'refactor', text: 'refactor: moved everything into utils.ts' },
  { type: 'feat', text: 'feat: dark mode (the only mode)' },
  { type: 'fix', text: 'fix: race condition, hopefully (cannot reproduce)' },
  { type: 'style', text: 'style: tabs to spaces, ending the war forever' },
  { type: 'revert', text: 'revert: revert "revert: revert the revert"' },
  { type: 'chore', text: 'chore: silenced the linter instead of fixing the code' },
  { type: 'fix', text: 'fix: works now, do not ask why' },
  { type: 'docs', text: 'docs: TODO: write documentation' },
]

export const categories: { value: CommitCategory; label: string }[] = [
  { value: 'all', label: 'all' },
  { value: 'fix', label: 'fix' },
  { value: 'feat', label: 'feat' },
  { value: 'chore', label: 'chore' },
  { value: 'docs', label: 'docs' },
  { value: 'refactor', label: 'refactor' },
  { value: 'style', label: 'style' },
  { value: 'revert', label: 'revert' },
]
