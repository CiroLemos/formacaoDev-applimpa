import useSalaDeAula from "@/data/hooks/useSalaDeAula"

export default function Player() {
    const { progresso } = useSalaDeAula()

    return progresso?.aulaSelecionada?.aula?.video ? (
        <div className="w-3/4">
            <div className="aspect-w-16 aspect-h-9">
                <iframe
                    src={progresso.aulaSelecionada.aula.video}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    ) : null
}
