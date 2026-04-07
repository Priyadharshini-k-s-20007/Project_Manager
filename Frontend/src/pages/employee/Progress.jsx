import { useState, useEffect } from 'react';
import API from '../../api/axios';

const Progress = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const { data } = await API.get('/tasks');
        setTasks(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">My Progress</h2>
        <p className="text-surface-400 text-sm mt-1">Track your task completion</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center p-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : total === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-4xl mb-3">📈</p>
          <p className="text-surface-400">No tasks assigned yet</p>
        </div>
      ) : (
        <>
          {/* Progress Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 text-center">
              <p className="text-4xl font-bold text-white mb-1">{total}</p>
              <p className="text-sm text-surface-400">Total Tasks</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-4xl font-bold text-emerald-400 mb-1">{completed}</p>
              <p className="text-sm text-surface-400">Completed</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="text-4xl font-bold text-amber-400 mb-1">{pending}</p>
              <p className="text-sm text-surface-400">Pending</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-white">Completion Rate</h3>
              <span className="text-2xl font-bold text-primary-400">{percentage}%</span>
            </div>
            <div className="w-full h-4 bg-surface-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-surface-500">
              <span>{completed} completed</span>
              <span>{pending} remaining</span>
            </div>
          </div>

          {/* Circular Progress */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-6 text-center">Task Breakdown</h3>
            <div className="flex items-center justify-center">
              <div className="relative w-44 h-44">
                <svg className="w-44 h-44 transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" stroke="#1e293b" strokeWidth="12" fill="none" />
                  <circle
                    cx="60" cy="60" r="50"
                    stroke="url(#progressGrad)"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${percentage * 3.14} ${314 - percentage * 3.14}`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">{percentage}%</span>
                  <span className="text-xs text-surface-400">Complete</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Progress;
