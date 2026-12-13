import './Formulario.css'

export const Formulario = ({ estado, setEstado }) => {

    const handleClick = (ev) => {

        ev.preventDefault()

        const regex = /^[a-zA-ZÀ-ÿ0-9\s_-]+$/
        const nuevaBusqueda = ev.target.buscador.value.trim().toLowerCase()

        if (!regex.test(nuevaBusqueda)) {
            return
        }

        setEstado([nuevaBusqueda, ...estado])
        
    }

    return (
        <form className="buscador" action="" onSubmit={handleClick}>
            <input type="text" placeholder="Mecha" name="buscador" />
            <input type="submit" value="Buscar" />
        </form>
    )
}