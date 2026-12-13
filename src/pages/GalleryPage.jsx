import { useState } from "react";
import { Formulario } from "../gallery/components/Formulario";
import { GalleryGrid } from "../gallery/components/GalleryGrid";
import { filtrarDuplicados } from "../gallery/helpers/arrayHelpers";
import './GalleryPage.css'


export const GalleryPage = () => {
    const [categorias, setCategorias] = useState([])
    return (
        <>
            <header className="galeria-header">Galeria de Imágenes</header>
            <main className="galeria-main">

                <p className="subtitulo">BUSCADOR</p>

                <Formulario className="buscador" estado={categorias} setEstado={setCategorias}/>

                <h2 className="imagenes-encontradas subtitulo" >IMAGENES ENCONTRADAS</h2>

                <div>
                  
                {filtrarDuplicados(categorias).map((categoria) => {
                    return <GalleryGrid categoria = {categoria} key={categoria}/>
                })}
 
                </div>







            </main>

            <footer className="galeria-footer">Esto es el pie de la pagina de las fotinguis</footer>
        </>
    );
};