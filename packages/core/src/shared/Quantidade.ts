import Validador from "../utils/Validador"

export default class Quantidade {
    constructor(
        readonly valor: number = 1,
        readonly minimo: number = 1,
        atributo?: string,
    ) {
        this.valor = valor
        Validador.valor(valor, atributo).naoNulo().maiorOuIgualQue(minimo).lancarSeErro()
    }

    somar(quantidade: Quantidade): Quantidade {
        return new Quantidade(this.valor + quantidade.valor)
    }

    get zerada(): boolean {
        return this.valor === 0
    }

    igual(quantidade: Quantidade): boolean {
        return this.valor === quantidade.valor
    }

    diferente(quantidade: Quantidade): boolean {
        return !this.igual(quantidade)
    }
}
