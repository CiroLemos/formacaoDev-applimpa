import Pagina from "../../shared/Pagina"
import Curso from "../model/Curso"

export default interface RepositorioCurso {
    obterPagina(pagina: Pagina, apenasPublicados: boolean): Promise<Curso[]>
    obterQtde(): Promise<number>
    obterPorId(id: string): Promise<Curso | null>
    salvar(curso: Curso): Promise<Curso>
    excluir(id: string): Promise<Curso | null>
}
