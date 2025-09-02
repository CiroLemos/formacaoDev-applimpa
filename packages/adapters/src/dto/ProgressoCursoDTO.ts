import { ProgressoCursoProps } from "core"
import ProgressoAulaDTO from "./ProgressoAulaDTO"

export default interface ProgressoCursoDTO extends ProgressoCursoProps {
    aulas?: ProgressoAulaDTO[]
    aulaSelecionada?: ProgressoAulaDTO
}
