import CasoDeUso from "../../shared/CasoDeUso"
import ProvedorCriptografia from "../provider/ProvedorCriptografia"
import ProvedorToken from "../provider/ProvedorToken"
import RepositorioUsuario from "../provider/RepositorioUsuario"
import Validador from "../../utils/Validador"
import Email from "../../shared/Email"

export type Entrada = { email: string; senha: string }

export default class LoginUsuario implements CasoDeUso<Entrada, string> {
    constructor(
        private repo: RepositorioUsuario,
        private provedorCripto: ProvedorCriptografia,
        private provedorToken: ProvedorToken,
    ) {}

    async executar(entrada: Entrada): Promise<string> {
        const email = new Email(entrada.email, "email")
        const usuario = await this.repo.obterPorEmail(email.valor)

        if (!usuario) Validador.lancarErro("USUARIO_NAO_EXISTE")

        const mesmaSenha = this.provedorCripto.comparar(
            entrada.senha,
            usuario.senha!.valor,
        )

        if (!mesmaSenha) Validador.lancarErro("SENHA_INCORRETA")

        return this.provedorToken.gerar({
            id: usuario.id.valor,
            nome: usuario.nome.completo,
            email: usuario.email.valor,
            admin: usuario.admin,
        })
    }
}
