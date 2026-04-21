import { useState } from 'react';
import { testConnection } from '../services/api';

const ConnectionTest = () => {
  const [status, setStatus] = useState('untested');
  const [message, setMessage] = useState('');

  const testBackendConnection = async () => {
    setStatus('testing');
    setMessage('Testing connection...');
    
    try {
      const response = await testConnection();
      setStatus('connected');
      setMessage(`✅ Connected! Backend says: ${response.data.message}`);
      console.log('Backend connection successful:', response.data);
    } catch (error) {
      setStatus('failed');
      setMessage(`❌ Connection failed: ${error.message}`);
      console.error('Backend connection error:', error);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 z-50">
      <div className="flex items-center space-x-3">
        <div className={`w-3 h-3 rounded-full ${
          status === 'connected' ? 'bg-green-500' : 
          status === 'failed' ? 'bg-red-500' : 
          status === 'testing' ? 'bg-yellow-500' : 'bg-gray-500'
        }`}></div>
        <span className="text-sm text-gray-600">{message || 'Backend Status'}</span>
        <button
          onClick={testBackendConnection}
          className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
        >
          Test
        </button>
      </div>
    </div>
  );
};

export default ConnectionTest;