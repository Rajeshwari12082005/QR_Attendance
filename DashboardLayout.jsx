import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

function DashboardLayout({ title, children }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    // Add any logout logic here (clear tokens etc)
    const path = title.toLowerCase().includes('faculty') ? '/faculty/login' : '/student/login';
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-gray-900">{title}</h1>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow">{children}</div>
      </div>
    </div>
  );
}

export default DashboardLayout;