import CasoDeUsoAdmin from "../../src/shared/CasoDeUsoAdmin"
import UsuarioBuilder from "../data/UsuarioBuilder"
import Teste from "../utils/Teste"

class AoCubo extends CasoDeUsoAdmin<number, number> {
    async executarComoAdmin(valor: number): Promise<number> {
        return Math.pow(valor, 3)
    }
}

test("Deve lançar erro com usuário vazio", () => {
    const casoDeUso = new AoCubo()
    Teste.comErro(() => casoDeUso.executar(2), {
        codigo: "USUARIO_SEM_PERMISSAO",
    })
})

test("Deve lançar erro com usuário não admin", () => {
    const casoDeUso = new AoCubo()
    const usuario = UsuarioBuilder.criar().naoAdmin().agora()
    Teste.comErro(() => casoDeUso.executar(2, usuario), {
        codigo: "USUARIO_SEM_PERMISSAO",
    })
})

test("Deve executar com usuário admin", async () => {
    const casoDeUso = new AoCubo()
    const usuario = UsuarioBuilder.criar().admin().agora()
    expect(casoDeUso.executar(2, usuario)).resolves.toBe(8)
})
