import { CursoProps } from "core"
import AulaDTO from "./AulaDTO"

export default interface CursoDTO extends CursoProps {
    aulas?: AulaDTO[]
    duracaoFormatada?: string
    precoFormatado?: string
}
