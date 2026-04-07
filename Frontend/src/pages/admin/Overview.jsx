import { useState, useEffect } from 'react';
import API from '../../api/axios';

const Overview = () => {
  const [stats, setStats] = useState({ employees: 0, total: 0, pending: 0, completed: 0 });
  const [recentTasks, setRecentTasks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [empRes, taskRes] = await Promise.all([
          API.get('/employees'),
          API.get('/tasks'),
        ]);
        const tasks = taskRes.data;
        setStats({
          employees: empRes.data.length,
          total: tasks.length,
          pending: tasks.filter((t) => t.status === 'pending').length,
          completed: tasks.filter((t) => t.status === 'completed').length,
        });
        setRecentTasks(tasks.slice(0, 5));
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const statCards = [
    { label: 'Total Employees', value: stats.employees, icon: '👥', color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-500/25' },
    { label: 'Total Tasks', value: stats.total, icon: '📋', color: 'from-purple-500 to-purple-600', shadow: 'shadow-purple-500/25' },
    { label: 'Pending', value: stats.pending, icon: '⏳', color: 'from-amber-500 to-amber-600', shadow: 'shadow-amber-500/25' },
    { label: 'Completed', value: stats.completed, icon: '✅', color: 'from-emerald-500 to-emerald-600', shadow: 'shadow-emerald-500/25' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <div key={card.label} className="glass-card p-6 hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} ${card.shadow} shadow-lg flex items-center justify-center text-xl`}>
                {card.icon}
              </div>
            </div>
            <p className="text-3xl font-bold text-white mb-1">{card.value}</p>
            <p className="text-sm text-surface-400">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Progress + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completion Rate */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Overall Progress</h3>
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-36 h-36">
              <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" stroke="#1e293b" strokeWidth="10" fill="none" />
                <circle
                  cx="60" cy="60" r="50"
                  stroke="url(#grad)"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${completionRate * 3.14} ${314 - completionRate * 3.14}`}
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{completionRate}%</span>
                <span className="text-xs text-surface-400">Complete</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-surface-900/50 rounded-xl p-3">
              <p className="text-lg font-bold text-amber-400">{stats.pending}</p>
              <p className="text-xs text-surface-400">Pending</p>
            </div>
            <div className="bg-surface-900/50 rounded-xl p-3">
              <p className="text-lg font-bold text-emerald-400">{stats.completed}</p>
              <p className="text-xs text-surface-400">Done</p>
            </div>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Tasks</h3>
          {recentTasks.length === 0 ? (
            <p className="text-surface-400 text-sm">No tasks yet</p>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div key={task._id} className="flex items-center gap-3 p-3 rounded-xl bg-surface-900/50 hover:bg-surface-800/50 transition-colors">
                  <div className={`w-2.5 h-2.5 rounded-full ${task.status === 'completed' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{task.title}</p>
                    <p className="text-xs text-surface-400">{task.assignedTo?.name || 'Unassigned'}</p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                    task.status === 'completed'
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Overview;
