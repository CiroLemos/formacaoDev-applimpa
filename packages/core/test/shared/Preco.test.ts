import Preco from "../../src/shared/Preco"
import Teste from "../utils/Teste"

test("Deve criar um preco", () => {
    const preco = new Preco(123.33)
    expect(preco.valor).toBe(123.33)
})

test("Deve criar um preco zerado", () => {
    const preco = new Preco(0)
    expect(preco.valor).toBe(0)
})

test("Deve lançar erro com preco negativo", () => {
    Teste.comErro(() => new Preco(-10, "Preço"), {
        codigo: "MENOR",
        atributo: "Preço",
        min: 0,
        valor: -10,
    })
})

test("Deve formatar preço em Real", () => {
    const preco = new Preco(100, "Preço")
    expect(preco.formatado()).toBe("R$ 100,00")
})

test("Deve formatar preço em Dolar", () => {
    const preco = new Preco(100, "Preço")
    expect(preco.formatado("en-US", "USD")).toBe("$100.00")
})
