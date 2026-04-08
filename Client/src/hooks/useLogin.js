import { useState } from 'react';
import { useAuthContext } from './UseAuthContext';

export const useLogin = () => {
  const [loginError, setloginError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { dispatch } = useAuthContext();

  const login = async (email, password) => {
    setIsLoading(true);
    setloginError(null);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const json = await response.json();

      if (!response.ok) {
        const errorMessage = json.error || 'Login failed. Please try again.';
        setIsLoading(false);
        setloginError(errorMessage);
        return { success: false, error: errorMessage };
      } else {
        localStorage.setItem('user', JSON.stringify(json));

        dispatch({ type: 'LOGIN', payload: json });

        setIsLoading(false);
        return { success: true, user: json };
      }
    } catch (loginError) {
      setIsLoading(false);
      const errorMessage = 'Network error. Please try again.';
      setloginError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  return { login, isLoading, loginError, setloginError };
};
