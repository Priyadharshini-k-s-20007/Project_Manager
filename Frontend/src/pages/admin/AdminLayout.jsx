import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-surface-950">
      <Sidebar />
      <div className="ml-64">
        <Navbar title="Admin Dashboard" />
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
