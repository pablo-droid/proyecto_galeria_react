import { GalleryCard } from "./GalleryCard"
import { getUnsplashData } from "./helpers/api";

export const GalleryGrid = ({ categoria }) => {
    
    getUnsplashData(`search/photos?query=${categoria}&page=1&per_page=10&order_by=relevant`);

    const imagenes = ['perro', 'perro1', 'perro2', 'perro3']

    return (

        <article>

            <h3>{categoria}</h3>

            <div>
                {imagenes.map((imagen) => {
                    return <GalleryCard data={imagen} key={imagen.id} />
                })}

            </div>

        </article>
    )
}

