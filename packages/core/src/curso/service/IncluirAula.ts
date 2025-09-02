import CasoDeUsoAdmin from "../../shared/CasoDeUsoAdmin"
import Aula from "../model/Aula"
import Curso from "../model/Curso"

type Entrada = {
    aula: Aula
    posicao?: number
    curso: Curso
}

export default class IncluirAula extends CasoDeUsoAdmin<Entrada, Curso> {
    async executarComoAdmin(entrada: Entrada): Promise<Curso> {
        return entrada.curso.incluirAula(entrada.aula, entrada.posicao)
    }
}
