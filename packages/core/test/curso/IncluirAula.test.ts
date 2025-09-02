import { IncluirAula } from "../../src"
import AulaBuilder from "../data/AulaBuilder"
import CursoBuilder from "../data/CursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"

test("Deve executar IncluirAula como administrador", async () => {
    const curso = CursoBuilder.criar(1).agora()
    const usuario = UsuarioBuilder.criar().admin().agora()
    const aula = AulaBuilder.criar().comNome('Nova aula').agora()
    const casoDeUso = new IncluirAula()
    const novoCurso = await casoDeUso.executar({ curso, aula, posicao: 0 }, usuario)
    expect(novoCurso.aulas.todas[0].id.valor).toBe(aula.id.valor)
})
