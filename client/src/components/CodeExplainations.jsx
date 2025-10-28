import React from 'react'
import MarkDown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const CodeExplainations = ({explanation}) => {
  return (
    <div className='bg-gray-100 block rounded-2xl p-6 w-full max-w-4xl mt-2 shadow-lg overflow-x-auto break-words'>
        <h2 className='text-2xl font-bold mb-4'>Code Explanation</h2>
        <MarkDown remarkPlugins={[remarkGfm]}>
            {explanation}
        </MarkDown>
    </div>
  )
}

export default CodeExplainations