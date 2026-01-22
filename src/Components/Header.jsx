import React, { useState, useEffect } from 'react';
import { MdDarkMode } from "react-icons/md";
import { IoIosNotifications } from "react-icons/io";

const Header = ({ user }) => {
  const [darkMode, setDarkMode] = useState(false);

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
        <MdDarkMode
          size={24}
          className={`cursor-pointer ${darkMode ? 'text-yellow-400' : 'text-gray-600'}`}
          onClick={() => setDarkMode(!darkMode)}
        />

        <IoIosNotifications size={24} className='text-gray-600'/>

        {user?.avatar ? (
          <img
            src={user.avatar}
            alt="profile"
            className="h-[24px] w-[24px] rounded-full object-cover"
          />
        ) : (
          <div className="h-[24px] w-[24px] rounded-full bg-gray-600"></div>
        )}
      </div>
    </div>
  );
};

export default Header;
