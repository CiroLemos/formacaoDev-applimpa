import { ObterCursoPorId } from "../../src"
import Id from "../../src/shared/Id"
import CursoBuilder from "../data/CursoBuilder"
import RepositorioCursoMock from "../mock/RepositorioCursoMock"

test("Deve executar ObterCursoPorId com id inválido", async () => {
    const casoDeUso = new ObterCursoPorId(new RepositorioCursoMock())
    const novoCurso = await casoDeUso.executar("123")
    expect(novoCurso).toBeNull()
})

test("Deve executar ObterCursoPorId com id válido", async () => {
    const casoDeUso = new ObterCursoPorId(new RepositorioCursoMock())
    const novoCurso = await casoDeUso.executar(Id.novo.valor)
    expect(novoCurso).toBeNull()
})

test("Deve retornar curso com id existente", async () => {
    const id = Id.novo.valor
    const repositorio = new RepositorioCursoMock([CursoBuilder.criar().comId(id).agora()])
    const casoDeUso = new ObterCursoPorId(repositorio)
    const novoCurso = await casoDeUso.executar(id)
    expect(novoCurso).toBeDefined()
})
