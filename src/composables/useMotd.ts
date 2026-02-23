import { ref, computed, onMounted } from 'vue'
import type { MotdComponent, GenerationOutput } from '../types/motd'

export const ansiColors = [
  { name: 'Branco', code: '37' },
  { name: 'Cyan', code: '36' },
  { name: 'Verde', code: '32' },
  { name: 'Azul', code: '34' },
  { name: 'Amarelo', code: '33' },
  { name: 'Vermelho', code: '31' },
  { name: 'Roxo', code: '35' }
]

const tailwindColorMap: Record<string, string> = {
  '31': 'text-red-400', '32': 'text-[#39ff14]', '33': 'text-yellow-400', 
  '34': 'text-blue-400', '35': 'text-fuchsia-400', '36': 'text-cyan-400', '37': 'text-gray-200'
}

// Novos Padrões Realistas (Ambiente de Produção)
const defaultComponents: MotdComponent[] = [
  { 
    id: crypto.randomUUID(), 
    type: 'paragraph', 
    textColor: '31', // Vermelho para aviso
    content: '🚨 ATENÇÃO: ACESSO RESTRITO 🚨\nEste é um servidor crítico de PRODUÇÃO. Todas as atividades estão sendo rigorosamente monitoradas e auditadas.\nQualquer acesso não autorizado ou alteração indevida está sujeito a penalidades.' 
  },
  { 
    id: crypto.randomUUID(), 
    type: 'info', 
    titleColor: '32', // Verde Neon
    keyColor: '34', 
    valueColor: '37', 
    title: 'INFORMAÇÕES DO SISTEMA', 
    items: [
      { k: 'Ambiente', v: 'PRODUÇÃO (Tier 1)' }, 
      { k: 'Hostname', v: '$(hostname)' }, 
      { k: 'OS Version', v: 'Ubuntu 24.04.1 LTS' },
      { k: 'Software Interno', v: 'v4.12.0-stable' },
      { k: 'Uptime Atual', v: '$(uptime -p)' }
    ] 
  },
  { 
    id: crypto.randomUUID(), 
    type: 'table', 
    titleColor: '36', 
    borderColor: '34', 
    textColor: '37', 
    title: 'STATUS DE REDE E SERVIÇOS', 
    headers: ['Serviço Crítico', 'Status Atual', 'Endereço Interno'], 
    rows: [
      ['API Gateway Master', 'Ativo (Balanceado)', '10.0.0.5:443'], 
      ['PostgreSQL (Master)', 'Ativo (Replicação)', '10.0.0.10:5432'],
      ['Workers de Fila', 'Processando', '10.0.0.20:8080']
    ] 
  }
]

const components = ref<MotdComponent[]>([])

export function useMotd() {
  
  const addParagraph = () => components.value.push({ id: crypto.randomUUID(), type: 'paragraph', textColor: '37', content: '' })
  const addInfoPanel = () => components.value.push({ id: crypto.randomUUID(), type: 'info', titleColor: '36', keyColor: '34', valueColor: '37', title: 'Info', items: [{ k: '', v: '' }] })
  const addTable = () => components.value.push({ id: crypto.randomUUID(), type: 'table', titleColor: '36', borderColor: '34', textColor: '37', title: 'Tabela', headers: ['Componente', 'Comando'], rows: [['', '']] })
  
  const removeComponent = (index: number) => components.value.splice(index, 1)

  const moveUp = (index: number) => {
    if (index > 0) {
      const el = components.value.splice(index, 1)[0]
      if (el) components.value.splice(index - 1, 0, el)
    }
  }

  const moveDown = (index: number) => {
    if (index < components.value.length - 1) {
      const el = components.value.splice(index, 1)[0]
      if (el) components.value.splice(index + 1, 0, el)
    }
  }

  // --- PROCESSADORES ---
  const processImage = (comp: MotdComponent, out: GenerationOutput) => {
    if (!comp.bashContent) return
    out.bash += comp.bashContent + '\n'
    out.html += comp.htmlContent + '<br>'
  }

  const processParagraph = (comp: MotdComponent, out: GenerationOutput) => {
    if (!comp.content) return
    const tc = comp.textColor || '37'
    const tw = tailwindColorMap[tc]
    out.bash += `echo -e "\\e[${tc}m${comp.content.replace(/\n/g, '\\n')}\\e[0m"\n\n`
    
    let htmlContent = comp.content.replace(/\n/g, '<br>')
    htmlContent = htmlContent.replace(/\$\([^)]+\)/g, '<span class="italic opacity-60 text-yellow-300">[ Cmd System ]</span>')
    out.html += `<span class="${tw}">${htmlContent}</span><br><br>`
  }

  const processInfo = (comp: MotdComponent, out: GenerationOutput) => {
    if (!comp.items) return
    const titleC = comp.titleColor || '36'
    const keyC = comp.keyColor || '34'
    const valC = comp.valueColor || '37'
    
    if (comp.title) {
      out.bash += `echo -e "\\e[1;${titleC}m=== ${comp.title} ===\\e[0m"\n`
      out.html += `<span class="${tailwindColorMap[titleC]} font-bold">=== ${comp.title} ===</span><br>`
    }
    comp.items.forEach(item => {
      if (!item.k) return
      out.bash += `echo -e "\\e[1;${keyC}m${item.k}:\\e[0m \\e[${valC}m${item.v}\\e[0m"\n`
      
      const displayV = item.v.includes('$(') ? '<span class="italic opacity-60 text-yellow-300">[ Valor Dinâmico ]</span>' : item.v
      out.html += `<span class="${tailwindColorMap[keyC]} font-bold">${item.k}:</span> <span class="${tailwindColorMap[valC]}">${displayV}</span><br>`
    })
    out.bash += 'echo ""\n'
    out.html += '<br>'
  }

  const processTable = (comp: MotdComponent, out: GenerationOutput) => {
    if (!comp.headers || !comp.rows) return
    const titleC = comp.titleColor || '36'
    const bC = comp.borderColor || '34'
    const tC = comp.textColor || '37'
    const twB = tailwindColorMap[bC]
    const twT = tailwindColorMap[tC]
    
    if (comp.title) {
      out.bash += `echo -e "\\e[1;${titleC}m=== ${comp.title} ===\\e[0m"\n`
      out.html += `<span class="${tailwindColorMap[titleC]} font-bold">=== ${comp.title} ===</span><br>`
    }
    
    const colW = comp.headers.map((h, i) => {
      let max = h.length
      comp.rows!.forEach(r => { 
        const cell = r[i] || ''
        const len = cell.includes('$(') ? 35 : cell.length
        if (len > max) max = len 
      })
      return max
    })

    const buildLineStr = (l: string, m: string, r: string, fill: string) => {
      let str = l
      colW.forEach((w, i) => { 
        str += fill.repeat(w + 2)
        if (i < colW.length - 1) str += m 
      })
      return str + r
    }

    const topStr = buildLineStr('┌', '┬', '┐', '─')
    const midStr = buildLineStr('├', '┼', '┤', '─')
    const botStr = buildLineStr('└', '┴', '┘', '─')

    out.bash += `echo -e "\\e[${bC}m${topStr}\\e[0m"\n`
    
    let formatH = `\\e[${bC}m│\\e[0m`
    comp.headers.forEach((_, i) => { formatH += ` \\e[1;${tC}m%-${colW[i] || 0}s\\e[0m \\e[${bC}m│\\e[0m` })
    out.bash += `printf "${formatH}\\n" ` + comp.headers.map(h => `"${h}"`).join(' ') + `\n`
    
    out.bash += `echo -e "\\e[${bC}m${midStr}\\e[0m"\n`

    let formatR = `\\e[${bC}m│\\e[0m`
    comp.headers.forEach((_, i) => { formatR += ` \\e[${tC}m%-${colW[i] || 0}s\\e[0m \\e[${bC}m│\\e[0m` })
    
    comp.rows.forEach(row => {
      const args = row.map(c => `"${c}"`).join(' ')
      out.bash += `printf "${formatR}\\n" ${args}\n`
    })

    out.bash += `echo -e "\\e[${bC}m${botStr}\\e[0m"\n\n`

    let tableHtml = `<span class="${twB}">${topStr}</span><br><span class="${twB}">│</span>`
    comp.headers.forEach((cell, i) => {
      const pad = '&nbsp;'.repeat(Math.max(0, (colW[i] || 0) - cell.length))
      tableHtml += `&nbsp;<span class="${twT} font-bold">${cell}</span>${pad}&nbsp;<span class="${twB}">│</span>`
    })
    tableHtml += `<br><span class="${twB}">${midStr}</span><br>`
    
    comp.rows.forEach(row => {
      tableHtml += `<span class="${twB}">│</span>`
      row.forEach((cell, i) => {
        const isCmd = cell.includes('$(')
        const displayCell = isCmd ? '<span class="italic text-gray-500">[ Valor Dinâmico ]</span>' : cell
        const cellLen = isCmd ? 18 : cell.length
        const pad = '&nbsp;'.repeat(Math.max(0, (colW[i] || 0) - cellLen))
        tableHtml += `&nbsp;<span class="${twT}">${displayCell}</span>${pad}&nbsp;<span class="${twB}">│</span>`
      })
      tableHtml += '<br>'
    })
    tableHtml += `<span class="${twB}">${botStr}</span><br><br>`
    out.html += tableHtml
  }

  const processors: Record<string, Function> = {
    image: processImage, paragraph: processParagraph, info: processInfo, table: processTable
  }

  const generatedOutputs = computed(() => {
    const out: GenerationOutput = { bash: '#!/bin/bash\n\nclear\n\n', html: '' }
    components.value.forEach(comp => {
      const processor = processors[comp.type]
      if (processor) processor(comp, out)
    })
    return out
  })

  const downloadScript = () => {
    const blob = new Blob([generatedOutputs.value.bash], { type: 'text/x-shellscript' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url; link.download = 'splash.sh'
    document.body.appendChild(link); link.click()
    document.body.removeChild(link); URL.revokeObjectURL(url)
  }

  const getShareableUrl = () => {
    const cleanState = components.value.map(c => {
      const clone = { ...c }
      if (clone.type === 'image') delete clone.originalImage
      return clone
    })
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(cleanState))))
    return `${window.location.origin}${window.location.pathname}#${b64}`
  }

  onMounted(() => {
    const hash = window.location.hash.slice(1)
    if (hash) {
      try {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(hash))))
        if (Array.isArray(parsed) && parsed.length > 0) {
          components.value = parsed
        } else {
          components.value = [...defaultComponents]
        }
      } catch (e) {
        components.value = [...defaultComponents]
      }
    } else {
      // Carrega os novos padrões imponentes ao abrir o site vazio
      components.value = [...defaultComponents]
    }
  })

  return {
    components, ansiColors,
    addParagraph, addInfoPanel, addTable, removeComponent, moveUp, moveDown,
    generatedOutputs, downloadScript, getShareableUrl
  }
}