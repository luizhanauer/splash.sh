<template>
  <div class="flex items-center gap-1.5">
    <span v-if="label" class="text-[9px] text-gray-500 uppercase tracking-wider">{{ label }}:</span>
    <select :value="modelValue" @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)" class="bg-[#0B1120] border border-gray-700 text-xs text-gray-300 rounded outline-none focus:border-blue-500 p-0.5 cursor-pointer">
      <option v-for="c in ansiColors" :key="c.code" :value="c.code">{{ c.name }}</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ansiColors } from '../composables/useMotd'
defineProps<{ modelValue?: string; label?: string }>()
defineEmits(['update:modelValue'])
</script>