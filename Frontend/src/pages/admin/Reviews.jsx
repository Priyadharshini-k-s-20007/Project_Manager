import { useState, useEffect } from 'react';
import API from '../../api/axios';

const Reviews = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [remark, setRemark] = useState('');

  const fetchTasks = async () => {
    try {
      const { data } = await API.get('/tasks');
      setTasks(data.filter((t) => t.status === 'completed'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleAddRemark = async (taskId) => {
    try {
      await API.put(`/tasks/${taskId}`, { remarks: remark });
      setEditingId(null);
      setRemark('');
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Reviews</h2>
        <p className="text-surface-400 text-sm mt-1">Review completed tasks and add remarks</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center p-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-4xl mb-3">✅</p>
          <p className="text-surface-400">No completed tasks to review yet</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => (
            <div key={task._id} className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                      Completed
                    </span>
                    <span className="text-xs text-surface-500">
                      {new Date(task.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{task.title}</h3>
                  <p className="text-sm text-surface-400">
                    Assigned to: <span className="text-primary-400">{task.assignedTo?.name || 'Unknown'}</span>
                  </p>

                  {/* Remarks section */}
                  {task.remarks && editingId !== task._id && (
                    <div className="mt-3 p-3 rounded-xl bg-surface-900/50 border border-surface-700/30">
                      <p className="text-xs text-surface-500 mb-1 font-medium">Admin Remark:</p>
                      <p className="text-sm text-surface-300">{task.remarks}</p>
                    </div>
                  )}

                  {editingId === task._id && (
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                        placeholder="Add a remark..."
                        className="input-field flex-1 py-2 text-sm"
                        autoFocus
                      />
                      <button onClick={() => handleAddRemark(task._id)} className="btn-success text-sm px-4 py-2">
                        Save
                      </button>
                      <button onClick={() => { setEditingId(null); setRemark(''); }} className="px-3 py-2 text-sm text-surface-400 hover:text-white bg-surface-800 rounded-xl transition-colors">
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {editingId !== task._id && (
                  <button
                    onClick={() => { setEditingId(task._id); setRemark(task.remarks || ''); }}
                    className="px-4 py-2 text-sm font-medium text-primary-400 hover:text-white hover:bg-primary-500/20 border border-primary-500/30 rounded-xl transition-all whitespace-nowrap"
                  >
                    {task.remarks ? 'Edit Remark' : 'Add Remark'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reviews;
