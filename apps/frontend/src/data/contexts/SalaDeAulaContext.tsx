"use client"
import { CursoDTO, ProgressoCursoDTO } from "adapters"
import { createContext, useCallback, useEffect, useRef, useState } from "react"
import useApi from "../hooks/useApi"
import useCore from "../hooks/useCore"

export interface SalaDeAulaContextProps {
    curso: CursoDTO | null
    progresso: ProgressoCursoDTO | null
    alternarMarcacaoAula: (aulaId?: string) => Promise<void>
    selecionarAula: (aulaId?: string) => void
    selecionarCursoId: (idCurso: string) => Promise<void>
}

const SalaDeAulaContext = createContext<SalaDeAulaContextProps>({} as any)

export function SalaDeAulaProvider({ children }: any) {
    const relogioRef = useRef<any>(null)
    const { httpGet, httpPost } = useApi()
    const { core } = useCore()
    const [curso, setCurso] = useState<CursoDTO | null>(null)
    const [progresso, setProgresso] = useState<ProgressoCursoDTO | null>(null)

    const obterProgresso = useCallback(async () => {
        if (!curso) return
        if (curso.id === progresso?.curso?.id) return
        const resp = await httpGet(`/progressos/${curso.id}`)
        setProgresso(resp.json)
    }, [httpGet, curso, progresso])

    useEffect(() => {
        obterProgresso()
    }, [obterProgresso])

    const selecionarCursoId = useCallback(
        async (idCurso: string) => {
            if (!idCurso) return
            const resp = await httpGet(`/cursos/${idCurso}`)
            setCurso(resp.json)
        },
        [setCurso, httpGet],
    )

    async function selecionarAula(aulaId?: string) {
        if (!progresso || !aulaId) return
        const novoProgresso = await core.progresso.selecionarAula(aulaId, progresso)
        setProgresso(novoProgresso)
        salvarProgressoComDelay(novoProgresso)
    }

    async function alternarMarcacaoAula(aulaId?: string) {
        if (!progresso || !aulaId) return
        const novoProgresso = await core.progresso.alternarMarcacaoAula(aulaId, progresso)
        setProgresso(novoProgresso)
        salvarProgressoComDelay(novoProgresso)
    }

    async function salvarProgresso(progresso?: ProgressoCursoDTO) {
        if (!progresso) return
        await httpPost("/progressos", progresso)
    }

    async function salvarProgressoComDelay(novoProgresso: ProgressoCursoDTO) {
        if (relogioRef.current) clearTimeout(relogioRef.current)
        relogioRef.current = setTimeout(async () => {
            await salvarProgresso(novoProgresso)
        }, 3000)
    }

    return (
        <SalaDeAulaContext.Provider
            value={{
                curso,
                progresso,
                alternarMarcacaoAula,
                selecionarAula,
                selecionarCursoId,
            }}
        >
            {children}
        </SalaDeAulaContext.Provider>
    )
}

export default SalaDeAulaContext
