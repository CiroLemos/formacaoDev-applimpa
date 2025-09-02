import { CadastroCursoProvider } from "@/data/contexts/CadastroCursoContext"

export default function Layout(props: any) {
    return (
        <div className="flex flex-col p-7">
            <CadastroCursoProvider>{props.children}</CadastroCursoProvider>
        </div>
    )
}
