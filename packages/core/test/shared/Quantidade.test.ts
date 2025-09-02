import Quantidade from "../../src/shared/Quantidade"
import Teste from "../utils/Teste"

test("Deve criar uma quantidade", () => {
    expect(new Quantidade().valor).toBe(1)
})

test("Deve criar uma quantiade zerada", () => {
    expect(new Quantidade(0, 0).valor).toBe(0)
    expect(new Quantidade(0, 0).zerada).toBe(true)
})

test("Deve somar quantidades", () => {
    const q1 = new Quantidade(3)
    const q2 = new Quantidade(7)
    expect(q1.somar(q2).valor).toBe(10)
})

test("Deve comparar quantidades como iguais", () => {
    const q1 = new Quantidade(20)
    const q2 = new Quantidade(20)
    expect(q1.igual(q2)).toBe(true)
    expect(q1.diferente(q2)).toBe(false)
})

test("Deve comparar quantidades como diferentes", () => {
    const q1 = new Quantidade(20)
    const q2 = new Quantidade(21)
    expect(q1.igual(q2)).toBe(false)
    expect(q1.diferente(q2)).toBe(true)
})

test("Deve lançar um erro quando tentar criar uma quantidade negativa", () => {
    Teste.comErro(() => new Quantidade(-7, 0, "quantidade"), {
        codigo: "MENOR",
        atributo: "quantidade",
        minimo: 0,
    })
})
