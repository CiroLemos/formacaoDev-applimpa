import Validador from "../../src/utils/Validador"
import Teste from "./Teste"

test("Deve validar valor nulo", () => {
    expect(Validador.valor(null).nulo().erros).toHaveLength(0)
})

test("Deve retornar válido com texto não nulo", () => {
    expect(Validador.valor("Bom dia").naoNulo().valido).toBe(true)
})

test("Deve retornar erro com texto nulo", () => {
    const msgErro = "Texto inválido"
    expect(Validador.valor(null).naoNulo().invalido).toBe(true)
    expect(Validador.valor(null).naoNulo(msgErro).erros[0].codigo).toBe(msgErro)
})

test("Deve retornar erros vazio com texto não vazio", () => {
    const v = Validador.valor("ABC").naoVazio("Texto vazio")
    expect(v.erros).toHaveLength(0)
})

test("Deve retornar erro com texto vazio", () => {
    const msgErro = "Texto inválido"
    const e1 = Validador.valor("       ").naoVazio(msgErro).erros[0]
    expect(e1?.codigo).toBe(msgErro)
})

test("Deve retornar erro com texto null", () => {
    const msgErro = "Texto inválido"
    const e1 = Validador.valor(null).naoVazio(msgErro).erros[0]
    expect(e1?.codigo).toBe(msgErro)
})

test("Deve retornar erro com texto undefined", () => {
    const msgErro = "Texto inválido"
    const e1 = Validador.valor(undefined).naoVazio(msgErro).erros[0]
    expect(e1?.codigo).toBe(msgErro)
})

test("Deve validar texto menor que o tamanho máximo", () => {
    const erros = Validador.valor("teste").tamanhoMenorQue(6, "erro").erros
    expect(erros).toHaveLength(0)
})

test("Deve ignorar valor nulo na validação de tamanhoMenorQue", () => {
    const erros = Validador.valor(null).tamanhoMenorQue(6, "erro").erros
    expect(erros).toHaveLength(0)
})

test("Deve retornar erro com texto maior ou igual que o tamanho máximo", () => {
    const v = Validador.valor("Bom dia")
    expect(v.tamanhoMenorQue(7, "erro").erros[0]?.codigo).toBe("erro")
    expect(v.tamanhoMenorQue(7).erros[0]?.codigo).toBe("TAMANHO_GRANDE")
})

test("Deve validar texto maior que o tamanho mínimo", () => {
    const erros = Validador.valor("teste").tamanhoMaiorQue(3, "erro").erros
    expect(erros).toHaveLength(0)
})

test("Deve retornar erro com texto menor que o tamanho mínimo", () => {
    const v = Validador.valor("Bom dia")
    expect(v.tamanhoMaiorQue(7, "erro").erros[0]?.codigo).toBe("erro")
    expect(v.tamanhoMaiorQue(7).erros[0]?.codigo).toBe("TAMANHO_PEQUENO")
})

test("Deve ignorar valor nulo na validação de tamanhoMaiorQue", () => {
    const erros = Validador.valor(null).tamanhoMaiorQue(6, "erro").erros
    expect(erros).toHaveLength(0)
})

test("Deve validar número menor que o mínimo", () => {
    const erros = Validador.valor(10).menorQue(11, "erro").erros
    expect(erros).toHaveLength(0)
})

test("Deve validar número menor ou igual ao máximo", () => {
    const v = Validador.valor(12)
    expect(v.menorOuIgualQue(12, "erro").erros).toHaveLength(0)
    expect(v.menorOuIgualQue(13).erros).toHaveLength(0)
})

test("Deve retornar erro com número maior que o máximo", () => {
    const v = Validador.valor(12)
    expect(v.menorQue(11, "erro").erros[0]?.codigo).toBe("erro")
    expect(v.menorQue(11).erros[0]?.codigo).toBe("MAIOR")
})

test("Deve validar número maior que o mínimo", () => {
    const v = Validador.valor(12)
    expect(v.maiorQue(10, "erro").erros).toHaveLength(0)
    expect(v.maiorQue(11).erros).toHaveLength(0)
})

test("Deve retornar erro com número menor que o mínimo", () => {
    const v = Validador.valor(12)
    expect(v.maiorQue(15, "erro").erros[0]?.codigo).toBe("erro")
    expect(v.maiorQue(15).erros[0]?.codigo).toBe("MENOR")
})

test("Deve retornar erro com número maior que o máximo", () => {
    const v = Validador.valor(12)
    expect(v.menorOuIgualQue(11, "erro").erros[0]?.codigo).toBe("erro")
    expect(v.menorOuIgualQue(11).erros[0]?.codigo).toBe("MAIOR")
})

test("Deve validar texto menor ou igual que o tamanho máximo", () => {
    const v = Validador.valor("teste").tamanhoMenorOuIgualQue(5, "erro")
    expect(v.erros).toHaveLength(0)
})

test("Deve retornar erro com texto maior que o tamanho máximo", () => {
    const v = Validador.valor("Bom dia").tamanhoMenorOuIgualQue(6, "erro")
    expect(v.erros[0].codigo).toBe("erro")
})

test("Deve retornar apenas um erro", () => {
    const v = Validador.valor("Bom dia")
        .tamanhoMenorOuIgualQue(6, "erro")
        .tamanhoMenorOuIgualQue(6, "erro")
        .tamanhoMenorOuIgualQue(6, "erro")
    expect(v.erros).toHaveLength(1)
})

test("Deve validar via regex que só tem números ", () => {
    const v = Validador.valor("12345678900").regex(/\d{11}/, "erro")
    expect(v.erros).toHaveLength(0)
})

test("Deve retornar erro via validação de números ", () => {
    const v = Validador.valor("123A5678900").regex(/\d{11}/, "erro")
    expect(v.erros[0].codigo).toBe("erro")
})

test("Deve combinar os erros", () => {
    const erros = Validador.combinar(
        Validador.valor("").naoVazio("erro1"),
        Validador.valor("").naoVazio("erro2"),
        Validador.valor("").naoVazio("erro3"),
        Validador.valor("Teste").naoVazio("nao erro 4"),
        Validador.valor("").naoVazio("erro5"),
    )

    expect(erros?.map((e) => e.codigo)?.join(", ")).toBe("erro1, erro2, erro3, erro5")
})

test("Deve combinar sem erros", () => {
    const erros = Validador.combinar(
        Validador.valor("Bom dia").naoVazio("erro1"),
        Validador.valor("Boa tarde").naoVazio("erro2"),
        Validador.valor("Boa noite").naoVazio("erro3"),
    )

    expect(erros).toBeNull()
})

test("Deve lançar erro", () => {
    Teste.comErro(() => Validador.lancarErro("ERRO_TESTE"), { codigo: "ERRO_TESTE" })
})

test("Deve retornar erro com texto válido", () => {
    const v = Validador.valor("Bom dia").nulo("DEVIA_SER_NULO")
    expect(v.invalido).toBe(true)
    expect(v.erros[0].codigo).toBe("DEVIA_SER_NULO")
})

test("Deve retornar válido com texto nulo", () => {
    const v = Validador.valor(null).nulo("DEVIA_SER_NULO")
    expect(v.valido).toBe(true)
    expect(v.erros).toHaveLength(0)
})
