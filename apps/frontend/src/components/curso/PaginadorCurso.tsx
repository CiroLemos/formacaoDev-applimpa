import { Pagination } from "@mantine/core"

interface PaginadorCursoProps {
    pagina: number
    qtdePaginas: number
    alterarPagina: (pagina: number) => void
    proximaPagina: () => void
    paginaAnterior: () => void
}

export default function PaginadorCurso(props: PaginadorCursoProps) {
    return (
        <Pagination
            total={props.qtdePaginas}
            value={props.pagina}
            onChange={props.alterarPagina}
        />
    )
}
