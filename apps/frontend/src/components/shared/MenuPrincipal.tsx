import { IconEdit, IconHome2, IconVideo } from "@tabler/icons-react"
import { NavLink } from "@mantine/core"
import useAutenticacao from "@/data/hooks/useAutenticacao"

export default function MenuPrincipal() {
    const { usuarioAutenticado } = useAutenticacao()
    
    return (
        <div>
            <span className="text-xs text-zinc-500">Geral</span>
            <NavLink
                label="Início"
                leftSection={<IconHome2 size={18} stroke={1.5} />}
                href="/"
            />
            <NavLink
                label="Meus Cursos"
                leftSection={<IconVideo size={18} stroke={1.5} />}
                href="/catalogo"
            />
            {usuarioAutenticado?.admin && (
                <>
                    <span className="text-xs text-zinc-500">Administrador</span>
                    <NavLink
                        label="Cursos"
                        leftSection={<IconEdit size={18} stroke={1.5} />}
                        href="/curso"
                    />
                </>
            )}
        </div>
    )
}
