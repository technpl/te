import {React, useState, useEffect, useRef} from 'react'
import { useAppContext } from "../context/AppContext"; 
import { assets } from "../assets/assets";
import Message from './Message';


const ChatBox = () => {
const containerRef = useRef(null);

  const {selectedChats, theme} = useAppContext();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  // const [input, setInput] = useState("");
  
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('text');
  const [isPublished, setIsPublished] = useState('false');

  const onSubmit = async (e) => {
    e.preventDefault();
  }

  useEffect(() => {
if(selectedChats) {
  setMessages(selectedChats.messages);
}
  
  }, [selectedChats])
  
useEffect(() => {
  if (containerRef.current) {
    containerRef.current.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }
  }, [messages])

  return (
    <div className='flex-1 flex flex-col justign-between m-5 mg:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40'>
      
      <div ref={containerRef} className='flex-1 mb-5 overflow-y-scroll'>
{messages.length === 0 && (
  <div className='flex flex-col items-center justify-center gap-2 h-full'>
    <img src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} className='w-full max-w-56 sm:max-w-68' alt="" />
    <p className='mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white'>No messages yet. Start the conversation!</p>
  </div>
)}

{messages.map((message, index) => <Message key={index} message={message} />)}

{
  loading && <div className='loader flex items-center gap-1.5'>
    <div className='w-1 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
    <div className='w-1 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
    <div className='w-1 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
    </div>
}
      </div>

{mode === 'image' && (
 <label className='inline-flex items-center gap-2 mb-3 text-sm mx-auto'>
  <p className='text-xs'> Publish to Generated image</p>
  <input type="checkbox" className='cursor-pointer' checked={isPublished} onClick={(e) => setIsPublished(e.target.checked)}/>
 </label> 
)}

        <form onSubmit={onSubmit} className='bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2x1 p-3 p1-4 mx-auto flex gap-4 items-center'>
<select onChange={(e) =>setMode(e.target.value) } value={mode} className='text-sm pl-3 pr-2 outline-none'>
  <option className='dark:bg-purple-900' value="text">Text</option>
  <option value="image" className='dark:bg-purple-900'>Image</option>
</select>
<input type="text" className='flex-1 w-full text-sm outline-none' required name="" id="" placeholder='Enter your message here....'/>
<button>
  <img src={loading ? assets.stop_icon : assets.send_icon} className='cursor-pointer w-8' alt="" />
</button>
        </form>
        </div>
  )
}

export default ChatBox

