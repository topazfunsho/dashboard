import {useState} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from "@fortawesome/free-solid-svg-icons"
function Avatar({onClick, className}) {


  return (
    <div onClick={onClick} className="cursor-pointer">
        <div className={`border border-gray-200 ${className} rounded-full justify-center items-center flex`}>
            <FontAwesomeIcon 
            icon={faUser}
            className=''/>
        </div>
    </div>
  )
}

export default Avatar