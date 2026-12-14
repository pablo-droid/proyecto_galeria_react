export const filtrarDuplicados = (arr) => {
    const set = new Set(arr)

    return [...set]
}
