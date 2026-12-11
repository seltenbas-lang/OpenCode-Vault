// Insert active projects table
module.exports = async function (tp) {
  const query = `
\`\`\`dataview
TABLE status, priority, progress, due
FROM "10-Projects"
WHERE status = "active"
SORT priority DESC, progress ASC
\`\`\`
`;
  return query;
};