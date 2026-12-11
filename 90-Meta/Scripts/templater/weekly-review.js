// Generate weekly review content
module.exports = async function (tp) {
  const startOfWeek = tp.date.now("YYYY-MM-DD", -tp.date.now("d"), "days");
  const endOfWeek = tp.date.now("YYYY-MM-DD", 6 - tp.date.now("d"), "days");
  
  const content = `
## 📅 Week ${tp.date.now("WW")}, ${tp.date.now("YYYY")}

### Daily Notes
${Array.from({ length: 7 }, (_, i) => {
  const date = tp.date.now("YYYY-MM-DD", i - tp.date.now("d"), "days");
  const dayName = tp.date.now("dddd", i - tp.date.now("d"), "days");
  return `- [[${date}|${dayName} ${date}]]`;
}).join('\n')}

### ✅ Completed This Week
\`\`\`tasks
done
done after ${startOfWeek}
done before ${endOfWeek}
path includes 10-Projects OR path includes Daily-Notes OR path includes Meetings
short mode
\`\`\`

### 📊 Metrics
- **Focus hours:** 
- **Tasks completed:** 
- **Meetings:** 
- **Deep work sessions:** 

### 🔄 Projects Update
\`\`\`dataview
TABLE status, priority, progress, due
FROM "10-Projects"
WHERE status = "active"
SORT priority DESC
\`\`\`

### 📚 Learning & Resources
- 

### 💡 Insights & Patterns
- 

### 🎯 Next Week Focus
- [ ] 
- [ ] 
- [ ] 
`;
  return content;
};