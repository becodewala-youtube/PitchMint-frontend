import { useState } from 'react';
import { Star, X } from 'lucide-react';
import { useRazorpay } from '@/features/credits/hooks/useRazorpay';
import api from '@/shared/lib/api';
import { useAppDispatch } from '@/shared/hooks';
import { loadUser } from '@/features/auth/store/authSlice';
import { useDialogA11y } from '@/shared/hooks/useDialogA11y';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UpgradeModal = ({ isOpen, onClose }: UpgradeModalProps) => {
  const dispatch = useAppDispatch();
  const [demoLoading, setDemoLoading] = useState(false);
  const dialogRef = useDialogA11y(isOpen, onClose);

  const { initiatePayment, loading, error, setError } = useRazorpay({
    createSessionEndpoint: '/api/payment/create-checkout-session',
    verifyPaymentEndpoint: '/api/payment/verify-premium',
    onSuccess: () => {
      alert('Premium upgrade successful! Page will reload to reflect changes.');
      dispatch(loadUser());
      onClose();
      window.location.reload();
    },
    onError: (err) => { 
      if (import.meta.env.DEV) console.error('Premium upgrade failed:', err);
    }
  });

  const handleUpgrade = async () => {
    await initiatePayment();
  };

  const handleDemoUpgrade = async () => {
    try {
      setDemoLoading(true);
      setError(null);
      const res = await api.post('/api/payment/simulate-premium-success');
      alert(res.data.message || 'Successfully upgraded to Premium!');
      await dispatch(loadUser());
      onClose();
      window.location.reload();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Demo upgrade failed'));
    } finally {
      setDemoLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />

        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="upgrade-modal-title"
          className="relative bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl max-w-lg w-full p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upgrade modal"
            className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#141414] border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center mx-auto">
              <Star className="h-6 w-6 text-amber-400" aria-hidden="true" />
            </div>
            <h3 id="upgrade-modal-title" className="mt-4 text-2xl font-semibold tracking-tight text-white">
              Upgrade to Premium
            </h3>
            <p className="mt-1.5 text-[13px] text-gray-400">
              Get access to exclusive features and investor contacts
            </p>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-[#141414] border border-white/10">
            <h4 className="text-[12px] font-semibold uppercase tracking-wider text-gray-300">
              Premium Features Include:
            </h4>
            <ul className="mt-3 space-y-2.5 text-[13px] text-gray-200">
              <li className="flex items-center gap-2.5">
                <Star className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Access to investor directory</span>
              </li>

              <li className="flex items-center gap-2.5">
                <Star className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Priority support</span>
              </li>
            </ul>
          </div>

          {error && (
            <div role="alert" className="mt-4 p-3 bg-rose-950/30 border border-rose-500/30 text-rose-300 rounded-xl text-[12px]">
              <div className="flex justify-between items-start gap-2">
                <span>{error}</span>
                <button
                  type="button"
                  aria-label="Dismiss error"
                  onClick={() => setError(null)}
                  className="ml-2 text-rose-400 hover:text-rose-200 cursor-pointer"
                >
                  ×
                </button>
              </div>
            </div>
          )}

          <div className="mt-6">
            <button
              type="button"
              onClick={handleUpgrade}
              disabled={loading || demoLoading}
              className={`w-full py-3 px-4 rounded-xl text-[13px] font-semibold text-white bg-[#7c3aed] hover:bg-[#6d28d9] border border-[#a78bfa]/30 transition-all cursor-pointer ${
                loading || demoLoading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white mr-2"></div>
                  Processing...
                </div>
              ) : (
                'Upgrade Now - ₹29'
              )}
            </button>
          </div>

          {import.meta.env.DEV && (
            <div className="mt-3">
              <button
                type="button"
                onClick={handleDemoUpgrade}
                disabled={loading || demoLoading}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[#a78bfa] bg-[#7c3aed]/10 hover:bg-[#7c3aed]/20 border border-[#7c3aed]/30 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center"
              >
                {demoLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-[#a78bfa]/30 border-t-[#a78bfa] mr-2"></div>
                    Upgrading...
                  </div>
                ) : (
                  'Demo Upgrade (Dev Only)'
                )}
              </button>
            </div>
          )}

          <p className="mt-4 text-[11px] text-center text-gray-500">
            Secure payment powered by Razorpay
          </p>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;