import { Badge, Button } from "@mantine/core"
import { IconPencil } from "@tabler/icons-react"
import { CursoDTO } from "adapters"
import CursoItem from "./CursoItem"

interface ListaCursosProps {
    cursos: CursoDTO[]
    selecionarCurso?: (curso: Partial<CursoDTO>) => void
}

export default function ListaCursos(props: ListaCursosProps) {
    function renderizarItens() {
        return props.cursos?.map((curso) => {
            return (
                <CursoItem
                    key={curso.id}
                    curso={curso}
                    corDestaque={curso.publicado ? "green" : "yellow"}
                    destaque={curso.publicado ? "Publicado" : "Rascunho"}
                >
                    <div className="flex-1"></div>
                    <Button
                        onClick={() => props.selecionarCurso?.(curso)}
                        leftSection={<IconPencil size={20} stroke={1.5} />}
                        variant="outline"
                        size="xs"
                    >
                        Editar
                    </Button>
                </CursoItem>
            )
        })
    }

    return <div className="flex flex-wrap gap-5">{renderizarItens()}</div>
}
