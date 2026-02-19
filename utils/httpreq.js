const BaseURL = 'https://fakestoreapi.com'

const postData = async (path , data) => {
    try {
        const response = await fetch(`${BaseURL}/${path}` ,{
              method: 'POST',
             headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data),
              

        });
        const json = await response.json()
        return json
        
    } catch (error) {
        alert("an error occured!")
    }
    
}

export {postData}