import React from 'react'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBriefcase } from "@fortawesome/free-solid-svg-icons"
import Avatar from './Avatar'
function Nav() {

  return (
    <div className='px-2'>

        {/* logo  */}
        <div className="text-xl font-bold text-emerald-600 w-15">
            <div className='flex items-center'><img src="../../funsho-2.png" alt="Funsho" /> Funsho</div>
        </div>
        
        {/* navigation  */}
        <nav className='block text-emerald-600'>
            <Link to="/">
            
            <a href="" className='block p-2 rounded-lg hover:bg-green-100 mb-2'>
                <FontAwesomeIcon
                    icon={faHouse}
                    className="text-sm mr-2"
                />
                Dashboard</a>
            </Link>
            <Link to="/project">
            <a href="" className='block p-2 rounded-lg hover:bg-green-100 mb-2'>
                <FontAwesomeIcon
                    icon={faBriefcase   }
                    className="text-sm mr-2 "
                />
                 Project</a></Link>
        </nav>


        {/* profile  */}

        {/* <div className='absolute bottom-20 justify-self-center'>
            <Avatar />
        </div> */}
    </div>
  )
}

export default Nav