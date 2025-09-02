import Aulas from "../../src/curso/model/Aulas"
import AulaBuilder from "../data/AulaBuilder"

test("Deve criar aulas com array vazio", () => {
    const aulas = new Aulas([])
    expect(aulas.todas).toHaveLength(0)
})

test("Deve criar aulas com nulo", () => {
    const aulas = new Aulas(null as any)
    expect(aulas.todas).toHaveLength(0)
})

test("Deve criar aulas com array na ordem", () => {
    const aulas = new Aulas([
        AulaBuilder.criar().comOrdem(1).props,
        AulaBuilder.criar().comOrdem(2).props,
        AulaBuilder.criar().comOrdem(3).props,
    ])
    expect(aulas.todas).toHaveLength(3)
})

test("Deve criar aulas com array com mesma ordem", () => {
    const aulas = new Aulas([
        AulaBuilder.criar("Aula 3").comOrdem(1).props,
        AulaBuilder.criar("Aula 1").comOrdem(1).props,
        AulaBuilder.criar("Aula 2").comOrdem(1).props,
    ])
    expect(aulas.todas[0].nome.completo).toBe("Aula 3")
    expect(aulas.todas[1].nome.completo).toBe("Aula 1")
    expect(aulas.todas[2].nome.completo).toBe("Aula 2")
})

test("Deve criar aulas com array fora de ordem", () => {
    const aulas = new Aulas([
        AulaBuilder.criar("Aula 3").comOrdem(3).props,
        AulaBuilder.criar("Aula 1").comOrdem(1).props,
        AulaBuilder.criar("Aula 2").comOrdem(2).props,
    ])
    expect(aulas.todas).toHaveLength(3)
    expect(aulas.todas[0].nome.completo).toBe("Aula 1")
    expect(aulas.todas[1].nome.completo).toBe("Aula 2")
    expect(aulas.todas[2].nome.completo).toBe("Aula 3")
})

test("Deve retornar se uma aula está ou não contida", () => {
    const itens = [
        AulaBuilder.criar("Aula 1").comOrdem(1).agora(),
        AulaBuilder.criar("Aula 2").comOrdem(2).agora(),
        AulaBuilder.criar("Aula 3").comOrdem(3).agora(),
    ]
    const aulas = new Aulas(itens.map((a) => a.props))
    expect(aulas.contem(itens[0])).toBeTruthy()
    expect(aulas.contem(itens[1].id)).toBeTruthy()
    expect(aulas.contem("NAO EXISTE")).toBeFalsy()
})

test("Deve incluir aula em uma posição específica", () => {
    const aulas = new Aulas([
        AulaBuilder.criar("Aula 1").comOrdem(1).props,
        AulaBuilder.criar("Aula 2").comOrdem(2).props,
        AulaBuilder.criar("Aula 3").comOrdem(3).props,
    ])

    const novasAulas = aulas.incluir(AulaBuilder.criar("Aula 2.5").comOrdem(2).agora(), 2)
    expect(novasAulas.todas).toHaveLength(4)
    expect(novasAulas.todas[1].nome.completo).toBe("Aula 2")
    expect(novasAulas.todas[2].nome.completo).toBe("Aula 2.5")
    expect(novasAulas.todas[3].nome.completo).toBe("Aula 3")
})

test("Deve incluir aula no final", () => {
    const aulas = new Aulas([
        AulaBuilder.criar("Aula 1").comOrdem(1).props,
        AulaBuilder.criar("Aula 2").comOrdem(2).props,
        AulaBuilder.criar("Aula 3").comOrdem(3).props,
    ])

    const novasAulas = aulas.incluir(AulaBuilder.criar("Aula 4").comOrdem(2).agora())
    expect(novasAulas.todas).toHaveLength(4)
    expect(novasAulas.todas[3].nome.completo).toBe("Aula 4")
})

test("Deve excluir aula", () => {
    const aulas = new Aulas([
        AulaBuilder.criar("Aula 1").comOrdem(1).props,
        AulaBuilder.criar("Aula 2").comOrdem(2).props,
        AulaBuilder.criar("Aula 3").comOrdem(3).props,
    ])

    const novasAulas = aulas.excluir(aulas.todas[0])
    expect(novasAulas.todas).toHaveLength(2)
    expect(novasAulas.todas[0].nome.completo).toBe("Aula 2")
})

test("Deve excluir aula por id", () => {
    const aulas = new Aulas([
        AulaBuilder.criar("Aula 1").comOrdem(1).props,
        AulaBuilder.criar("Aula 2").comOrdem(2).props,
        AulaBuilder.criar("Aula 3").comOrdem(3).props,
    ])

    const novasAulas = aulas.excluir(aulas.todas[1].id)
    expect(novasAulas.todas).toHaveLength(2)
    expect(novasAulas.todas[0].nome.completo).toBe("Aula 1")
})

test("Deve retornar aula não encontradas (diferença)", () => {
    const itens = [
        AulaBuilder.criar("Aula 1").comOrdem(1).agora().props,
        AulaBuilder.criar("Aula 2").comOrdem(2).agora().props,
        AulaBuilder.criar("Aula 3").comOrdem(3).agora().props,
    ]

    const aulas = new Aulas(itens)
    const outrasAulas = new Aulas([itens[0], itens[2]])

    const diferenca = aulas.naoEncontradas(outrasAulas)
    expect(diferenca.todas).toHaveLength(1)
    expect(diferenca.todas[0].nome.completo).toBe("Aula 2")
})

test("Deve alternar visibilidade de uma aula", () => {
    const itens = [
        AulaBuilder.criar("Aula 1").comOrdem(1).agora().props,
        AulaBuilder.criar("Aula 2").comOrdem(2).agora().props,
        AulaBuilder.criar("Aula 3").comOrdem(3).agora().props,
    ]

    const aulas = new Aulas(itens)
    const novasAulas = aulas.alternarVisibilidade(itens[0].id!)
    expect(novasAulas.todas[0].visivel).toBe(!aulas.todas[0].visivel)
})

test("Deve mover aula para baixo", () => {
    const itens = [
        AulaBuilder.criar("Aula 3").comOrdem(1).agora().props,
        AulaBuilder.criar("Aula 1").comOrdem(2).agora().props,
        AulaBuilder.criar("Aula 2").comOrdem(3).agora().props,
    ]

    const aulas = new Aulas(itens).mover(itens[0].id!, 2)
    expect(aulas.todas[0].nome.completo).toBe("Aula 1")
    expect(aulas.todas[1].nome.completo).toBe("Aula 2")
    expect(aulas.todas[2].nome.completo).toBe("Aula 3")
})

test("Deve mover aula para cima", () => {
    const itens = [
        AulaBuilder.criar("Aula 3").comOrdem(1).agora().props,
        AulaBuilder.criar("Aula 1").comOrdem(2).agora().props,
        AulaBuilder.criar("Aula 2").comOrdem(3).agora().props,
    ]

    const aulas = new Aulas(itens).mover(itens[1].id!, -1).mover(itens[2].id!, -1)
    expect(aulas.todas[0].nome.completo).toBe("Aula 1")
    expect(aulas.todas[1].nome.completo).toBe("Aula 2")
    expect(aulas.todas[2].nome.completo).toBe("Aula 3")
})

test("Deve ignorar quando tentar mover aula inexistente", () => {
    const itens = [
        AulaBuilder.criar("Aula 3").comOrdem(1).agora().props,
        AulaBuilder.criar("Aula 1").comOrdem(2).agora().props,
        AulaBuilder.criar("Aula 2").comOrdem(3).agora().props,
    ]

    const aulas = new Aulas(itens)
    const outrasAulas = aulas.mover("NAO EXISTE", -1)
    expect(outrasAulas).toBe(aulas)
})

test("Deve ignorar quando tentar mover aula para posição inválida", () => {
    const itens = [
        AulaBuilder.criar("Aula 1").comOrdem(1).agora().props,
        AulaBuilder.criar("Aula 2").comOrdem(2).agora().props,
        AulaBuilder.criar("Aula 3").comOrdem(3).agora().props,
    ]

    const aulas = new Aulas(itens)
    const mesmasAulas1 = aulas.mover(itens[0].id!, -1)
    const mesmasAulas2 = aulas.mover(itens[1].id!, -2)
    const mesmasAulas3 = aulas.mover(itens[2].id!, -3)
    expect(mesmasAulas1).toBe(aulas)
    expect(mesmasAulas2).toBe(aulas)
    expect(mesmasAulas3).toBe(aulas)
})
