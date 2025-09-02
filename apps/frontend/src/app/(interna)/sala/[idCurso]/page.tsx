"use client"
import { IconVideo } from "@tabler/icons-react"
import { useEffect } from "react"
import ListaAulas from "@/components/sala/ListaAulas"
import Player from "@/components/sala/Player"
import Titulo from "@/components/shared/Titulo"
import useSalaDeAula from "@/data/hooks/useSalaDeAula"

export default function Page(props: any) {
    const { curso, selecionarCursoId } = useSalaDeAula()

    useEffect(() => {
        selecionarCursoId(props.params.idCurso)
    }, [props.params.idCurso, selecionarCursoId])

    return curso ? (
        <div className="flex flex-col gap-10">
            <Titulo
                principal={curso.nome!}
                secundario={curso.descricao!}
                icone={<IconVideo />}
            />
            <div className="flex gap-5">
                <Player />
                <ListaAulas />
            </div>
        </div>
    ) : null
}
