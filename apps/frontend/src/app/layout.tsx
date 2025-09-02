import "./globals.css"
import "@mantine/core/styles.css"
import { Inter } from "next/font/google"
import { MantineProvider } from "@mantine/core"
import { MensagemProvider } from "@/data/contexts/MensagemContext"
import { ProvedorAutenticacao } from "@/data/contexts/ContextoAutenticacao"
import type { Metadata } from "next"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
    title: "Plataforma EAD",
    description: "Plataforma EAD com Arquitetura Limpa",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <MantineProvider defaultColorScheme="dark">
                    <MensagemProvider>
                        <ProvedorAutenticacao>
                            {children}
                        </ProvedorAutenticacao>
                    </MensagemProvider>
                </MantineProvider>
            </body>
        </html>
    )
}
