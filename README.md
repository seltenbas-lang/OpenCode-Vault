# Obsidian Vault

A fully configured Obsidian vault with PARA structure, templates, plugins, and automation.

## 📁 Vault Structure (PARA Method)

```
Obsidian/
├── 00-Inbox/           # Quick capture, process daily
├── 10-Projects/        # Active projects with deadlines
├── 20-Areas/           # Ongoing responsibilities
├── 30-Resources/       # Reference materials
├── 40-Archive/         # Completed/inactive items
├── 90-Meta/            # System files
│   ├── Templates/      # Note templates
│   ├── Scripts/        # Templater scripts
│   ├── Attachments/    # Images, PDFs, Excalidraw
│   └── Canvas/         # Canvas files
├── Daily-Notes/        # Daily, weekly, monthly notes
├── Meetings/           # Meeting notes
├── People/             # Contact management
└── References/         # External references
```

## 🚀 Quick Start

### Essential Hotkeys
| Shortcut | Action |
|----------|--------|
| `Ctrl+Q` | QuickAdd menu (capture, project, meeting, person) |
| `Ctrl+Shift+D` | Open today's daily note |
| `Ctrl+Shift+C` | Open calendar |
| `Ctrl+P` | Command palette |
| `Ctrl+Shift+P` | Quick switcher |
| `Ctrl+G` | Graph view |
| `Ctrl+T` | New tab |
| `Ctrl+\` | Split vertical |
| `Ctrl+-` | Split horizontal |

### Creating Notes
1. **Daily Note**: `Ctrl+Shift+D` or `Ctrl+Q` → Daily Note
2. **Project**: `Ctrl+Q` → Project
3. **Meeting**: `Ctrl+Q` → Meeting
4. **Person**: `Ctrl+Q` → Person
5. **Area**: `Ctrl+Q` → Area
6. **Quick Capture**: `Ctrl+Q` → Capture

### Weekly/Monthly Reviews
- **Weekly**: `Ctrl+Q` → Weekly Note (or `Ctrl+Shift+W`)
- **Monthly**: `Ctrl+Q` → Monthly Note (or `Ctrl+Shift+M`)

## 🔌 Key Plugins Installed

| Plugin | Purpose |
|--------|---------|
| **Dataview** | Query notes like a database |
| **Templater** | Advanced templating with JS |
| **Tasks** | Task management across notes |
| **QuickAdd** | Rapid note creation with prompts |
| **Calendar** | Visual calendar navigation |
| **Periodic Notes** | Daily/weekly/monthly/quarterly/yearly |
| **Kanban** | Project boards |
| **Excalidraw** | Hand-drawn diagrams |
| **Obsidian Git** | Auto-commit/push to Git |
| **Obsidian Linter** | Auto-format on save |
| **Metadata Menu** | Inline property editing |
| **Various Complements** | Smart autocomplete |
| **Advanced Tables** | Excel-like table editing |
| **Minimal Theme Settings** | Theme customization |

## 🎨 Theme & Appearance

- **Theme**: Minimal (with Minimal Theme Settings)
- **Font**: JetBrains Mono / Fira Code
- **Accent**: Purple (#8b5cf6)
- **CSS Snippets**: 
  - `minimal-settings` - Core theme tweaks
  - `custom-colors` - Status/priority/folder colors
  - `dataview-tweaks` - Dataview table styling

## 🤖 Automation

### Obsidian Linter (runs on save)
- Formats frontmatter
- Standardizes tags, headings, lists
- Fixes whitespace, links, code blocks

### Obsidian Git
- Auto-commit on save (30 min interval)
- Auto-pull on open
- Auto-push on close
- Branch: `main`

### Templater
- Folder-based templates
- User scripts in `90-Meta/Scripts/templater/`
- Trigger on file creation

## 📝 Templates Available

| Template | Location | Use For |
|----------|----------|---------|
| Daily Note | `90-Meta/Templates/Daily Note.md` | Daily journaling |
| Weekly Note | `90-Meta/Templates/Weekly Note.md` | Weekly reviews |
| Monthly Note | `90-Meta/Templates/Monthly Note.md` | Monthly reviews |
| Project Note | `90-Meta/Templates/Project Note.md` | New projects |
| Meeting Note | `90-Meta/Templates/Meeting Note.md` | Meetings |
| Person Note | `90-Meta/Templates/Person Note.md` | Contacts |
| Area Note | `90-Meta/Templates/Area Note.md` | Areas of responsibility |
| Excalidraw | `90-Meta/Templates/Excalidraw.md` | Diagrams |

## 🔍 Dataview Examples

### Active Projects
```dataview
TABLE status, priority, progress, due
FROM "10-Projects"
WHERE status = "active"
SORT priority DESC
```

### Tasks Due This Week
```tasks
not done
due before {{date:YYYY-MM-DD}} + 7 days
group by due
```

### Notes Linking to Current File
```dataview
LIST
FROM [[]] 
WHERE contains(file.outlinks, this.file.link)
```

## 🔧 Configuration Files

All settings are in `.obsidian/`:
- `app.json` - Core app settings
- `appearance.json` - Theme & fonts
- `core-plugins.json` - Enabled core plugins
- `community-plugins.json` - Enabled community plugins
- `hotkeys.json` - Keyboard shortcuts
- `workspace.json` - Default layout
- `graph.json` - Graph view settings
- `plugins/` - Individual plugin configs

## 📦 Sync & Backup

### Git (configured)
```bash
cd ~/Obsidian
git status
git add .
git commit -m "Update"
git push
```

### Other Options
- **Obsidian Sync** - Built-in paid sync
- **Syncthing** - Self-hosted P2P sync
- **iCloud/OneDrive/Google Drive** - Cloud folder sync
- **rsync** - Manual backup script

## 🎯 Recommended Workflow

### Daily (5 min)
1. Open daily note (`Ctrl+Shift+D`)
2. Set 3 priorities
3. Capture tasks/meetings throughout day
4. Evening: reflect, mark done, plan tomorrow

### Weekly (30 min)
1. Open weekly note (`Ctrl+Shift+W`)
2. Review completed tasks
3. Update project progress
4. Plan next week's priorities

### Monthly (1 hour)
1. Open monthly note (`Ctrl+Shift+M`)
2. Review metrics & goals
3. Archive completed projects
4. Adjust areas & standards

### Project Start
1. `Ctrl+Q` → Project
2. Define objective & success criteria
3. Break into tasks (use Tasks plugin)
4. Link to Area note

## 🆘 Troubleshooting

### Plugins not loading
1. Settings → Community Plugins → Turn on
2. Restart Obsidian

### Git not working
1. Ensure Git installed: `git --version`
2. Check `.obsidian/plugins/obsidian-git.json`
3. Verify remote: `git remote -v`

### Theme issues
1. Settings → Appearance → Reset to defaults
2. Re-enable Minimal theme
3. Check CSS snippets enabled

## 📚 Resources

- [Obsidian Help](https://help.obsidian.md/)
- [Dataview Docs](https://blacksmithgu.github.io/obsidian-dataview/)
- [Tasks Docs](https://obsidian-tasks-group.github.io/obsidian-tasks/)
- [Templater Docs](https://silentvoid13.github.io/Templater/)
- [PARA Method](https://fortelabs.com/blog/para/)

---

*Vault configured with ❤️ for productive knowledge management*