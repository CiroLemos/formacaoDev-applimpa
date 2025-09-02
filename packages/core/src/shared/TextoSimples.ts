import Validador from "../utils/Validador"

export default class TextoSimples {
    constructor(
        readonly completo: string,
        minimo: number,
        maximo: number,
        atributo?: string,
    ) {
        this.completo = completo?.trim() ?? ""
        Validador.valor(completo, atributo)
            .naoVazio()
            .tamanhoMaiorOuIgualQue(minimo)
            .tamanhoMenorOuIgualQue(maximo)
            .lancarSeErro()
    }
}
