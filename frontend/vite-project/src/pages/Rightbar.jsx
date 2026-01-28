

import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';

// --- Reusable Suggestion Item Component (FIXED) ---
const SuggestionItem = ({ userToSuggest, onFollowToggle, initialIsFollowing, updateGlobalUser }) => {
  console.log(initialIsFollowing);
    
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing || false);

    // console.log(isFollowing); // Now logs the correct initial state

    const handleFollowToggle = async () => {
        const action = isFollowing ? "unfollow" : "follow";
        
        // Call the parent function which handles the API request
        const success = await onFollowToggle(userToSuggest._id, action);
        
        if (success) {
            // Optimistically update the UI on successful API call
            const newFollowingState = !isFollowing;
            setIsFollowing(newFollowingState);
           
            // on the next refresh/load without needing a full page data fetch.
            updateGlobalUser(userToSuggest._id, newFollowingState ? 'add' : 'remove');
        }
    };

    return (
        <div className="flex items-center justify-between mt-3">
            <div className="flex items-center">
                {/* Avatar */}
                <img
                    src={userToSuggest.profilePic?.url || "https://i.pravatar.cc/150?img=1"} // Fallback image
                    alt={`${userToSuggest.name} avatar`}
                    className="w-8 h-8 rounded-full object-cover mr-3 cursor-pointer"
                />
                <div>
                    {/* Username */}
                    <p className="text-sm font-semibold hover:opacity-70 cursor-pointer">{userToSuggest.email}</p>
                    {/* Full Name / Suggested For You Text */}
                    <p className="text-xs text-gray-500 truncate">{userToSuggest.name}</p>
                </div>
            </div>
            {/* Follow Button */}
            <button 
                onClick={handleFollowToggle}
                className={`text-xs font-bold transition duration-150 ${
                    isFollowing 
                        ? 'text-gray-500 hover:text-gray-900' 
                        : 'text-blue-500 hover:text-blue-700'
                }`}
            >
                {isFollowing ? 'Following' : 'Follow'}
            </button>
        </div>
    );
};

// --- Main Rightbar Component ---

function Rightbar() {
   
    const { user, allusers, updateUserContext } = useUser(); 

    if (!user || !allusers) {
        return null; // or a loading spinner
    }

    /**
     * Updates the global 'user' state in UserContext after a successful action.
     * This prevents the need for a full page refresh to see updated 'Following' counts.
     */
    const updateGlobalUserFollowing = (targetUserId, action) => {
     
        if (updateUserContext) {
            updateUserContext({ 
                type: action === 'add' ? 'ADD_FOLLOWING' : 'REMOVE_FOLLOWING',
                payload: targetUserId
            });
        } else {
            // Fallback for missing context function: log a warning or trigger a refresh
            console.warn("updateUserContext function is missing in UserContext.");
        }
    };

    /**
     * API call to follow or unfollow a user.
     */
    const followUnfollowUser = async (userId, action) => {
        try {
            const res = await fetch(`http://localhost:4000/api/user/follow/${userId}`, {
                method: "POST", // POST is often preferred for update/toggle actions
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`, 
                },
            });
            
            if (!res.ok) {
                const errorData = await res.json();
                console.error(`API Error on ${action}:`, errorData);
            }
            
            return res.ok;
        } catch (error) {
            console.error("Error following/unfollowing user:", error);
            return false;
        }
    };

    // Filter out the currently logged-in user from the suggestions list
    const usersToSuggest = Array.isArray(allusers) ? allusers.filter(u => u._id !== user._id) : [];


    return (
        <div className="
            hidden xl:block 
            fixed top-0 right-0 h-screen 
            w-[300px] 
            pt-8 pl-8 pr-16 
        ">
            
            {/* 1. Current User Summary (Top Section) */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                    {/* Avatar (Larger size than suggestions) */}
                    <img
                        src={user.profilePic?.url || "https://i.pravatar.cc/150?img=11"}
                        alt={`${user.name} avatar`}
                        className="w-14 h-14 rounded-full object-cover mr-4 cursor-pointer"
                    />
                    <div>
                        {/* Username */}
                        <p className="text-sm font-semibold hover:opacity-70 cursor-pointer">{user.email}</p>
                        {/* Full Name */}
                        <p className="text-sm text-gray-500">{user.name}</p>
                    </div>
                </div>
                {/* Switch Button */}
                <button className="text-xs font-bold text-blue-500 hover:text-gray-900 transition duration-150">
                    Switch
                </button>
            </div>

            {/* 2. Suggestions Header */}
            <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-semibold text-gray-500">Suggested for you</h3>
                <button className="text-xs font-bold text-gray-900 hover:text-gray-700 transition duration-150">
                    See All
                </button>
            </div>

            {/* 3. Suggestions List */}
            <div className="space-y-2">
            
            {usersToSuggest.slice(0, 5).map((suggestedUser) => { // Limit to 5 suggestions
                // ✅ CORRECT CHECK: Check if the current user (user) is following the suggested user (suggestedUser._id)
                const initialIsFollowing = user?.followings?.includes(suggestedUser._id);
               // console.log(initialIsFollowing)
                return (
                    <SuggestionItem
                        key={suggestedUser._id}
                        userToSuggest={suggestedUser}
                        onFollowToggle={followUnfollowUser}
                        initialIsFollowing={initialIsFollowing} // Pass the CORRECT initial value
                        updateGlobalUser={updateGlobalUserFollowing} // Pass the sync function
                    />
                );
            })}
            
            </div>

            {/* 4. Footer/Links */}
            <div className="mt-8">
                <p className="text-xs text-gray-400">
                    About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language
                </p>
                <p className="text-xs text-gray-400 mt-4">
                    © 2025 INSTAGRAM FROM META
                </p>
            </div>
        </div>
    );
}

export default Rightbar;