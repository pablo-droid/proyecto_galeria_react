import { useEffect, useState } from "react";
import { GalleryCard } from "./GalleryCard"
import { getUnsplashData } from "./helpers/api";


export const GalleryGrid = ({ categoria }) => {

    const [stateData, setStateData] = useState([])

    const [stateError, setStateError] = useState('')

    useEffect(() => {
        const fetchData = async () => {
            try {

                const results = await getUnsplashData(`search/photos?query=${categoria}&page=1&per_page=10`);

                setStateData(results)

            } catch (error) {
                
                setStateError(error.message)
                
            }

        }

        fetchData()

    }, [categoria])


    return (

        <article>

            <h3>{categoria}</h3>

            <p>{stateError}</p>

            <div>
                {stateData.map((imageData) => {
                    return <GalleryCard data={imageData} key={imageData.id} />
                })}

            </div>

        </article>
    )
}

