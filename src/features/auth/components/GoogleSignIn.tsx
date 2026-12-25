import { useEffect, useCallback } from 'react';
import { useAppDispatch } from '@/shared/hooks';
import { useNavigate } from 'react-router-dom';
import api from '@/shared/lib/api';
import { setAuthenticated, isValidTokenString, isValidUser } from '@/features/auth/store/authSlice';


interface GoogleSignInProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const GoogleSignIn = ({ onSuccess, onError }: GoogleSignInProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleCredentialResponse = useCallback(async (response: { credential: string }) => {
    try {
      const result = await api.post(`/api/auth/google`, {
        credential: response.credential,
      });

      if (!isValidTokenString(result.data?.token) || !isValidUser(result.data?.user)) {
        throw new Error('Invalid authentication response from server');
      }

      // CRITICAL FIX: Store token in localStorage (do not store full user object)
      localStorage.setItem('token', result.data.token);

      // Update Redux store with authenticated state
      dispatch(setAuthenticated({
        token: result.data.token,
        user: result.data.user
      }));

      if (onSuccess) {
        onSuccess();
      } else {
        navigate('/dashboard');
      }
    } catch (error: unknown) {
      const errorMessage = getErrorMessage(error, 'Google sign-in failed');
      if (onError) {
        onError(errorMessage);
      }
    }
  }, [dispatch, navigate, onSuccess, onError]);

  useEffect(() => {
    // Load Google Sign-In script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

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

    return () => {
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