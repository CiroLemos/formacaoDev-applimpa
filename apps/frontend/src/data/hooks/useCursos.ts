"use client"
import { useCallback, useEffect, useState } from "react"
import { CursoDTO } from "adapters"
import useApi from "../hooks/useApi"

export default function useCursos(props: { comoAdmin: boolean }) {
    const { httpGet } = useApi()
    const [pagina, setPagina] = useState<number>(1)
    const [qtdePaginas, setQtdePaginas] = useState<number>(0)
    const [cursos, setCursos] = useState<CursoDTO[]>([])

    const obterCursos = useCallback(async () => {
        const resp = await httpGet(
            `/cursos${props.comoAdmin ? "/todos" : ""}?pagina=${pagina}`,
        )
        setCursos(resp.json.dados)
        setQtdePaginas(resp.json.qtdePaginas)
    }, [pagina, httpGet, props.comoAdmin])

    useEffect(() => {
        obterCursos()
    }, [obterCursos])

    function proximaPagina() {
        if (pagina === qtdePaginas) return
        setPagina(pagina + 1)
    }

    function paginaAnterior() {
        if (pagina === 1) return
        setPagina(pagina - 1)
    }

    function alterarPagina(pagina: number) {
        if (pagina < 1 || pagina > qtdePaginas) return
        setPagina(pagina)
    }

    return {
        cursos,
        pagina,
        qtdePaginas,
        proximaPagina,
        paginaAnterior,
        alterarPagina,
        obterCursos,
    }
}
