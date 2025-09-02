import Duracao from "../../src/shared/Duracao"
import Teste from "../utils/Teste"

test("Deve criar uma duração vazia", () => {
    expect(new Duracao().emSegundos).toBe(0)
    expect(new Duracao().emHMS).toBe("00s")
    expect(new Duracao().emHM).toBe("00m")
    expect(new Duracao().zerada).toBe(true)
})

test("Deve criar uma duração zerada", () => {
    expect(new Duracao(0).emSegundos).toBe(0)
    expect(new Duracao(0).emHMS).toBe("00s")
    expect(new Duracao(0).emHM).toBe("00m")
    expect(new Duracao(0).zerada).toBe(true)
})

test("Deve formatar duração", () => {
    expect(new Duracao(3666).formatada).toBe("01h 01m")
    expect(new Duracao(187).formatada).toBe("03m 07s")
})

test("Deve formatar duração em horas e minutos", () => {
    expect(new Duracao(3600).emHM).toBe("01h 00m")
    expect(new Duracao(3660).emHM).toBe("01h 01m")
    expect(new Duracao(180).emHM).toBe("03m")
})

test("Deve formatar duração em horas, minutos e segundos", () => {
    expect(new Duracao(3601).emHMS).toBe("01h 00m 01s")
    expect(new Duracao(3660).emHMS).toBe("01h 01m 00s")
    expect(new Duracao(180).emHMS).toBe("03m 00s")
    expect(new Duracao(58).emHMS).toBe("58s")
})

test("Deve somar durações", () => {
    const d1 = new Duracao(3600)
    const d2 = new Duracao(180)
    expect(d1.somar(d2).emSegundos).toBe(3780)
    expect(d1.somar(d2).emHM).toBe("01h 03m")
})

test("Deve comparar durações como iguais", () => {
    const d1 = new Duracao(3600)
    const d2 = new Duracao(3600)
    expect(d1.igual(d2)).toBe(true)
    expect(d1.diferente(d2)).toBe(false)
})

test("Deve comparar durações como diferentes", () => {
    const d1 = new Duracao(3600)
    const d2 = new Duracao(3601)
    expect(d1.igual(d2)).toBe(false)
    expect(d1.diferente(d2)).toBe(true)
})

test("Deve lançar um erro quando tentar criar uma duração negativa", () => {
    Teste.comErro(() => new Duracao(-7, 0, "duracao"), {
        codigo: "MENOR",
        atributo: "duracao",
        min: 0,
        valor: -7,
    })
})

test("Deve lançar um erro quando tentar criar uma duração menor que o mínimo", () => {
    Teste.comErro(() => new Duracao(10, 100, "duracao"), {
        codigo: "MENOR",
        atributo: "duracao",
        min: 100,
        valor: 10,
    })
})
