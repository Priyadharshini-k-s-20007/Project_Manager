import { useState, useEffect } from 'react';
import API from '../../api/axios';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => { fetchTasks(); }, []);

  const markComplete = async (id) => {
    try {
      await API.put(`/tasks/${id}`, { status: 'completed' });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const pending = tasks.filter((t) => t.status === 'pending');
  const completed = tasks.filter((t) => t.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">My Tasks</h2>
          <p className="text-surface-400 text-sm mt-1">View and manage your assigned tasks</p>
        </div>
        <div className="flex gap-3">
          <span className="px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 text-sm font-medium">
            {pending.length} pending
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-sm font-medium">
            {completed.length} completed
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center p-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-4xl mb-3">📋</p>
          <p className="text-surface-400">No tasks assigned to you yet</p>
        </div>
      ) : (
        <>
          {/* Pending Tasks */}
          {pending.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-3">Pending Tasks</h3>
              <div className="grid gap-3">
                {pending.map((task) => (
                  <div key={task._id} className="glass-card p-5 hover:border-amber-500/30 transition-all duration-300">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-3 h-3 rounded-full bg-amber-400 animate-pulse" />
                        <div>
                          <p className="font-medium text-white">{task.title}</p>
                          <p className="text-xs text-surface-500 mt-0.5">
                            Assigned {new Date(task.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => markComplete(task._id)}
                        className="btn-success text-sm"
                      >
                        ✓ Mark Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Completed Tasks */}
          {completed.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-3">Completed Tasks</h3>
              <div className="grid gap-3">
                {completed.map((task) => (
                  <div key={task._id} className="glass-card p-5 opacity-75 hover:opacity-100 transition-all duration-300">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                      <div className="flex-1">
                        <p className="font-medium text-white line-through decoration-surface-600">{task.title}</p>
                        <p className="text-xs text-surface-500 mt-0.5">
                          Completed {new Date(task.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                        Done
                      </span>
                    </div>
                    {task.remarks && (
                      <div className="mt-3 ml-7 p-3 rounded-xl bg-surface-900/50 border border-surface-700/30">
                        <p className="text-xs text-surface-500 mb-0.5 font-medium">Admin Remark:</p>
                        <p className="text-sm text-surface-300">{task.remarks}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyTasks;
