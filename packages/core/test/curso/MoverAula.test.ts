import { MoverAula } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"

test("Deve executar MoverAula como administrador", async () => {
    const curso = CursoBuilder.criar(3).agora()
    const usuario = UsuarioBuilder.criar().admin().agora()
    const idAula = curso.aulas.todas[1].id.valor
    const casoDeUso = new MoverAula()
    const novoCurso = await casoDeUso.executar({ curso, idAula, delta: 1 }, usuario)
    expect(novoCurso.aulas.todas[2].id.valor).toBe(curso.aulas.todas[1].id.valor)
})
