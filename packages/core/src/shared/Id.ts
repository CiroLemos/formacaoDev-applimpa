import { v4 as uuid } from "uuid"
import Validador from "../utils/Validador"

export default class Id {
    readonly valor: string

    constructor(valor?: string, atributo?: string) {
        this.valor = valor ?? uuid()
        Validador.valor(this.valor, atributo).uuid().lancarSeErro()
    }

    static get novo() {
        return new Id()
    }

    igual(id: Id) {
        return this.valor === id.valor
    }

    diferente(id: Id) {
        return this.valor !== id.valor
    }
}
