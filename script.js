const messages = [
  "fix: it works on my machine",
  "feat: added AI that writes commit messages for me",
  "fix: removed console.log that should never have been there",
  "refactor: renamed variables so I can understand my own code",
  "fix: fixed the fix that broke the previous fix",
  "feat: added semicolons back since we're not animals",
  "fix: it was a floating point error (it was always a floating point error)",
  "docs: added comments so future me can blame past me",
  "fix: typo (yes, in the production database migration)",
  "chore: deleted node_modules and reinstalled, it fixes everything",
  "fix: off-by-one error that caused the universe to misalign",
  "feat: procrastination as a service",
  "fix: undefined is not a function (how did this ever work)",
  "style: formatted code to look like we know what we're doing",
  "fix: accidentally the whole thing",
  "revert: never mind, the old way was worse",
  "feat: commit message generator (meta)",
  "fix: null pointer exception in the null check",
  "chore: renamed master to main, renamed main to primary",
  "fix: it was DNS (it's always DNS)",
];

const messageEl = document.getElementById('message');
const generateBtn = document.getElementById('generateBtn');

function getRandomMessage() {
  return messages[Math.floor(Math.random() * messages.length)];
}

generateBtn.addEventListener('click', () => {
  messageEl.textContent = getRandomMessage();
});

messageEl.textContent = getRandomMessage();
