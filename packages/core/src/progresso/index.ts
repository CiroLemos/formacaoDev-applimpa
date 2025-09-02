import AlternarMarcacaoAula from "./service/AlternarMarcacaoAula"
import ObterProgressoCurso from "./service/ObterProgressoCurso"
import ProgressoAula, { ProgressoAulaProps } from "./model/ProgressoAula"
import ProgressoCurso, { ProgressoCursoProps } from "./model/ProgressoCurso"
import RepositorioProgresso from "./provider/RepositorioProgresso"
import SalvarProgressoCurso from "./service/SalvarProgressoCurso"
import SelecionarAula from "./service/SelecionarAula"

export type { ProgressoCursoProps, ProgressoAulaProps, RepositorioProgresso }
export {
    AlternarMarcacaoAula,
    ObterProgressoCurso,
    ProgressoAula,
    ProgressoCurso,
    SalvarProgressoCurso,
    SelecionarAula,
}
