import Ordem from "../../src/shared/Ordem"
import Teste from "../utils/Teste"

test("Deve lançar erro com ordem vazia", () => {
    Teste.comErro(() => new Ordem(), { codigo: "NULO" })
})

test("Deve criar ordem como 1000", () => {
    const ordem = new Ordem(1000)
    expect(ordem.valor).toBe(1000)
})

test("Deve criar ordem zerada", () => {
    const ordem = new Ordem(0)
    expect(ordem.valor).toBe(0)
})

test("Deve lançar erro com ordem negativa", () => {
    Teste.comErro(() => new Ordem(-10, "ordem"), {
        codigo: "MENOR",
        atributo: "ordem",
        min: 0,
        valor: -10,
    })
})

test("Deve comparar duas ordens para ordenação", () => {
    const ordem1 = new Ordem(1)
    const ordem2a = new Ordem(2)
    const ordem2b = new Ordem(2)
    expect(ordem1.comparar(ordem2a)).toBe(-1)
    expect(ordem2a.comparar(ordem1)).toBe(1)
    expect(ordem2a.comparar(ordem2b)).toBe(0)
})

test("Deve comparar duas ordens como iguais", () => {
    const ordem1a = new Ordem(1)
    const ordem1b = new Ordem(1)
    expect(ordem1a.igual(ordem1b)).toBe(true)
    expect(ordem1a.diferente(ordem1b)).toBe(false)
})

test("Deve comparar duas ordens como diferentes", () => {
    const ordem1 = new Ordem(1)
    const ordem2 = new Ordem(2)
    expect(ordem1.igual(ordem2)).toBe(false)
    expect(ordem1.diferente(ordem2)).toBe(true)
})
