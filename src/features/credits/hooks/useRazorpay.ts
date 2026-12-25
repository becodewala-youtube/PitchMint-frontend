import { useState, useEffect } from 'react';
import api from '@/shared/lib/api';

interface CheckoutSessionData {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  planName?: string;
  userEmail?: string;
  userName?: string;
}

interface UseRazorpayOptions {
  createSessionEndpoint: string;
  verifyPaymentEndpoint: string;
  onSuccess: (data: Record<string, unknown>) => void;
  onError: (error: unknown) => void;
  onDismiss?: () => void;
  name?: string;
  description?: (data: CheckoutSessionData) => string;
}

export const useRazorpay = ({
  createSessionEndpoint,
  verifyPaymentEndpoint,
  onSuccess,
  onError,
  onDismiss,
  name = 'PitchMint',
  description
}: UseRazorpayOptions) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load script once on mount
  useEffect(() => {
    const src = 'https://checkout.razorpay.com/v1/checkout.js';
    if (window.Razorpay || document.querySelector(`script[src="${src}"]`)) {
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;

    script.onerror = () => setError('Failed to load payment gateway');
    document.body.appendChild(script);
    
    return () => {
      script.onerror = null;
    };
  }, []);

  const initiatePayment = async (payload: Record<string, unknown> = {}) => {
    if (!window.Razorpay) {
      const msg = 'Payment gateway not loaded. Please refresh the page.';
      setError(msg);
      onError(new Error(msg));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await api.post(createSessionEndpoint, payload);
      const data: CheckoutSessionData = response.data;
      const { orderId, amount, currency, keyId, userEmail, userName } = data;

      const options = {
        key: keyId,
        amount: amount,
        currency: currency,
        name: name,
        description: description ? description(data) : 'Premium Upgrade',
        order_id: orderId,
        prefill: {
          name: userName || '',
          email: userEmail || '',
        },
        theme: {
          color: '#8B5CF6'
        },
        handler: async function (paymentResponse: RazorpayResponse) {
          try {
            setLoading(true);
            const verifyResponse = await api.post(
              verifyPaymentEndpoint,
              {
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
              },
              { timeout: 15000 }
            );
            
            onSuccess(verifyResponse.data);
          } catch (verifyError: unknown) {
            if (import.meta.env.DEV) console.error('Payment verification failed:', verifyError);
            const apiError = verifyError as ApiError;
            const errMsg = apiError.response?.data?.message || 'Payment verification failed. Please contact support if amount was debited.';
            setError(errMsg);
            onError(verifyError);
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
            if (onDismiss) onDismiss();
          }
        }
      };

      const rzp = new window.Razorpay(options);
      
      rzp.on('payment.failed', function (paymentResponse: unknown) {
        const errorResponse = paymentResponse as Partial<RazorpayErrorResponse> | null;
        if (import.meta.env.DEV) console.error('Premium payment failed:', errorResponse?.error);
        const description = errorResponse?.error?.description || 'Transaction was declined or cancelled';
        const errMsg = `Payment failed: ${description}`;
        setError(errMsg);
        onError(new Error(errMsg));
        setLoading(false);
      });

      rzp.open();
    } catch (err: unknown) {
      if (import.meta.env.DEV) console.error('Payment initialization failed:', err);
      let errorMessage = 'Failed to create payment order';
      const apiErr = err as ApiError;
      if (apiErr.response) {
        errorMessage = apiErr.response.data?.message || `Server error: ${apiErr.response.status}`;
      } else if (apiErr.request) {
        errorMessage = 'Network error. Please check your connection.';
      }
      setError(errorMessage);
      onError(new Error(errorMessage));
      setLoading(false);
    }
  };

  return { initiatePayment, loading, error, setError };
};
