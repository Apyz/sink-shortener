<script setup lang="ts">
import type { Deal } from '@/data/deals'
import { ArrowUpRight, CalendarCheck2 } from '@lucide/vue'
import DealBadges from '@/components/deals/DealBadges.vue'

defineProps<{
  deal: Deal
}>()
</script>

<template>
  <NuxtLink
    :to="`/p/${deal.slug}`"
    class="
      group block h-full rounded-2xl outline-none
      focus-visible:ring-3 focus-visible:ring-ring/50
    "
  >
    <Card
      class="
        h-full gap-0 py-0 transition-all duration-200
        group-hover:-translate-y-0.5 group-hover:shadow-lg
        group-hover:ring-emerald-500/30
      "
    >
      <div
        class="
          flex h-full flex-col p-5
          sm:p-6
        "
      >
        <DealBadges :categories="deal.categories" :status="deal.status" />

        <h2
          class="
            mt-4 text-lg/snug font-semibold tracking-tight text-balance
            transition-colors
            group-hover:text-emerald-600
            dark:group-hover:text-emerald-400
          "
        >
          {{ deal.title }}
        </h2>

        <p class="mt-3 mb-6 line-clamp-3 text-sm/6 text-muted-foreground">
          {{ deal.highlight }}
        </p>

        <div
          class="
            mt-auto flex items-center justify-between gap-3 border-t
            border-border/70 pt-4 text-xs text-muted-foreground
          "
        >
          <span class="inline-flex items-center gap-1.5">
            <CalendarCheck2 class="size-3.5" aria-hidden="true" />
            核验于 {{ deal.lastVerified }}
          </span>
          <span
            class="
              inline-flex items-center gap-1 font-medium text-foreground
              transition-colors
              group-hover:text-emerald-600
              dark:group-hover:text-emerald-400
            "
          >
            查看实测
            <ArrowUpRight
              class="
                size-3.5 transition-transform
                group-hover:translate-x-0.5 group-hover:-translate-y-0.5
              "
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Card>
  </NuxtLink>
</template>
