"use client"
import { AulaDTO, CursoDTO } from "adapters"
import { createContext, useEffect, useState } from "react"
import useApi from "../hooks/useApi"
import useCore from "../hooks/useCore"
import useCursos from "../hooks/useCursos"

export interface CadastroCursoContextProps {
    curso: CursoDTO | null
    cursos: CursoDTO[]
    pagina: number
    qtdePaginas: number
    salvarCurso: (curso: CursoDTO) => Promise<void>
    excluirCurso: (id: string) => Promise<void>
    incluirAula: (aula: AulaDTO, posicao?: number) => Promise<void>
    excluirAula: (idAula: string) => Promise<void>
    selecionarCurso: (curso: CursoDTO | null) => void
    alternarVisibilidadeAula: (idAula: string) => Promise<void>
    moverAulaPraCima: (idAula: string) => Promise<void>
    moverAulaPraBaixo: (idAula: string) => Promise<void>
    alterarPagina: (pagina: number) => void
    proximaPagina: () => void
    paginaAnterior: () => void
}

const CadastroCursoContext = createContext<CadastroCursoContextProps>({} as any)

export function CadastroCursoProvider({ children }: any) {
    const { core } = useCore()
    const {
        cursos,
        pagina,
        qtdePaginas,
        obterCursos,
        alterarPagina,
        paginaAnterior,
        proximaPagina,
    } = useCursos({ comoAdmin: true })
    const { httpGet, httpPost, httpDelete } = useApi()
    const [curso, setCurso] = useState<CursoDTO | null>(null)

    useEffect(() => {
        obterCursos()
    }, [obterCursos])

    async function salvarCurso(curso: CursoDTO) {
        console.log(JSON.stringify(curso, null, 2))
        const resp = await httpPost("/cursos", curso)
        if (resp.sucesso) {
            await obterCursos()
            setCurso(null)
        }
    }

    async function excluirCurso(id: string) {
        const resp = await httpDelete(`/cursos/${id}`)
        if (resp.sucesso) {
            await obterCursos()
            setCurso(null)
        }
    }

    async function selecionarCurso(selecionado: CursoDTO | null) {
        if (!selecionado || !selecionado.id) return setCurso(selecionado)
        const novoCurso = !curso && selecionado
        const cursoDiferente = curso?.id !== selecionado?.id
        if (novoCurso || cursoDiferente) {
            const resp = await httpGet(`/cursos/${selecionado?.id}`)
            setCurso(resp.json)
        } else {
            setCurso(selecionado)
        }
    }

    async function incluirAula(aula: AulaDTO, posicao?: number) {
        if (!curso) return
        setCurso(await core.curso.incluirAula(aula, curso, posicao))
    }

    async function excluirAula(idAula: string) {
        if (!curso) return
        setCurso(await core.curso.excluirAula(idAula, curso))
    }

    async function alternarVisibilidadeAula(idAula: string) {
        if (!curso) return
        setCurso(await core.curso.alternarVisibilidadeAula(idAula, curso))
    }

    async function moverAulaPraCima(idAula: string) {
        if (!curso) return
        setCurso(await core.curso.moverAulaPraCima(idAula, curso))
    }

    async function moverAulaPraBaixo(idAula: string) {
        if (!curso) return
        setCurso(await core.curso.moverAulaPraBaixo(idAula, curso))
    }

    return (
        <CadastroCursoContext.Provider
            value={{
                curso,
                cursos,
                pagina,
                qtdePaginas,
                salvarCurso,
                excluirCurso,
                selecionarCurso,
                excluirAula,
                incluirAula,
                alternarVisibilidadeAula,
                moverAulaPraCima,
                moverAulaPraBaixo,
                proximaPagina,
                paginaAnterior,
                alterarPagina,
            }}
        >
            {children}
        </CadastroCursoContext.Provider>
    )
}

export default CadastroCursoContext
