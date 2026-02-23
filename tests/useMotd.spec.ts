import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useMotd } from '../src/composables/useMotd'

// Mock das funções de navegador que não existem no Node.js puro
global.URL.createObjectURL = vi.fn(() => 'blob:mock-url')
global.URL.revokeObjectURL = vi.fn()

describe('useMotd (Domain Logic)', () => {
  let motd: ReturnType<typeof useMotd>

  beforeEach(() => {
    // Resetamos o estado da URL
    window.location.hash = ''
    motd = useMotd()
    // Limpamos o estado global dos componentes antes de cada teste para evitar interferências
    motd.components.value = []
  })

  describe('Gerenciamento de Estado (CRUD)', () => {
    it('deve adicionar um novo parágrafo corretamente', () => {
      motd.addParagraph()
      expect(motd.components.value.length).toBe(1)
      expect(motd.components.value[0].type).toBe('paragraph')
      expect(motd.components.value[0].textColor).toBe('37') // Cor padrão (Branco)
    })

    it('deve remover um componente pelo índice', () => {
      motd.addParagraph()
      motd.addInfoPanel()
      expect(motd.components.value.length).toBe(2)

      motd.removeComponent(0) // Remove o parágrafo
      expect(motd.components.value.length).toBe(1)
      expect(motd.components.value[0].type).toBe('info')
    })

    it('deve reordenar componentes (Subir e Descer)', () => {
      motd.addParagraph() // index 0
      motd.addTable()     // index 1

      // Mover a Tabela para cima
      motd.moveUp(1)
      expect(motd.components.value[0].type).toBe('table')
      expect(motd.components.value[1].type).toBe('paragraph')

      // Mover a Tabela para baixo novamente
      motd.moveDown(0)
      expect(motd.components.value[0].type).toBe('paragraph')
      expect(motd.components.value[1].type).toBe('table')
    })
  })

  describe('Motor de Geração (Bash Strategy)', () => {
    it('deve gerar corretamente o comando echo para um Parágrafo ANSI', () => {
      motd.components.value = [{
        id: 'test-1',
        type: 'paragraph',
        content: 'Teste de Sistema',
        textColor: '32' // Verde
      }]

      const output = motd.generatedOutputs.value.bash
      expect(output).toContain('echo -e "\\e[32mTeste de Sistema\\e[0m"')
    })

    it('deve gerar a lógica de Tabela usando printf para não quebrar o layout', () => {
      motd.components.value = [{
        id: 'test-2',
        type: 'table',
        title: 'STATUS',
        titleColor: '36',
        borderColor: '34',
        textColor: '37',
        headers: ['Componente', 'Status'],
        rows: [['API', 'Online']]
      }]

      const output = motd.generatedOutputs.value.bash
      // Verifica a renderização do título da tabela
      expect(output).toContain('echo -e "\\e[1;36m=== STATUS ===\\e[0m"')
      // Verifica se está usando o printf para o alinhamento das colunas
      expect(output).toContain('printf')
      expect(output).toContain('"API" "Online"')
    })
  })

  describe('Sincronização de URL (State Sync)', () => {
    it('deve gerar uma URL base64 contendo o estado atual', () => {
      motd.addParagraph()
      motd.components.value[0].content = 'Sync Test'
      
      const shareUrl = motd.getShareableUrl()
      expect(shareUrl).toContain(window.location.origin)
      expect(shareUrl).toContain('#')
      
      // Valida se o base64 consegue ser decodificado de volta
      const hashData = shareUrl.split('#')[1]
      const decodedData = JSON.parse(decodeURIComponent(escape(atob(hashData))))
      expect(decodedData[0].content).toBe('Sync Test')
    })
  })
})