const { VITE_ACCESS_KEY } = import.meta.env;

const URL_BASE = "https://api.unsplash.com/";

export const getUnsplashData = async (query) => {
    try {
        const response = await fetch(URL_BASE + query, {
            headers: {
                 Authorization: `Client-ID ${VITE_ACCESS_KEY}`
            }
        });

        if (!response.ok) {
            throw new Error(`${response.status}: ${response.errors ? response.errors.join(', ') : 'Error en la petición'}`);
        }

        const data = await response.json();
        console.log(data)
        return data.results;

    } catch (error) {
        
        throw error
        
    }
}