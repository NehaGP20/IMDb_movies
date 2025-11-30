import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Pagination = ({pageNo, handlePrev, handleNext}) => {
  // Lift up the state >> since parent component needs page number
  // const [pageNo, setPageNo] = React.useState(1);
  // const handlePrev = () => {
  //   setPageNo(prevPage => prevPage === 1 ? 1 : prevPage - 1);
  // };
  // const handleNext = () => {
  //   setPageNo(prevPage => prevPage + 1);
  // };
  return (
    <div className='flex justify-center item-center bg-gray-700 text-white p-3 rounded-lg mt-4 gap-4'>
      <button className='text-white p-2 rounded-full bg-black/50' onClick={handlePrev}>
        <ChevronLeft />
      </button>
      <div className='text-lg font-semibold mx-4'>{pageNo}</div>
      <button className='text-white p-2 rounded-full bg-black/50' onClick={handleNext}>
        <ChevronRight />
      </button>
    </div>
  )
}

export default Pagination
