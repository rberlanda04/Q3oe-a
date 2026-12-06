import { describe, expect, it, vi } from 'vitest'
import { MODELOS } from '../domain/templates'
import { calculadoraPorSlug } from './calculadoras'
import { caminhoGuia, GUIAS, guiaDePrecoDaProfissao, guiaPorCaminho, linkContaDoGuia, linkGeradorDoGuia } from './guias'
import { CAMINHO_GERADOR, headDaPagina, PAGINAS_SEO, sitemapXml } from './paginas'

vi.mock('../lib/firebase', () => ({ db: {} }))

describe('guias de preço e de como fazer', () => {
  it('publica os guias nos endereços do rascunho', () => {
    expect(GUIAS.map(caminhoGuia)).toEqual([
      '/quanto-cobrar/pintura-por-m2',
      '/como-fazer/orcamento-de-servico',
      '/quanto-cobrar/eletricista-por-ponto',
      '/quanto-cobrar/marido-de-aluguel',
      '/quanto-cobrar/pedreiro-diaria-ou-m2',
      '/como-fazer/orcamento-pelo-whatsapp',
      '/quanto-cobrar/instalacao-de-ar-condicionado',
      '/como-fazer/recibo-de-prestacao-de-servico',
      '/como-fazer/orcamento-de-reforma',
      '/quanto-cobrar/encanador',
      '/quanto-cobrar/jardinagem',
      '/quanto-cobrar/gesso-e-drywall-por-m2',
      '/quanto-cobrar/instalacao-de-cameras',
      '/quanto-cobrar/ensaio-fotografico',
    ])
    const sitemap = sitemapXml('2026-11-25')
    for (const g of GUIAS) {
      const pagina = PAGINAS_SEO.find((p) => p.caminho === caminhoGuia(g))!
      expect(pagina.prioridade).toBe(0.8)
      expect(g.titulo.length, g.titulo).toBeLessThanOrEqual(60)
      expect(g.descricao.length, g.descricao).toBeLessThanOrEqual(155)
      expect(sitemap).toContain(`<loc>https://www.q3orca.com.br${caminhoGuia(g)}</loc><lastmod>2026-11-25</lastmod><priority>0.8</priority>`)
      const json = JSON.parse(headDaPagina(pagina).match(/<script type="application\/ld\+json">(.*)<\/script>/)![1])
      const faq = json['@graph'].find((d: { '@type': string }) => d['@type'] === 'FAQPage')
      expect(faq.mainEntity).toHaveLength(g.perguntas.length)
      expect(g.perguntas.length).toBeGreaterThanOrEqual(3)
      expect(g.perguntas.length).toBeLessThanOrEqual(5)
    }
  })

  it('não mostra preço em reais no texto (nenhum valor inventado)', () => {
    for (const g of GUIAS) {
      const texto = JSON.stringify(g)
      expect(texto, g.slug).not.toMatch(/R\$\s*\d/)
      expect(texto, g.slug).not.toMatch(/[—–]/)
    }
  })

  it('cada guia leva a uma profissão que existe e a páginas que existem', () => {
    const ids = MODELOS.map((m) => m.id)
    const caminhos = PAGINAS_SEO.map((p) => p.caminho)
    for (const g of GUIAS) {
      if (g.profissao) expect(ids, g.slug).toContain(g.profissao)
      for (const [, caminho] of g.relacionados) expect(caminhos, `${g.slug} → ${caminho}`).toContain(caminho)
      expect(new Set(g.relacionados.map(([, c]) => c)).size, g.slug).toBe(g.relacionados.length)
    }
  })

  it('leva ao gerador com a profissão e o utm do SEO', () => {
    const [pintura, servico] = GUIAS
    expect(linkGeradorDoGuia(pintura, 'pintor')).toBe(`${CAMINHO_GERADOR}?profissao=pintor&utm_source=site&utm_medium=seo&utm_campaign=pintura-por-m2`)
    expect(pintura.profissao).toBe('pintor')
    expect(servico.profissao).toBeUndefined()
    const ids = MODELOS.map((m) => m.id)
    for (const id of servico.escolhas ?? []) expect(ids).toContain(id)
    expect(servico.escolhas?.length).toBeGreaterThan(3)
  })

  it('todo guia tem uma chamada: profissão, escolha de profissão ou conta grátis', () => {
    const ids = MODELOS.map((m) => m.id)
    for (const g of GUIAS) {
      const chamadas = [g.profissao, g.escolhas?.length, g.conta].filter(Boolean)
      expect(chamadas, g.slug).toHaveLength(1)
      for (const id of g.escolhas ?? []) expect(ids, g.slug).toContain(id)
    }
    expect(GUIAS.find((g) => g.slug === 'instalacao-de-ar-condicionado')?.profissao).toBe('ar-condicionado')
    expect(GUIAS.find((g) => g.slug === 'orcamento-de-reforma')?.profissao).toBe('pedreiro')
  })

  it('o recibo leva a criar a conta grátis, com o utm do SEO', () => {
    const recibo = GUIAS.find((g) => g.slug === 'recibo-de-prestacao-de-servico')!
    expect(recibo.conta).toBe(true)
    expect(linkContaDoGuia(recibo)).toBe('/entrar?modo=criar&utm_source=site&utm_medium=seo&utm_campaign=recibo-de-prestacao-de-servico')
  })

  it('parte 3 (Q3-SEO3): guias de preço das profissões mais vistas, com link a partir do modelo', () => {
    const esperado = {
      encanador: '/quanto-cobrar/encanador',
      jardinagem: '/quanto-cobrar/jardinagem',
      gesseiro: '/quanto-cobrar/gesso-e-drywall-por-m2',
      cftv: '/quanto-cobrar/instalacao-de-cameras',
      fotografo: '/quanto-cobrar/ensaio-fotografico',
      pedreiro: '/quanto-cobrar/pedreiro-diaria-ou-m2',
    } as const
    for (const [profissao, caminho] of Object.entries(esperado)) {
      expect(caminhoGuia(guiaDePrecoDaProfissao(profissao as keyof typeof esperado)!)).toBe(caminho)
    }
    expect(guiaDePrecoDaProfissao('teatro')).toBeUndefined()
    // Todo guia novo aponta para o modelo da própria profissão.
    for (const id of Object.keys(esperado)) {
      const g = guiaDePrecoDaProfissao(id as keyof typeof esperado)!
      expect(g.relacionados.some(([, c]) => c.startsWith('/modelo-de-orcamento/')), g.slug).toBe(true)
    }
  })

  it('acha o guia pelo endereço, com ou sem barra no fim', () => {
    expect(guiaPorCaminho('/quanto-cobrar/pintura-por-m2/')?.slug).toBe('pintura-por-m2')
    expect(guiaPorCaminho('/como-fazer/pintura-por-m2')).toBeUndefined()
  })
})

describe('calculadora do valor da hora reforçada para a busca de autônomo e MEI', () => {
  it('título, descrição e FAQ do rascunho, sem preço inventado', () => {
    const c = calculadoraPorSlug('valor-da-hora')!
    expect(c.titulo).toBe('Quanto cobrar por hora como autônomo ou MEI')
    expect(c.descricao.length).toBeLessThanOrEqual(155)
    expect(c.descricao).toMatch(/DAS do MEI/)
    expect(c.perguntas.some(([p]) => /MEI/.test(p))).toBe(true)
    expect(JSON.stringify(c)).not.toMatch(/R\$\s*\d|[—–]/)
  })

  it('leva aos guias de preço e ao gerador com a profissão e o utm do SEO', () => {
    const c = calculadoraPorSlug('valor-da-hora')!
    const caminhos = PAGINAS_SEO.map((p) => p.caminho)
    const links = (c.relacionados ?? []).map(([, l]) => l)
    for (const l of links.filter((l) => !l.includes('?'))) expect(caminhos).toContain(l)
    expect(links).toContain(`${CAMINHO_GERADOR}?profissao=outro&utm_source=site&utm_medium=seo&utm_campaign=valor-da-hora`)
    expect(links.filter((l) => l.startsWith('/quanto-cobrar/')).length).toBeGreaterThanOrEqual(3)
  })
})
