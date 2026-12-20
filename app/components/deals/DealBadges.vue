<script setup lang="ts">
import type { DealCategory, DealStatus } from '@/data/deals'
import { DEAL_CATEGORY_OPTIONS } from '@/data/deals'

defineProps<{
  categories: DealCategory[]
  status: DealStatus
}>()

const categoryClasses: Record<DealCategory, string> = {
  'free-ai': 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300',
  'free-tokens': 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300',
  'free-cloud': 'border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-300',
  'free-resources': 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300',
}

const statusMeta: Record<DealStatus, { label: string, badgeClass: string, dotClass: string }> = {
  active: {
    label: '进行中',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300',
    dotClass: 'bg-emerald-500',
  },
  ended: {
    label: '已结束',
    badgeClass: 'border-border bg-muted text-muted-foreground',
    dotClass: 'bg-muted-foreground/60',
  },
}

function getCategoryLabel(category: DealCategory): string {
  return DEAL_CATEGORY_OPTIONS.find(option => option.id === category)?.label ?? category
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-1.5">
    <Badge
      v-for="category in categories"
      :key="category"
      variant="outline"
      :class="`
        h-6 rounded-full px-2.5 text-[11px] font-medium
        ${categoryClasses[category]}
      `"
    >
      {{ getCategoryLabel(category) }}
    </Badge>
    <Badge
      variant="outline"
      :class="`
        h-6 gap-1.5 rounded-full px-2.5 text-[11px] font-medium
        ${statusMeta[status].badgeClass}
      `"
    >
      <span
        :class="`
          size-1.5 rounded-full
          ${statusMeta[status].dotClass}
        `"
        aria-hidden="true"
      />
      {{ statusMeta[status].label }}
    </Badge>
  </div>
</template>
