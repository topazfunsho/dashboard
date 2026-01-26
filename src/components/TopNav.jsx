import React, { useState } from 'react'
import Avatar from './Avatar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell } from "@fortawesome/free-solid-svg-icons"
import { faSearch } from "@fortawesome/free-solid-svg-icons"
import Notification from './Notification'
import Profile from './Profile'

function TopNav() {

    const [open, setOpen] = useState(false);
    const [isSearch, setIsSearch] = useState(false)
    const [profile, setProfile] = useState(false)
    

  return (
    <div className='h-15 py-2 px-2 justify-between flex items-center'>
        <div></div>
        <div className='flex items-center'>
            {isSearch && <form id='search' className='rounded-2xl absolute right-30 top-15 bg-white outline outline-emerald-400'>
                <input type="text" placeholder='search' className='px-5 py-2 w-100 outline-0'/>
            </form>}

            <div onClick={() => setIsSearch(!isSearch)} className='border border-gray-200 hover:bg-gray-200 w-15 rounded-2xl px-2 mr-5 cursor-pointer'>
                <FontAwesomeIcon 
                    icon={faSearch}
                    className=''
                /> 
            </div>

            <div onClick={() => setOpen(true)} className='cursor-pointer mr-5 hover:bg-gray-100 rounded-full w-10 h-10 flex justify-center items-center'>
                <FontAwesomeIcon
                    icon={faBell}
                    className="text-lg "
                />
                <div className='bg-red-500 rounded-full w-5 h-5 text-center justify-self-center text-sm text-white font-bold absolute top-3 right-17 border border-white '>2</div>
            </div>
            <Avatar className={`w-10 h-10`} onClick={() => setProfile(true)}/>
        </div>




        {/* modal  */}
        {open && <Notification onClose={() => setOpen(false)}/>}
        {profile && <Profile onClose={() => setProfile(false)}/>}
    </div>
  )
}


export default TopNav