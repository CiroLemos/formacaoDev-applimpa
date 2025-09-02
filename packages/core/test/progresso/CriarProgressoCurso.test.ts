import CursoBuilder from "../data/CursoBuilder"
import { faker } from "@faker-js/faker"
import AulaBuilder from "../data/AulaBuilder"
import CriarProgressoCurso from "../../src/progresso/model/CriarProgressoCurso"
import UsuarioBuilder from "../data/UsuarioBuilder"

test("Deve iniciar o progresso com o mesmo número de aulas do curso", () => {
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().agora()
    const progresso = new CriarProgressoCurso(curso).novo(usuario)
    expect(progresso.aulas).toHaveLength(curso.aulas.todas.length)
})

test("Deve iniciar o progresso zerado", () => {
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().agora()
    const progresso = new CriarProgressoCurso(curso).novo(usuario)
    expect(progresso.percentualAssistido).toBe(0)
    expect(progresso.duracaoAssistida.emSegundos).toBe(0)
})

test("Deve iniciar o progresso com a mesma duração do curso", () => {
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().agora()
    const progresso = new CriarProgressoCurso(curso).novo(usuario)
    expect(progresso.duracaoTotal.emSegundos).toBe(curso.duracao.emSegundos)
})

test("Deve sincronizar o progresso com aula alterada", () => {
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().agora()
    const progresso = new CriarProgressoCurso(curso)
        .novo(usuario)
        .iniciarAulaAtual()
        .concluirESelecionarProximaAula()
        .iniciarAulaAtual()
        .concluirESelecionarProximaAula()
        .iniciarAulaAtual()
        .concluirESelecionarProximaAula()

    const novaAula = curso.aulas.todas[0].clone({ duracao: 1000 })
    const novoCurso = curso.atualizarAula(novaAula)

    const progressoNovo = new CriarProgressoCurso(novoCurso).sincronizadoCom(progresso)
    expect(progresso.aulas[0].iniciado).toBe(true)
    expect(progressoNovo.aulas[0].iniciado).toBe(false)
    expect(progressoNovo.aulas[0].duracao.emSegundos).toBe(1000)
})

test("Deve sincronizar o progresso com aula nova", () => {
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().agora()
    const progresso = new CriarProgressoCurso(curso).novo(usuario)

    const novoCurso = curso.incluirAula(AulaBuilder.criar().comDuracao(10000).agora())

    const progressoNovo = new CriarProgressoCurso(novoCurso).sincronizadoCom(progresso)
    expect(novoCurso.duracao.emSegundos - curso.duracao.emSegundos).toBe(10000)
    expect(
        progressoNovo.duracaoTotal.emSegundos - progresso.duracaoTotal.emSegundos,
    ).toBe(10000)
    expect(progressoNovo.aulas.length).toBe(novoCurso.aulas.todas.length)
})

test("Deve limpar data de conclusão do progresso com curso alterado", () => {
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().agora()
    const progresso = new CriarProgressoCurso(curso).novo(usuario).concluirCurso()

    const aulaAlterada = curso.aulas.todas[3].clone({ duracao: 10000 })
    const cursoAlterado = curso.atualizarAula(aulaAlterada)
    const progressoAlterado = new CriarProgressoCurso(cursoAlterado).sincronizadoCom(
        progresso,
    )

    expect(progresso.dataConclusao).toBeDefined()
    expect(progresso.aulas[2].concluido).toBeTruthy()
    expect(progresso.aulas[3].concluido).toBeTruthy()
    expect(progressoAlterado.dataConclusao).toBeNull()
    expect(progressoAlterado.aulas[2].concluido).toBeTruthy()
    expect(progressoAlterado.aulas[3].concluido).toBeFalsy()
})
