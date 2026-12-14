
import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Settings,
  Search,
  Plus,
  Bell,
  MoreHorizontal,
  Clock3,
  CheckCircle2,
  Circle,
  Trash2,
  X,
  ListTodo,
  Target,
  Zap,
} from "lucide-react";
import "./App.css";

const initialTasks = [
  { id: 1, title: "Complete Azure deployment", category: "Development", priority: "High", time: "09:00 AM", completed: false },
  { id: 2, title: "Review project requirements", category: "Planning", priority: "Medium", time: "11:30 AM", completed: true },
  { id: 3, title: "Design dashboard interface", category: "Design", priority: "High", time: "01:00 PM", completed: false },
  { id: 4, title: "Prepare project documentation", category: "Documentation", priority: "Low", time: "03:00 PM", completed: false },
  { id: 5, title: "Test application features", category: "Development", priority: "Medium", time: "04:30 PM", completed: false },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [newCategory, setNewCategory] = useState("Development");
  const [newPriority, setNewPriority] = useState("Medium");

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Completed" && task.completed) ||
        (filter === "Pending" && !task.completed);

      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  function addTask(event) {
    event.preventDefault();
    if (!newTask.trim()) return;

    setTasks((current) => [
      {
        id: Date.now(),
        title: newTask.trim(),
        category: newCategory,
        priority: newPriority,
        time: "Just added",
        completed: false,
      },
      ...current,
    ]);

    setNewTask("");
    setShowModal(false);
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><CheckSquare size={23} /></div>
          <span>Task<span className="brand-light">Hub</span></span>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace">
          <div className="workspace-avatar">A</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
          <MoreHorizontal size={19} />
        </div>

        <div className="nav-label">MENU</div>
        <nav className="navigation">
          <button className="nav-item active">
            <LayoutDashboard size={19} /> Overview
          </button>
          <button className="nav-item" onClick={() => setFilter("All")}>
            <ListTodo size={19} /> All tasks
            <span className="nav-count">{tasks.length}</span>
          </button>
          <button className="nav-item" onClick={() => setFilter("Pending")}>
            <Clock3 size={19} /> Pending
          </button>
          <button className="nav-item" onClick={() => setFilter("Completed")}>
            <CheckCircle2 size={19} /> Completed
          </button>
          <button className="nav-item">
            <CalendarDays size={19} /> Calendar
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Zap size={19} /></div>
            <strong>Stay productive</strong>
            <p>Small steps every day lead to big results.</p>
          </div>
          <button className="nav-item">
            <Settings size={19} /> Settings
          </button>
          <div className="profile">
            <div className="profile-avatar">AR</div>
            <div className="profile-info">
              <strong>Ali Raza</strong>
              <small>Free workspace</small>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tasks..."
              />
              <kbd>⌘ K</kbd>
            </div>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>
            <div className="top-avatar">AR</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <div className="eyebrow">YOUR PERSONAL WORKSPACE</div>
            <h1>Good morning, Ali <span>✦</span></h1>
            <p>Here’s what’s happening with your tasks today.</p>
          </div>
          <button className="primary-button" onClick={() => setShowModal(true)}>
            <Plus size={19} /> Add new task
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total tasks</span>
              <div className="stat-icon purple"><ListTodo size={20} /></div>
            </div>
            <div className="stat-number">{tasks.length}</div>
            <div className="stat-foot">Tasks in your workspace</div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <div className="stat-icon green"><CheckCircle2 size={20} /></div>
            </div>
            <div className="stat-number">{completed}</div>
            <div className="stat-foot">Great work, keep going!</div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending</span>
              <div className="stat-icon orange"><Clock3 size={20} /></div>
            </div>
            <div className="stat-number">{pending}</div>
            <div className="stat-foot">Tasks left to complete</div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Productivity</span>
              <div className="stat-icon blue"><Target size={20} /></div>
            </div>
            <div className="stat-number">{progress}%</div>
            <div className="stat-foot">Overall completion rate</div>
          </div>
        </section>

        <section className="content-grid">
          <div className="tasks-panel">
            <div className="panel-heading">
              <div>
                <h2>My tasks</h2>
                <p>Manage and track your daily activities.</p>
              </div>
              <button className="text-button" onClick={() => setFilter("All")}>
                View all
              </button>
            </div>

            <div className="filter-tabs">
              {["All", "Pending", "Completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "filter-tab selected" : "filter-tab"}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="task-list">
              {visibleTasks.length === 0 ? (
                <div className="empty-state">
                  <ListTodo size={32} />
                  <strong>No tasks found</strong>
                  <span>Try another search or add a new task.</span>
                </div>
              ) : (
                visibleTasks.map((task) => (
                  <div className="task-row" key={task.id}>
                    <button
                      className="task-check"
                      onClick={() => toggleTask(task.id)}
                      aria-label="Toggle task completion"
                    >
                      {task.completed
                        ? <CheckCircle2 className="checked-icon" size={21} />
                        : <Circle size={21} />}
                    </button>
                    <div className="task-details">
                      <strong className={task.completed ? "task-done" : ""}>
                        {task.title}
                      </strong>
                      <span>{task.category} <span className="task-separator">·</span> {task.time}</span>
                    </div>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                    <button
                      className="delete-button"
                      onClick={() => deleteTask(task.id)}
                      aria-label="Delete task"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <button className="add-task-link" onClick={() => setShowModal(true)}>
              <Plus size={17} /> Add another task
            </button>
          </div>

          <aside className="right-column">
            <div className="progress-card">
              <div className="panel-heading">
                <div>
                  <h2>Your progress</h2>
                  <p>Daily task completion</p>
                </div>
                <MoreHorizontal size={20} />
              </div>
              <div className="progress-circle" style={{ "--progress": `${progress}%` }}>
                <div className="progress-inner">
                  <strong>{progress}%</strong>
                  <span>Completed</span>
                </div>
              </div>
              <div className="progress-legend">
                <span><i className="legend-dot done-dot" /> Completed <strong>{completed}</strong></span>
                <span><i className="legend-dot pending-dot" /> Remaining <strong>{pending}</strong></span>
              </div>
            </div>

            <div className="tip-card">
              <div className="tip-icon"><Zap size={20} /></div>
              <span className="tip-label">DAILY REMINDER</span>
              <h3>Focus on progress, not perfection.</h3>
              <p>Complete one task at a time. Every small win brings you closer to your goals.</p>
            </div>
          </aside>
        </section>

        <footer className="footer">
          <span>© 2026 TaskHub. Built for better productivity.</span>
          <span>Made with focus <span className="heart">♥</span></span>
        </footer>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <form className="task-modal" onSubmit={addTask} onClick={(event) => event.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>Create a task</h2>
                <p>Add something you want to get done.</p>
              </div>
              <button type="button" className="close-button" onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>
            </div>

            <label htmlFor="task-title">Task name</label>
            <input
              id="task-title"
              autoFocus
              value={newTask}
              onChange={(event) => setNewTask(event.target.value)}
              placeholder="e.g. Finish project documentation"
              required
            />

            <label htmlFor="task-category">Category</label>
            <select id="task-category" value={newCategory} onChange={(event) => setNewCategory(event.target.value)}>
              <option>Development</option>
              <option>Design</option>
              <option>Planning</option>
              <option>Documentation</option>
              <option>Personal</option>
            </select>

            <label htmlFor="task-priority">Priority</label>
            <select id="task-priority" value={newPriority} onChange={(event) => setNewPriority(event.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <div className="modal-actions">
              <button type="button" className="cancel-button" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="primary-button"><Plus size={17} /> Create task</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
