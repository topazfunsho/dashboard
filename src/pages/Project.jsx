import React from 'react'
import Nav from '../components/Nav'
import TopNav from '../components/TopNav'
function Project() {
  return (
    <div>
        <div className='h-screen flex'>
        {/* left navigation menu  */}
            <div className='w-2xs border-r border-gray-300 h-full'>
                <Nav />
            </div>

            {/* dashborad content  */}
            <div className='w-full'>
                <TopNav />

                <div>
                    Project
                </div>
            </div>
        </div>    

    </div>
  )
}

export default Project