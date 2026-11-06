// Apps people can install. Each one has a landing page with screenshots and a download
// button on the apps site, plus its source on GitHub.

export const APPS_SITE = "https://wealthometer-apps.vercel.app/"

export type App = {
  id: string
  name: string
  platform: "android" | "windows"
  tagline: string
  summary: string
  points: string[]
  stack: string[]
  size: string
  code: string
  page: string
  tone: "paper" | "mint" | "coral" | "ink"
  shots: [string, string]
  shotAlt: [string, string]
}

const page = (id: string) => `${APPS_SITE}${id}/`
const gh = (repo: string) => `https://github.com/Wealthometer/${repo}`

export const APPS: App[] = [
  {
    id: "flowtask",
    name: "FlowTask",
    platform: "android",
    tagline: "Project boards your whole team actually opens.",
    summary: "Task management for small teams, made for phones. Boards, assignments and @mentions that sync live, and keep working offline.",
    points: ["Boards with your own workflow columns, cards moved in a tap", "Live sync over WebSockets, with an offline queue that catches up", "@mentions, due-date reminders and a shared inbox"],
    stack: ["React Native", "Expo", "SQLite", "Fastify", "PostgreSQL"],
    size: "98 MB",
    code: gh("flowtask"),
    page: page("flowtask"),
    tone: "paper",
    shots: ["/apps/flowtask-home.webp", "/apps/flowtask-board.webp"],
    shotAlt: ["FlowTask home screen with today's tasks and projects", "FlowTask board with columns of task cards"],
  },
  {
    id: "stockpilot",
    name: "StockPilot",
    platform: "android",
    tagline: "Stock control for small shops, run from your phone.",
    summary: "Inventory for small shops. Scan a barcode to sell, receive or count, reorder from suppliers and see profit. Offline, and no account needed.",
    points: ["Point the camera at a barcode to sell, receive or count", "Every stock movement is logged, and mistakes are undone, never deleted", "Reorder lists from low stock, and profit by product"],
    stack: ["React Native", "Expo", "expo-camera", "SQLite"],
    size: "118 MB",
    code: gh("stockpilot"),
    page: page("stockpilot"),
    tone: "mint",
    shots: ["/apps/stockpilot-home.webp", "/apps/stockpilot-scan.webp"],
    shotAlt: ["StockPilot dashboard with today's sales and low-stock items", "StockPilot barcode scanner"],
  },
  {
    id: "scanly",
    name: "Scanly",
    platform: "android",
    tagline: "Scan any code. Know what you're opening.",
    summary: "A QR and barcode scanner that checks links before you open them, joins Wi-Fi in a tap, and makes styled QR codes for print.",
    points: ["Warns about look-alike letters, shortened links and bare IP addresses", "Reads QR, EAN, UPC, Code 128, Data Matrix and more", "Styled QR codes exported as PNG or SVG"],
    stack: ["React Native", "Expo", "Reanimated", "SQLite"],
    size: "125 MB",
    code: gh("scanly"),
    page: page("scanly"),
    tone: "coral",
    shots: ["/apps/scanly-code-dark.webp", "/apps/scanly-link-warning.webp"],
    shotAlt: ["Scanly showing a scanned code in dark mode", "Scanly warning about a suspicious link"],
  },
  {
    id: "wallora",
    name: "Wallora",
    platform: "windows",
    tagline: "Make the desktop yours.",
    summary: "A wallpaper manager that plays wallpapers like a music app: playlists, schedules, a different wall on every monitor, and live desktop widgets.",
    points: ["Shuffle, skip and repeat playlists from the tray", "Schedules for mornings, nights and weekends", "Per-monitor walls, six widget looks, and it pauses on battery"],
    stack: ["Electron", "React", "TypeScript", "SQLite"],
    size: "Windows 10 & 11",
    code: gh("wallora"),
    page: page("wallora"),
    tone: "ink",
    shots: ["/apps/wallora-now.webp", "/apps/wallora-playlist.webp"],
    shotAlt: ["Wallora now-playing screen with the current wallpaper", "Wallora playlist view"],
  },
  {
    id: "clipnest",
    name: "ClipNest",
    platform: "windows",
    tagline: "Everything you copy, found again.",
    summary: "A clipboard manager in Rust. It keeps everything you copy, finds it as you type, and pastes it anywhere with Ctrl+Alt+V.",
    points: ["Instant search across text, links, code and images", "Quick-paste popup over any app", "Snippets, pins and folders, with optional encryption"],
    stack: ["Tauri", "Rust", "React", "SQLite"],
    size: "Windows 10 & 11",
    code: gh("clipnest"),
    page: page("clipnest"),
    tone: "paper",
    shots: ["/apps/clipnest-search.webp", "/apps/clipnest-quick-paste.webp"],
    shotAlt: ["ClipNest history with search results", "ClipNest quick-paste popup"],
  },
  {
    id: "sortify",
    name: "Sortify",
    platform: "windows",
    tagline: "Messy folders in, tidy folders out.",
    summary: "A file organiser with a visual rule builder. Drag blocks into a workflow, preview every move, apply it, and undo it if you change your mind.",
    points: ["Rules built by dragging blocks: when, if, then", "A full preview before anything moves, and one-click undo", "Duplicate finder, bulk rename and scheduled runs"],
    stack: ["Electron", "React", "TypeScript", "SQLite"],
    size: "Windows 10 & 11",
    code: gh("sortify"),
    page: page("sortify"),
    tone: "mint",
    shots: ["/apps/sortify-builder.webp", "/apps/sortify-preview.webp"],
    shotAlt: ["Sortify visual rule builder with connected blocks", "Sortify preview of planned file moves"],
  },
  {
    id: "mediavault",
    name: "MediaVault",
    platform: "windows",
    tagline: "Every photo you've ever taken, on one timeline.",
    summary: "A photo and video organiser. A timeline you can zoom from years to days, trip albums made for you, look-alike detection, and an encrypted vault.",
    points: ["Zoomable timeline from years down to single days", "Trip albums, EXIF details, tags and favourites", "Private vault encrypted with AES-256-GCM"],
    stack: ["Electron", "React", "TypeScript", "SQLite"],
    size: "Windows 10 & 11",
    code: gh("media-vault"),
    page: page("mediavault"),
    tone: "coral",
    shots: ["/apps/mediavault-timeline.webp", "/apps/mediavault-years.webp"],
    shotAlt: ["MediaVault timeline grid of photos grouped by month", "MediaVault years overview"],
  },
]
