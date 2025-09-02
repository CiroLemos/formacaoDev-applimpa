import Validador from "../utils/Validador"

export default class Duracao {
    static readonly UM_MINUTO: number = 60
    static readonly UMA_HORA: number = 3600

    constructor(
        readonly emSegundos: number = 0,
        readonly minimo = 0,
        atributo?: string,
    ) {
        this.emSegundos = emSegundos
        Validador.valor(emSegundos, atributo).naoNulo().maiorOuIgualQue(minimo).lancarSeErro()
    }

    somar(duracao: Duracao): Duracao {
        return new Duracao(this.emSegundos + duracao.emSegundos)
    }

    get formatada(): string {
        return this.emSegundos < 3600 ? this.emMS : this.emHM
    }

    get emHMS() {
        const { horas, minutos, segundos } = this.partes
        const h = horas.toString().padStart(2, '0')
        const m = minutos.toString().padStart(2, '0')
        const s = segundos.toString().padStart(2, '0')
        if (horas) return `${h}h ${m}m ${s}s`
        if (minutos) return `${m}m ${s}s`
        return `${s}s`
    }

    get emHM() {
        const { horas, minutos } = this.partes
        const h = horas.toString().padStart(2, '0')
        const m = minutos.toString().padStart(2, '0')
        if (horas) return `${h}h ${m}m`
        return `${m}m`
    }

    get emMS() {
        const { horas, minutos, segundos } = this.partes
        const totalMinutos = horas * 60 + minutos
        const m = totalMinutos.toString().padStart(2, '0')
        const s = segundos.toString().padStart(2, '0')
        return `${m}m ${s}s`
    }

    

    get partes() {
        return {
            horas: Math.floor(this.emSegundos / Duracao.UMA_HORA),
            minutos: Math.floor((this.emSegundos % Duracao.UMA_HORA) / Duracao.UM_MINUTO),
            segundos: this.emSegundos % Duracao.UM_MINUTO,
        }
    }

    get zerada(): boolean {
        return this.emSegundos === 0
    }

    igual(duracao: Duracao): boolean {
        return this.emSegundos === duracao.emSegundos
    }

    diferente(duracao: Duracao): boolean {
        return !this.igual(duracao)
    }
}
