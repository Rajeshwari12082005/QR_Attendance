import { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

function QRScanner({ onScan }) {
  useEffect(() => {
    // Create scanner instance
    const scanner = new Html5QrcodeScanner('qr-reader', {
      qrbox: {
        width: 250,
        height: 250,
      },
      fps: 5,
      rememberLastUsedCamera: true,
    });

    // Success callback
    const successCallback = (decodedText) => {
      scanner.clear();
      onScan(decodedText);
    };

    // Error callback
    const errorCallback = (error) => {
      console.warn(error);
    };

    // Render the scanner
    scanner.render(successCallback, errorCallback);

    // Cleanup
    return () => {
      scanner.clear();
    };
  }, [onScan]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <div id="qr-reader" className="rounded-lg overflow-hidden"></div>
    </div>
  );
}

export default QRScanner;