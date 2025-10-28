import React from 'react'
import Header from './Header'
import ExplainForm from './forms/ExplainForm'

const CodeEntry = () => {
  return (
    <div className='min-h-screen border-gray-200  mt-2 flex items-center flex-col p-4'>
        <Header/>
        <ExplainForm/>
    </div>
  )
}

export default CodeEntry