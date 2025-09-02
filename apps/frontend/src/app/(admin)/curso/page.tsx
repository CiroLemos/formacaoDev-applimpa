"use client"
import { Button } from "@mantine/core"
import { IconEdit, IconPlus } from "@tabler/icons-react"
import FormularioCurso from "@/components/curso/formulario/FormularioCurso"
import ListaCursos from "@/components/curso/ListaCursos"
import PaginadorCurso from "@/components/curso/PaginadorCurso"
import useCurso from "@/data/hooks/useCadastroCurso"
import Titulo from "@/components/shared/Titulo"

export default function Page() {
    const {
        curso,
        cursos,
        pagina,
        qtdePaginas,
        selecionarCurso,
        proximaPagina,
        paginaAnterior,
        alterarPagina,
    } = useCurso()

    return (
        <div className="flex flex-col gap-10">
            <Titulo
                principal="Cadastro de Cursos"
                secundario="Gerencie os cursos da plataforma"
                icone={<IconEdit />}
            />
            {curso ? (
                <FormularioCurso />
            ) : (
                <>
                    <div className="flex justify-between">
                        <Button
                            className="self-start"
                            leftSection={<IconPlus size={18} />}
                            onClick={() => selecionarCurso({})}
                        >
                            Novo Curso
                        </Button>
                        <PaginadorCurso
                            pagina={pagina}
                            qtdePaginas={qtdePaginas}
                            proximaPagina={proximaPagina}
                            paginaAnterior={paginaAnterior}
                            alterarPagina={alterarPagina}
                        />
                    </div>
                    <ListaCursos
                        cursos={cursos}
                        selecionarCurso={selecionarCurso}
                    />
                </>
            )}
        </div>
    )
}
