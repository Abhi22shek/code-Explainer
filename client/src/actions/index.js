"use server"

export async function explain(prevState,formData){
    const code = formData.get('code')
    const language = formData.get('language')
    if(!code || !language){
        return {
            success:false,
            error:'Both code and language are required.'
        }
    }

   try {
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/explain-code`, {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body:JSON.stringify({code,language})
        })

        if(!response.ok){
            return {
                success:false,
                error:'Failed to fetch explanation from server.'
            }
        }

        const data = await response.json();
        return {
            success:true,
            data
        }
   } catch (error) {
     return {
        success:false,
        error:`An error occurred: ${error.message}`
     }
   }
    
}