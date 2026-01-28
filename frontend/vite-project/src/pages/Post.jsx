


import React, { useEffect, useState } from 'react'; // 1. Import useState
// Importing icons for the post actions: Like, Comment, Share, Save, More
import { FiHeart, FiMessageCircle, FiSend, FiBookmark, FiMoreHorizontal, FiX } from 'react-icons/fi';

// FiX is added for the close button on the modal

// --- Modal Component Implementation (Keep this outside of Post) ---
// --- Modal Component Implementation ---
const CommentModal = ({ 
    isOpen, 
    onClose, 
    username, 
    imageUrl, 
    caption,
    // NEW PROPS
    isLiked,          
    handleLikeUnlike, 
    likesCount  , 
    postId
}) => {
    if (!isOpen) return null;
console.log(caption)

// Create all comments fetch here
const [comments, setComments] = useState([]);
console.log(postId)
console.log(imageUrl)
console.log(username)
useEffect(() => {
    const fetchComments = async () => {
        const response = await fetch(`http://localhost:4000/api/post/comments/${postId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const data = await response.json();
        setComments(data.comments);
    };

    fetchComments();
}, [postId]);

console.log(comments);
    return (
        // ... (Modal Overlay and Content remain the same)
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
            <div 
                className="bg-white w-11/12 max-w-2xl h-3/4 max-h-[80vh] rounded-lg shadow-2xl flex overflow-hidden"
                onClick={e => e.stopPropagation()} 
            >
                {/* ... (Left Side: Post Image remains the same) */}
                <div className="hidden md:block md:w-1/2 bg-gray-100">
                    <img 
                        src={imageUrl} 
                        alt="Post content" 
                        className="w-full h-full object-cover" 
                    />
                </div>

                {/* Right Side: Comments and Caption */}
                <div className="w-full md:w-1/2 flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200">
                        <h3 className="font-bold text-lg">Comments</h3>
                        <FiX className="w-6 h-6 text-gray-800 cursor-pointer hover:opacity-70" onClick={onClose} />
                    </div>

                    {/* Content: Caption and Placeholder Comments (remains the same) */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {/* Original Post Caption */}
                        <div className="text-sm">
                            <span className="font-semibold text-gray-800 mr-1"></span>
                            <span className="text-gray-700">{caption}</span>
                        </div>
                        {/* Placeholder Comments (Simulating a long feed) */}
                        <p className="text-sm text-gray-600">**user1**: Great shot! 🔥</p>
                        <p className="text-sm text-gray-600">**travel_lover**: Where was this taken? Amazing!</p>
                        <p className="text-sm text-gray-600">**coder_girl**: Looks beautiful!</p>

                        {comments.map((comment, index) => (
  <div key={index} className="flex items-start mb-2">
    
    {/* Avatar - Add a small circle image */}
    <img 
      src={ 'default_avatar.jpg'} 
      alt={`${comment.username}'s avatar`} 
      className="w-8 h-8 rounded-full mr-2 flex-shrink-0"
    />
    
    {/* Comment Content */}
    <div className="text-sm">
      {/* Username and Comment Text */}
      <span className="font-semibold text-gray-900 mr-1">
        {comment.text}
      </span>
      <span className="text-gray-700">
     {comment.comment}
      </span>
      
      {/* Optional: Add a subtle timestamp or action links */}
      <div className="text-xs text-gray-500 mt-0.5">
        <span>2h</span> {/* Example Timestamp */}
        <span className="ml-3 font-medium cursor-pointer hover:underline">Reply</span>
      </div>
    </div>
    
    {/* Optional: Heart/Like Icon on the side */}
    <div className="ml-auto pt-1 cursor-pointer">
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors"
        >
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"></path>
        </svg>
    </div>
  </div>
))}
                        {/* {comments.map((comment, index) => (
                            <p key={index} className="text-sm text-gray-600">
                                <span className="font-semibold text-gray-800 mr-1">{comment.name}</span>
                                <span className="text-gray-700">{comment.comment}</span>
                                <img src={imageUrl} alt="" />
                            </p>
                            
                        ))} */}
                    </div>

                    {/* Footer: Input and Actions (Like, Send) */}
                    <div className="p-4 border-t border-gray-200">
                        {/* Likes Count inside the modal */}
                        <div className="mb-2">
                           <span className="font-semibold text-sm">
                                {likesCount?.toLocaleString()} likes
                           </span>
                        </div>
                        <div className="flex justify-between items-center mb-3">
                            {/* UPDATE: Use the passed props for the Heart icon */}
                            <FiHeart 
                                className={`w-6 h-6 cursor-pointer transition-colors ${
                                    isLiked ? 'text-red-500 fill-current' : 'text-gray-800'
                                }`} 
                                onClick={handleLikeUnlike} // Calls the function from Post component
                            />
                            <FiSend className="w-6 h-6 text-blue-500 cursor-pointer" />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Add a comment..." 
                            className="w-full p-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" 
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
// --- End of Modal Component ---
// --- End of Modal Component ---


const Post = ({ postId, name, avatarUrl, url, caption, likes, comments, timeAgo }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(likes);
  const [saved, setSaved] = useState(false);
  // State to control the visibility of the Comment Modal
  const [showComments, setShowComments] = useState(false); 

  const handleLikeUnlike = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/post/like/${postId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
      });

      if (response.ok) {
        setIsLiked(!isLiked);
        setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // ...existing state...
  const [commentText, setCommentText] = useState('');
  const [postComments, setPostComments] = useState(comments || []);

  // Add this new function to handle comment submission

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const response = await fetch(`http://localhost:4000/api/post/comment/${postId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ text: commentText })
      });

      if (response.ok) {
        const newComment = {
          text: commentText,
          name: name, // Using the logged-in user's name
          user: localStorage.getItem('userId'), // Assuming you store userId in localStorage
          createdAt: new Date().toISOString()
        };
        setPostComments([...postComments, newComment]);
        setCommentText(''); // Clear input after successful comment
      }
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };




  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-4 max-w-xl mx-auto">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <img 
            src={avatarUrl} 
            alt={name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="font-semibold text-sm">{name}</span>
        </div>
        <FiMoreHorizontal className="h-5 w-5 cursor-pointer" />
      </div>

      {/* Post Image */}
      <div className="relative">
        <img 
          src={url} 
          alt="Post content"
          className="w-full object-cover"
          onDoubleClick={handleLikeUnlike}
        />
      </div>

      {/* Action Buttons */}
      <div className="p-3">
        <div className="flex justify-between items-center">
          <div className="flex space-x-4">
            <FiHeart 
              className={`w-7 h-7 cursor-pointer transition-colors ${
                isLiked ? 'text-red-500 fill-current' : ''
              }`}
              onClick={handleLikeUnlike}
            />
            {/* 1. Add onClick to open the modal */}
            <FiMessageCircle 
              className="w-7 h-7 cursor-pointer"
              onClick={() => setShowComments(true)}
            />
            <FiSend className="w-7 h-7 cursor-pointer" />
          </div>
          <FiBookmark 
            className={`w-7 h-7 cursor-pointer ${saved ? 'fill-current' : ''}`}
            onClick={() => setSaved(!saved)}
          />
        </div>

        {/* Likes Count */}
        <div className="mt-2">
          <span className="font-semibold text-sm">
            {likesCount.toLocaleString()} likes
          </span>
        </div>

        {/* Caption */}
        <div className="mt-1">
          <span className="font-semibold text-sm mr-2">{name}</span>
          <span className="text-sm">{caption}</span>
        </div>

        {/* View Comments Button */}
        {comments?.length > 0 && (
          <button 
            className="text-gray-500 text-sm mt-1"
            // 2. Add onClick to open the modal
            onClick={() => setShowComments(true)}
          >
            View all {comments.length} comments
          </button>
        )}

        {/* Timestamp */}
        <div className="text-gray-400 text-xs mt-1">
          {timeAgo}
        </div>
      </div>

      {/* Comment Input */}
      <div className="border-t border-gray-200 p-3">
        <form action="" onSubmit={handleCommentSubmit}>
          <div className="flex items-center">
            <input 
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 text-sm border-none focus:ring-0 outline-none"
            />
            <button type='submit' disabled={!commentText.trim()} className="text-blue-500 font-semibold text-sm ml-2">
              Post
            </button>
          </div>
        </form>
      </div>

      {/* 3. Render the CommentModal */}
      <CommentModal 
        isOpen={showComments} 
        onClose={() => setShowComments(false)}
        username={name}
        imageUrl={url}
        postId={postId}
      />
    </div>
  );
};

export default Post;