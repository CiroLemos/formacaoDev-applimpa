import { IconSettings } from "@tabler/icons-react"
import Titulo from "@/components/shared/Titulo"

export default function Page() {
    return (
        <div className="flex flex-col gap-10">
            <Titulo
                principal="Perfil de Usuário"
                secundario="Edite suas informações de perfil"
                icone={<IconSettings />}
            />
            <div className="flex gap-5">
                
            </div>
        </div>
    )
}
