import React, { useState } from 'react'
import { IoMdSearch } from "react-icons/io";
import { CiLocationOn } from "react-icons/ci";
import { toast } from 'react-toastify';

function Inputs({ setQuery, units, setUnits }) {
    const [city, setCity] = useState("");

    const handleseachclick = (e) => {
        if (city != '') {
            setQuery({ q: city })
        } else {
            alert("Enter a city name")
        }
    }

    const handleLocationClick = () => {
        if (navigator.geolocation) {
            toast.info("Fetching users location");
            navigator.geolocation.getCurrentPosition((position) => {
                let lat = position.coords.latitude
                let lon = position.coords.longitude
                setQuery({
                    lat, lon
                })
                toast.success("Successfully fetched users location.")
            })
        }else{
            toast.warning("Failed to fetch user location please allow to access location")
        }
    }

    const handleUnitsChange = (e) => {
        const selectedUnit = e.target.name;
        if (units != selectedUnit) setUnits(selectedUnit)
    }
    return (
        <div className="flex flex-row justify-around my-6">
            <div className="flex width-3/4 items-center justify-center space-x-4">
                <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="text-l text-gray-500 p-2 w-md rounded focus:outline-none bg-white capitalize placeholder:lowercase" placeholder="Search for city..." />
                <IoMdSearch className='text-white cursor-pointer text-xl transition ease-out hover:scale-125' onClick={handleseachclick} />
                <CiLocationOn className='text-white cursor-pointer text-xl transition ease-out hover:scale-125' onClick={handleLocationClick} />
            </div>
            <div className='flex flex-row width-1/4 items-center justify-center text-white transition ease-out '>
                <button name="metric" className='text-xl cursor-pointer hover:scale-110' onClick={handleUnitsChange}>°C</button>
                <p className='text-l text-white mx-3'>|</p>
                <button name="imperial" className='text-xl cursor-pointer hover:scale-110' onClick={handleUnitsChange}>°F</button>
            </div>

        </div>
    )
}

export default Inputs
