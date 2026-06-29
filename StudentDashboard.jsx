import { useState } from 'react';
import { ClipboardList, QrCode } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import TabNavigation from '../components/TabNavigation';
import QRScanner from '../components/QRScanner';
import ScannedResult from '../components/ScannedResult';

function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('scanner');
  const [scannedData, setScannedData] = useState('');

  const tabs = [
    { id: 'scanner', label: 'QR Scanner', icon: QrCode },
    { id: 'attendance', label: 'Attendance Record', icon: ClipboardList },
  ];

  // Mock attendance data
  const attendanceData = [
    { date: '2024-03-15', status: 'Present', subject: 'Mathematics' },
    { date: '2024-03-14', status: 'Absent', subject: 'Physics' },
    { date: '2024-03-13', status: 'Present', subject: 'Chemistry' },
  ];

  const handleScan = (result) => {
    setScannedData(result);
    // Here we would also make an API call to save the scan
    saveQRScan(result);
  };

  const handleReset = () => {
    setScannedData('');
  };

  const saveQRScan = async (qrData) => {
    try {
      const response = await fetch('http://localhost:8081/api/scans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: qrData,
          timestamp: new Date().toISOString(),
          userId: 'current-user-id', // This would come from auth context
        }),
      });
      if (!response.ok) {
        throw new Error('Failed to save scan');
      }
    } catch (error) {
      console.error('Error saving scan:', error);
    }
  };

  return (
    <DashboardLayout title="Student Dashboard">
      <TabNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="p-4 sm:p-6 lg:p-8">
        {activeTab === 'scanner' ? (
          <div className="max-w-lg mx-auto">
            {!scannedData ? (
              <QRScanner onScan={handleScan} />
            ) : (
              <ScannedResult data={scannedData} onReset={handleReset} />
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Subject
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {attendanceData.map((record, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {record.subject}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          record.status === 'Present'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {record.status}
                      </span>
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

export default StudentDashboard;