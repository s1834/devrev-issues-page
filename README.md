# DevRev Issues Page

A full-stack issue tracking application similar to DevRev's issue management interface.

## 🚀 Features

- ✅ Editable page title with inline editing
- ✅ Issue count badge
- ✅ Filter bar with customizable filter chips
- ✅ AG-Grid table with sortable columns
- ✅ Global search across all fields
- ✅ Column sorting (click any header)
- ✅ Checkbox selection (single + bulk)
- ✅ Professional dark theme UI matching DevRev design
- ✅ REST API backend with JSON storage
- ✅ Create, read, and delete operations
- ✅ React Query for data management

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **AG-Grid** - Powerful data table
- **Radix UI** - Modern component library
- **React Query** - Data fetching (in progress)

### Backend
- **Express.js** - Web server
- **Node.js** - Runtime
- **JSON** - File-based storage

## 📁 Project Structure

```
devrev-issues-page/
├── server/
│   ├── server.js          # Express API server
│   ├── issues.json        # Data storage
│   └── package.json
├── src/
│   ├── api/               # API client services
│   │   └── issuesApi.ts
│   ├── components/        # React components
│   │   ├── Header.tsx
│   │   ├── EditableTitle.tsx
│   │   ├── IssuesTable.tsx
│   │   ├── FilterBar.tsx
│   │   └── ...
│   ├── types/             # TypeScript types
│   │   └── issue.ts
│   ├── App.tsx            # Main app component
│   └── index.tsx          # Entry point
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd devrev-issues-page
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd server
npm install
cd ..
```

### Running the Application

**Terminal 1: Start Backend**
```bash
cd server
npm run dev
```
Backend runs on: http://localhost:3001

**Terminal 2: Start Frontend**
```bash
npm start
```
Frontend runs on: http://localhost:3000

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/issues` | Fetch all issues |
| GET | `/api/issues?sortBy=title&order=asc` | Fetch sorted issues |
| DELETE | `/api/issues/:id` | Delete an issue |
| POST | `/api/issues` | Create a new issue |

## 🎯 Current Status

### Completed ✅
- ✅ Frontend UI with all components
- ✅ Backend API with CRUD operations
- ✅ React Query integration
- ✅ Frontend-backend connection
- ✅ AG-Grid integration
- ✅ Search, sort, selection
- ✅ Filter bar with chips
- ✅ Create and delete operations
- ✅ Editable title

### Future Enhancements 📝
- Advanced filter logic (date ranges, multi-select)
- CSV export
- Bulk operations (archive, assign)
- Database migration (PostgreSQL/MongoDB)
- Real-time updates (WebSockets)

## 🧪 Testing

### Test Backend
```bash
# Fetch all issues
curl http://localhost:3001/api/issues

# Fetch sorted issues
curl "http://localhost:3001/api/issues?sortBy=title&order=asc"

# Delete an issue
curl -X DELETE http://localhost:3001/api/issues/ISS-225439

# Create an issue
curl -X POST http://localhost:3001/api/issues \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","owner":"John","classification":"Bug"}'
```

### Test Frontend
1. Open http://localhost:3000
2. Open DevTools → Network tab
3. Check for API calls
4. Test search, sort, pagination

## 📚 Learn More

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [AG-Grid Documentation](https://www.ag-grid.com/)
- [Radix UI Documentation](https://www.radix-ui.com/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Express Documentation](https://expressjs.com/)

## 🤝 Contributing

This is a learning project. Feel free to:
- Add features
- Improve UI/UX
- Optimize performance
- Add tests

## 📝 License

MIT

---

**Built with ❤️ as a learning project**
