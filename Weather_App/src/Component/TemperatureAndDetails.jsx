import React from 'react'
import { FaArrowDown, FaArrowUp, FaDroplet, FaTemperatureHalf, FaWind } from "react-icons/fa6";
import { LuSun } from "react-icons/lu";
import { TbSunset2 } from "react-icons/tb";
import { formatToLocalTime, iconUrlFromCode } from '../services/weatherservice';

function TemperatureAndDetails({weather:{
    details,icon,temp,speed,humidity,feels_like
}}) {
    return (
        <div>
            <div className='flex items-center justify-center py-4 text-lg text-cyan-100'>
                <p>{details}</p>
            </div>

            <div className='flex items-center justify-between px-8 text-white '>
                <img src={iconUrlFromCode(icon)} alt="sun-image" className='size-30' />
                <p className='text-4xl'>{`${temp.toFixed()}°`}</p>
                <div className='flex flex-col space-y-2 items-start'>
                    <div className='flex font-light text-sm items-center justify-center'>
                        <FaTemperatureHalf size={18} className='mr-1' />
                        Real Feel
                        <span className='ml-2 font-medium'>{`${feels_like.toFixed()}°`}</span>
                    </div>
                    <div className='flex font-light text-sm items-center justify-center'>
                        <FaDroplet size={18} className='mr-1' />
                        Humidity
                        <span className='ml-2 font-medium'>{`${humidity}°`}</span>
                    </div>
                    <div className='flex font-light text-sm items-center justify-center mb-1'>
                        <FaWind size={18} className='mr-1' />
                        Wind
                        <span className='ml-2 font-medium'>{`${speed}`} km/hr</span>
                    </div>
                </div>
            </div>

            {/* <div className='flex flex-row items-center justify-center space-x-2 text-white text-sm py-5 mt-2'>
                <LuSun size={20} />
                <p className='font-light'>
                    Rise : <span className='font-medium ml-1'></span>
                </p>
                <p className='font-light'>|</p>

                <TbSunset2  size={20} />
                <p className='font-light'>
                    Set : <span className='font-medium ml-1'>06:45 AM</span>
                </p>
                <p className='font-light'>|</p>

                <FaArrowUp  size={18} />
                <p className='font-light'>
                    High : <span className='font-medium ml-1'>{`${temp_max}`}</span>
                </p>
                <p className='font-light'>|</p>

                <FaArrowDown  size={18} />
                <p className='font-light'>
                    Low : <span className='font-medium ml-1'>06:45 AM</span>
                </p>
        
            </div> */}
        </div>


    )
}

export default TemperatureAndDetails
