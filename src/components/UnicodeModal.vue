<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" @click="closeModal"></div>
    
    <div class="relative bg-[#0B1120] border border-blue-900/50 rounded-xl shadow-[0_0_40px_rgba(37,99,235,0.2)] w-full max-w-3xl flex flex-col overflow-hidden">
      
      <div class="bg-[#0F172A] px-6 py-4 flex items-center justify-between border-b border-gray-800">
        <h2 class="text-lg font-bold text-[#39ff14] drop-shadow-[0_0_5px_rgba(57,255,20,0.4)] flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
          Paleta de Símbolos Unicode
        </h2>
        <button @click="closeModal" class="text-gray-500 hover:text-red-500 transition-colors p-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div class="p-6 overflow-y-auto max-h-[70vh] custom-scrollbar flex flex-col gap-6 text-gray-200">
        <p class="text-sm text-gray-400 italic mb-2">Clique em qualquer caractere para copiá-lo e cole nos seus parágrafos ou tabelas.</p>

        <div v-for="category in categories" :key="category.name" class="flex flex-col gap-3">
          <h3 class="text-xs font-bold text-blue-400 tracking-widest uppercase border-b border-gray-800 pb-1">{{ category.name }}</h3>
          <div class="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-2">
            <button 
              v-for="(char, i) in category.chars" 
              :key="i"
              @click="copyChar(char)"
              :class="[
                'h-10 flex items-center justify-center text-lg bg-black border rounded hover:scale-110 transition-all focus:outline-none',
                copiedChar === char 
                  ? 'border-[#39ff14] text-[#39ff14] bg-[#39ff14]/10 shadow-[0_0_10px_rgba(57,255,20,0.5)] scale-110' 
                  : 'border-gray-800 hover:border-blue-500 hover:text-blue-400'
              ]"
              :title="`Copiar '${char}'`"
            >
              {{ char }}
            </button>
          </div>
        </div>
      </div>
      
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ isOpen: boolean }>()
const emit = defineEmits(['close'])

const copiedChar = ref<string | null>(null)

const copyChar = async (char: string) => {
  try {
    await navigator.clipboard.writeText(char)
    copiedChar.value = char
    setTimeout(() => {
      if (copiedChar.value === char) copiedChar.value = null
    }, 800) // Reset do feedback visual após 800ms
  } catch (err) {
    console.error("Falha ao copiar:", err)
  }
}

const closeModal = () => {
  copiedChar.value = null
  emit('close')
}

// O acervo sagrado dos hackers de terminal
const categories = [
  {
    name: "Blocos e Sombras",
    chars: ["░", "▒", "▓", "█", "▄", "▀", "■", "▐", "▌", "▂", "▃", "▅", "▆", "▇"]
  },
  {
    name: "Linhas e Contornos",
    chars: ["─", "━", "│", "┃", "┌", "┍", "┎", "┏", "┐", "┑", "┒", "┓", "└", "┕", "┖", "┗", "┘", "┙", "┚", "┛", "├", "┝", "┞", "┣", "┤", "┥", "┦", "┫", "┬", "┭", "┮", "┳", "┴", "┵", "┶", "┻", "┼", "┽", "┾", "╂", "╋", "═", "║", "╔", "╗", "╚", "╝", "╠", "╣", "╦", "╩", "╬"]
  },
  {
    name: "Setas e Indicadores",
    chars: ["←", "↑", "→", "↓", "↔", "↕", "↖", "↗", "↘", "↙", "↤", "↥", "↦", "↧", "⇄", "⇅", "⇐", "⇑", "⇒", "⇓", "⇔", "⇕", "➔", "▶", "➲", "➢", "➣", "➤"]
  },
  {
    name: "Ícones e Alertas",
    chars: ["⚠", "⚡", "☢", "☣", "★", "☆", "✓", "✔", "✕", "✖", "✗", "✘", "⚙", "🔒", "🔓", "💻", "🖥", "🖧", "💾", "💽", "🔋", "🔌", "🔔", "🔥"]
  },
  {
    name: "Geometria e Marcadores",
    chars: ["●", "○", "◉", "◎", "◈", "◇", "◆", "◇", "❖", "▲", "△", "▶", "▷", "▼", "▽", "◀", "◁", "▪", "▫", "♦"]
  }
]
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #1e3a8a; border-radius: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #39ff14; box-shadow: 0 0 10px #39ff14; }
</style>