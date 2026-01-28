
import React, { useState, useCallback } from 'react';
import { LogIn } from 'lucide-react'; // Using Lucide for general icons

// --- Utility: Robust Fetch with Exponential Backoff (MANDATORY for reliable API calls) ---
/**
 * Executes a fetch request with exponential backoff retries on network/transient errors.
 */
async function fetchWithRetry(url, options, maxRetries = 3) {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      const response = await fetch(url, options);
      
      // Retry only on severe server errors (5xx) or true network failures
      if (!response.ok && response.status >= 500) {
        throw new Error(`Server Error: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (attempt < maxRetries - 1 && (error.message.includes('Failed to fetch') || error.message.includes('Server Error'))) {
        const delay = Math.pow(2, attempt) * 1000 + Math.random() * 1000;
        console.warn(`Attempt ${attempt + 1} failed. Retrying in ${delay.toFixed(0)}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        attempt++;
      } else {
        throw error;
      }
    }
  }
}

// --- Login Component ---
const API_ENDPOINT = 'http://localhost:4000/api/user/login'; // Placeholder for the provided API logic URL

function Login() {
  // We're keeping the state, logic, and a simplified success message locally
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // New state for success

  // Function to integrate with the provided Node/Express API logic
  const handleLogin = useCallback(async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError('Please enter both email and password.');
      setLoading(false);
      return;
    }

    const payload = { email, password };

    try {
      const response = await fetchWithRetry(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.status === 200) {
        // Successful login
        setIsLoggedIn(true);
        localStorage.setItem("token", data.token);
        console.log("Login Success. Token:", data.token);
        // *** Action: Redirect user or store token here ***
      } else if (response.status === 400) {
        // Invalid Credentials (from your API logic)
        setError(data.message || 'Invalid Credentials.');
      } else {
        // Handle other unexpected errors
        setError(`Login failed with status: ${response.status}`);
      }

    } catch (err) {
      console.error("Login failed:", err);
      setError('A network or server error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [email, password]);

  if (isLoggedIn) {
      // Simple success message since you only requested the Login page
      return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
              <div className="bg-white border border-gray-300 p-10 w-full max-w-sm text-center rounded-lg shadow-xl">
                  <h2 className="text-2xl font-bold text-green-600">Login Successful!</h2>
                  <p className="text-gray-600 mt-2">Welcome back.</p>
                  <button onClick={() => setIsLoggedIn(false)} className="mt-4 text-blue-500 hover:underline">
                      Log Out (Reset)
                  </button>
              </div>
          </div>
      );
  }

  return (
    // Main container to center content, min-h-screen for full height background
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 font-sans">
      
      {/* 1. Login Form Box */}
      <div className="bg-white border border-gray-300 rounded-lg p-10 pt-8 pb-4 w-full max-w-sm flex flex-col items-center mb-2 shadow-md">
        
        {/* Instagram Logo Placeholder */}
        <h1 className="text-4xl font-serif mb-6 mt-2 font-bold italic text-gray-800">Instaclone</h1> 
        
        <form className="w-full" onSubmit={handleLogin}>
          {/* Username/Email Input */}
          <input 
            type="text" 
            placeholder="Phone number, username, or email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 rounded-md p-2 text-sm mb-2 focus:outline-none focus:ring-1 focus:ring-gray-500"
            disabled={loading}
          />
          
          {/* Password Input */}
          <input 
            type="password" 
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 rounded-md p-2 text-sm mb-4 focus:outline-none focus:ring-1 focus:ring-gray-500"
            disabled={loading}
          />

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-xs text-center mb-3 p-1 border border-red-200 bg-red-50 rounded-md">
              {error}
            </p>
          )}
          
          {/* Login Button */}
          <button 
            type="submit"
            className={`w-full text-white font-semibold py-1 rounded-md text-sm mb-4 transition-all flex items-center justify-center ${
              loading || !email || !password
                ? 'bg-blue-300 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 shadow-md'
            }`}
            disabled={loading || !email || !password}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <>
                <LogIn className="w-4 h-4 mr-2" />
                Log In
              </>
            )}
          </button>
        </form>
        
        {/* OR Divider */}
        <div className="flex items-center w-full my-4">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-4 text-gray-500 text-sm font-semibold">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>
        
        {/* Log in with Facebook */}
        <button className="flex items-center text-blue-900 font-semibold text-sm mb-4 hover:text-blue-700 transition-colors">
          {/* Inline SVG for Facebook - replacing FaFacebookSquare */}
          <svg className="mr-2 text-lg w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 2h-3c-3.86 0-7 3.14-7 7v3H5v4h3v7h4v-7h3l1-4h-4V9c0-.55.45-1 1-1h3V2z"/>
          </svg>
          Log in with Facebook
        </button>

        {/* Forgot Password Link */}
        <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-blue-900 hover:text-blue-700 mb-2 transition-colors">Forgot password?</a>
      </div>
      
      {/* 2. Sign Up Box */}
      <div className="bg-white border border-gray-300 p-4 w-full max-w-sm text-center rounded-lg shadow-sm">
        <p className="text-sm text-gray-700">
          Don't have an account? 
          <a href="#" onClick={(e) => e.preventDefault()} className="text-blue-500 font-semibold ml-1 hover:text-blue-600 transition-colors">Sign up</a>
        </p>
      </div>
      
      {/* 3. Get the App Section (Optional, but included in original structure) */}
      <div className="w-full max-w-sm text-center mt-6">
        <p className="text-sm text-gray-700 mb-3">Get the app.</p>
        <div className="flex justify-center">
          <a href="#" onClick={(e) => e.preventDefault()} className="bg-black text-white px-3 py-1.5 mx-1 rounded-lg text-xs font-semibold hover:opacity-80 transition-opacity">App Store</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="bg-black text-white px-3 py-1.5 mx-1 rounded-lg text-xs font-semibold hover:opacity-80 transition-opacity">Google Play</a>
        </div>
      </div>
    </div>
  )
}

export default Login