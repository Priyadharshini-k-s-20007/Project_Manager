import { useState, useEffect } from 'react';
import API from '../../api/axios';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [title, setTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchData = async () => {
    try {
      const [taskRes, empRes] = await Promise.all([
        API.get('/tasks'),
        API.get('/employees'),
      ]);
      setTasks(taskRes.data);
      setEmployees(empRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !assignedTo) return;
    try {
      await API.post('/tasks', { title: title.trim(), assignedTo });
      setTitle('');
      setAssignedTo('');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Tasks</h2>
          <p className="text-surface-400 text-sm mt-1">Assign and manage tasks</p>
        </div>
      </div>

      {/* Create Task */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Assign New Task</h3>
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>
        )}
        <form onSubmit={handleCreate} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
            className="input-field flex-1"
            required
          />
          <select
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            className="input-field sm:w-48"
            required
          >
            <option value="">Assign to...</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>{emp.name}</option>
            ))}
          </select>
          <button type="submit" className="btn-primary whitespace-nowrap">
            + Assign Task
          </button>
        </form>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {['all', 'pending', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 capitalize ${
              filter === f
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                : 'bg-surface-800/60 text-surface-400 hover:text-white hover:bg-surface-700/60'
            }`}
          >
            {f} {f === 'all' ? `(${tasks.length})` : `(${tasks.filter(t => t.status === f).length})`}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center p-12">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-surface-400">No tasks found</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-700/50">
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Task</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Assigned To</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Remarks</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task._id} className="border-b border-surface-800/50 hover:bg-surface-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-white">{task.title}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                        {task.assignedTo?.name?.charAt(0).toUpperCase() || '?'}
                      </div>
                      <span className="text-sm text-surface-300">{task.assignedTo?.name || 'Unknown'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                      task.status === 'completed'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-400 max-w-[200px] truncate">
                    {task.remarks || '—'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(task._id)} className="px-3 py-1.5 text-xs font-medium text-red-400 hover:text-white hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-all">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Tasks;
