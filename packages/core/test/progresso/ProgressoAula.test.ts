import ProgressoAulaBuilder from "../data/ProgressoAulaBuilder"
import Teste from "../utils/Teste"

test("Deve retornar concluído como true mesmo quando não iniciado", () => {
    const progresso = ProgressoAulaBuilder.criar().naoIniciado().concluido().agora()
    expect(progresso.concluido).toBeTruthy()
})

test("Deve concluir progresso sem iniciar progresso", () => {
    const progresso = ProgressoAulaBuilder.criar().naoIniciado().naoConcluido().agora()
    const progressoConcluido = progresso.concluir()
    const dtConclusao = progressoConcluido.dataConclusao!.getTime()
    const dtAtual = new Date().getTime()
    expect(progressoConcluido.iniciado).toBeFalsy()
    expect(progressoConcluido.concluido).toBeTruthy()
    expect(dtAtual - dtConclusao).toBeLessThan(3000)
})

test("Deve concluir progresso com progresso iniciado", () => {
    const progresso = ProgressoAulaBuilder.criar().iniciado().naoConcluido().agora()
    const progressoConcluido = progresso.concluir()
    expect(progressoConcluido.iniciado).toBeTruthy()
    expect(progressoConcluido.concluido).toBeTruthy()
})

test("Deve lançar erro quando nome da aula for indefinido", () => {
    Teste.comErro(() => ProgressoAulaBuilder.criar().semAula().agora(), {
        codigo: "NULO",
        atributo: "aula",
    })
})

test("Deve lançar erro quando duração for zerada", () => {
    Teste.comErro(() => ProgressoAulaBuilder.criar().comDuracao(0).agora(), {
        codigo: "MENOR",
        atributo: "duracao",
    })
})

test("Deve lançar erro quando duração for negativa", () => {
    Teste.comErro(() => ProgressoAulaBuilder.criar().comDuracao(-10).agora(), {
        codigo: "MENOR",
        atributo: "duracao",
    })
})

test("Deve iniciar o progresso da aula", () => {
    const progresso = ProgressoAulaBuilder.criar().naoIniciado().naoConcluido().agora()
    const novo = progresso.iniciar()
    expect(novo.dataInicio).toBeDefined()
    expect(novo.iniciado).toBe(true)
    expect(novo.dataConclusao).toBeNull()
    expect(novo.concluido).toBe(false)
})

test("Deve zerar o progresso da aula", () => {
    const progresso = ProgressoAulaBuilder.criar().iniciado().concluido().agora()
    expect(progresso.dataConclusao).toBeDefined()
    expect(progresso.concluido).toBe(true)

    const novo = progresso.zerar()
    expect(novo.dataInicio).toBeDefined()
    expect(novo.iniciado).toBe(true)
    expect(novo.dataConclusao).toBeNull()
    expect(novo.concluido).toBe(false)
})
