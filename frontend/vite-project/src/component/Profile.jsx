


import React from 'react';
import { useUser } from '../context/UserContext';

// Placeholder data for posts and highlights
const DUMMY_POSTS = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  imgUrl: `https://via.placeholder.com/300x300/F5F5F5/4B5563?text=Post+${i + 1}`,
}));

const DUMMY_HIGHLIGHTS = [
  { id: 1, title: 'Travel', icon: '✈️' },
  { id: 2, title: 'Food', icon: '🍕' },
  { id: 3, title: 'Code', icon: '💻' },
  { id: 4, title: 'Dogs', icon: '🐶' },
];

// Assuming you are using 'lucide-react' for icons (recommended)
// import { Grid3x3, Square, Bookmark } from 'lucide-react';

// Use this for basic icon placeholders if you don't install an icon library
const IconPlaceholder = ({ children, active = false }) => (
  <div 
    className={`flex items-center justify-center p-3 border-t cursor-pointer ${
      active ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400 hover:text-gray-600'
    } transition duration-150`}
  >
    <span className="text-xl md:text-base mr-1">{children}</span>
    <span className="hidden md:inline text-xs font-semibold uppercase tracking-wider">
      {/* Label would go here, e.g., POSTS */}
    </span>
  </div>
);


function Profile() {
  const { user } = useUser();
  console.log(user?.user?.name)
  // Refined dummy user data for a realistic profile
  const profileUser = user || {
    username: 'tailwind_ninja',
    fullName: 'The Tailwind Coder',
    bio: 'Utility-first approach to UI development. 🎨\nBuilding interfaces with speed and style. #ReactDev',
    link: 'my-project.com',
    postsCount: 154,
    followersCount: '48.9K',
    followingCount: 512,
    profilePicUrl: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=TN',
  };

  if (!profileUser) {
    return <div className="text-center mt-10">Loading profile...</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* ⚠️ NOTE: A real Instagram clone would have a full persistent Navbar/Sidebar */}
      
      <main className="max-w-4xl mx-auto">
        
        {/* --- 1. Mobile Header (Username Only) --- */}
        <header className="p-3 border-b md:hidden bg-white sticky top-0 z-10">
          <h1 className="text-xl font-semibold">{user?.user?.name}</h1>
        </header>
        
        {/* --- 2. Main Profile Header (Profile Pic, Stats, Buttons) --- */}
        <div className="pt-6 px-4 md:pt-10 md:px-6">
          <section className="flex mb-4 md:mb-10">
            {/* Profile Picture Column */}
            <div className="w-1/3 flex justify-center md:justify-start">
              <img
                className="w-20 h-20 md:w-36 md:h-36 object-cover rounded-full border border-gray-300 p-0.5"
                src={user?.user?.profilePicture}
                alt={`${user?.name}'s profile`}
              />
            </div>
  
            {/* Stats and Actions Column */}
            <div className="w-2/3 ml-4 md:ml-12">
              <div className="flex items-center mb-4 md:mb-6">
                <h2 className="text-xl md:text-3xl font-light mr-4">{user?.user?.username}</h2>
                <button className="hidden md:block bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-1.5 px-4 rounded text-sm mr-2">
                  Edit Profile
                </button>
                <button className="hidden md:block bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-1.5 px-4 rounded text-sm">
                  Settings
                </button>
              </div>
  
              {/* Stats (Desktop Only) */}
              <ul className="hidden md:flex space-x-10 mb-4 text-base">
                <li>
                  <span className="font-semibold mr-1">{user?.user?.posts?.length}</span> posts
                </li>
                <li>
                  <span className="font-semibold mr-1">{user?.user?.followers?.length}</span> followers
                </li>
                <li>
                  <span className="font-semibold mr-1">{user?.user?.following?.length}</span> following
                </li>
              </ul>
              
              {/* Name, Bio, Link (Desktop Only) */}
              <div className="hidden md:block">
                <p className="font-semibold text-base">{profileUser.fullName}</p>
                <p className="text-sm mt-1 whitespace-pre-line">{user?.user?.bio}</p>
                {profileUser.link && (
                  <a href={`http://${profileUser.link}`} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-800 font-semibold hover:underline">
                    {profileUser.link}
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* --- 3. Name, Bio, Link (Mobile Only) --- */}
        <div className="md:hidden px-4 mb-4">
          <p className="font-semibold text-sm">{user?.user?.email}</p>
          <p className="text-sm mt-1 whitespace-pre-line">{profileUser.bio}</p>
          {profileUser.link && (
            <a href={`http://${profileUser.link}`} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-800 font-semibold hover:underline">
              {profileUser.link}
            </a>
          )}
        </div>

        {/* --- 4. Mobile Stats & Buttons --- */}
        <div className="md:hidden mb-4 px-4">
            {/* Action Buttons (Mobile) */}
            <div className="flex space-x-2 mb-4">
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-1.5 rounded text-sm">
                    Edit Profile
                </button>
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-1.5 rounded text-sm">
                    Share Profile
                </button>
            </div>
            {/* Stats (Mobile) */}
            <ul className="flex justify-around border-t border-b py-3 text-center bg-white">
              <li>
                <span className="font-semibold block">{profileUser.postsCount}</span>
                <span className="text-sm text-gray-600">posts</span>
              </li>
              <li>
                <span className="font-semibold block">{profileUser.followersCount}</span>
                <span className="text-sm text-gray-600">followers</span>
              </li>
              <li>
                <span className="font-semibold block">{profileUser.followingCount}</span>
                <span className="text-sm text-gray-600">following</span>
              </li>
            </ul>
        </div>
        
        {/* --- 5. Story Highlights --- */}
        <div className="px-4 py-3 md:py-6 overflow-x-auto whitespace-nowrap scrollbar-hide border-b md:border-b-0">
          <div className="flex space-x-4 md:space-x-8">
            {
        user?.user?.posts.map((highlight) => (
              <div key={highlight.id} className="inline-block text-center flex-shrink-0">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-gray-300 flex items-center justify-center p-0.5 hover:opacity-80 transition duration-150 cursor-pointer">
                  <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-3xl">{highlight.icon}</span>
                  </div>
                </div>
                <p className="text-xs mt-1 text-gray-800 truncate w-16 md:w-20">{highlight.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- 6. Post Navigation/Tabs --- */}
        <div className="flex justify-center border-t border-gray-300 mt-4 md:mt-0">
            <IconPlaceholder active={true}>🖼️</IconPlaceholder> {/* Grid3x3 Icon */}
            <IconPlaceholder>👤</IconPlaceholder> {/* Square Icon for Tagged */}
            <IconPlaceholder>🔖</IconPlaceholder> {/* Bookmark Icon for Saved */}
        </div>

        {/* --- 7. Post Grid --- */}
        <div className="grid grid-cols-3 gap-0.5 md:gap-6 pt-0.5 md:pt-4">
          {user?.user?.posts?.map((post) => (
            <div 
              key={post.id} 
              className="aspect-square bg-gray-200 relative group cursor-pointer"
              // The pb-[100%] trick is sometimes used in raw CSS for perfect squares, 
              // but Tailwind's aspect-square is simpler.
            >
              <img
                src={post.image}
                alt={`Post ${post.id}`}
                className="w-full h-full object-cover"
              />
              {/* Overlay for hover effect */}
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <div className="text-white font-bold text-base space-x-4">
                  <span>❤️ 42</span>
                  <span>💬 15</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Profile;