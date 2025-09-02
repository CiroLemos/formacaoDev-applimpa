import { ProgressoAulaProps } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import ProgressoAulaBuilder from "../data/ProgressoAulaBuilder"
import ProgressoCursoBuilder from "../data/ProgressoCursoBuilder"
import Teste from "../utils/Teste"

const builder = () => ProgressoAulaBuilder.criar().naoIniciado().naoConcluido()
const aulas: ProgressoAulaProps[] = [
    builder().comDuracao(100).agora().props,
    builder().comDuracao(200).agora().props,
    builder().comDuracao(300).agora().props,
    builder().comDuracao(400).agora().props,
    builder().comDuracao(500).agora().props,
]

test("Deve lançar erro ao criar progresso com aulas indefinidas", () => {
    Teste.comErro(() => ProgressoCursoBuilder.criar().semAulas().agora(), {
        codigo: "VAZIO",
        atributo: "aulas",
    })
})

test("Deve lançar erro ao criar progresso com aulas vazias", () => {
    Teste.comErro(() => ProgressoCursoBuilder.criar().comAulas([]).agora(), {
        codigo: "VAZIO",
        atributo: "aulas",
    })
})

test("Deve calcular o duração assistida", () => {
    let progresso = ProgressoCursoBuilder.criar().comAulas(aulas).agora()
    expect(progresso.duracaoAssistida.emSegundos).toBe(0)

    progresso = progresso.concluirESelecionarProximaAula()
    expect(progresso.duracaoAssistida.emSegundos).toBe(100)

    progresso = progresso.concluirESelecionarProximaAula()
    expect(progresso.duracaoAssistida.emSegundos).toBe(300)

    progresso = progresso.concluirESelecionarProximaAula()
    expect(progresso.duracaoAssistida.emSegundos).toBe(600)
})

test("Deve selecionar aula pela última aula iniciada", () => {
    const aulas = [
        ProgressoAulaBuilder.criar().naoIniciado().agora(),
        ProgressoAulaBuilder.criar()
            .comDataInicio(new Date(2023, 2, 7))
            .agora(),
        ProgressoAulaBuilder.criar().naoIniciado().agora(),
        ProgressoAulaBuilder.criar()
            .comDataInicio(new Date(2023, 2, 1))
            .agora(),
        ProgressoAulaBuilder.criar().naoIniciado().agora(),
        ProgressoAulaBuilder.criar()
            .comDataInicio(new Date(2023, 2, 17))
            .agora(),
        ProgressoAulaBuilder.criar().naoIniciado().agora(),
    ]
    const progresso = ProgressoCursoBuilder.criar()
        .comAulas(aulas.map((a) => a.props))
        .semAulaSelecionada()
        .agora()
    expect(progresso.aulaSelecionada.id.valor).toBe(progresso.aulas[5].id.valor)
})

test("Deve selecionar última aula iniciada", () => {
    const aulas = [
        ProgressoAulaBuilder.criar().naoConcluido().agora(),
        ProgressoAulaBuilder.criar().iniciado().agora(),
        ProgressoAulaBuilder.criar().iniciado().agora(),
    ]
    const progresso = ProgressoCursoBuilder.criar()
        .comAulas(aulas.map((a) => a.props))
        .semAulaSelecionada()
        .agora()
    expect(progresso.aulaSelecionada.id.valor).toBe(progresso.aulas[2].id.valor)
})

test("Deve ignorar seleção de aula já selecionada", () => {
    const progresso = ProgressoCursoBuilder.criar().agora()
    const novoProgresso = progresso.selecionarAula(progresso.aulas[0].id.valor)
    expect(novoProgresso).toBe(progresso)
})

test("Deve ignorar selecionar próxima aula quando a última estiver selecionada", () => {
    const aulas = ProgressoAulaBuilder.criarListaCom(10)
    const progresso = ProgressoCursoBuilder.criar()
        .comAulas(aulas.map((a) => a.props))
        .agora()
        .selecionarAula(aulas[9].id.valor)
    const novoProgresso = progresso.selecionarProximaAula()
    expect(novoProgresso).toBe(progresso)
})

test("Deve ignorar seleção de aula não existente", () => {
    const progresso = ProgressoCursoBuilder.criar().agora()
    const novoProgresso = progresso.selecionarAula("123")
    expect(novoProgresso).toBe(progresso)
})

test("Deve calcular o duração total", () => {
    const progresso = ProgressoCursoBuilder.criar()
        .comAulas(aulas)
        .semAulaSelecionada()
        .agora()
    expect(progresso.duracaoTotal.emSegundos).toBe(1500)
})

test("Deve calcular o percentual zero de progresso", () => {
    const progresso = ProgressoCursoBuilder.criar().comAulas(aulas).agora()
    expect(progresso.percentualAssistido).toBe(0)
})

test("Deve selecionar a primeira aula por padrão", () => {
    const progresso = ProgressoCursoBuilder.criar()
        .semAulaSelecionada()
        .comAulas(aulas)
        .agora()
    expect(progresso.aulaSelecionada?.id).toBeDefined()
})

test("Deve concluir curso", () => {
    const progresso = ProgressoCursoBuilder.criar().comAulas(aulas).agora()
    expect(progresso.percentualAssistido).toBe(0)
    expect(progresso.concluido).toBe(false)

    const progressoConcluido = progresso.concluirCurso()
    expect(progressoConcluido.percentualAssistido).toBe(100)
    expect(progressoConcluido.concluido).toBe(true)
})

test("Deve retornar o mesmo curso ao tentar concluir mais de uma vez", () => {
    const progresso = ProgressoCursoBuilder.criar()
        .comAulas(aulas)
        .agora()
        .concluirCurso()
    expect(progresso.concluirAulaAtual()).toBe(progresso)
    expect(progresso.concluirCurso()).toBe(progresso)
})

test("Deve selecionar progresso por id", () => {
    const progresso = ProgressoCursoBuilder.criar().semData().comAulas(aulas).agora()
    expect(progresso.progressoAula(aulas[2].id!)!.id.valor).toBe(aulas[2].id!)
    expect(progresso.progressoAula(aulas[2].aula!.id!)!.id.valor).toBe(aulas[2].id!)
    expect(progresso.progressoAula("123")).toBeUndefined()
})

test("Deve iniciar aula atual", () => {
    const progresso = ProgressoCursoBuilder.criar().comAulas(aulas).agora()
    const novo = progresso.iniciarAulaAtual()
    expect(novo.aulas[0].iniciado).toBeTruthy()
})

test("Deve zerar conclusão de uma aula", () => {
    const progresso = ProgressoCursoBuilder.criar().agora().concluirCurso()
    expect(progresso.concluido).toBeTruthy()

    const novoProgresso = progresso.zerarAula(progresso.aulas[0].id.valor)
    expect(novoProgresso.concluido).toBeFalsy()
    expect(novoProgresso.aulas[0].concluido).toBeFalsy()
})

test("Deve alternar conclusão de uma aula", () => {
    const progresso = ProgressoCursoBuilder.criar().agora().concluirCurso()
    const novoProgresso = progresso.alternarAula(progresso.aulas[0].id.valor)
    expect(novoProgresso.concluido).toBeFalsy()
    expect(novoProgresso.aulas[0].concluido).toBeFalsy()

    const maisNovoProgresso = novoProgresso.alternarAula(progresso.aulas[0].id.valor)
    expect(maisNovoProgresso.concluido).toBeTruthy()
    expect(maisNovoProgresso.aulas[0].concluido).toBeTruthy()
})

test("Deve ignorar alternar conclusão de uma aula com id inexistente", () => {
    const progresso = ProgressoCursoBuilder.criar().agora()
    const novoProgresso = progresso.alternarAula("blabla")
    expect(novoProgresso).toBe(progresso)
})

test("Deve retornar aulas não encontradas entre duas versões", () => {
    const curso = CursoBuilder.criar().agora()
    const progresso = ProgressoCursoBuilder.criar().comCurso(curso).agora()

    const cursoMenor = curso
        .excluirAula(curso.aulas.todas[0])
        .excluirAula(curso.aulas.todas[1])
    const progressoMenor = ProgressoCursoBuilder.criar().comCurso(cursoMenor).agora()

    const aulasPraExclusao = progresso.aulasNaoEncontradas(progressoMenor.aulas)
    expect(aulasPraExclusao).toHaveLength(2)
})
