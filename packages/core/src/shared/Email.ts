import Validador from "../utils/Validador"

export default class Email {
    readonly valor: string
    
    constructor(valor?: string, atributo?: string) {
        this.valor = valor?.trim() ?? ""
        Validador.valor(valor, atributo).email().lancarSeErro()
    }

    get usuario(): string {
        return this.valor!.split("@")[0]
    }

    get dominio(): string {
        return this.valor!.split("@")[1]
    }

    static isValido(email: string): boolean {
        return Validador.valor(email).email().valido
    }
}
