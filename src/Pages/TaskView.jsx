import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import SideBar from '../Components/SideBar';
import Header from '../Components/Header';
import { IoBook } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";

const TaskView = ({ tasks }) => {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(new Date());

    const dateKey = `${selectedDate.getFullYear()}-${selectedDate.getMonth()+1}-${selectedDate.getDate()}`;
    const todayTasks = tasks[dateKey] || [];

    return (
        <div className='flex flex-col lg:flex-row min-h-screen overflow-x-hidden'>
            <div>
                <SideBar
                    tasks={tasks}
                    selectedDate={selectedDate}
                    setSelectedDate={setSelectedDate}
                />
            </div>

            <div className='flex-1 flex flex-col'>
                <div className='hidden lg:flex justify-end px-6 pt-6'>
                    <Header />
                </div>

                <h1 className='text-[#212529] font-[700] font-poppins text-[30px] ml-3 mt-10 flex items-center justify-between pr-5'>
                    Today
                    {/* 🔽 + button to go to NewTask */}
                    
                </h1>

                {todayTasks.length ? todayTasks.map((task, index) => (
                    <div
                        key={index}
                        className='w-[95%] h-[54px] ml-2 rounded-md flex mt-5'
                        style={{ background: task.color }}
                    >
                        <div className='flex items-center ml-3'>
                            <input type="checkbox" className='w-[24px] h-[24px] mr-2' />
                            <IoBook size={24} />
                            <p className='ml-4 text-[16px]'>{task.name}</p>
                        </div>
                    </div>
                )) : (
                    <p className='ml-3 mt-5 text-gray-500'>No tasks for today.</p>
                )}
                 <div
                                            className='w-[56px] h-[56px] mt-auto ml-auto rounded-full bg-[#F8F9FA] shadow-md 
                                            flex justify-center  items-center cursor-pointer mr-10 '
                                            
                                        >
                                            <FaPlus
                        size={24}
                        className='cursor-pointer text-black'
                        onClick={() => navigate("/NewTask")}
                    />
                                        </div>
            </div>
        </div>
    );
};

export default TaskView;
