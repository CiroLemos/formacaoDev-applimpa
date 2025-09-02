import { AlternarVisibilidadeAula } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"

test("Deve executar AlternarVisibilidadeAula como administrador", async () => {
    const curso = CursoBuilder.criar().agora()
    const usuario = UsuarioBuilder.criar().admin().agora()
    const idAula = curso.aulas.todas[7].id.valor
    const casoDeUso = new AlternarVisibilidadeAula()
    const novoCurso = await casoDeUso.executar({ curso, idAula }, usuario)
    expect(novoCurso.aulas.todas[7].visivel).toBe(!curso.aulas.todas[7].visivel)
})
