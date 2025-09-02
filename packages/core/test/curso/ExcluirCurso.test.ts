import { ExcluirCurso } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"
import RepositorioCursoMock from "../mock/RepositorioCursoMock"

test("Deve executar ExcluirCurso como administrador", async () => {
    const curso = CursoBuilder.criar().agora()
    const usuario = UsuarioBuilder.criar().admin().agora()
    const casoDeUso = new ExcluirCurso(new RepositorioCursoMock())
    const cursoExcluido = await casoDeUso.executar(curso.id.valor, usuario)
    expect(cursoExcluido).toBeNull()
})
