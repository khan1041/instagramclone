



import React, { useState, useEffect } from 'react';
import Post from './Post';

function Feed() {
  // 1. State to hold the fetched posts
  const [posts, setPosts] = useState([]); 
  // 2. State to handle loading status
  const [isLoading, setIsLoading] = useState(true);
  // 3. State to handle errors
  const [error, setError] = useState(null);

  // Function to fetch the data
  const fetchPosts = async () => {
    // This URL must point to where your Express route is hosted (e.g., /api/v1/posts)
    const API_URL = "http://localhost:4000/api/post/all"; // Hypothetical API URL

    try {
      // 4. Set loading state to true before the fetch
      setIsLoading(true); 
      const response = await fetch(API_URL);
      
      // Check for HTTP errors (e.g., 404, 500)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // The backend route returns { posts, reels }. We'll use the 'posts' array.
      setPosts(data.posts || []); 
    } catch (err) {
      // 5. Catch and set any errors
      console.error("Failed to fetch posts:", err);
      setError(err.message);
    } finally {
      // 6. Set loading state to false after fetch completes (success or failure)
      setIsLoading(false); 
    }
  };
  console.log(posts)

  useEffect(() => {
    fetchPosts();
  }, []); // Empty dependency array ensures it only runs once


  if (isLoading) {
    return <div className="text-center py-20 text-xl font-medium">Loading feed...</div>;
  }

  if (error) {
    return <div className="text-center py-20 text-red-600 font-bold">Error: {error}. Could not load posts.</div>;
  }
  
  if (posts.length === 0) {
    return <div className="text-center py-20 text-gray-500">No posts to display.</div>;
  }

  // --- Successful Render ---
  return (
    <div className="py-8 px-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Your Instagram Feed Clone</h1>
      
      <div className="space-y-6">
        {/* Map through the fetched 'posts' data */}
          {posts.map((post) => (
          <Post
            // Assuming your backend post object has similar properties
            key={post._id} // Use the MongoDB ID as the key
            postId={post._id} // Pass the post ID for like/unlike functionality
            name={post.author?.username} // Accessing nested owner details
            avatarUrl={post?.author?.profilePicture}
            url={post.image}
            caption={post.caption}
            likes={post.likes.length} // Assuming likes are an array
            timeAgo={new Date(post.createdAt).toLocaleDateString()} // Formatting the date
          />
        ))}


     
      </div>
    </div>
  );
}

export default Feed;