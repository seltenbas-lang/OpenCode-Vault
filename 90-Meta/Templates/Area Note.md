---
areaName: "{{title}}"
description: 
status: "active" # active, inactive, archived
responsibility: 
standard: 
tags: [area]
projects: []
created: {{date:YYYY-MM-DD}}
---

# {{title}}

## 🎯 Purpose
> What this area encompasses and why it matters.

## 📏 Standards
- 
- 

## 📦 Active Projects
```dataview
LIST
FROM "10-Projects"
WHERE area = "[[{{title}}]]" AND status = "active"
SORT priority DESC
```

## 📋 Responsibilities
- [ ] 
- [ ] 
- [ ] 

## 📊 Metrics / KPIs
- 

## 🔗 Related Areas
- 

## 📝 Notes
- 

## 🔄 Review Cadence
- **Weekly:** 
- **Monthly:** 
- **Quarterly:** 