import Validador from "../utils/Validador"

export default class SenhaHash {
    constructor(
        readonly valor: string,
        atributo?: string,
    ) {
        Validador.valor(valor, atributo).senhaHash().lancarSeErro()
    }

    static isValida(hash: string): boolean {
        return Validador.valor(hash).senhaHash().valido
    }
}
