import { describe, expect, it, vi } from 'vitest'
import { erroDePermissao, ouvirComRetentativa } from './retentativa'

function negado() {
  return Object.assign(new Error('Missing or insufficient permissions.'), { code: 'permission-denied' })
}

/** Ouvinte falso: cada inscrição guarda os callbacks para o teste disparar. */
function fonteFalsa() {
  const inscricoes: { ok: (v: string) => void; erro: (e: Error) => void; cancelada: boolean }[] = []
  const assinar = (ok: (v: string) => void, erro: (e: Error) => void) => {
    const i = { ok, erro, cancelada: false }
    inscricoes.push(i)
    return () => {
      i.cancelada = true
    }
  }
  return { assinar, inscricoes }
}

function relogioFalso() {
  const fila: { fn: () => void; ms: number }[] = []
  return {
    fila,
    agendar: (fn: () => void, ms: number) => fila.push({ fn, ms }),
    desagendar: vi.fn(),
    rodar: () => fila.shift()!.fn(),
  }
}

describe('ouvirComRetentativa (Q3-17)', () => {
  it('chamado recém-criado: permissão negada no início e depois o documento chega', () => {
    const fonte = fonteFalsa()
    const relogio = relogioFalso()
    const recebidos: string[] = []
    const erros: Error[] = []
    ouvirComRetentativa(fonte.assinar, (v) => recebidos.push(v), (e) => erros.push(e), relogio)

    // Cache local entrega o chamado; o servidor recusa porque a criação ainda não chegou lá.
    fonte.inscricoes[0].ok('do cache')
    fonte.inscricoes[0].erro(negado())
    expect(erros).toEqual([])
    expect(relogio.fila[0].ms).toBe(500)

    relogio.rodar()
    expect(fonte.inscricoes).toHaveLength(2)
    fonte.inscricoes[1].ok('do servidor')
    expect(recebidos).toEqual(['do cache', 'do servidor'])
    expect(erros).toEqual([])
  })

  it('desiste depois das tentativas e avisa o erro, com espera dobrando', () => {
    const fonte = fonteFalsa()
    const relogio = relogioFalso()
    const erros: Error[] = []
    ouvirComRetentativa(fonte.assinar, () => {}, (e) => erros.push(e), { ...relogio, tentativas: 3, esperaMs: 100 })

    const esperas: number[] = []
    for (let i = 0; i < 3; i++) {
      fonte.inscricoes[i].erro(negado())
      esperas.push(relogio.fila[0].ms)
      relogio.rodar()
    }
    fonte.inscricoes[3].erro(negado())
    expect(esperas).toEqual([100, 200, 400])
    expect(erros).toHaveLength(1)
    expect(fonte.inscricoes).toHaveLength(4)
  })

  it('erro que não é de permissão vai direto para quem chamou', () => {
    const fonte = fonteFalsa()
    const relogio = relogioFalso()
    const erros: Error[] = []
    ouvirComRetentativa(fonte.assinar, () => {}, (e) => erros.push(e), relogio)
    fonte.inscricoes[0].erro(new Error('unavailable'))
    expect(erros).toHaveLength(1)
    expect(relogio.fila).toHaveLength(0)
  })

  it('cancelar para o ouvinte atual e a tentativa agendada', () => {
    const fonte = fonteFalsa()
    const relogio = relogioFalso()
    const cancelar = ouvirComRetentativa(fonte.assinar, () => {}, () => {}, relogio)
    fonte.inscricoes[0].erro(negado())
    cancelar()
    expect(relogio.desagendar).toHaveBeenCalledTimes(1)
    relogio.rodar()
    expect(fonte.inscricoes).toHaveLength(1)
    expect(fonte.inscricoes[0].cancelada).toBe(true)
  })

  it('reconhece o erro de permissão do Firestore', () => {
    expect(erroDePermissao(negado())).toBe(true)
    expect(erroDePermissao(new Error('offline'))).toBe(false)
  })
})
