import React from 'react'
import { formatToLocalTime } from '../services/weatherservice'
//rfce - react functional component export
function TimeAndLocation({weather:{dt,timezone,name,country}}) {
    return (
        <div>
            <div className='flex flex-row justify-center items-center my-6'>
                <p className="text-white text-lg font-light">{formatToLocalTime(dt,timezone)}</p>
            </div>

            <div className='flex items-center justify-center my-3'>
                <p className="text-white text-3xl font-medium text-center">
                    {
                        `${name} , ${country}`
                    }
                </p>
            </div>
        </div>
    )
}

export default TimeAndLocation
