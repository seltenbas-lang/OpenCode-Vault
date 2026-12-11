---
title: Home
icon: home
---

# 🏠 Home

> Welcome to your Obsidian vault. Start here each day.

## 📅 Today
- **Daily Note:** [[Daily-Notes/{{date:YYYY-MM-DD}}|{{date:dddd, MMMM DD, YYYY}}]]
- **Weekly Review:** [[Daily-Notes/Weekly Review {{date:GGGG-[W]WW}}|Week {{date:WW}}]]
- **Monthly Review:** [[Daily-Notes/Monthly Review {{date:YYYY-MM}}|{{date:MMMM YYYY}}]]

## 🎯 Quick Capture
- [ ] [[Capture|New Capture]] (Ctrl+Q → Capture)
- [ ] [[Meeting|New Meeting]] (Ctrl+Q → Meeting)
- [ ] [[Project|New Project]] (Ctrl+Q → Project)
- [ ] [[Person|New Person]] (Ctrl+Q → Person)

## 📋 Active Projects
```dataview
TABLE status, priority, progress, due
FROM "10-Projects"
WHERE status = "active"
SORT priority DESC, progress ASC
LIMIT 10
```

## 📊 This Week's Tasks
```tasks
not done
due before {{date:YYYY-MM-DD}} + 7 days
path includes 10-Projects OR path includes Daily-Notes
group by due
short mode
limit 20
```

## 🔗 Quick Links
| Area | Description |
|------|-------------|
| [[00-Inbox]] | Process incoming notes |
| [[10-Projects]] | Active projects |
| [[20-Areas]] | Areas of responsibility |
| [[30-Resources]] | Reference materials |
| [[Daily-Notes]] | Daily & periodic notes |
| [[Meetings]] | Meeting notes |
| [[People]] | Contacts & network |
| [[References]] | External references |

## 📈 Stats
- **Vault size:** `=this.file.vault.getFiles().length` files
- **Projects active:** `=this.file.vault.getFiles().filter(f => f.path.startsWith("10-Projects") && f.path.endsWith(".md")).length`
- **Notes this week:** `=this.file.vault.getFiles().filter(f => f.path.startsWith("Daily-Notes") && f.day >= date("{{date:YYYY-MM-DD}}").minus({weeks: 1})).length`

## 🛠️ Commands
- `Ctrl+P` - Command Palette
- `Ctrl+Shift+P` - Quick Switcher
- `Ctrl+G` - Graph View
- `Ctrl+Shift+D` - Today's Daily Note
- `Ctrl+Q` - QuickAdd Menu
- `Ctrl+T` - New Tab
- `Ctrl+Shift+T` - Templater
- `Ctrl+Shift+C` - Calendar