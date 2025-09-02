import Validador from "../utils/Validador"

export default class Ordem {
    constructor(
        readonly valor?: number,
        atributo?: string,
    ) {
        this.valor = valor!
        Validador.valor(valor, atributo).naoNulo().maiorOuIgualQue(0).lancarSeErro()
    }

    igual(outraOrdem: Ordem): boolean {
        return this.valor === outraOrdem.valor
    }

    diferente(outraOrdem: Ordem): boolean {
        return this.valor !== outraOrdem.valor
    }

    comparar(outraOrdem: Ordem): number {
        if (this.igual(outraOrdem)) return 0
        return this.valor! > outraOrdem.valor! ? 1 : -1
    }
}
