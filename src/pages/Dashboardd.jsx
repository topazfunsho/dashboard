import React from 'react'
import Nav from '../components/Nav'
import TopNav from '../components/TopNav'
import Card from '../components/Card'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from "@fortawesome/free-solid-svg-icons"
function Dashboardd() {
  return (
    <div className='h-screen flex'>
        {/* left navigation menu  */}
        <div className='w-2xs border-r border-gray-300 h-full'>
            <Nav />
        </div>

        {/* dashborad content  */}
        <div className='w-full'>
            <TopNav />

            <Card />    

            <div className='shadow mt-5 mx-10 rounded-2xl'>
                <div className='flex justify-between px-5 py-2 items-center'>
                    <div>Active</div>
                    <div>filter</div>
                </div>
                <div className='py-2 overflow-y-scroll h-70'>
                    <table className='w-full'>
                        <thead className=''>
                            <tr className='bg-gray-100 p-2 text-gray-500'>
                                <th className='font-medium text-start pl-5 py-2'>Name</th>
                                <th className='font-medium text-start'>Progress</th>
                                <th className='font-medium text-start'>Status</th>
                                <th className='font-medium text-start'>Description</th>
                                <th className='font-medium text-start'>Action</th>
                            </tr>
                        </thead>
                        <tbody className=''>
                            <tr className='border-b border-gray-200'>
                                <td className='px-5 py-5'>Mobile app</td>
                                <td className=''>2%</td>
                                <td className=''>in-progress</td>
                                <td className=''>Food app for ordering and delivery</td>
                                <td className='cursor-pointer'>
                                    <FontAwesomeIcon
                                    icon={faCaretDown} />
                                </td>
                            </tr>

                            <tr className='border-b border-gray-200'>
                                <td className='px-5 py-5'>Mobile app</td>
                                <td className=''>2%</td>
                                <td className=''>completed</td>
                                <td className=''>Food app for ordering and delivery</td>
                                <td className='cursor-pointer'>
                                    <FontAwesomeIcon
                                    icon={faCaretDown} />
                                </td>
                            </tr>

                            <tr className='border-b border-gray-200'>
                                <td className='px-5 py-5'>Mobile app</td>
                                <td className=''>2%</td>
                                <td className=''>cancelled</td>
                                <td className=''>Food app for ordering and delivery</td>
                                <td className='cursor-pointer'>
                                    <FontAwesomeIcon
                                    icon={faCaretDown} />
                                </td>
                            </tr>

                            <tr className='border-b border-gray-200'>
                                <td className='px-5 py-5'>Mobile app</td>
                                <td className=''>2%</td>
                                <td className=''>delayed</td>
                                <td className=''>Food app for ordering and delivery</td>
                                <td className='cursor-pointer'>
                                    <FontAwesomeIcon
                                    icon={faCaretDown} />
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Dashboardd