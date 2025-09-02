export default interface ResultadoConsulta<T> {
    dados: T[]
    pagina: number
    qtdePaginas: number
}