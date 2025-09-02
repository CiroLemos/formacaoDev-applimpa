"use client"
import { AppShell, Burger, Group } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { IconSchool } from "@tabler/icons-react"
import MenuPrincipal from "./MenuPrincipal"
import Mensagens from "./Mensagens"
import ForcarUsuarioAutenticado from "../auth/ForcarUsuarioAutenticado"
import MenuUsuario from "./MenuUsuario"

export interface PaginaProps {
    admin?: boolean
    children: any
}
export default function Pagina(props: PaginaProps) {
    const [mobileOpened, { toggle: toggleMobile }] = useDisclosure()
    const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true)

    return (
        <ForcarUsuarioAutenticado admin={props.admin}>
            <AppShell
                header={{ height: 60 }}
                navbar={{
                    width: 300,
                    breakpoint: "sm",
                    collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
                }}
                padding="md"
            >
                <AppShell.Header className="flex justify-between items-center">
                    <Group h="100%" px="md">
                        <Burger
                            opened={mobileOpened}
                            onClick={toggleMobile}
                            hiddenFrom="sm"
                            size="sm"
                        />
                        <Burger
                            opened={desktopOpened}
                            onClick={toggleDesktop}
                            visibleFrom="sm"
                            size="sm"
                        />
                        <div className="flex items-center gap-2">
                            <IconSchool size={30} />
                            <span>Plataforma EAD</span>
                        </div>
                    </Group>
                    <MenuUsuario />
                </AppShell.Header>
                <AppShell.Navbar p="md">
                    <MenuPrincipal />
                </AppShell.Navbar>
                <AppShell.Main className="bg-black">
                    {props.children}
                    <div className="absolute top-20 right-4">
                        <Mensagens />
                    </div>
                </AppShell.Main>
            </AppShell>
        </ForcarUsuarioAutenticado>
    )
}
