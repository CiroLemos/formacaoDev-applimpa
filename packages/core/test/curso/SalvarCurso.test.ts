import { SalvarCurso } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"
import RepositorioCursoMock from "../mock/RepositorioCursoMock"

test("Deve executar SalvarCurso", async () => {
    const curso = CursoBuilder.criar().agora()
    const usuario = UsuarioBuilder.criar().admin().agora()
    const casoDeUso = new SalvarCurso(new RepositorioCursoMock())
    const novoCurso = await casoDeUso.executar(curso, usuario)
    expect(novoCurso).toBeDefined()
})
