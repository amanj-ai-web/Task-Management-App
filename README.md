# Task Management Application

A full-featured task management application built with Create React App, React Hooks, and Tailwind CSS.

## Technologies Used

- **React 18** - UI library with Hooks
- **Create React App** - Standard React bootstrapping
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript features
- **localStorage** - Persistent data storage

## Features

✅ **CRUD Operations** - Create, Read, Update, Delete tasks
💾 **Persistent Storage** - Tasks saved to browser localStorage
🎯 **Filter Tasks** - View All, Active, or Completed tasks
✏️ **Edit Tasks** - Inline task editing
🗑️ **Delete Tasks** - Remove tasks with confirmation
📊 **Statistics** - Total, completed, and active task counts
📱 **Responsive Design** - Works on all screen sizes
🎨 **Beautiful UI** - Modern gradient design with smooth transitions

## Project Structure

```
src/
├── components/
│   ├── Header.js
│   ├── TaskForm.js
│   ├── TaskList.js
│   └── TaskItem.js
├── App.js
├── index.js
└── index.css
public/
└── index.html
```

## Key Features Explained

### Task Form
- Add new tasks with validation
- Clear input after submission

### Task List
- Display all tasks in a list
- Filter by status (All, Active, Completed)
- Show task creation date

### Task Item
- Toggle task completion status
- Edit task text
- Delete task
- Visual indication of completed tasks

### Statistics
- Total tasks count
- Completed tasks count
- Active tasks count

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Build

```bash
npm run build
```

## Component Hierarchy

```
App
├── Header
├── TaskForm
├── Statistics
├── Filter Buttons
└── TaskList
    └── TaskItem (multiple)
```

## State Management

Using React Hooks:
- `useState` - For tasks and filter state
- `useEffect` - For localStorage synchronization

## Data Structure

```javascript
{
  id: 1234567890,
  text: "Task description",
  completed: false,
  createdAt: "2026-01-22"
}
```

## Responsive Design

- Mobile: Full-width layout
- Tablet: Optimized spacing
- Desktop: Multi-column where applicable

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

Built with ❤️ by Aman Jain
