import CursoBuilder from "../data/CursoBuilder"
import AulaBuilder from "../data/AulaBuilder"

test("Deve calcular duração do curso", () => {
    const aulas = [
        AulaBuilder.criar("Aula #1").comDuracao(63).comOrdem(1).agora(),
        AulaBuilder.criar("Aula #2").comDuracao(1007).comOrdem(2).agora(),
        AulaBuilder.criar("Aula #3").comDuracao(3784).comOrdem(3).agora(),
    ]

    const curso = CursoBuilder.criar().comAulas(aulas).agora()
    expect(curso.props.duracao).toBe(4854)
    expect(curso.duracao.emSegundos).toBe(4854)
    expect(curso.duracao.emHMS).toBe("01h 20m 54s")
})

test("Deve recalcular duração e qtde de aulas quando tiver capítulos", () => {
    const curso = CursoBuilder.criar()
        .comDuracao(60 * 58)
        .comQuantidadeDeAulas(45)
        .semAulas()
        .agora()
    expect(curso.quantidadeDeAulas.valor).toBe(45)
    expect(curso.duracao.emSegundos).toBe(60 * 58)
})

test("Deve incluir aula na posição informada", () => {
    const curso = CursoBuilder.criar(10).agora()
    const novoCurso = curso.incluirAula(AulaBuilder.criar().comNome("Segunda").agora(), 1)
    expect(novoCurso.aulas.todas[1].nome.completo).toBe("Segunda")
})

test("Deve excluir aula", () => {
    const aulas = AulaBuilder.criarListaCom(10)
    const curso = CursoBuilder.criar().comAulas(aulas).agora()
    const novoCurso = curso.excluirAula(aulas[0]).excluirAula(aulas[1].id)
    expect(novoCurso.aulas.todas).toHaveLength(8)
})

test("Deve alterar aula", () => {
    const aulas = AulaBuilder.criarListaCom(10)
    const curso = CursoBuilder.criar().comAulas(aulas).agora()
    const aulaAlterada = aulas[0].clone({ nome: "Nova Aula" })
    const novoCurso = curso.atualizarAula(aulaAlterada)
    expect(novoCurso.aulas.todas).toHaveLength(10)
    expect(novoCurso.aulas.todas[0].nome.completo).toBe("Nova Aula")
})

test("Deve ignorar alteração de aula inexistente", () => {
    const aulas = AulaBuilder.criarListaCom(10)
    const curso = CursoBuilder.criar().comAulas(aulas).agora()
    const novaAula = AulaBuilder.criar().comNome("Nova Aula").agora()
    const novoCurso = curso.atualizarAula(novaAula)
    expect(novoCurso.aulas.todas).toHaveLength(10)
    expect(novoCurso.aulas.todas[0].nome.completo).not.toBe("Nova Aula")
})

test("Deve ignorar exclusão para id inválido", () => {
    const curso = CursoBuilder.criar().agora()
    const novoCurso = curso.excluirAula("NAO EXISTE")
    expect(novoCurso).toBe(curso)
})

test("Deve alternar visibilidade aula", () => {
    const aulas = AulaBuilder.criarListaCom(10)
    const curso = CursoBuilder.criar().comAulas(aulas).agora()
    const novoCurso = curso.alternarVisibilidadeAula(aulas[0])
    expect(novoCurso.aulas.todas[0].visivel).toBe(!curso.aulas.todas[0].visivel)
})

test("Deve ignorar alternar visibilidade para id inválido", () => {
    const curso = CursoBuilder.criar().agora()
    const novoCurso = curso.alternarVisibilidadeAula("NAO EXISTE")
    expect(novoCurso).toBe(curso)
})

test("Deve mover aula", () => {
    const aulas = AulaBuilder.criarListaCom(10)
    const curso = CursoBuilder.criar().comAulas(aulas).agora()
    const novoCurso = curso.moverAula(aulas[0], 9)
    expect(novoCurso.aulas.todas[9].id.valor).toBe(curso.aulas.todas[0].id.valor)
})

test("Deve ignorar mover para id inválido", () => {
    const curso = CursoBuilder.criar().agora()
    const novoCurso = curso.moverAula("NAO EXISTE", 3)
    expect(novoCurso).toBe(curso)
})

test("Deve calcular duração e quantidade de aulas", () => {
    const aulas = [
        AulaBuilder.criar("Aula 1").comOrdem(1).comDuracao(100).agora(),
        AulaBuilder.criar("Aula 2").comOrdem(2).comDuracao(100).agora(),
        AulaBuilder.criar("Aula 3").comOrdem(3).comDuracao(100).agora(),
    ]
    const curso = CursoBuilder.criar()
        .comAulas(aulas)
        .semDuracao()
        .semQuantidadeDeAulas()
        .agora()
    expect(curso.duracao.emSegundos).toBe(300)
    expect(curso.quantidadeDeAulas.valor).toBe(3)
})

test("Deve criar curso sem aulas, sem quantidade e sem duração com rascunho", () => {
    const curso = CursoBuilder.criar()
        .semAulas()
        .semDuracao()
        .semQuantidadeDeAulas()
        .agora()
    expect(curso.duracao.zerada).toBe(true)
    expect(curso.quantidadeDeAulas.zerada).toBe(true)
    expect(curso.rascunho).toBe(true)
})

test("Deve criar curso modo rascunho", () => {
    const curso = CursoBuilder.criar().rascunho().agora()
    expect(curso.duracao.zerada).toBe(false)
    expect(curso.quantidadeDeAulas.zerada).toBe(false)
    expect(curso.rascunho).toBe(true)
})

test("Deve forçar modo rascunho quando excluir última aula", () => {
    const curso = CursoBuilder.criar(1).publicado().agora()
    expect(curso.duracao.zerada).toBe(false)
    expect(curso.quantidadeDeAulas.zerada).toBe(false)
    expect(curso.rascunho).toBe(false)

    const cursoSemAulas = curso.excluirAula(curso.aulas.todas[0])
    expect(cursoSemAulas.rascunho).toBe(true)
})
