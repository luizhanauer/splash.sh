<template>
  <div class="relative bg-[#0F172A] border border-blue-900/40 p-5 rounded-xl transition-all shadow-md focus-within:border-blue-500/50 focus-within:shadow-[0_0_15px_rgba(37,99,235,0.2)]">
    
    <div class="absolute top-0 right-0 flex overflow-hidden rounded-tr-xl rounded-bl-lg border-b border-l border-gray-800 bg-[#0B1120]">
      <button @click="$emit('move-up')" class="p-2 text-gray-500 hover:text-[#39ff14] hover:bg-gray-800 transition-colors" title="Subir">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" /></svg>
      </button>
      <button @click="$emit('move-down')" class="p-2 text-gray-500 hover:text-[#39ff14] hover:bg-gray-800 transition-colors border-l border-gray-800" title="Descer">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
      </button>
      <button @click="$emit('remove')" class="p-2 text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white transition-colors border-l border-gray-800" title="Deletar">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
      </button>
    </div>

    <div v-if="comp.type === 'paragraph'" class="flex flex-col gap-3 mt-4">
      <div class="flex justify-between items-center">
        <label class="text-xs font-bold text-[#39ff14] drop-shadow-[0_0_5px_rgba(57,255,20,0.3)]">PARÁGRAFO</label>
        <ColorSelect v-model="comp.textColor" label="Cor do Texto" class="pr-20" />
      </div>
      <div class="flex flex-col gap-1">
        <textarea v-model="comp.content" rows="3" placeholder="Escreva o texto livre aqui..." class="w-full bg-[#0B1120] border border-gray-800 p-3 rounded-lg text-sm text-gray-200 outline-none focus:border-[#39ff14] focus:shadow-[0_0_10px_rgba(57,255,20,0.2)] transition-all resize-y"></textarea>
        <p class="text-[10px] text-gray-500 italic">Dica: Use comandos Bash envoltos em <code class="text-blue-400">$(comando)</code> para valores dinâmicos. Ex: <code class="text-gray-300">Olá $(whoami)!</code></p>
      </div>
    </div>

    <div v-if="comp.type === 'info'" class="flex flex-col gap-3 mt-4">
      <div class="flex justify-between items-center flex-wrap gap-2 pr-24">
        <label class="text-xs font-bold text-blue-400 drop-shadow-[0_0_5px_rgba(59,130,246,0.3)]">PAINEL INFO</label>
        <div class="flex gap-2">
          <ColorSelect v-model="comp.titleColor" label="Título" />
          <ColorSelect v-model="comp.keyColor" label="Chaves" />
          <ColorSelect v-model="comp.valueColor" label="Valores" />
        </div>
      </div>
      
      <p class="text-[10px] text-gray-500 italic -mt-1">Ideal para métricas de sistema curtas. Os valores podem executar código bash vivo.</p>

      <input v-model="comp.title" type="text" placeholder="Título (Ex: SYSTEM INFO)" class="bg-[#0B1120] border border-gray-800 p-2.5 rounded-lg text-sm text-gray-200 outline-none focus:border-blue-500 w-full md:w-2/3" />
      
      <div class="space-y-2 mt-2">
        <div v-for="(item, i) in comp.items" :key="i" class="flex gap-2">
          <input v-model="item.k" type="text" placeholder="Chave (Ex: Uptime)" class="w-1/3 bg-[#0B1120] border border-gray-700 p-2 rounded-md text-xs text-gray-300 outline-none focus:border-blue-500" />
          <input v-model="item.v" type="text" placeholder="Valor (Ex: $(uptime -p))" class="flex-1 bg-[#0B1120] border border-gray-700 p-2 rounded-md text-xs text-gray-200 outline-none focus:border-blue-500" />
          <button @click="comp.items?.splice(i, 1)" class="text-gray-500 hover:text-red-500 px-2 rounded transition-colors">✕</button>
        </div>
      </div>
      
      <button @click="comp.items?.push({k:'', v:''})" class="text-xs font-bold text-blue-500 hover:text-white border border-blue-900 px-3 py-1.5 rounded transition-colors self-start mt-2">+ ITEM EM BRANCO</button>
    </div>

    <div v-if="comp.type === 'table' && comp.headers && comp.rows" class="flex flex-col gap-3 mt-4">
      <div class="flex justify-between items-center flex-wrap gap-2 pr-24">
        <label class="text-xs font-bold text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.3)]">TABELA ASCII</label>
        <div class="flex gap-2">
          <ColorSelect v-model="comp.titleColor" label="Título" />
          <ColorSelect v-model="comp.borderColor" label="Bordas" />
          <ColorSelect v-model="comp.textColor" label="Texto" />
        </div>
      </div>
      
      <p class="text-[10px] text-gray-500 italic -mt-1">A largura das colunas é calculada automaticamente via <code class="text-cyan-400">printf</code> para não quebrar a borda direita no terminal.</p>

      <input v-model="comp.title" type="text" placeholder="Título da Tabela" class="bg-[#0B1120] border border-gray-800 p-2.5 rounded-lg text-sm text-gray-200 outline-none focus:border-cyan-500 w-full md:w-2/3" />
      
      <div class="flex flex-col gap-2 overflow-x-auto pb-2 mt-2 custom-scrollbar">
        <div class="flex gap-2 min-w-max">
          <input v-for="(_, hIdx) in comp.headers" :key="'h'+hIdx" v-model="comp.headers[hIdx]" type="text" placeholder="Cabeçalho Coluna" class="w-48 bg-[#0B1120] border border-cyan-900/50 p-2 rounded-md text-xs font-bold text-white outline-none focus:border-cyan-500" />
          <button @click="addTableColumn" class="px-3 bg-[#0B1120] border border-gray-800 rounded-md text-xs text-gray-400 hover:border-cyan-500 transition-colors">+</button>
        </div>
        <div v-for="(row, rIdx) in comp.rows" :key="'r'+rIdx" class="flex gap-2 min-w-max">
          <input v-for="(_, cIdx) in row" :key="'c'+cIdx" v-model="row[cIdx]" type="text" placeholder="Dado da Linha" class="w-48 bg-[#0B1120] border border-gray-800 p-2 rounded-md text-xs text-gray-300 outline-none focus:border-gray-500" />
          <button @click="comp.rows?.splice(rIdx, 1)" class="px-2 text-gray-600 hover:text-red-500 rounded transition-colors">✕</button>
        </div>
      </div>

      <button @click="addTableRow" class="text-xs font-bold text-cyan-500 hover:text-white border border-cyan-900 px-3 py-1.5 rounded transition-colors self-start mt-2">+ ADD LINHA</button>
    </div>

    <div v-if="comp.type === 'image'" class="flex flex-col gap-3 mt-4">
      <div class="flex justify-between items-center pr-24">
        <label class="text-xs font-bold text-[#39ff14] drop-shadow-[0_0_5px_rgba(57,255,20,0.3)]">ANSI ART (HALF-BLOCK)</label>
        <div class="flex items-center gap-2">
          <span class="text-[10px] text-gray-500 uppercase">Resolução:</span>
          <input type="range" min="10" max="100" v-model.number="comp.imageScale" @input="processImage" class="w-24 accent-[#39ff14]" />
          <span class="text-[10px] text-[#39ff14] w-6 text-right">{{ comp.imageScale }}</span>
        </div>
      </div>
      <p class="text-[10px] text-gray-500 italic -mt-1">Converte pixels em blocos True Color ANSI renderizáveis pelo bash.</p>
    </div>
    
    <canvas ref="canvasRef" class="hidden"></canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { MotdComponent } from '../types/motd'
import ColorSelect from './ColorSelect.vue'

const props = defineProps<{ comp: MotdComponent }>()
const emit = defineEmits(['remove', 'move-up', 'move-down'])
const canvasRef = ref<HTMLCanvasElement | null>(null)

// --- Funções da Tabela ---
const addTableColumn = () => {
  if (!props.comp.headers || !props.comp.rows) return
  props.comp.headers.push(`Col ${props.comp.headers.length + 1}`)
  props.comp.rows.forEach(r => r.push(''))
}

const addTableRow = () => {
  if (!props.comp.headers || !props.comp.rows) return
  props.comp.rows.push(new Array(props.comp.headers.length).fill(''))
}

// --- Processamento de Imagem para ANSI ---
const processImage = () => {
  if (!props.comp.originalImage) return
  const img = new Image()
  img.onload = () => {
    const canvas = canvasRef.value; if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true }); if (!ctx) return

    const width = Math.max(10, Math.min(120, props.comp.imageScale || 50))
    const height = Math.floor(width * (img.height / img.width))

    canvas.width = width; canvas.height = height
    ctx.fillStyle = "black"; ctx.fillRect(0, 0, width, height)
    ctx.drawImage(img, 0, 0, width, height)

    const imgData = ctx.getImageData(0, 0, width, height).data
    let bashStr = ''; let htmlStr = ''

    for (let y = 0; y < height; y += 2) {
      let bLine = 'echo -e "'; let hLine = ''
      for (let x = 0; x < width; x++) {
        const iT = (y * width + x) * 4
        const r1 = imgData[iT] || 0, g1 = imgData[iT+1] || 0, b1 = imgData[iT+2] || 0
        let r2 = 0, g2 = 0, b2 = 0
        if (y + 1 < height) {
          const iB = ((y + 1) * width + x) * 4
          r2 = imgData[iB] || 0; g2 = imgData[iB+1] || 0; b2 = imgData[iB+2] || 0
        }
        bLine += `\\e[38;2;${r1};${g1};${b1}m\\e[48;2;${r2};${g2};${b2}m▀`
        hLine += `<span style="color:rgb(${r1},${g1},${b1});background-color:rgb(${r2},${g2},${b2})">▀</span>`
      }
      bashStr += bLine + '\\e[0m"\n'; htmlStr += hLine + '<br>'
    }
    props.comp.bashContent = bashStr
    props.comp.htmlContent = htmlStr
  }
  img.src = props.comp.originalImage
}

onMounted(() => { if (props.comp.type === 'image') processImage() })
</script>