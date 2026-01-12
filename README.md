# Wealth Journal

A comprehensive web application for managing your trading journal, P&L tracking, and daily tasks.

## Features

### 📝 Blog & Articles
- **Medium-style reading experience** with clean article cards
- **Rich text editor** with formatting toolbar (headings, bold, italic, lists, code blocks, quotes)
- **Image support** - paste screenshots directly with Ctrl+V or upload files
- **Edit & delete** published articles
- **Auto-save** to localStorage

### 📊 P&L Tracker
- **Interactive calendar** showing daily profit/loss with color coding
- **Summary cards** for daily, weekly, and monthly performance
- **Add/edit entries** for any date
- **Trade statistics** including win rates and trade counts
- **Recent trades list** with quick access

### ✅ To-Do List
- **Calendar-based task management** - select any date to view/edit tasks
- **4 categories**: Top 3 Priorities, To Do, Appointments, Notes
- **Checkboxes** to mark tasks complete
- **Visual indicators** showing which days have tasks
- **Per-day persistence** with localStorage

### 🎨 Design
- **Animated starfield background** with gently moving stars
- **Premium dark theme** inspired by X (Twitter)
- **Responsive layout** with collapsible sidebars
- **Smooth animations** and transitions

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **TailwindCSS v4**
- **Tiptap** (Rich text editor)
- **Lucide Icons**
- **localStorage** for data persistence

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Git (for version control)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Deva0121/Articles_learn.git
cd Articles_learn
```

2. Install dependencies:
```bash
bun install
# or
npm install
```

3. Run the development server:
```bash
bun dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
bun run build
# or
npm run build
```

## Project Structure

```
tracker-web/
├── app/
│   ├── page.tsx              # Home - Blog feed
│   ├── tracker/              # P&L Tracker
│   ├── todo/                 # To-Do List with calendar
│   ├── write/                # Article editor
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Sidebar.tsx           # Left navigation
│   ├── RightSidebar.tsx      # Right sidebar (stats, trending)
│   ├── AnimatedBackground.tsx # Starfield animation
│   ├── RichTextEditor.tsx    # Tiptap editor
│   ├── SummaryCards.tsx      # P&L summary cards
│   ├── ProfitCalendar.tsx    # P&L calendar view
│   └── AddEntryModal.tsx     # P&L entry form
└── lib/
    └── utils.ts              # Utility functions
```

## Usage

### Writing Articles
1. Click "Write Article" or navigate to `/write`
2. Use the formatting toolbar to style your content
3. Paste images directly with Ctrl+V
4. Click "Publish" to save

### Tracking P&L
1. Navigate to "P&L Tracker"
2. Click "Add Entry" or click on a calendar day
3. Enter the date, profit/loss amount, and number of trades
4. Click "Add Entry" to save
5. Edit or delete entries by clicking on them

### Managing Tasks
1. Navigate to "To-Do List"
2. Select a date on the calendar
3. Add tasks in any of the 4 categories
4. Check off completed tasks
5. Tasks are automatically saved per day

## Data Storage

All data is stored locally in your browser using localStorage:
- **Articles**: `articles` key
- **P&L Entries**: `plEntries` key
- **Daily Todos**: `dailyTodos` key

**Note**: Data is not synced across devices or browsers. Export/backup features coming soon!

## Manual Git Setup

If you need to manually push to GitHub:

1. Install Git from [git-scm.com](https://git-scm.com/downloads)

2. Open terminal in the project directory and run:
```bash
git init
git add .
git commit -m "Initial commit: Wealth Journal"
git branch -M main
git remote add origin https://github.com/Deva0121/Articles_learn.git
git push -u origin main
```

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Author

Built with ❤️ for traders and content creators
