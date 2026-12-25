import { useEffect, useCallback, useRef } from 'react';
import { useAppDispatch } from '@/shared/hooks';
import { useNavigate } from 'react-router-dom';
import api from '@/shared/lib/api';
import { setAuthenticated } from '@/features/auth/store/authSlice';


interface GoogleSignInProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const GoogleSignIn = ({ onSuccess, onError }: GoogleSignInProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const onSuccessRef = useRef(onSuccess);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onSuccessRef.current = onSuccess;
    onErrorRef.current = onError;
  }, [onSuccess, onError]);

  const handleCredentialResponse = useCallback(async (response: { credential: string }) => {
    try {
      const result = await api.post(`/api/auth/google`, {
        credential: response.credential,
      });

      // CRITICAL FIX: Store token in localStorage (do not store full user object)
      localStorage.setItem('token', result.data.token);

      // Update Redux store with authenticated state
      dispatch(setAuthenticated({
        token: result.data.token,
        user: result.data.user
      }));

      if (onSuccessRef.current) {
        onSuccessRef.current();
      } else {
        navigate('/dashboard');
      }
    } catch (error: unknown) {
      const errorMessage = getErrorMessage(error, 'Google sign-in failed');
      if (onErrorRef.current) {
        onErrorRef.current(errorMessage);
      }
    }
  }, [dispatch, navigate]);

  useEffect(() => {
    // Load Google Sign-In script once per mount (not on every parent re-render)
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;

    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
          callback: handleCredentialResponse,
        });

        const buttonElement = document.getElementById('google-signin-button');
        if (buttonElement) {
          window.google.accounts.id.renderButton(
            buttonElement,
            {
              theme: 'filled_black',
              size: 'medium',
              width: '100%',
              text: 'continue_with',
              shape: 'rectangular',
              logo_alignment: 'left'
            }
          );
        }
      }
    };

    script.onerror = () => {
      onErrorRef.current?.('Failed to load Google Sign-In');
    };

    document.body.appendChild(script);

    return () => {
      script.onload = null;
      script.onerror = null;
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [handleCredentialResponse]);

  return (
    <div className="w-full">
      <div id="google-signin-button" className="w-full"></div>
    </div>
  );
};

export default GoogleSignIn;