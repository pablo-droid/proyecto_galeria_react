import { useEffect, useState } from "react";
import { GalleryCard } from "./GalleryCard"
import { getUnsplashData } from "../helpers/api";
import './GalleryGrid.css'


export const GalleryGrid = ({ categoria, page = 1 }) => {

    const [stateData, setStateData] = useState([])

    const [stateTotalPages, setTotalPages] = useState(page)

    const [stateError, setStateError] = useState('')

    const [statePage, setPage] = useState(page)

    useEffect(() => {
        setPage(1)
    }, [categoria])

    useEffect(() => {
        
        const fetchData = async () => {
            try {

                const {results, total_pages} = await getUnsplashData(`search/photos?query=${categoria}&page=${statePage}&per_page=5`);

                if (results.length === 0) {
                    setStateError('No se encontraron imagenes.')
                    return;
                }

                setStateData(results)
                setTotalPages(total_pages)
                setStateError('')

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

        if (statePage < stateTotalPages) {
            setPage(statePage + 1)
        }

    }


    return (

        <article className="galeria">

            <h3 className="categoria-titulo">{categoria}</h3>

            <p>{stateError}</p>

            <div className="imagen">
                {stateData.map((imageData) => {
                    return <GalleryCard data={imageData} key={imageData.id} />
                })}

            </div>

            <button onClick={handleClickAnterior}>Anterior</button>
            <p>{statePage}</p>
            <button onClick={handleClickSiguiente}>Siguiente</button>

        </article>
    )
}

