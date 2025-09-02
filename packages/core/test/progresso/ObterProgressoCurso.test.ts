import { ObterProgressoCurso } from "../../src"
import Id from "../../src/shared/Id"
import CursoBuilder from "../data/CursoBuilder"
import ProgressoCursoBuilder from "../data/ProgressoCursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"
import RepositorioCursoMock from "../mock/RepositorioCursoMock"
import RepositorioProgressoMock from "../mock/RepositorioProgressoMock"
import Teste from "../utils/Teste"

test("Deve executar ObterProgressoCurso com id inválido", async () => {
    const usuario = UsuarioBuilder.criar().agora()
    const casoDeUso = new ObterProgressoCurso(
        new RepositorioProgressoMock(),
        new RepositorioCursoMock(),
    )

    await Teste.comErroSinc(() => casoDeUso.executar("123", usuario), {
        codigo: "CURSO_ID_INVALIDO",
    })
})

test("Deve executar ObterProgressoCurso com id válido", async () => {
    const usuario = UsuarioBuilder.criar().agora()
    const casoDeUso = new ObterProgressoCurso(
        new RepositorioProgressoMock(),
        new RepositorioCursoMock(),
    )
    await Teste.comErroSinc(() => casoDeUso.executar(Id.novo.valor, usuario), {
        codigo: "CURSO_NAO_ENCONTRADO",
    })
})

test("Deve retornar novo progresso", async () => {
    const id = Id.novo.valor
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().comId(id).agora()

    const casoDeUso = new ObterProgressoCurso(
        new RepositorioProgressoMock(),
        new RepositorioCursoMock([curso]),
    )
    const novoCurso = await casoDeUso.executar(id, usuario)
    expect(novoCurso).toBeDefined()
})

test("Deve retornar progresso com id existente", async () => {
    const id = Id.novo.valor
    const usuario = UsuarioBuilder.criar().agora()
    const curso = CursoBuilder.criar().comId(id).agora()
    const progresso = ProgressoCursoBuilder.criar().comCurso(curso).comUsuario(usuario).agora()

    const casoDeUso = new ObterProgressoCurso(
        new RepositorioProgressoMock([progresso]),
        new RepositorioCursoMock([curso]),
    )
    const novoCurso = await casoDeUso.executar(id, usuario)
    expect(novoCurso).toBeDefined()
})
