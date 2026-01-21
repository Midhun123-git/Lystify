import React, { useState } from 'react';
import { SlArrowRight } from "react-icons/sl";

const RepeatSelecter = ({ tags, setTags, selectedTags, setSelectedTags }) => {
  const [ison, setIson] = useState(false);
  const [Cycle, setCycle] = useState('Daily');
  const [Days, setDays] = useState([]);
  const [ShowInput, setShowInput] = useState(false);
  const [NewTag, setNewTg] = useState('');

  const toggleDay = (day) => {
    setDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  }

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  }

  const addTag = () => {
    if (!NewTag.trim()) return;
    setTags(prev => [...prev, NewTag.trim()]);
    setNewTg('');
    setShowInput(false);
  }

  return (
    <div className='w-full lg:w-[1059px] min-h-[351px] flex flex-col lg:flex-row bg-[#F8F9FACC] shadow-md'> 
      {/* Left side */}
      <div className='flex flex-col'>
        <div className='w-full lg:w-[401px] min-h-[277px] lg:m-5 p-4'>
          {/* Repeat toggle */}
          <p className='text-black font-[700] text-[18px]'>Repeat</p> 
          <div className='flex flex-row border-b pb-2 justify-between mt-3'>
            <p className='font-[400] text-[16px] text-[#1E1C1CCC]'>Set Cycle To Your Task</p>
            <div
              onClick={() => setIson(!ison)}
              className={`w-7 h-4 flex items-center rounded-full px-0.5 cursor-pointer transition ${ison ? 'bg-black' : 'bg-gray-300'}`}
            > 
              <div className={`w-3 h-3 bg-white rounded-full shadow tranform transition ${ison ? 'translate-x-3' : 'translate-x-0'}`}/>
            </div>
          </div>

          {/* Daily, Weekly, Monthly */}
          <div className={`flex flex-row mt-3 ${!ison && 'opacity-50 pointer-events-none'}`}>
            <div className='w-full lg:w-[401px] bg-[#EDEAEA] rounded-full flex justify-between'>
              {['Daily','Weekly','Monthly'].map(item => (
                <button
                  onClick={() => setCycle(item)}
                  key={item}
                  className={`px-6 py-2 text-sm rounded-full hover:bg-white transition
                    ${Cycle === item ? 'bg-white shadow' : 'hover:bg-white'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Days */}
          <div className={`flex gap-2 mt-4 flex-wrap justify-start lg:justify-between border-t pt-4
            ${(!ison || Cycle !== 'Weekly') && 'opacity-50 pointer-events-none'}`}>
            {['Mon','Tue','Thu','Fri','Sat','Sun'].map(day => (
              <div 
                key={day}
                onClick={() => toggleDay(day)}
                className={`w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-sm cursor-pointer
                  ${Days.includes(day) ? 'bg-[#EDEAEA] text-black' : 'border-gray-300 hover:bg-[#EDEAEA]'}`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Every Week */}
          <div className='flex justify-between items-center mt-6 border-t pt-4'>
            <p className='text-sm text-gray-500'>Repeat</p>
            <p className="text-sm font-medium text-gray-500 cursor-pointer flex items-center gap-1 hover:text-gray-700">
              Every Week
              <SlArrowRight className="text-xs" />
            </p>
          </div>
        </div>
      </div>

      {/* Right side: tags */}
      <div className={`mt-8 mt-17 lg:ml-[40px] w-full lg:w-[454px] ${!ison && 'opacity-50 pointer-events-none'}`}>
        <p className='text-[#1E1C1CCC] font-[400] text-[16px] border-b pb-3 ml-3'>
          Set a Tag For Your Task
        </p>

        <div className='flex gap-3 flex-wrap mt-7'>
          {tags.map(tag => (
            <span 
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-4 py-2 border rounded-full text-sm cursor-pointer
                ${selectedTags.includes(tag) ? 'bg-black text-white border-black' : 'border-[#EDEAEA]'}`}
            >
              {tag}
            </span>
          ))}

          {!ShowInput ? (
            <span onClick={() => setShowInput(true)} className='px-4 py-2 border rounded-full cursor-pointer'>
              ADD More +
            </span>
          ) : (
            <input
              autoFocus
              value={NewTag}
              onChange={(e) => setNewTg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTag()}
              onBlur={addTag}
              className='px-4 py-2 border rounded-full outline-none'
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default RepeatSelecter;
