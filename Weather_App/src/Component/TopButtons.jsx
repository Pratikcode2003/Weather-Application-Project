import React from 'react'

function TopButtons({setQuery,units}) {
  const cities=[
    {
      id:1,
      title:"Pune"
    },
    {
      id:2,
      title:"Mumbai"
    },
    {
      id:3,
      title:"Kolkata"
    },
    {
      id:4,
      title:"Bengaluru"
    },
    {
      id:5,
      title:"USA"
    },
  ]
  return (
    <div className="flex items-center justify-around my-6 ease-in-out">
      {
        cities.map((city)=>(
          <button key={city.id} className="text-white text-lg font-medium cursor-pointer transition hover:scale-110" onClick={()=>setQuery({q:city.title})}>{city.title}</button>
        ))
      }
    </div>
  )
}

export default TopButtons
