import React from 'react'

function Loader() {
  return (
    <div className="bg-white h-screen w-full flex items-center justify-center">
        <div className="text-xl font-semibold animate-pulse">
            Please Wait...
        </div>
    </div>
  )
}

export default Loader