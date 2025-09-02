import useAutenticacao from "@/data/hooks/useAutenticacao"
import { Avatar, Button, Menu, Text } from "@mantine/core"
import {
    IconArrowsLeftRight,
    IconLogout,
    IconMessageCircle,
    IconPhoto,
    IconSearch,
    IconSettings,
    IconTrash,
} from "@tabler/icons-react"
import Link from "next/link"

export default function MenuUsuario() {
    const { usuarioAutenticado, logout } = useAutenticacao()
    return (
        <div className="mr-5">
            <Menu shadow="md" width={200}>
                <Menu.Target>
                    <div className="flex gap-2">
                        <div className="flex flex-col">
                            <span className="text-sm font-black text-zinc-400">
                                {usuarioAutenticado?.nome}
                            </span>
                            <span className="text-xs text-zinc-400">
                                {usuarioAutenticado?.email}
                            </span>
                        </div>
                        <Avatar></Avatar>
                    </div>
                </Menu.Target>
                <Menu.Dropdown>
                    <Menu.Label>Usuário</Menu.Label>
                    <Link href="/usuario">
                        <Menu.Item leftSection={<IconSettings size={20} />}>
                            Settings
                        </Menu.Item>
                    </Link>
                    <Menu.Divider />
                    <Menu.Label>Sistema</Menu.Label>
                    <Menu.Item
                        color="red"
                        leftSection={<IconLogout size={20} />}
                        onClick={logout}
                    >
                        Sair da Aplicação
                    </Menu.Item>
                </Menu.Dropdown>
            </Menu>
        </div>
    )
}
