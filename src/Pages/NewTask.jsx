// import React, { useState} from 'react';
// import { useNavigate } from "react-router-dom";
// import SideBar from '../Components/SideBar';
// import RepeatSelecter from '../Components/RepeatSelecter';
// import Header from '../Components/Header';
// import { FaPlus, FaSmile } from "react-icons/fa";
// import { TiTick } from "react-icons/ti";


// const NewTask = ({ tasks, setTasks }) => {
//     const navigate = useNavigate();
//     const [selectedDate, setSelectedDate] = useState(new Date());
//     const [taskName, setTaskName] = useState('');
//     const [taskDesc, setTaskDesc] = useState('');
//     const [selectedColor, setSelectedColor] = useState('');
//     const [tags, setTags] = useState(['Daily Routine', 'Study Routine']);
//     const [selectedTags, setSelectedTags] = useState([]);
  
//     // 🔹 Handle OAuth token + fetch user


//     const colors = [
//         '#ADF7B699','#A817C099','#FFC09F99','#B0FFFA99',
//         '#FCFF52F0','#4EFF31','#5BFFD8FC','#0038FF99',
//         '#622BFF99','#D21DFFD9','#B9235099',
//         '#FF0000','#E9E3E899'
//     ];

//     const handleCreateTask = () => {
//         if (!taskName) {
//             alert('Please enter a task name!');
//             return;
//         }

//         const dateKey = `${selectedDate.getFullYear()}-${selectedDate.getMonth()+1}-${selectedDate.getDate()}`;
//         const newTask = {
//             name: taskName,
//             description: taskDesc,
//             color: selectedColor || "#E9E3E899",
//             tags: selectedTags.length ? selectedTags : ['Uncategorized']
//         };

//         setTasks(prev => ({
//             ...prev,
//             [dateKey]: prev[dateKey] ? [...prev[dateKey], newTask] : [newTask]
//         }));

//         navigate("/TaskView");
//     };
// // 🔹 wait until user is loaded

//     return (
//         <div className='flex flex-col lg:flex-row min-h-screen overflow-x-hidden'>
//             <div>
//                 <SideBar tasks={tasks} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
//             </div>
            
//             <div className='flex-1 flex flex-col'>
//                 <div className='hidden lg:flex justify-end px-6 pt-6'>
//                     <Header />
//                 </div>

//                 <div className='flex-1 p-6 mt-6'>
//                     <h1 className='text-[#212529] font-[700] font-poppins text-[30px] flex items-center gap-3'>
//                         New Task
//                         <span className="relative inline-block">
//                             <FaSmile size={26} />
//                             <FaPlus size={12} className="absolute -top-2 -right-2 bg-white rounded-full" />
//                         </span>
//                     </h1>

//                     <div className='mt-6'>
//                         <input
//                             type="text"
//                             placeholder='Name Your New Task'
//                             className='w-full border-b border-black-300 focus:outline-none text-lg py-2'
//                             value={taskName}
//                             onChange={(e) => setTaskName(e.target.value)}
//                         />
//                     </div>

//                     <div className='mt-6'>
//                         <input
//                             type="text"
//                             placeholder='Describe Your New Task'
//                             className='w-full border-b border-black-300 focus:outline-none text-lg py-2'
//                             value={taskDesc}
//                             onChange={(e) => setTaskDesc(e.target.value)}
//                         />
//                     </div>

//                     <div className='mt-6'>
//                         <p className='text-[#1E1C1CCC] font-[700] text-[18px]'>Card Colour</p>
//                         <div className='flex flex-wrap justify-between'>
//                             {colors.map((colour, index) => (
//                                 <div
//                                     key={index}
//                                     className={`w-[51px] h-[51px] mt-6 rounded-full cursor-pointer border-2 ${selectedColor === colour ? 'border-black' : 'border-gray-300'}`}
//                                     style={{ background: colour }}
//                                     onClick={() => setSelectedColor(colour)}
//                                 />
//                             ))}
//                         </div>
//                     </div>

//                     <div className='mt-10'>
//                         <RepeatSelecter
//                             tags={tags}
//                             setTags={setTags}
//                             selectedTags={selectedTags}
//                             setSelectedTags={setSelectedTags}
//                         />
//                     </div>

//                     <div className='flex justify-end'>
//                         <div
//                             className='w-[56px] h-[56px] mt-10 rounded-full bg-[#F8F9FA] shadow-md flex justify-center items-center cursor-pointer mr-10'
//                             onClick={handleCreateTask}
//                         >
//                             <TiTick size={30} />
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default NewTask;




import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import SideBar from '../Components/SideBar';
import RepeatSelecter from '../Components/RepeatSelecter';
import Header from '../Components/Header';
import { FaPlus, FaSmile } from "react-icons/fa";
import { TiTick } from "react-icons/ti";
import jwt_decode from "jwt-decode";

const NewTask = ({ tasks, setTasks }) => {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [taskName, setTaskName] = useState('');
    const [taskDesc, setTaskDesc] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [tags, setTags] = useState(['Daily Routine', 'Study Routine']);
    const [selectedTags, setSelectedTags] = useState([]);
    const [user, setUser] = useState(null);

    // 🔹 Grab token from localStorage or URL
    useEffect(() => {
        const tokenFromStorage = localStorage.getItem("token");

        // Get token from URL if redirected from OAuth
        const urlParams = new URLSearchParams(window.location.search);
        const tokenFromUrl = urlParams.get("token");

        const token = tokenFromUrl || tokenFromStorage;

        if (token) {
            try {
                const decoded = jwt_decode(token);
                setUser(decoded);
                localStorage.setItem("token", token); // save token
                if (tokenFromUrl) window.history.replaceState({}, document.title, "/newtask"); // clean URL
            } catch (err) {
                console.error("Invalid token", err);
            }
        }
    }, []);

    const colors = [
        '#ADF7B699','#A817C099','#FFC09F99','#B0FFFA99',
        '#FCFF52F0','#4EFF31','#5BFFD8FC','#0038FF99',
        '#622BFF99','#D21DFFD9','#B9235099',
        '#FF0000','#E9E3E899'
    ];

    const handleCreateTask = () => {
        if (!taskName) {
            alert('Please enter a task name!');
            return;
        }

        const dateKey = `${selectedDate.getFullYear()}-${selectedDate.getMonth()+1}-${selectedDate.getDate()}`;
        const newTask = {
            name: taskName,
            description: taskDesc,
            color: selectedColor || "#E9E3E899",
            tags: selectedTags.length ? selectedTags : ['Uncategorized']
        };

        setTasks(prev => ({
            ...prev,
            [dateKey]: prev[dateKey] ? [...prev[dateKey], newTask] : [newTask]
        }));

        navigate("/TaskView");
    };

    return (
        <div className='flex flex-col lg:flex-row min-h-screen overflow-x-hidden'>
            <div>
                <SideBar tasks={tasks} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            </div>
            
            <div className='flex-1 flex flex-col'>
                <div className='hidden lg:flex justify-end px-6 pt-6'>
                    <Header user={user} />
                </div>

                <div className='flex-1 p-6 mt-6'>
                    <h1 className='text-[#212529] font-[700] font-poppins text-[30px] flex items-center gap-3'>
                        New Task
                        <span className="relative inline-block">
                            <FaSmile size={26} />
                            <FaPlus size={12} className="absolute -top-2 -right-2 bg-white rounded-full" />
                        </span>
                    </h1>

                    <div className='mt-6'>
                        <input
                            type="text"
                            placeholder='Name Your New Task'
                            className='w-full border-b border-black-300 focus:outline-none text-lg py-2'
                            value={taskName}
                            onChange={(e) => setTaskName(e.target.value)}
                        />
                    </div>

                    <div className='mt-6'>
                        <input
                            type="text"
                            placeholder='Describe Your New Task'
                            className='w-full border-b border-black-300 focus:outline-none text-lg py-2'
                            value={taskDesc}
                            onChange={(e) => setTaskDesc(e.target.value)}
                        />
                    </div>

                    <div className='mt-6'>
                        <p className='text-[#1E1C1CCC] font-[700] text-[18px]'>Card Colour</p>
                        <div className='flex flex-wrap justify-between'>
                            {colors.map((colour, index) => (
                                <div
                                    key={index}
                                    className={`w-[51px] h-[51px] mt-6 rounded-full cursor-pointer border-2 ${selectedColor === colour ? 'border-black' : 'border-gray-300'}`}
                                    style={{ background: colour }}
                                    onClick={() => setSelectedColor(colour)}
                                />
                            ))}
                        </div>
                    </div>

                    <div className='mt-10'>
                        <RepeatSelecter
                            tags={tags}
                            setTags={setTags}
                            selectedTags={selectedTags}
                            setSelectedTags={setSelectedTags}
                        />
                    </div>

                    <div className='flex justify-end'>
                        <div
                            className='w-[56px] h-[56px] mt-10 rounded-full bg-[#F8F9FA] shadow-md flex justify-center items-center cursor-pointer mr-10'
                            onClick={handleCreateTask}
                        >
                            <TiTick size={30} />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default NewTask;
