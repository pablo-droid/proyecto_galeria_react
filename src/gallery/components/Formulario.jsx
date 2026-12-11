export const Formulario = ({ estado, setEstado }) => {

    const handleClick = (ev) => {

        ev.preventDefault()

        const nuevaBusqueda = ev.target.buscador.value
        //     if(!estado.includes(value)){
        //     setEstado([nuevaBusqueda,...estado])}
        setEstado([nuevaBusqueda, ...estado])
    }

return (
    <form action="" onSubmit={handleClick}>
        <input type="text" placeholder="Mecha" name="buscador" />
        <input type="submit" />
    </form>
)
}