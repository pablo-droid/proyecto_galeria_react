import { useEffect, useState } from "react";
import { GalleryCard } from "./GalleryCard"
import { getUnsplashData } from "../helpers/api";


export const GalleryGrid = ({ categoria, page = 1 }) => {

    const [stateData, setStateData] = useState([])

    const [stateError, setStateError] = useState('')

    const [statePage, setPage] = useState(page)

    useEffect(() => {
        const fetchData = async () => {
            try {

                const results = await getUnsplashData(`search/photos?query=${categoria}&page=${statePage}&per_page=30`);

                setStateData(results)

                console.log(results)
            } catch (error) {

                setStateError(error.message)

            }

        }

        fetchData()

    }, [categoria, statePage])


    const handleClickAnterior = () => {

        if (statePage > 1) {
            setPage(statePage - 1)
        }

    }

    const handleClickSiguiente = () => {

        if (stateData.length !== 0) {
            setPage(statePage + 1)
        }

    }


    return (

        <article>

            <h3>{categoria}</h3>

            <p>{stateError}</p>

            <div>
                {stateData.map((imageData) => {
                    return <GalleryCard data={imageData} key={imageData.id} />
                })}

            </div>

            <button onClick={handleClickAnterior}>Anterior</button>

            <button onClick={handleClickSiguiente}>Siguiente</button>

        </article>
    )
}

