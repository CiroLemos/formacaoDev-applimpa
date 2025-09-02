import Validador from "../utils/Validador"

export default class NomePessoa {
    constructor(
        readonly nome?: string,
        atributo?: string,
    ) {
        this.nome = nome?.trim() ?? ""

        Validador.valor(nome, atributo)
            .naoVazio()
            .tamanhoMaiorOuIgualQue(4) // 3 letras + 1 espaço
            .tamanhoMenorOuIgualQue(120)
            .regex(/^[a-zA-ZÀ-ú'\.-\s]*$/, "CARACTERES_INVALIDOS")
            .lancarSeErro()

        Validador.valor(this.nome.split(" ")[1], atributo)
            .naoVazio("SOBRENOME_INVALIDO")
            .lancarSeErro()
    }

    get completo() {
        return this.nome
    }

    get primeiroNome() {
        return this.nome!.split(" ")[0]
    }

    get sobrenomes(): string[] {
        return this.nome!.split(" ").slice(1)
    }

    get ultimoSobrenome(): string {
        return this.nome!.split(" ").pop() as string
    }
}
