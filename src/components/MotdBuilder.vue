<template>
  <div class="min-h-screen flex flex-col max-w-7xl mx-auto p-4 md:p-8 font-mono text-gray-200">
    
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-blue-900/50 pb-6 shrink-0 gap-6 md:gap-0">
      
      <div class="flex flex-col gap-2">
        <h1 class="text-3xl md:text-4xl font-extrabold flex items-center tracking-tighter">
          <img src="/logo.svg" alt="Splash.sh Logo" class="w-10 h-10 mr-4 shadow-[0_0_15px_rgba(59,130,246,0.5)] rounded-2xl" />
          <div class="flex items-center">
            <span class="text-[#39ff14] drop-shadow-[0_0_8px_rgba(57,255,20,0.5)]">Splash</span> 
            <span class="text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">.sh</span>
          </div>
        </h1>
        <p class="text-sm text-gray-400 max-w-xl leading-relaxed">
          O construtor visual definitivo para telas de login Linux (MOTD). Desenhe seu painel e exporte um <code class="text-blue-400 bg-blue-900/20 px-1.5 py-0.5 rounded">.sh</code> limpo e pronto para uso no seu servidor.
        </p>
      </div>
      
      <div class="flex flex-wrap justify-start md:justify-end gap-3 w-full md:w-auto">
        <button 
          @click="shareLink" 
          :class="[
            'px-4 py-2.5 rounded-lg border transition-all focus:outline-none flex items-center gap-2 font-bold shadow-lg',
            isShared 
              ? 'bg-purple-500/20 text-purple-400 border-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)]' 
              : 'bg-[#0F172A] text-purple-400 hover:text-white border-purple-800 hover:shadow-[0_0_15px_rgba(147,51,234,0.5)]'
          ]"
        >
          <svg v-if="!isShared" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
          {{ isShared ? '✓ Link Gerado!' : 'Compartilhar' }}
        </button>

        <button 
          @click="copyToClipboard" 
          :class="[
            'px-5 py-2.5 rounded-lg border transition-all focus:outline-none font-bold shadow-lg w-36',
            isCopied 
              ? 'bg-[#39ff14]/10 text-[#39ff14] border-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.4)]' 
              : 'bg-[#0F172A] text-blue-400 hover:text-white border-blue-800 shadow-[0_0_10px_rgba(37,99,235,0.2)] hover:shadow-[0_0_15px_rgba(37,99,235,0.5)]'
          ]"
        >
          {{ isCopied ? '✓ Copiado!' : 'Copiar Bash' }}
        </button>
        
        <button @click="downloadScript" class="px-6 py-2.5 bg-[#0F172A] text-[#39ff14] rounded-lg border border-[#39ff14] font-bold transition-all shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_20px_rgba(57,255,20,0.6)] focus:outline-none">
          Baixar .sh
        </button>
      </div>
    </header>

    <main class="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 min-h-0">
      
      <section class="flex flex-col gap-4">
        
        <div class="flex flex-col">
          <h2 class="text-lg font-bold text-gray-200">1. Construa a Estrutura</h2>
          <p class="text-xs text-gray-500">Adicione e arraste blocos. Use a paleta de símbolos para enfeitar os textos.</p>
        </div>

        <div class="bg-[#0F172A] border border-blue-800/50 p-4 rounded-xl flex flex-wrap gap-3 items-center shadow-lg">
          <button @click="addParagraph" class="px-3 py-1.5 bg-[#0B1120] border border-gray-700 hover:border-gray-400 hover:text-white rounded transition-all text-xs font-bold uppercase">Parágrafo</button>
          <button @click="addInfoPanel" class="px-3 py-1.5 bg-[#0B1120] border border-gray-700 hover:border-blue-500 hover:text-blue-400 rounded transition-all text-xs font-bold uppercase">Info Panel</button>
          <button @click="addTable" class="px-3 py-1.5 bg-[#0B1120] border border-gray-700 hover:border-cyan-500 hover:text-cyan-400 rounded transition-all text-xs font-bold uppercase">Tabela ASCII</button>
          
          <label class="px-3 py-1.5 bg-[#0B1120] border border-gray-700 hover:border-[#39ff14] hover:text-[#39ff14] rounded transition-all text-xs font-bold cursor-pointer uppercase">
            Imagem ANSI
            <input type="file" accept="image/*" class="hidden" @change="handleImageUpload" />
          </label>

          <div class="flex-1"></div>
          <button @click="isUnicodeModalOpen = true" class="px-3 py-1.5 bg-[#0B1120] border border-gray-700 hover:border-yellow-400 hover:text-yellow-400 rounded transition-all text-xs font-bold flex items-center gap-1 uppercase">
            ✨ Símbolos
          </button>
        </div>

        <div class="flex flex-col gap-5 mt-2">
          <MotdItemEditor 
            v-for="(comp, index) in components" 
            :key="comp.id" 
            :comp="comp" 
            @remove="removeComponent(index)"
            @move-up="moveUp(index)"
            @move-down="moveDown(index)" 
          />
        </div>
      </section>

      <section class="flex flex-col gap-4 sticky top-8 h-fit">
        
        <div class="flex flex-col">
          <h2 class="text-lg font-bold text-gray-200">2. Visualize o Resultado</h2>
          <p class="text-xs text-gray-500">O que você vê aqui é como a arte ficará renderizada no seu console.</p>
        </div>

        <div class="bg-black border border-blue-900/50 rounded-xl shadow-[0_0_30px_rgba(37,99,235,0.15)] flex flex-col overflow-hidden">
          <div class="bg-[#1e1e1e] px-4 py-2.5 flex items-center justify-between border-b border-gray-800">
            <div class="flex gap-1.5">
              <div class="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm border border-[#e0443e]"></div>
              <div class="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm border border-[#dea123]"></div>
              <div class="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm border border-[#1aab29]"></div>
            </div>
            <span class="text-xs text-gray-400 font-mono tracking-widest absolute left-1/2 -translate-x-1/2">Visual Preview</span>
            <div class="w-10"></div>
          </div>
          <div class="p-6 min-h-[250px] max-h-[500px] overflow-y-auto text-[13px] leading-[14px] text-gray-300 font-mono whitespace-pre-wrap break-words" v-html="generatedOutputs.html"></div>
        </div>

        <div class="bg-black border border-gray-800 rounded-xl flex flex-col overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <div class="bg-[#1e1e1e] px-4 py-2.5 flex items-center justify-between border-b border-gray-800">
            <div class="flex gap-1.5">
              <div class="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm border border-[#e0443e]"></div>
              <div class="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm border border-[#dea123]"></div>
              <div class="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm border border-[#1aab29]"></div>
            </div>
             <span class="text-xs text-gray-400 tracking-widest absolute left-1/2 -translate-x-1/2">splash.sh</span>
             <div class="w-10"></div>
          </div>
          <textarea readonly :value="generatedOutputs.bash" class="w-full h-48 p-4 bg-transparent outline-none resize-none text-xs text-gray-400 font-mono custom-scrollbar" spellcheck="false"></textarea>
        </div>
      </section>
    </main>

    <footer class="mt-16 mb-6 flex flex-col items-center justify-center gap-5 text-gray-500 shrink-0">
      <a href="https://www.paypal.com/donate/?hosted_button_id=SFR785YEYHC4E" target="_blank" class="hover:opacity-80 transition-opacity hover:scale-105 transform duration-200">
        <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 40px !important; width: 150px !important;" >
      </a>

      <a href="https://github.com/luizhanauer/splash.sh" target="_blank" class="flex items-center gap-2 hover:text-[#39ff14] transition-colors group text-sm font-semibold">
        <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current group-hover:drop-shadow-[0_0_8px_rgba(57,255,20,0.8)] transition-all">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
        GitHub Repository
      </a>
    </footer>

    <UnicodeModal :isOpen="isUnicodeModalOpen" @close="isUnicodeModalOpen = false" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMotd } from '../composables/useMotd'
import MotdItemEditor from './MotdItemEditor.vue'
import UnicodeModal from './UnicodeModal.vue'
import type { MotdComponent } from '../types/motd'

const { components, addParagraph, addInfoPanel, addTable, removeComponent, moveUp, moveDown, generatedOutputs, downloadScript, getShareableUrl } = useMotd()

const isCopied = ref(false)
const isShared = ref(false)
const isUnicodeModalOpen = ref(false)

const handleImageUpload = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (event) => {
    components.value.push({
      id: crypto.randomUUID(), type: 'image',
      originalImage: event.target?.result as string, imageScale: 50, bashContent: '', htmlContent: ''
    } as MotdComponent)
  }
  reader.readAsDataURL(file)
}

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(generatedOutputs.value.bash)
    isCopied.value = true
    setTimeout(() => { isCopied.value = false }, 2000)
  } catch (err) {
    console.error('Falha ao copiar:', err)
  }
}

const shareLink = async () => {
  try {
    const url = getShareableUrl()
    window.history.replaceState(null, '', url) 
    await navigator.clipboard.writeText(url)
    
    isShared.value = true
    setTimeout(() => { isShared.value = false }, 2500)
  } catch (err) {
    console.error('Falha ao gerar link:', err)
  }
}
</script>