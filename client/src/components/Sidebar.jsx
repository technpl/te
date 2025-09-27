import {React, useState } from "react"
import { useAppContext } from "../context/AppContext"
import { assets } from "../assets/assets"
import moment from "moment"

const Sidebar = ({isMenuOpen, setIsMenuOpen}) => {
  const { chats, setSelectedChats, theme, setTheme, user, navigate,  } = useAppContext();
  const [search, setSearch] = useState("");

  return (
    <div className={`flex flex-col h-screen min-w-72 p-5 dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30 border-r border-[#806009f]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-1 ${!isMenuOpen && 'max-md:-translate-x-full'}`}>
      {/* Logo */}
      <img
        src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
        className="w-full max-w-48"
        alt="logo"
      />

      {/* New Chat Button */}
      <button className="flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#A456f7] to-[#3D81F6] text-sm rounded-md cursor-pointer">
        <span className="mr-2 text-xl">+</span>New Chat
      </button>

      {/* Search Bar */}
      <div className="flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md">
        <img src={assets.search_icon} className="w-4 not-dark:invert" alt="" />
        <input
          type="text"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          placeholder="Search Chats"
          className="text-xs placeholder:text-gray-400 outline-none flex-1 bg-transparent"
        />
      </div>

      {/* Recent Chats */}
      {chats.length > 0 && <p className="mt-4 text-sm">Recent Chats</p>}
      <div className="flex-1 overflow-y-auto scroll mt-3 text-sm space-y-3">
        {chats
          .filter((chat) =>
            chat.messages[0]
              ? chat.messages[0]?.content
                  .toLowerCase()
                  .includes(search.toLowerCase())
              : chat.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((chat) => (
            <div onClick={() => {navigate('/'); setSelectedChats(chat); setIsMenuOpen(false)}}
              key={chat._id}
              className="group flex items-center justify-between gap-3 p-3 mt-3 border border-gray-400 dark:border-white/20 rounded-md cursor-pointer hover:bg-gray-200/20 transition"
            >
              <div>
                <p className="truncate w-full">
                  {chat.messages.length > 0
                    ? chat.messages[0].content.slice(0, 32)
                    : chat.name}
                </p>
                <p className="text-xs text-gray-500">
                  {moment(chat.updatedAt).fromNow()}
                </p>
              </div>

              {/* Bin Icon (visible on hover) */}
              <img
                src={assets.bin_icon}
                className="hidden w-4 opacity-0 group-hover:block transition-opacity duration-300 cursor-pointer not-dark:invert"
                alt="delete"
              />
            </div>
          ))}
      </div>
      <div onClick={()=> {navigate('/community'); setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'>
<img src={assets.gallery_icon} className='w-4.5 not-dark:invert' alt="" />
<div className='flex flex-col text-sm'>
<p>Community Images</p>
</div>
  

    </div>
        <div onClick={()=> {navigate('/credit'); setIsMenuOpen(false)}} className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'>
<img src={assets.diamond_icon} className='w-4.5 dark:invert' alt="" />
<div className='flex flex-col text-sm'>
<p>Credits: {user?.credits}</p>
<p className="text-xs text-gray-400">Buy me a coffee</p>
</div>

{/* darkmode */}
    </div>

 <div className='flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md  transition-all'>

<div className='flex items-center gap-2 text-sm'>
  <img src={assets.theme_icon} className='w-4 not-dark:invert'alt="" />
<p>Dark Mode</p>
</div>
<label className="relative inline-flex cursor-pointer">
  <input onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} type="checkbox" className="sr-only peer" defaultChecked={theme === 'dark'} />
  <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:ng-purple0600 transition-all"></div>
  <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-tranform peer-checked:translate-x-4"></span>
</label>
    </div> 

    {/* user account */}

  <div className='flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer transition-all'>
<img src={assets.user_icon} className='w-4 rounded-full' alt="" />
<p className="flex-1 text-sm dark:text-primary truncate ">{user ? user.name : 'Login please'}</p>
{user && <img src={assets.logout_icon} className='w-4 not-dark:invert' alt="" />}
</div>
<img onClick={() => setIsMenuOpen(false) } src={assets.close_icon} className="absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert" alt="" />

    </div>
  )
}

export default Sidebar;
