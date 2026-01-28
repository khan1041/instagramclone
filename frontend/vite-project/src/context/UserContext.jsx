
import React, { createContext, useState, useEffect, useContext } from "react";

const API_BASE = "http://localhost:4000/api";

// Set the default value to null. This will be the value returned by 
// useContext if the hook is called outside of a Provider.
const UserContext = createContext(null); 

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [allusers,setAllUsers]=useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getAuthHeader = () => {
    // Check if localStorage is available
    const token = typeof localStorage !== 'undefined' ? localStorage.getItem("token") : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchMyProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/user/myProfile`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
      });
      if (!res.ok) {
        // Clear token on 401 Unauthorized
        if (res.status === 401 && typeof localStorage !== 'undefined') {
          localStorage.removeItem("token");
        }
        throw new Error(`Status ${res.status}`);
      }
      const data = await res.json();
      setUser(data);
      return data;
    } catch (err) {
      console.error("Error fetching profile:", err.message);
      setError(err.message);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };


  console.log(user?.email)
//fetch all user
  const fetchAllUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/user/suggestions`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      setAllUsers(data);
      return data;
    } catch (err) {
      console.error("Error fetching all users:", err.message);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };



  const fetchUserProfile = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/user/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeader(),
        },
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const data = await res.json();
      return data
    } catch (err) {
      console.error(`Error fetching user ${id}:`, err.message);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch current user on mount if token exists
  useEffect(() => {
    if (typeof localStorage !== 'undefined' && localStorage.getItem("token")) {
      fetchMyProfile();
      fetchAllUsers()
    }
  }, []);

  const contextValue = {
    user,
    loading,
    error,
    allusers,
    fetchMyProfile,
    fetchUserProfile,
    setUser,
    setAllUsers
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  // FIX: This check now correctly enforces that 'context' is not null, 
  // ensuring the hook is called within the UserProvider.
  if (context === null) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
