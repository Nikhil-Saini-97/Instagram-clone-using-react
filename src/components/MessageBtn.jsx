import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMessage
} from '@fortawesome/free-solid-svg-icons';

function MessageBtn() {
  return (
    <div className='fixed bottom-10 right-6 z-50'>
      <button className='flex justify-center items-center text-center text-white bg-gray-800 rounded-full pl-8 pr-8 pt-2 pb-2 gap-3 text-2xl hover:bg-gray-600 cursor-pointer'>
        <FontAwesomeIcon icon={faMessage} />
        <span className='text-xl'>Messages</span>
      </button>
    </div>
  )
}

export default MessageBtn
