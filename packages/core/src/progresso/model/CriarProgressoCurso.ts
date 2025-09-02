import { Curso } from "../../curso"
import { Usuario } from "../../usuario"
import ProgressoCurso from "./ProgressoCurso"

export default class CriarProgressoCurso {
    constructor(readonly curso: Curso) {}

    novo(usuario: Usuario): ProgressoCurso {
        return this.criar(undefined, usuario)
    }

    sincronizadoCom(progressoAtual: ProgressoCurso): ProgressoCurso {
        return this.criar(progressoAtual)
    }

    private criar(progressoAtual?: ProgressoCurso, usuario?: Usuario) {
        const aulasAlteradas: boolean[] = []
        const progresso = new ProgressoCurso({
            usuario: (progressoAtual?.usuario ?? usuario)!.props,
            curso: this.curso.props,
            data: progressoAtual?.data ?? new Date(),
            dataConclusao: progressoAtual?.dataConclusao ?? null,
            aulaSelecionada: progressoAtual?.aulaSelecionada?.props,
            aulas: this.curso.aulas.todas.map((aula) => {
                const progAula = progressoAtual?.progressoAula(aula.id.valor)
                const aulaAlterada = progAula?.duracao.diferente(aula.duracao) ?? true
                aulasAlteradas.push(aulaAlterada)
                return {
                    id: progAula?.id.valor,
                    aula: aula.props,
                    dataInicio: aulaAlterada ? null : progAula!.dataInicio,
                    dataConclusao: aulaAlterada ? null : progAula!.dataConclusao,
                    duracao: aula.duracao.emSegundos,
                }
            }),
        })

        const cursoFoiModificado = aulasAlteradas.some((a) => a)
        if (cursoFoiModificado && progresso.dataConclusao) {
            return progresso.clone({ dataConclusao: undefined })
        } else {
            return progresso
        }
    }
}
