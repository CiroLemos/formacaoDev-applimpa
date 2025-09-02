import { ProvedorToken } from "../../src"

export default class ProvedorTokenMock implements ProvedorToken {
    gerar(payload: string | object): string {
        return JSON.stringify(payload)
    }
    validar(token: string): string | object {
        return JSON.parse(token)
    }
}
