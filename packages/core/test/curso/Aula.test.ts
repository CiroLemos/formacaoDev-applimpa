import AulaBuilder from "../data/AulaBuilder"
import Teste from "../utils/Teste"

test("Deve lançar erro com aula visível e com duração zerada", () => {
    Teste.comErro(() => AulaBuilder.criar().comDuracao(0).visivel().agora(), {
        codigo: "MENOR",
        atributo: "duracao",
        min: 1,
        valor: 0,
    })
})

test("Deve criar aula invisível e com duração zerada", () => {
    const aula = AulaBuilder.criar().comDuracao(0).invisivel().agora()
    expect(aula.visivel).toBe(false)
    expect(aula.duracao.zerada).toBe(true)
})

test("Deve criar aula invisível e com duração positiva", () => {
    const aula = AulaBuilder.criar().comDuracao(1000).invisivel().agora()
    expect(aula.visivel).toBe(false)
    expect(aula.duracao.zerada).toBe(false)
    expect(aula.duracao.emSegundos).toBe(1000)
})

test("Deve criar com duração e visível por padrão", () => {
    const aula = AulaBuilder.criar().comDuracao(1000).semVisivel().agora()
    expect(aula.visivel).toBe(true)
    expect(aula.duracao.zerada).toBe(false)
    expect(aula.duracao.emSegundos).toBe(1000)
})

test("Deve possuir ordem padrão como 1", () => {
    const aula = AulaBuilder.criar().semOrdem().agora()
    expect(aula.ordem.valor).toBe(1)
})

test("Deve criar aula com ordem zero", () => {
    const aula = AulaBuilder.criar().comOrdem(0).agora()
    expect(aula.ordem.valor).toBe(0)
})

test("Deve lançar erro ao tentar criar aula com ordem negativa", () => {
    Teste.comErro(() => AulaBuilder.criar().comOrdem(-10).agora(), {
        codigo: "MENOR",
        atributo: "ordem",
        min: 0,
        valor: -10,
    })
})

test("Deve lançar erro ao tentar criar aula com nome pequeno", () => {
    try {
        AulaBuilder.criar().comNome("X").agora()
    } catch (e: any) {
        expect(e[0]).toHaveProperty("atributo", "nome")
        expect(e[0]).toHaveProperty("codigo", "TAMANHO_PEQUENO")
    }
})
