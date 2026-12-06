/**
 * Ouvinte que se reinscreve quando o servidor recusa a leitura por pouco tempo.
 *
 * Caso real (Q3-17): ao abrir um chamado, o app grava o documento no cache e já abre
 * /ajuda/:id. Se o ouvinte chega ao servidor antes da gravação, a regra
 * `resource.data.uid == request.auth.uid` é avaliada num documento que ainda não existe
 * e o Firestore responde "permission-denied", encerrando o ouvinte. A tela mostrava
 * "Solicitação não encontrada" e as mensagens novas não chegavam.
 */
export type Cancelar = () => void

export interface OpcoesRetentativa {
  /** Quantas vezes reinscrever depois do primeiro erro. */
  tentativas?: number
  /** Espera antes da primeira nova tentativa; dobra a cada vez. */
  esperaMs?: number
  /** Quais erros merecem nova tentativa. Padrão: só permissão negada. */
  deveTentar?: (erro: Error) => boolean
  /** Para os testes: substitui setTimeout/clearTimeout. */
  agendar?: (fn: () => void, ms: number) => unknown
  desagendar?: (id: unknown) => void
}

export function erroDePermissao(erro: Error): boolean {
  const codigo = (erro as Error & { code?: string }).code
  return codigo === 'permission-denied' || /permission/i.test(erro.message)
}

export function ouvirComRetentativa<T>(
  assinar: (aoReceber: (valor: T) => void, aoErrar: (erro: Error) => void) => Cancelar,
  aoReceber: (valor: T) => void,
  aoErrar: (erro: Error) => void,
  opcoes: OpcoesRetentativa = {},
): Cancelar {
  const {
    tentativas = 5,
    esperaMs = 500,
    deveTentar = erroDePermissao,
    agendar = (fn, ms) => setTimeout(fn, ms),
    desagendar = (id) => clearTimeout(id as ReturnType<typeof setTimeout>),
  } = opcoes

  let cancelado = false
  let restantes = tentativas
  let espera = esperaMs
  let timer: unknown = null
  let cancelarAtual: Cancelar = () => {}

  const iniciar = () => {
    cancelarAtual = assinar(
      // O total de tentativas não volta a zerar ao receber dado: o cache local também
      // entrega dados, e um erro permanente não pode virar repetição sem fim.
      (valor) => {
        if (!cancelado) aoReceber(valor)
      },
      (erro) => {
        if (cancelado) return
        if (restantes > 0 && deveTentar(erro)) {
          restantes -= 1
          const ms = espera
          espera *= 2
          timer = agendar(() => {
            timer = null
            if (!cancelado) iniciar()
          }, ms)
          return
        }
        aoErrar(erro)
      },
    )
  }

  iniciar()

  return () => {
    cancelado = true
    if (timer !== null) desagendar(timer)
    cancelarAtual()
  }
}
