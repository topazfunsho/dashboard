import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from "@fortawesome/free-solid-svg-icons"
function Avatar() {

  function handleProfile(){
    alert('profile')
  }

  return (
    <div onClick={handleProfile} className="cursor-pointer">
        <div className='border border-gray-200 hover:bg-emerald-400 w-10 h-10 rounded-full justify-center items-center flex'>
            <FontAwesomeIcon 
            icon={faUser}
            className=''/>
        </div>
    </div>
  )
}

export default Avatar