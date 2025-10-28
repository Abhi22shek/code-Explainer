import React from 'react'
import { useActionState } from 'react'
import { explain } from '../../actions'
import CodeExplainations from '../CodeExplainations'
import Error from '../Error'

const ExplainForm = () => {
   const [formState,formAction,isPending] = useActionState(explain,null)

  return (
    <div className="flex bg-white px-4 rounded-2xl mt-2 shadow-md max-w-4xl w-full p-6 flex-col">
        <form action={formAction}>
            <label htmlFor="" className='mb-2 block font-semibold text-gray-700'>language:</label>
            <select name="language" id="" className='w-full rounded-lg p-4 mb-2 bg-transparent border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 '>
              <option value="python">python</option>
              <option value="javascript">javascript</option>
              <option value="java">java </option>
            </select>

            <label htmlFor="" className='mb-2 block font-semibold text-gray-700 mt-4'>Code Snippet:</label>
            <textarea 
              name='code'
              rows="10" 
              className=' w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
              placeholder='Enter your code snippet here...'
            >
            </textarea>
            
            <button
              type='submit'
              disabled={isPending}
              className='mt-4 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors duration-300'
            >
              {isPending ? 'Explaining...' : 'Explain Code'}
            </button>
        </form>

        {
          isPending ? (
            <p className='mt-4 text-gray-600'>AI is thinking, please wait...</p>
          ) : formState?.success ? (
               <CodeExplainations explanation={formState.data.explanation} />
          ) : (
            formState?.error && <Error error={formState.error} />
          )
        }
    </div>
  )
}

export default ExplainForm