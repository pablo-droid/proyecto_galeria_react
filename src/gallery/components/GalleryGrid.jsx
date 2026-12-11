import { GalleryCard } from "./GalleryCard"

export const GalleryGrid = ({categoria}) => {
    const imagenes = ['perro', 'perro1', 'perro2', 'perro3' ]

    return (
        <article>
            <h3>{categoria}</h3>
            <div>
                {imagenes.map((imagen) => {
                    return <GalleryCard data = {imagen} key={imagen.id}/>
                })}
              
            </div>
        </article>
        )
}

