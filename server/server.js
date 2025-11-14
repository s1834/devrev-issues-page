const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const readIssues = () => {
    const issuesPath = path.join(__dirname, 'issues.json');
    const data = fs.readFileSync(issuesPath, 'utf8');
    return JSON.parse(data);
}

const writeIssues = (issues) => {
    const issuesPath = path.join(__dirname, 'issues.json');
    fs.writeFileSync(issuesPath, JSON.stringify(issues, null, 2));
}

app.get("/api/issues", (req, res) => {
    try {
        let issues = readIssues();
        const {sortBy, order} = req.query;

        if(sortBy) {
            issues.sort((a, b) => {
                const aValue = a[sortBy];
                const bValue = b[sortBy];

                if(sortBy === 'createdDate') {
                    const aTime = new Date(aValue).getTime();
                    const bTime = new Date(bValue).getTime();
                    return order === 'desc' ? bTime - aTime : aTime - bTime;
                }

                if(typeof aValue === 'string') {
                    const comparison = aValue.localeCompare(bValue);
                    return order === 'desc' ? -comparison : comparison;
                }

                return order === 'desc' ? bValue - aValue : aValue - bValue;
            });
        }
        res.json(issues);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete("/api/issues/:id", (req, res) => {
    try {
        const { id } = req.params;
        let issues = readIssues();
        const updatedIssues = issues.filter(issue => issue.id !== id);
        if(issues.length === updatedIssues.length) {
            return res.status(404).json({ error: 'Issue not found' });
        }
        writeIssues(updatedIssues);
        res.json({ success: true, message: 'Issue deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post("/api/issues", (req, res) => {
    try {
        const newIssue = req.body;
        let issues = readIssues();
        const maxId = Math.max(...issues.map(i => parseInt(i.id.split('-')[1])));
        newIssue.id = `ISS-${maxId + 1}`;
        newIssue.createdDate = new Date().toISOString();
        issues.unshift(newIssue);
        writeIssues(issues);
        res.status(201).json(newIssue);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});