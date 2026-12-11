---
name: "{{title}}"
role: 
organization: 
email: 
phone: 
linkedin: 
twitter: 
location: 
tags: [person]
lastContact: {{date:YYYY-MM-DD}}
frequency: "" # weekly, monthly, quarterly, yearly
---

# {{title}}

## 📇 Contact Info
- **Email:** {{email}}
- **Phone:** {{phone}}
- **LinkedIn:** {{linkedin}}
- **Twitter:** {{twitter}}
- **Location:** {{location}}

## 💼 Professional
- **Role:** {{role}}
- **Organization:** {{organization}}
- **Expertise:** 
- **Current focus:** 

## 🤝 Relationship
- **How we met:** 
- **Context:** 
- **Strength:** #strong / #medium / #weak
- **Last contact:** {{lastContact}}
- **Next contact target:** 

## 📝 Notes
- 

## 📅 Interaction History
```dataview
LIST
FROM "Meetings" OR "Daily-Notes"
WHERE contains(file.outlinks, [[{{title}}]])
SORT file.day DESC
LIMIT 10
```

## 🎁 Gift Ideas / Preferences
- 

## ⚡ Quick Actions
- [ ] Schedule catch-up
- [ ] Send article/resource
- [ ] Introduce to
- [ ] Follow up on