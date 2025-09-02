import Validador from "../utils/Validador"

export default class Preco {
    constructor(readonly valor: number, atributo?: string) {
        this.valor = valor
        Validador.valor(valor, atributo).naoNulo().maiorOuIgualQue(0).lancarSeErro()
    }

    formatado(padrao: string = "pt-BR", moeda: string = "BRL"): string {
        return Intl.NumberFormat(padrao, {
            style: "currency",
            currency: moeda,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(this.valor)
    }
}
