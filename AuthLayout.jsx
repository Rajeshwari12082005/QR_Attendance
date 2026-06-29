import { ArrowLeft, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function AuthLayout({ title, children }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate('/role-selection')}
              className="text-gray-600 hover:text-gray-900 flex items-center"
            >
              <ArrowLeft className="w-5 h-5 mr-1" />
              Back
            </button>
            <h2 className="text-2xl font-bold text-center flex-1">{title}</h2>
            <button
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-gray-900 flex items-center"
            >
              <Home className="w-5 h-5 mr-1" />
              Home
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;