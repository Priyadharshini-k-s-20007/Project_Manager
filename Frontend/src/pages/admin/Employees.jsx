import { useState, useEffect } from 'react';
import API from '../../api/axios';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      const { data } = await API.get('/employees');
      setEmployees(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) return;
    try {
      await API.post('/employees', { name: name.trim() });
      setName('');
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this employee? Their tasks will also be deleted.')) return;
    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove employee');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Employees</h2>
          <p className="text-surface-400 text-sm mt-1">Manage your team members</p>
        </div>
        <span className="px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-400 text-sm font-medium">
          {employees.length} member{employees.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Add Employee */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Add New Employee</h3>
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>
        )}
        <form onSubmit={handleAdd} className="flex gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter employee name"
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            + Add Employee
          </button>
        </form>
      </div>

      {/* Employee Table */}
      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : employees.length === 0 ? (
          <div className="text-center p-12">
            <p className="text-4xl mb-3">👥</p>
            <p className="text-surface-400">No employees yet. Add your first team member above.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-700/50">
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">#</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Name</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Role</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Joined</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, i) => (
                <tr key={emp._id} className="border-b border-surface-800/50 hover:bg-surface-800/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-surface-400">{i + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                        {emp.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-white">{emp.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium capitalize">{emp.role}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-400">
                    {new Date(emp.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(emp._id)} className="px-3 py-1.5 text-xs font-medium text-red-400 hover:text-white hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-all">
                      Remove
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

export default Employees;
