import { ExternalLink, RefreshCw } from 'lucide-react';

function ScannedResult({ data, onReset }) {
  const isUrl = (str) => {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  };

  const handleUrlClick = () => {
    if (isUrl(data)) {
      window.open(data, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="mt-4 p-4 bg-green-50 rounded-lg">
      <div className="flex justify-between items-start mb-2">
        <p className="text-green-700 font-semibold">QR Code Scanned!</p>
        <button
          onClick={onReset}
          className="text-green-700 hover:text-green-800 transition-colors"
          title="Scan Again"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>
      
      {isUrl(data) ? (
        <button
          onClick={handleUrlClick}
          className="w-full text-left p-2 bg-white rounded-md text-sm text-blue-600 flex items-center gap-2 hover:bg-blue-50 transition-colors"
        >
          <ExternalLink className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{data}</span>
        </button>
      ) : (
        <p className="text-sm text-green-600 break-words">{data}</p>
      )}
    </div>
  );
}

export default ScannedResult;