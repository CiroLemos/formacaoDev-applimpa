"use client"
import { useRouter } from "next/navigation"
import useAutenticacao from "@/data/hooks/useAutenticacao"

interface ForcarUsuarioAutenticadoProps {
    admin?: boolean
    children: any
}

export default function ForcarUsuarioAutenticado(props: ForcarUsuarioAutenticadoProps) {
    const router = useRouter()
    const { usuarioAutenticado, carregando } = useAutenticacao()

    if (carregando) return null

    if (!usuarioAutenticado) {
        router.push("/autenticacao")
        return null
    }

    if(props.admin && !usuarioAutenticado.admin) {
        router.push("/")
        return null
    }

    return props.children
}
