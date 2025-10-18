import React, { useState, useEffect } from 'react';
import { Loader2, CheckCircle, ShieldCheck, XCircle } from 'lucide-react';
import { LOGO_URL } from '../constants';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (transactionId: string) => void;
  amount: number;
  eventName: string;
  userName: string;
}

type PaymentStatus = 'processing' | 'success' | 'failed';

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onSuccess, amount, eventName, userName }) => {
  const [status, setStatus] = useState<PaymentStatus>('processing');

  useEffect(() => {
    if (isOpen) {
      // Start in processing state when modal opens
      setStatus('processing');
      // Simulate API call to payment gateway
      const timer = setTimeout(() => {
        // Simulate a successful payment after a few seconds
        setStatus('success');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleContinue = () => {
    // Generate a mock transaction ID for demonstration
    const mockTransactionId = `PAY_${Date.now()}${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    onSuccess(mockTransactionId);
  };
  
  const handleRetry = () => {
      setStatus('processing');
      const timer = setTimeout(() => {
        setStatus('success');
      }, 3000);
      // In a real app, you'd re-initialize the payment here
  };

  if (!isOpen) {
    return null;
  }

  const renderContent = () => {
    switch (status) {
      case 'processing':
        return (
          <div className="text-center">
            <Loader2 size={48} className="animate-spin text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold">Processing Payment...</h3>
            <p className="text-on-surface-secondary mt-2">Connecting to secure payment gateway. Please do not close or refresh this window.</p>
          </div>
        );
      case 'success':
        return (
          <div className="text-center animate-fade-in">
            <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-400">Payment Successful!</h3>
            <p className="text-on-surface-secondary mt-2">Your booking for <span className="font-semibold text-on-surface">{eventName}</span> is confirmed.</p>
            <div className="mt-6 bg-background p-4 rounded-lg text-left space-y-2">
                <div>
                    <span className="text-sm text-on-surface-secondary">Amount Paid:</span>
                    <p className="font-bold text-lg text-primary">₹{amount.toFixed(2)}</p>
                </div>
                 <div>
                    <span className="text-sm text-on-surface-secondary">Billed To:</span>
                    <p className="font-semibold">{userName}</p>
                </div>
            </div>
            <button
              onClick={handleContinue}
              className="mt-8 w-full bg-primary text-white font-bold py-3 px-6 rounded-md hover:bg-primary-focus transition-colors"
            >
              View My Ticket
            </button>
          </div>
        );
       case 'failed':
        return (
          <div className="text-center animate-fade-in">
            <XCircle size={48} className="text-red-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-red-400">Payment Failed</h3>
            <p className="text-on-surface-secondary mt-2">We were unable to process your payment. Please try again.</p>
            <div className="mt-8 flex gap-4">
                 <button onClick={onClose} className="w-full bg-surface text-on-surface-secondary font-bold py-3 px-6 rounded-md hover:bg-background transition-colors">
                    Cancel
                </button>
                <button onClick={handleRetry} className="w-full bg-primary text-white font-bold py-3 px-6 rounded-md hover:bg-primary-focus transition-colors">
                    Retry Payment
                </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-surface rounded-lg shadow-xl w-full max-w-md">
        <header className="p-4 border-b border-background flex justify-between items-center">
             <div className="flex items-center gap-2 text-sm font-semibold">
                <img src={LOGO_URL} alt="QrGo Logo" className="h-6 w-auto" />
                <span>QrGo Secure Checkout</span>
             </div>
            <div className="flex items-center gap-2 text-xs text-green-400 font-semibold">
                <ShieldCheck size={16} />
                <span>100% Secure</span>
            </div>
        </header>
        <div className="p-8 min-h-[300px] flex items-center justify-center">
            {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
