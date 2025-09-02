"use client"
import { Button } from "@mantine/core"
import { IconVideo } from "@tabler/icons-react"
import CursoItem from "@/components/curso/CursoItem"
import Link from "next/link"
import Titulo from "@/components/shared/Titulo"
import useCursos from "@/data/hooks/useCursos"

export default function Page() {
    const { cursos } = useCursos({ comoAdmin: false })

    function renderizarCursos() {
        return cursos?.map((curso) => (
            <CursoItem key={curso.id} curso={curso} destaque={curso.duracaoFormatada}>
                <div className="flex-1"></div>
                <Link href={`/sala/${curso.id}`} className="flex flex-col">
                    <Button
                        leftSection={<IconVideo size={20} stroke={1.5} />}
                        variant="outline"
                        size="xs"
                    >
                        Assistir Curso
                    </Button>
                </Link>
            </CursoItem>
        ))
    }

    return (
        <div className="flex flex-col gap-10">
            <Titulo
                principal="Catálogo de Cursos"
                secundario="Escolha um curso para assistir"
                icone={<IconVideo />}
            />
            <div className="flex gap-5">{renderizarCursos()}</div>
        </div>
    )
}
