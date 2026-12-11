const { VITE_ACCESS_KEY } = import.meta.env;

const URL_BASE = "https://api.unsplash.com/";

export const getUnsplashData = async (query) => {
    try {
        const response = await fetch(URL_BASE + query, {
            headers: {
                 Authorization: `Client-ID ${VITE_ACCESS_KEY}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            const statusError = new Error(`${response.status}: ${data.errors ? data.errors.join(', ') : 'Error en la petición'}`);
            statusError.hasStatus = true
            throw statusError;
        }

        return data;

    } catch (error) {
        if (error?.hasStatus) {
            throw error
        }
        throw new Error("Error de conexion.")
    }
}