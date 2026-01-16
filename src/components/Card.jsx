import React from 'react'

function Card() {
  return (
    <div>
        <div className='mx-10 py-3 grid grid-cols-4 grid-rows-1 gap-4'>
                <div className='shadow bg-linear-to-r/hsl from-white to-emerald-200 h-35 rounded-2xl p-5'>
                    <div className='flex justify-between'>
                        <div>
                            <h3 className='font-medium'>Total Projects</h3>
                        </div>
                        <div>icon</div>
                    </div>
                    <h1 className='font-bold text-4xl mt-5'>10</h1>
                    <p className='text-gray-600'><span>5</span> Completed</p>
                </div>
                {/* card 2 */}
                <div className='shadow bg-linear-to-r/hsl from-white to-emerald-200 h-35 rounded-2xl p-5'>
                    <div className='flex justify-between'>
                        <div>
                            <h3 className='font-medium'>Productivity</h3>
                        </div>
                        <div>icon</div>
                    </div>
                    <h1 className='font-bold text-4xl mt-5'>76%</h1>
                    <p className='text-gray-600'><span>20%</span> Increased</p>
                </div>

                {/* card 3 */}
                <div className='shadow bg-linear-to-r/hsl from-white to-emerald-200 h-35 rounded-2xl p-5'>
                    <div className='flex justify-between'>
                        <div>
                            <h3 className='font-medium'>Task</h3>
                        </div>
                        <div>icon</div>
                    </div>
                    <h1 className='font-bold text-4xl mt-5'>120</h1>
                    <p className='text-gray-600'><span>50</span> Completed</p>
                </div>

                {/* card 4 */}
                <div className='shadow bg-linear-to-r/hsl from-white to-emerald-200 h-35 rounded-2xl p-5'>
                    <div className='flex justify-between'>
                        <div>
                            <h3 className='font-medium'>Commits</h3>
                        </div>
                        <div>icon</div>
                    </div>
                    <h1 className='font-bold text-4xl mt-5'>500</h1>
                    <p className='text-gray-600'><span>5</span> Today</p>
                </div>
                
            </div>
    </div>
  )
}

export default Card