// Real screenshots of the Jean app (1440x900 at 2x), shown in the homepage gallery.
// The first one is the large hero image.
const desktop = [
  {
    src: "/images/screenshots/worktrees.webp",
    title: "Every task in its own worktree",
    text: "One project, many isolated worktrees, grouped by status: issues, pull requests and manual tasks, with diff size, PR status and your own labels. The Inbox shows what needs you.",
    alt: "Jean project view with the Inbox and Projects sidebar and worktree rows with linked issues, pull requests, diff stats and labels",
  },
  {
    src: "/images/screenshots/recent-sessions.webp",
    title: "Parallel sessions with recaps",
    text: "Run several sessions side by side in one worktree. Every finished turn ends with a recap of what changed and how it was tested.",
    alt: "Jean session with a prompt, a follow-up and an agent recap table, next to a second session tab",
  },
  {
    src: "/images/screenshots/terminal.webp",
    title: "Built-in terminal",
    text: "Open a shell in the worktree next to the agent, with several terminal tabs and a dockable panel.",
    alt: "Jean terminal panel with git log and passing vitest output next to an agent session",
  },
  {
    src: "/images/screenshots/diff-review.webp",
    title: "Review every change",
    text: "Uncommitted, branch, commit and checkpoint diffs in split or stacked view. Click line numbers to comment.",
    alt: "Jean diff viewer with a file list and a split diff of a TypeScript file",
  },
  {
    src: "/images/screenshots/magic-commands.webp",
    title: "Magic commands",
    text: "Commit, review, open PRs, write release notes, resolve conflicts and investigate issues from one palette.",
    alt: "Jean Magic palette with context, commit, sync, pull request, release, investigate and branch commands",
  },
  {
    src: "/images/screenshots/magic-prompts.webp",
    title: "Magic prompts",
    text: "Edit the prompt behind every workflow and pick the backend, model, reasoning effort and mode for each one.",
    alt: "Jean Magic Prompts settings with backend, model, reasoning and mode for the Investigate issue prompt",
  },
  {
    src: "/images/screenshots/issues.webp",
    title: "Start from an issue",
    text: "Pick GitHub issues, pull requests, security alerts, branches, Linear or Sentry issues and let an agent investigate.",
    alt: "Jean new session dialog with a list of open GitHub issues",
  },
  {
    src: "/images/screenshots/github-panel.webp",
    title: "Issues and PRs in a side panel",
    text: "Click an issue or pull request chip to read its description, labels and comments without leaving Jean.",
    alt: "Jean side panel showing a GitHub issue with its description, a code block and two comments",
  },
  {
    src: "/images/screenshots/new-worktree.webp",
    title: "New worktree in one step",
    text: "Start a new worktree from any base branch, or work directly in the project folder with the Base Session.",
    alt: "Jean new session dialog with Switch to Base Session and New Worktree actions and a base branch picker",
  },
  {
    src: "/images/screenshots/themes.webp",
    title: "Custom themes",
    text: "Pick a preset like Tokyo Night, Catppuccin, Dracula or Nord, or import your own Jean, VS Code or T3 Code theme.",
    alt: "Jean Appearance settings in the Tokyo Night theme with the list of theme presets open",
  },
  {
    src: "/images/screenshots/theme-catppuccin.webp",
    title: "Make it yours",
    text: "Themes recolour the whole app, in light and dark mode. Each device keeps its own choice.",
    alt: "Jean agent review session in the Catppuccin theme with a plan waiting for approval",
  },
];

// Real screenshots of Jean in a phone browser (iPhone 15 Pro browser viewport, 393x659 at 3x).
export const mobile = [
  {
    src: "/images/screenshots/mobile-worktrees.webp",
    title: "Your worktrees on the go",
    text: "See which sessions need input, which are idle and what each worktree changed.",
    alt: "Jean on a phone: worktree list with a session that needs input",
  },
  {
    src: "/images/screenshots/mobile-session.webp",
    title: "Follow every session",
    text: "Read recaps and send the next prompt from your phone.",
    alt: "Jean on a phone: agent session with a follow-up prompt and its recap",
  },
  {
    src: "/images/screenshots/mobile-switcher.webp",
    title: "Switch sessions",
    text: "Tap the worktree title to jump between its sessions.",
    alt: "Jean on a phone: session switcher sheet with a plan waiting for approval",
  },
];

export default [...desktop, ...mobile];
export const desktopCount = desktop.length;
