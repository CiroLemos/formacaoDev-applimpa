"use client"
import { Button, TextInput } from "@mantine/core"
import { useRouter } from "next/navigation"
import useAutenticacao from "@/data/hooks/useAutenticacao"
import useFormAutenticacao from "@/data/hooks/useFormAutenticacao"
import Mensagens from "@/components/shared/Mensagens"

export default function Autenticacao() {
    const router = useRouter()
    const { usuario, modo, alterarUsuario, alternarModo } = useFormAutenticacao()
    const { usuarioAutenticado, registrar, login } = useAutenticacao()

    function alterarAtributo(atributo: string) {
        return (e: any) => {
            alterarUsuario({
                ...usuario,
                [atributo]: e?.target?.value ?? e,
            })
        }
    }

    if (usuarioAutenticado) {
        router.push("/")
        return null
    }

    return (
        <div className="flex flex-col justify-center items-center gap-5 h-screen">
            <h1 className="text-3xl font-black self-center">
                {modo === "login" ? "Entre com a sua conta" : "Cadastre-se na plataforma"}
            </h1>
            <div className="flex flex-col gap-1 w-96">
                {modo === "registro" && (
                    <TextInput
                        label="Nome"
                        value={usuario.nome ?? ""}
                        onChange={alterarAtributo("nome")}
                    />
                )}
                <TextInput
                    label="Email"
                    value={usuario.email ?? ""}
                    onChange={alterarAtributo("email")}
                />
                <TextInput
                    label="Senha"
                    type="password"
                    value={usuario.senha ?? ""}
                    onChange={alterarAtributo("senha")}
                />

                <div className={`flex-1 flex flex-col gap-3 mt-5`}>
                    <Button
                        onClick={() =>
                            modo === "registro" ? registrar(usuario) : login(usuario)
                        }
                    >
                        {modo === "registro" ? "Registrar" : "Login"}
                    </Button>
                    <Button onClick={alternarModo} variant="subtle">
                        {modo === "registro"
                            ? "Já possui conta?"
                            : "Deseja se registrar?"}
                    </Button>
                </div>
            </div>
            <div className="absolute top-4 right-4">
                <Mensagens />
            </div>
        </div>
    )
}
