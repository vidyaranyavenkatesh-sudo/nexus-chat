# 💬 Nexus Chat

A full-featured Discord-like chat application built with React. All features are completely free — no subscriptions, no limits.

## ✨ Features

- **Unlimited Servers** — Create as many servers as you want
- **Channels** — Text & voice channels organized into categories
- **Direct Messages** — DM any user
- **Avatar Decorations** — 8 animated ring styles (Galaxy, Fire, Ocean, Neon, Gold, Aurora, Lava, Rainbow)
- **Avatar Colors** — 8 color options for your avatar
- **Message Reactions** — React with emojis to any message
- **Edit & Delete Messages** — Full message control
- **Pin Messages** — Pin important messages in any channel
- **Reply to Messages** — Quote-reply to any message
- **Typing Indicators** — See when others are typing
- **Member Sidebar** — See who's online in any server
- **Status System** — Online, Idle, Do Not Disturb, Invisible
- **User Profiles** — Bio, roles, decorations
- **Settings Panel** — Account, profile, notifications, keybinds
- **Server Templates** — Gaming, Study Group, Music, Tech, Art, Sports, Custom
- **Role Badges** — Admin, Moderator, Bot, Member roles
- **Search Messages** — Search in any channel

## 🚀 Deploy to Netlify (Recommended)

### Option 1: Netlify Drop (Easiest)
1. Run `npm run build`
2. Drag the `build/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### Option 2: GitHub + Netlify
1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com) → New Site → Import from Git
3. Select your repo
4. Build command: `npm run build`
5. Publish directory: `build`
6. Click **Deploy**

The `netlify.toml` file already configures this automatically.

## 💻 Local Development

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
```

## 🗂️ Project Structure

```
nexus-chat/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Avatar.jsx          # Avatar with decoration rings
│   │   ├── ServerList.jsx      # Left server icon bar
│   │   ├── ChannelSidebar.jsx  # Channel list + user panel
│   │   ├── ChatArea.jsx        # Main chat view
│   │   ├── Message.jsx         # Individual message component
│   │   ├── MembersSidebar.jsx  # Right members panel
│   │   ├── DMSidebar.jsx       # DM list + DM chat
│   │   ├── ProfileModal.jsx    # User profile popup
│   │   ├── CreateServerModal.jsx # New server wizard
│   │   └── SettingsModal.jsx   # Full settings panel
│   ├── data/
│   │   └── initialData.js      # Seed data & constants
│   ├── App.jsx                 # Root component & state
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── netlify.toml                # Netlify deploy config
└── package.json
```

## 📝 Tech Stack

- **React 18** — UI framework
- **Create React App** — Build tooling
- **CSS Variables** — Theming
- **UUID** — Unique message IDs
- No external UI libraries — 100% custom components
