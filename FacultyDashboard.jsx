import { useState } from 'react';
import QRCode from 'react-qr-code';
import { QrCode, ClipboardList } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import TabNavigation from '../components/TabNavigation';

function FacultyDashboard() {
  const [activeTab, setActiveTab] = useState('generator');
  const [qrValue, setQrValue] = useState('');
  const [subject, setSubject] = useState('');

  const tabs = [
    { id: 'generator', label: 'QR Generator', icon: QrCode },
    { id: 'report', label: 'Attendance Report', icon: ClipboardList },
  ];

  // Mock attendance data
  const attendanceData = [
    {
      student: 'John Doe',
      id: 'STU001',
      attendance: '85%',
      present: 17,
      absent: 3,
    },
    {
      student: 'Jane Smith',
      id: 'STU002',
      attendance: '90%',
      present: 18,
      absent: 2,
    },
    {
      student: 'Mike Johnson',
      id: 'STU003',
      attendance: '75%',
      present: 15,
      absent: 5,
    },
  ];

  const generateQR = () => {
    if (subject) {
      setQrValue(
        JSON.stringify({
          subject,
          timestamp: new Date().toISOString(),
          session: Math.random().toString(36).substring(7),
        })
      );
    }
  };

  return (
    <DashboardLayout title="Faculty Dashboard">
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="p-4 sm:p-6 lg:p-8">
        {activeTab === 'generator' ? (
          <div className="max-w-lg mx-auto">
            <div className="mb-6">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                placeholder="Enter subject name"
              />
            </div>

            <button
              onClick={generateQR}
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors mb-6"
            >
              Generate QR Code
            </button>

            {qrValue && (
              <div className="flex flex-col items-center">
                <div className="bg-white p-4 rounded-lg shadow-lg">
                  <QRCode value={qrValue} size={256} />
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  Show this QR code to students to mark attendance
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Attendance %
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Present
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Absent
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {attendanceData.map((record, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {record.student}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          parseInt(record.attendance) >= 85
                            ? 'bg-green-100 text-green-800'
                            : parseInt(record.attendance) >= 75
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {record.attendance}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.present}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.absent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default FacultyDashboard;