
import React from 'react';
// Import Feather Icons for a clean, Instagram-like look
import { FiHome, FiSearch, FiCompass, FiVideo, FiSend, FiHeart, FiPlusSquare, FiUser, FiMoreHorizontal } from 'react-icons/fi';

// Dummy list of navigation items
const navItems = [
  { icon: FiHome, label: "Home", href: "#home" },
  { icon: FiSearch, label: "Search", href: "#search" },
    { icon: FiSend, label: "Messages", href: "#messages" },

  //  { icon: FiCompass, label: "Explore", href: "#explore" }, // Instagram combines Search and Explore
  { icon: FiPlusSquare, label: "Create", href: "#create" }, // Moved up for mobile/center button
  { icon: FiHeart, label: "Notifications", href: "#notifications" },
  { icon: FiUser, label: "Profile", href: "#profile", isProfile: true },
];

// --- Helper Components ---

// A separate Mobile Nav component for clarity
const MobileBottomNav = ({ items }) => (
  <div
    // Fixed at the bottom, full width, white background, shadow/border on top
    className="
            fixed bottom-0 left-0 w-full h-14 
            bg-white border-t border-gray-200 shadow-md 
            flex justify-around items-center z-50
            md:hidden 
        "
  >
    {items.map((item) => (
      <a
        key={item.label}
        href={item.href}
        className="p-2 text-gray-800 hover:text-gray-500 transition-colors"
      >
        {/* Profile icon is often a circle placeholder for the user's avatar */}
        {item.isProfile ? (
          <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">
            <FiUser className="text-sm" />
          </div>
        ) : (
          <item.icon className="text-2xl" />
        )}
      </a>
    ))}
  </div>
);


// --- Main Sidebar Component ---

function Sidebar() {
  // We'll use a placeholder for the custom Instagram logo font/class
  const InstagramLogo = (
    <h1 className="text-2xl font-billabong hidden xl:block tracking-wide font-semibold text-gray-800">Instagram</h1>
  );

  const LogoIcon = (
    <div className="p-2">
      {/* Placeholder for a cleaner icon on the collapsed sidebar */}
      <FiSend className="text-2xl -rotate-45" />
    </div>
  );

  return (
    <>
      {/* 1. Desktop/Tablet Sidebar (Hidden on Mobile) */}
      <div
        className="
          fixed left-0 top-0 h-screen 
          bg-white border-r border-gray-200 p-3 z-40
          hidden md:flex flex-col justify-between 
          w-20 xl:w-60
        "
      >
        <div className="flex flex-col space-y-7">

          {/* Logo/Header Section */}
          <div className="pt-4 pb-6 px-2">
            <div className="hidden xl:block">{InstagramLogo}</div>
            <div className="block xl:hidden">{LogoIcon}</div>
          </div>

          {/* Navigation Links */}
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="
                flex items-center rounded-lg p-3 cursor-pointer group
                hover:bg-gray-100 transition-all duration-150
              "
            >
              {/* Icon */}
              <item.icon className="text-2xl" />

              {/* Label - Hidden on collapsed, visible on wide */}
              <span
                className={`
                  ml-4 text-base font-medium 
                  hidden xl:block
                  ${item.label === 'Notifications' ? 'font-bold' : ''} 
                `}
              >
                {item.label}
              </span>
            </a>
          ))}
        </div>

        {/* More Button at the Bottom */}
        <div className="pb-8">
         
        </div>
      </div>

      {/* 2. Mobile Bottom Navigation (Hidden on Tablet/Desktop) */}
      <MobileBottomNav items={navItems} />
    </>
  );
}

export default Sidebar;