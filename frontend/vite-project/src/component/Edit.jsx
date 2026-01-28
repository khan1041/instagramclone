


import React, { useState } from 'react';
import axios from 'axios'; 
// Import a placeholder icon or use a library like 'lucide-react' 
// import { User as UserIcon } from 'lucide-react'; 

const Edit = () => {
  // 1. State for form data
  const [bio, setBio] = useState('');
  const [gender, setGender] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // 2. Handle file selection
  const handleFileChange = (event) => {
    // Get the file object
    const file = event.target.files[0];
    setProfilePicture(file);
  };

  // Utility function to generate a temporary URL for preview
  const profilePicPreview = profilePicture ? URL.createObjectURL(profilePicture) : null;

  // 3. Handle form submission (API call)
  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    // Create a FormData object to send mixed data (text and file)
    const formData = new FormData();
    if (bio) formData.append('bio', bio);
    if (gender) formData.append('gender', gender);
    // The name 'profilePicture' MUST match what your backend expects (req.file)
    if (profilePicture) formData.append('image', profilePicture); 

    try {
      const response = await axios.post(
        'http://localhost:4000/api/user/edit', // Adjust endpoint as necessary
        formData,
        {
          headers: {
            // No need to set 'Content-Type' for FormData, axios handles it.
            'Authorization': `Bearer ${localStorage.getItem('token')}`, 
          },
        }
      );

      setMessage(response.data.message);
      // Optional: Update global user state here
      
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Profile update failed.';
      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // 4. Render the form with Tailwind CSS
  return (
    // Centered container for the whole profile editor page
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      
      {/* Profile Edit Card Container */}
      <div className="w-full max-w-lg bg-white border border-gray-200 rounded-xl shadow-lg p-6 sm:p-8">
        
        {/* Header and Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Edit Profile 📝
        </h2>

        {/* Status Message */}
        {message && (
          <div className={`p-3 mb-4 rounded-lg text-center font-medium ${message.includes('failed') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Profile Picture Section (Instagram-like circle) */}
          <div className="flex flex-col items-center border-b pb-6 border-gray-100">
            <label htmlFor="profile-pic" className="cursor-pointer">
              {profilePicPreview ? (
                // Display the selected image preview
                <img 
                  src={profilePicPreview} 
                  alt="Profile Preview" 
                  className="w-24 h-24 rounded-full object-cover border-4 border-gray-200 shadow-md transition-shadow hover:shadow-lg"
                />
              ) : (
                // Placeholder if no image is selected
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-300">
                    {/* Placeholder Icon - replace with UserIcon if you have an icon library */}
                    <span className="text-gray-500 text-4xl">👤</span> 
                </div>
              )}
            </label>
            <input 
              id="profile-pic"
              type="file" 
              onChange={handleFileChange} 
              accept="image/*"
              className="hidden" // Hide the default file input
            />
            <label htmlFor="profile-pic" className="text-blue-500 font-medium cursor-pointer mt-3 hover:text-blue-700">
              Change profile photo
            </label>
          </div>

          {/* Bio Input Field */}
          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
              Bio
            </label>
            <textarea
              id="bio"
              rows="3"
              placeholder="Tell us a little about yourself..." 
              value={bio} 
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150 resize-none"
            />
          </div>

          {/* Gender Select Field */}
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              id="gender"
              value={gender} 
              onChange={(e) => setGender(e.target.value)}
              className="w-full p-3 border border-gray-300 bg-white rounded-lg focus:ring-blue-500 focus:border-blue-500 appearance-none transition duration-150"
            >
              <option value="" disabled>Select Gender (Optional)</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition duration-200 ${
              loading 
                ? 'bg-blue-300 cursor-not-allowed' 
                : 'bg-blue-500 hover:bg-blue-600 shadow-md hover:shadow-lg'
            }`}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Edit;