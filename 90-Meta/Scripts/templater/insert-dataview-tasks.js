// Insert tasks due this week
module.exports = async function (tp) {
  const query = `
\`\`\`tasks
not done
due before {{date:YYYY-MM-DD}} + 7 days
path includes 10-Projects OR path includes Daily-Notes OR path includes Meetings
group by due
short mode
\`\`\`
`;
  return query;
};