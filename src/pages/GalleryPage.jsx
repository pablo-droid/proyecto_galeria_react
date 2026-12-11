import { useState } from "react";
import { Formulario } from "../gallery/components/Formulario";
import { GalleryGrid } from "../gallery/components/GalleryGrid";
import { filtrarDuplicados } from "../gallery/components/helpers/arrayHelpers";

export const GalleryPage = () => {
    const [categorias, setCategorias] = useState([])
    return (
        <>
            <header>Galeria de Imágenes</header>
            <main>
                <Formulario estado={categorias} setEstado={setCategorias}/>

                <h2>IMAGENES ENCONTRADAS EN Galeria fotinguis</h2>

                <div>
                  
                {filtrarDuplicados(categorias).map((categoria) => {
                    return <GalleryGrid categoria = {categoria} key={categoria}/>
                })}
 
                </div>







            </main>

            <footer>Esto es el pie de la pagina de las fotinguis</footer>
        </>
    );
};