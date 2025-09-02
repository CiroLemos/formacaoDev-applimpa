import { UsuarioDTO } from "../dto"
import CursoFacade from "./CursoFacade"
import ProgressoCursoFacade from "./ProgressoCursoFacade"

export class CoreFacade {
    readonly curso = new CursoFacade(this.usuario)
    readonly progresso = new ProgressoCursoFacade(this.usuario)
    constructor(private usuario: UsuarioDTO | null) {}
}
