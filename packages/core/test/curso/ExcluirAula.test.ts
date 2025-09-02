import { ExcluirAula } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"

test("Deve executar ExcluirAula como administrador", async () => {
    const curso = CursoBuilder.criar().agora()
    const usuario = UsuarioBuilder.criar().admin().agora()
    const idAula = curso.aulas.todas[7].id.valor
    const casoDeUso = new ExcluirAula()
    const novoCurso = await casoDeUso.executar({ curso, idAula }, usuario)
    expect(novoCurso.aulas.todas[7].id.valor).not.toBe(curso.aulas.todas[7].id.valor)
})
