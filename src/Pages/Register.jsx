import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { MdFacebook } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import {Link}  from "react-router-dom"
const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
  if (!name || !email || !password) {
    alert("All fields are required");
    return;
  }

  try {
    // Make registration request
    // const res = await axios.post(
    //   "http://localhost:5000/api/auth/register",
    //   {
    //     name,
    //     email,
    //     password,
    //   },
    //   {
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //   }
    // );
const res = await axios.post(
  "https://lystify-backend.vercel.app/api/auth/register",
  {
    name,
    email,
    password,
  },
  {
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true,
  }
);

    // Check if backend returned success (201)
    if (res.status === 201 || res.status === 200) {
      alert("Registered successfully");
      navigate("/login"); // ✅ go to login page
    } else {
      alert("Registration failed, please try again");
    }
  } catch (error) {
    console.log("REGISTER ERROR 👉", error);

    // Better error handling
    alert(
      error.response?.data?.message || error.message || "Registration failed"
    );
  }
};



  return (
    <div className="relative w-full min-h-screen overflow-x-hidden">
      {/*Header Starts*/}
      <header className='flex flex-row justify-between mt-5 items-center sm:w-full w-full border-b border-gray-300 pb-1'>
        <div className='flex flex-row gap-3 items-center'>
          <div className='ml-2 sm:ml-10'>
           <svg width="59" height="60" viewBox="0 0 59 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M58.1923 30.0445C58.1923 45.6847 35.1464 59.3982 19.5062 59.3982C3.8661 59.3982 0.322408 46.7193 0.322408 31.0792C0.322408 15.439 -3.12361 0 12.5165 0C28.1567 0 58.1923 14.4044 58.1923 30.0445Z" fill="#1877F2"/>
              <path d="M36.8831 27.6991H16.8831V36.6991C16.8831 37.4947 17.1992 38.2578 17.7618 38.8204C18.3244 39.383 19.0875 39.6991 19.8831 39.6991H33.8831C34.6788 39.6991 35.4418 39.383 36.0044 38.8204C36.567 38.2578 36.8831 37.4947 36.8831 36.6991V27.6991ZM21.8831 25.6991C21.6179 25.6991 21.3635 25.5937 21.176 25.4062C20.9885 25.2187 20.8831 24.9643 20.8831 24.6991V20.6991C20.8831 20.4339 20.9885 20.1795 21.176 19.992C21.3635 19.8044 21.6179 19.6991 21.8831 19.6991C22.1483 19.6991 22.4027 19.8044 22.5902 19.992C22.7778 20.1795 22.8831 20.4339 22.8831 20.6991V24.6991C22.8831 24.9643 22.7778 25.2187 22.5902 25.4062C22.4027 25.5937 22.1483 25.6991 21.8831 25.6991ZM31.8831 25.6991C31.6179 25.6991 31.3635 25.5937 31.176 25.4062C30.9885 25.2187 30.8831 24.9643 30.8831 24.6991V20.6991C30.8831 20.4339 30.9885 20.1795 31.176 19.992C31.3635 19.8044 31.6179 19.6991 31.8831 19.6991C32.1483 19.6991 32.4027 19.8044 32.5902 19.992C32.7778 20.1795 32.8831 20.4339 32.8831 20.6991V24.6991C32.8831 24.9643 32.7778 25.2187 32.5902 25.4062C32.4027 25.5937 32.1483 25.6991 31.8831 25.6991Z" fill="white"/>
              <path d="M33.8831 21.5152H32.8831V24.5152C32.8831 24.7804 32.7778 25.0348 32.5902 25.2223C32.4027 25.4099 32.1483 25.5152 31.8831 25.5152C31.6179 25.5152 31.3635 25.4099 31.176 25.2223C30.9885 25.0348 30.8831 24.7804 30.8831 24.5152V21.5152H22.8831V24.5152C22.8831 24.7804 22.7778 25.0348 22.5902 25.2223C22.4027 25.4099 22.1483 25.5152 21.8831 25.5152C21.6179 25.5152 21.3635 25.4099 21.176 25.2223C20.9885 25.0348 20.8831 24.7804 20.8831 24.5152V21.5152H19.8831C19.0875 21.5152 18.3244 21.8313 17.7618 22.3939C17.1992 22.9565 16.8831 23.7196 16.8831 24.5152V27.5152H36.8831V24.5152C36.8831 23.7196 36.567 22.9565 36.0044 22.3939C35.4418 21.8313 34.6788 21.5152 33.8831 21.5152Z" fill="white"/>
            </svg>
          </div>
          <p className='font-[700] text-[#000000] text-[34px]'>Listify</p>
        </div>
        <div className='flex flex-row lg:gap-24 gap-3 mr-1 sm:mr-8'>
          <p className='text-[#000000] font-[400] text-[14px] cursor-pointer'>About Us</p>
          <p className='text-[#000000] font-[400] text-[14px] cursor-pointer'>Contact</p>
        </div>
      </header>
      {/*Header Ends */}

      <main className='flex justify-center relative z-10 px-4'>
        <div className='w-full lg:w-[822px] min-h-[783px] bg-[#F8F9FACC] mt-6 rounded-[55px] flex flex-col shadow-md sm:px-4'>
          <div className='flex flex-col'>
            <div className='mt-20 flex flex-col items-center'>
              <p className='text-[#1877F2] font-[700] text-[24px]'>Register</p>
              <div className='flex gap-7 w-[198px] h-[51px] mt-8'>
                <MdFacebook size={51} className='cursor-pointer' />
                <FcGoogle size={51} className='cursor-pointer' />
                <FaApple size={51} className='cursor-pointer' />
              </div>
            </div>

            {/* Inputs */}
            <div className='mt-10 flex flex-col items-center'>
              <input
                type="text"
                placeholder='Name'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='border-b w-full sm:w-[422px] pb-2 mb-16 outline-none'
              />

              <input
                type="email"
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='border-b w-full sm:w-[422px] pb-2 mb-16 outline-none'
              />

              <div className="relative w-full sm:w-[422px] mb-16">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="border-b w-full pb-2 outline-none pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="absolute right-2 top-1 cursor-pointer text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                </span>
              </div>
            </div>

            <div className='flex justify-center'>
              <button
                onClick={handleRegister}
                className='w-[231px] h-[64px] shadow-md rounded-[12px] flex items-center justify-center font-[500]'
              >
                Register
              </button>
            </div>
            <div className='flex items-center justify-center gap-3'>
                        <p className='text-center mt-5 text-[blue]'>
              If You Already Registered   
            </p>
            <Link to="/login">
            <button
                className='w-[231px] h-[64px] shadow-md mt-5 rounded-[12px] flex items-center justify-center font-[500]'
              >
                Login
              </button>
              </Link>
            </div>
            
          </div>
        </div>
      </main>
       <svg width="1440" height="873" className='absolute top-0 hidden lg:block' viewBox="0 0 1440 873" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1527.81 801.661C1495.15 506.797 1041.9 299.878 694.833 287.798C294.879 273.914 132.58 522.171 -168.098 430.699C-442.488 347.311 -447.502 97.8032 -649.808 49.2926C-835.733 4.71844 -1139.39 141.583 -1662.47 863.747" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1640.65 897.8C-1124.01 186.126 -819.918 43.4591 -631.029 81.4859C-491.042 109.841 -442.216 233.113 -336.211 332.565C-283.37 383.681 -217.276 422.408 -143.865 445.271C96.5923 520.327 248.109 385.384 510.949 336.518C577.952 323.883 646.468 318.342 715.086 320.008C1063.78 327.454 1513.01 509.384 1553.29 793.913" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1618.78 931.755C-1108.57 230.621 -804.215 82.195 -612.76 113.707C-472.026 136.881 -419.711 254.541 -313.261 349.205C-259.022 398.632 -192.988 436.464 -120.196 459.816C116.704 535.774 267.524 414.873 531.14 368.877C598.138 357.063 666.399 351.49 734.829 352.245C1085.16 356.02 1530.36 511.947 1578.26 786.142" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1596.95 965.606C-1093.31 275.159 -788.518 121.032 -594.264 145.887C-452.675 163.988 -397.093 275.924 -290.03 365.857C-234.513 413.563 -168.592 450.517 -96.4717 474.364C137.097 551.233 286.713 444.301 551.386 401.239C618.415 390.114 686.501 384.458 754.803 384.341C1106.75 383.886 1547.89 514.366 1603.41 778.226" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1575.14 999.71C-1077.92 319.651 -772.936 159.914 -575.714 178.121C-433.442 191.19 -374.31 297.416 -266.684 382.463C-209.847 428.473 -143.919 464.593 -72.3516 488.931C157.886 566.711 306.465 473.805 572.311 433.631C639.23 423.33 706.992 417.653 774.995 416.65C1128.61 411.968 1565.69 517.051 1628.88 770.579" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1553.55 1033.7C-1062.6 364.142 -756.961 193.903 -557.16 210.304C-414.536 221.871 -351.509 318.554 -243.452 399.115C-185.322 443.351 -119.388 478.633 -48.4007 503.489C178.506 582.181 325.935 503.296 592.555 466.044C659.421 456.434 726.955 450.686 794.739 448.837C1150.03 439.725 1583.04 519.564 1653.85 762.808" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1531.45 1067.72C-1047.22 408.684 -741.788 238.032 -538.652 242.232C-395.211 245.837 -328.609 340 -220.166 415.82C-160.809 458.263 -94.8627 492.726 -24.4514 518.098C199.124 597.701 345.576 532.795 613.027 498.466C679.841 489.609 747.156 483.824 814.705 481.135C1171.66 467.796 1600.63 522.036 1679.05 755.097" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1509.64 1101.72C-1032 453.169 -726.258 276.81 -520.113 274.719C-376.093 273.085 -305.577 360.997 -196.876 432.425C-136.341 473.035 -70.3516 506.665 -0.494291 532.505C219.691 613.067 365.16 562.241 633.506 530.686C695.942 523.408 762.548 516.726 834.682 513.181C1193.37 495.466 1618.2 524.66 1704.24 747.285" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1487.82 1135.72C-1016.51 497.717 -710.754 316.144 -501.612 306.798C-356.977 300.383 -282.489 382.046 -173.47 448.983C-111.753 487.741 -45.6858 520.603 23.6284 547.021C240.482 628.494 384.863 591.591 654.148 563.066C716.839 556.407 783.271 549.818 854.879 545.388C1214.78 523.325 1635.78 527.233 1729.44 739.474" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1465.94 1169.68C-1001.13 542.21 -695.244 355.378 -483.065 339.133C-337.873 327.984 -259.122 403.21 -150.353 465.681C-87.5367 502.56 -21.401 534.671 47.3494 561.67C260.929 644.057 404.273 621.18 674.457 595.329C737.121 589.277 803.609 582.69 874.687 577.426C1236.67 550.8 1653.37 529.504 1754.65 731.46" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1444.13 1203.68C-985.8 586.7 -679.739 394.712 -464.682 371.308C-318.937 355.477 -236.143 424.154 -127.181 482.38C-63.2736 517.308 2.97858 548.65 71.1866 576.224C281.378 659.519 423.688 650.619 694.804 627.949C757.719 622.616 824.04 615.971 894.53 609.921C1258.2 578.714 1670.77 532.322 1779.77 723.949" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1422.31 1237.68C-970.42 631.243 -664.122 434.051 -446.016 403.497C-299.663 383.035 -212.766 445.065 -103.837 499.038C-41.2181 530.041 22.9174 561.366 95.2501 590.788C302.113 674.944 443.384 680.12 715.39 660.326C778.444 655.658 844.654 648.957 914.726 642.129C1280.08 606.341 1688.58 534.855 1805.14 716.195" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1400.49 1271.69C-955.044 675.937 -648.903 473.474 -427.52 435.728C-280.556 410.586 -189.382 465.875 -80.5467 515.692C-16.3236 545.098 48.0185 575.623 119.203 605.346C322.728 690.565 462.915 709.563 735.865 692.698C799.057 688.745 865.213 681.991 934.586 674.321C1301.57 633.848 1706.05 537.373 1830.22 708.429" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1378.79 1305.68C-939.713 720.275 -633.067 512.975 -409.027 467.959C-261.46 438.288 -165.999 486.635 -57.2622 532.397C8.62618 560.107 73.1161 589.879 142.924 619.945C343.181 705.926 482.212 739.097 756.332 725.171C819.723 721.835 885.711 715.022 954.55 706.619C1323.23 661.364 1723.62 539.896 1855.42 700.668" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1356.8 1339.64C-924.328 764.768 -617.628 552.559 -390.471 500.142C-242.242 465.895 -142.549 507.246 -34.0262 548.999C33.5299 574.962 98.2763 604.088 167.106 634.463C363.919 721.351 502.028 768.503 776.81 757.492C843.088 754.222 909.101 747.922 974.589 738.617C1344.83 688.826 1741.37 542.528 1880.62 692.856" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1334.98 1373.65C-908.948 809.311 -601.732 592.012 -372.145 532.315C-223.255 493.541 -119.269 527.798 -10.6822 565.656C58.5439 589.822 123.433 618.297 191.056 649.022C384.595 736.823 521.61 797.999 797.169 789.859C863.355 787.351 929.248 781.038 994.439 770.96C1366.45 715.985 1758.78 545.043 1905.88 684.896" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1313.17 1407.65C-893.622 853.801 -585.853 631.819 -353.423 564.506C-203.991 521.302 -95.6445 548.265 12.5513 582.258C83.4497 604.576 148.475 632.55 214.95 663.578C405.101 752.287 541.139 827.443 817.754 822.236C883.849 820.424 949.634 814.047 1014.52 803.162C1388 743.496 1776.36 547.616 1931.06 677.336" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1291.29 1441.65C-878.249 898.546 -570.417 671.454 -334.927 596.737C-184.665 549.015 -72.1835 568.623 35.7842 598.91C108.586 619.29 173.578 646.756 238.902 678.136C425.726 767.656 560.667 856.936 838.226 854.659C904.222 853.511 969.908 847.069 1034.49 835.41C1409.55 770.804 1793.94 550.139 1956.26 669.575" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1269.48 1475.66C-863.14 942.823 -554.648 711.205 -316.384 629.122C-165.41 576.977 -48.7882 589.13 59.0578 615.867C133.36 634.443 198.776 661.321 262.838 692.998C446.327 783.53 580.235 886.736 858.689 887.233C924.584 886.75 990.18 880.242 1054.45 867.809C1431.1 798.213 1811.79 553.029 1981.45 662.016" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1247.66 1509.66C-847.534 987.377 -538.823 750.96 -297.881 661.151C-146.079 604.539 -25.3698 609.132 82.359 632.219C158.352 648.543 223.831 675.272 286.798 707.354C466.899 798.795 599.773 915.977 879.166 919.504C944.958 919.712 1010.48 913.136 1074.43 899.906C1452.61 825.165 1829.1 555.236 2006.65 654.053" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1225.79 1543.61C-832.15 1031.87 -523.007 790.966 -279.553 693.324C-126.985 632.342 -2.23915 629.272 105.366 648.86C183.047 662.983 248.708 689.468 310.474 721.748C487.298 814.154 619.136 945.362 899.419 951.764C965.12 952.612 1030.59 945.968 1094.23 931.994C1473.7 851.692 1846.45 557.799 2031.74 646.236" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
<path d="M-1204.03 1577.61C-575.722 764.11 -151.42 623.381 128.878 665.525C434.862 711.524 540.578 971.548 920.113 984.197C1365.34 998.981 1831.57 547.096 2057.04 638.48" stroke="#1877F2" stroke-opacity="0.18" stroke-width="5" stroke-miterlimit="10"/>
</svg>
    </div>
  );
};

export default Register;
