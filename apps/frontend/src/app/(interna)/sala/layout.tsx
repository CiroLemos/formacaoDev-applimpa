import { SalaDeAulaProvider } from "@/data/contexts/SalaDeAulaContext"

export default function Layout(props: any) {
    return (
        <div className="flex flex-col p-7">
            <SalaDeAulaProvider>{props.children}</SalaDeAulaProvider>
        </div>
    )
}
