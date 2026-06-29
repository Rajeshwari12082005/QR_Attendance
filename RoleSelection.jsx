import { useNavigate } from 'react-router-dom';
import { Users, UserCog, Home } from 'lucide-react';

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-purple-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div
            onClick={() => navigate('/student/signup')}
            className="bg-white rounded-xl shadow-xl p-8 text-center cursor-pointer transform hover:scale-105 transition-transform"
          >
            <Users className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Student</h2>
            <p className="text-gray-600">
              Sign up as a student to start tracking your attendance
            </p>
          </div>

          <div
            onClick={() => navigate('/faculty/signup')}
            className="bg-white rounded-xl shadow-xl p-8 text-center cursor-pointer transform hover:scale-105 transition-transform"
          >
            <UserCog className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Faculty</h2>
            <p className="text-gray-600">
              Sign up as faculty to manage attendance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;