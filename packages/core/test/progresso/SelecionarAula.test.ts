import { SelecionarAula } from "../../src"
import ProgressoCursoBuilder from "../data/ProgressoCursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"
import Teste from "../utils/Teste"

test("Deve executar SelecionarAula", async () => {
    const usuario = UsuarioBuilder.criar().agora()
    const progresso = ProgressoCursoBuilder.criar(3).comUsuario(usuario).agora()
    const idAula = progresso.aulas[1].id.valor
    const casoDeUso = new SelecionarAula()
    const novoProgresso = await casoDeUso.executar({ progresso, idAula }, usuario)
    expect(novoProgresso.aulaSelecionada.id.valor).toBe(idAula)
})

test("Deve lançar erro de permissão negada", async () => {
    const usuarioProgresso = UsuarioBuilder.criar().agora()
    const usuario = UsuarioBuilder.criar().agora()
    const progresso = ProgressoCursoBuilder.criar(3).comUsuario(usuarioProgresso).agora()
    const idAula = progresso.aulas[1].id.valor
    const casoDeUso = new SelecionarAula()

    await Teste.comErroSinc(() => casoDeUso.executar({ progresso, idAula }, usuario), {
        codigo: "USUARIO_SEM_PERMISSAO",
    })
})
