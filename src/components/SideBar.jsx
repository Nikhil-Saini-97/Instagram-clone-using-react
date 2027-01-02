
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHouse,
  faMessage,
  faVideo,
  faMagnifyingGlass,
  faUser,
  faHeart,
  faBars
} from '@fortawesome/free-solid-svg-icons';
import MessageBtn from './MessageBtn';

function SideBar() {

  const menuItems = [
    { icon: faHouse, name: 'Home' },
    { icon: faVideo, name: 'Reels' },
    { icon: faMessage, name: 'Messages' },
    { icon: faMagnifyingGlass, name: 'Search' },
    { icon: faHeart, name: 'Notifications' },
    { icon: faUser, name: 'Profile' },
    { icon: faBars, name: 'More' }
  ];

  return (
    <>
    <div className="
      group flex flex-col h-screen justify-around
      p-3 w-20 hover:w-64
      bg-transparent
      transition-[width] duration-500 ease-in-out
      overflow-hidden
      ">

      {menuItems.map((item, index) => (
        <button
        key={index}
        className="
        flex items-center gap-4
        text-white text-xl p-3
        w-full min-w-0
        rounded-xl cursor-pointer
        hover:bg-gray-900
        "
        >

          {/* Fixed width icon container */}
          <span className="flex items-center justify-center w-8 shrink-0">
            <FontAwesomeIcon icon={item.icon} />
          </span>

          {/* Animated text */}
          <span className="
            opacity-0 invisible
            group-hover:opacity-100
            group-hover:visible
            transition-[opacity,visibility]
            duration-500 ease-in-out
            whitespace-nowrap
            ">
            {item.name}
          </span>

        </button>
      ))}
    </div>
    <MessageBtn />
    </>
  )
}

export default SideBar
