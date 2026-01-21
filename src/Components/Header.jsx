import React, { useState, useEffect } from 'react';
import { MdDarkMode } from "react-icons/md";
import { IoIosNotifications } from "react-icons/io";

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode class to <body>
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className='flex justify-end mr-3'>
      <div className='flex gap-8 items-center'>
        {/* 🔽 Toggle Dark Mode */}
        <MdDarkMode
          size={24}
          className={`cursor-pointer ${darkMode ? 'text-yellow-400' : 'text-gray-600'}`}
          onClick={() => setDarkMode(!darkMode)}
        />

        <IoIosNotifications size={24} className='text-gray-600'/>

        <div className='h-[24px] w-[24px] rounded-full bg-gray-600 '></div>
      </div>
    </div>
  );
};

export default Header;
