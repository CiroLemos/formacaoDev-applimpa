import Validador from "../utils/Validador"

export default class SenhaForte {
    constructor(
        readonly valor: string = "",
        atributo?: string,
    ) {
        Validador.valor(valor, atributo).naoNulo().senhaForte().lancarSeErro()
    }

    static isValida(senha: string): boolean {
        return Validador.valor(senha).senhaForte().valido
    }
}
