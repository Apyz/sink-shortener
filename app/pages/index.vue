<script setup lang="ts">
import type { DealCategoryFilter, DealStatusFilter } from '@/data/deals'
import { CalendarCheck2, RotateCcw, Search, SearchX, ShieldCheck, X } from '@lucide/vue'
import DealCard from '@/components/deals/DealCard.vue'
import {
  DEAL_CATEGORY_OPTIONS,
  DEAL_STATUS_OPTIONS,
  deals,
  DEALS_SITE_DESCRIPTION,
  DEALS_SITE_TAGLINE,
  DEALS_SITE_TITLE,
  getDealCategoryLabel,
} from '@/data/deals'

definePageMeta({
  layout: 'public',
})

const query = ref('')
const statusFilter = ref<DealStatusFilter>('all')
const categoryFilter = ref<DealCategoryFilter>('all')

const activeCount = computed(() => deals.filter(deal => deal.status === 'active').length)
const latestVerified = computed(() => [...deals]
  .sort((a, b) => b.lastVerified.localeCompare(a.lastVerified))[0]
  ?.lastVerified ?? '')
const normalizedQuery = computed(() => query.value.trim().toLowerCase())
const hasActiveFilters = computed(() => Boolean(normalizedQuery.value)
  || statusFilter.value !== 'all'
  || categoryFilter.value !== 'all')

const filteredDeals = computed(() => deals.filter((deal) => {
  const selectedStatus = statusFilter.value
  const selectedCategory = categoryFilter.value
  if (selectedStatus !== 'all' && deal.status !== selectedStatus)
    return false
  if (selectedCategory !== 'all' && !deal.categories.includes(selectedCategory))
    return false
  if (!normalizedQuery.value)
    return true
  const searchable = [
    deal.title,
    deal.highlight,
    deal.intro,
    ...deal.categories.map(getDealCategoryLabel),
    ...(deal.keywords ?? []),
    ...deal.audience,
  ].join(' ').toLowerCase()
  return searchable.includes(normalizedQuery.value)
}))

function resetFilters() {
  query.value = ''
  statusFilter.value = 'all'
  categoryFilter.value = 'all'
}

useSeoMeta({
  title: `${DEALS_SITE_TITLE} — ${DEALS_SITE_TAGLINE}`,
  description: DEALS_SITE_DESCRIPTION,
})
</script>

<template>
  <div class="relative overflow-hidden">
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-144 overflow-hidden"
      aria-hidden="true"
    >
      <div
        class="
          absolute -top-52 left-1/2 h-120 w-208 -translate-x-1/2 rounded-full
          bg-emerald-500/10 blur-3xl
          dark:bg-emerald-400/10
        "
      />
      <div
        class="
          absolute top-32 right-[8%] size-56 rounded-full bg-sky-500/10 blur-3xl
          dark:bg-sky-400/10
        "
      />
      <div
        class="
          absolute top-64 left-[6%] size-44 rounded-full bg-violet-500/10
          blur-3xl
          dark:bg-violet-400/10
        "
      />
    </div>

    <section
      class="
        relative mx-auto w-full max-w-6xl px-4 pt-14 pb-10
        sm:px-6 sm:pt-20
        lg:px-8
      "
    >
      <div class="mx-auto max-w-3xl text-center">
        <div
          class="
            inline-flex items-center gap-2 rounded-full border
            border-emerald-200/80 bg-emerald-50/80 px-3 py-1 text-xs font-medium
            text-emerald-700
            dark:border-emerald-500/20 dark:bg-emerald-500/10
            dark:text-emerald-300
          "
        >
          <span class="relative flex size-2">
            <span
              class="
                absolute inline-flex size-full animate-ping rounded-full
                bg-emerald-400 opacity-60
              "
            />
            <span
              class="relative inline-flex size-2 rounded-full bg-emerald-500"
            />
          </span>
          人工实测 · 持续更新
        </div>

        <h1
          class="
            mt-6 text-4xl font-bold tracking-tight text-balance
            sm:text-5xl
            lg:text-6xl
          "
        >
          免费 AI 与云资源
          <span
            class="
              bg-linear-to-r from-emerald-600 via-teal-500 to-sky-600
              bg-clip-text text-transparent
              dark:from-emerald-400 dark:via-teal-300 dark:to-sky-400
            "
          >福利精选</span>
        </h1>

        <p
          class="
            mx-auto mt-5 max-w-2xl text-base/7 text-pretty text-muted-foreground
            sm:text-lg
          "
        >
          每一条都经人工实测验证。专注整理免费 AI、免费 Tokens、免费云服务器与开发资源，只保留真实可领、额度清晰的福利。
        </p>

        <form
          role="search"
          class="mx-auto mt-8 max-w-xl"
          @submit.prevent
        >
          <div class="relative">
            <Search
              class="
                pointer-events-none absolute top-1/2 left-4 size-4.5
                -translate-y-1/2 text-muted-foreground
              "
              aria-hidden="true"
            />
            <Input
              v-model="query"
              type="text"
              inputmode="search"
              autocomplete="off"
              aria-label="搜索福利"
              placeholder="搜索 AI 工具、免费 Tokens、云服务器、部署方案…"
              class="
                h-12 rounded-2xl border-border/80 bg-background/90 px-11
                text-base shadow-sm backdrop-blur-sm
              "
              @keydown.esc="query = ''"
            />
            <button
              v-if="query"
              type="button"
              class="
                absolute top-1/2 right-3 flex size-7 -translate-y-1/2
                items-center justify-center rounded-full text-muted-foreground
                transition-colors
                hover:bg-muted hover:text-foreground
                focus-visible:ring-2 focus-visible:ring-ring/50
                focus-visible:outline-none
              "
              aria-label="清空搜索"
              @click="query = ''"
            >
              <X class="size-4" aria-hidden="true" />
            </button>
          </div>

          <div
            class="
              mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1
              text-xs text-muted-foreground
            "
          >
            <span class="inline-flex items-center gap-1.5">
              <ShieldCheck class="size-3.5 text-emerald-500" aria-hidden="true" />
              共 {{ deals.length }} 篇实测福利
            </span>
            <span class="size-1 rounded-full bg-border" aria-hidden="true" />
            <span>{{ activeCount }} 篇进行中</span>
            <span class="size-1 rounded-full bg-border" aria-hidden="true" />
            <span class="inline-flex items-center gap-1">
              <CalendarCheck2 class="size-3.5" aria-hidden="true" />
              最近核验 {{ latestVerified }}
            </span>
          </div>
        </form>
      </div>
    </section>

    <section
      class="
        relative mx-auto w-full max-w-6xl px-4 pb-20
        sm:px-6
        lg:px-8
      "
    >
      <div
        class="
          rounded-2xl border border-border/70 bg-card/80 p-4 shadow-sm
          backdrop-blur-sm
          sm:p-5
        "
      >
        <div class="space-y-4">
          <div
            class="
              flex flex-col gap-2.5
              sm:flex-row sm:items-center
            "
          >
            <span
              class="
                w-14 shrink-0 text-xs font-semibold tracking-wide
                text-muted-foreground
              "
            >
              状态
            </span>
            <div
              class="flex flex-wrap gap-2"
              role="group"
              aria-label="按状态筛选"
            >
              <button
                v-for="option in DEAL_STATUS_OPTIONS"
                :key="option.id"
                type="button"
                :aria-pressed="statusFilter === option.id"
                class="
                  rounded-full border px-3.5 py-1.5 text-xs font-medium
                  transition-colors
                  focus-visible:ring-2 focus-visible:ring-ring/50
                  focus-visible:outline-none
                "
                :class="statusFilter === option.id
                  ? `
                    border-primary bg-primary text-primary-foreground shadow-sm
                  `
                  : `
                    border-border bg-background text-muted-foreground
                    hover:bg-muted hover:text-foreground
                  `"
                @click="statusFilter = option.id"
              >
                {{ option.label }}
              </button>
            </div>
          </div>

          <div
            class="
              flex flex-col gap-2.5 border-t border-border/60 pt-4
              sm:flex-row sm:items-center
            "
          >
            <span
              class="
                w-14 shrink-0 text-xs font-semibold tracking-wide
                text-muted-foreground
              "
            >
              分类
            </span>
            <div
              class="flex flex-wrap gap-2"
              role="group"
              aria-label="按资源分类筛选"
            >
              <button
                v-for="option in DEAL_CATEGORY_OPTIONS"
                :key="option.id"
                type="button"
                :aria-pressed="categoryFilter === option.id"
                class="
                  rounded-full border px-3.5 py-1.5 text-xs font-medium
                  transition-colors
                  focus-visible:ring-2 focus-visible:ring-ring/50
                  focus-visible:outline-none
                "
                :class="categoryFilter === option.id
                  ? `
                    border-primary bg-primary text-primary-foreground shadow-sm
                  `
                  : `
                    border-border bg-background text-muted-foreground
                    hover:bg-muted hover:text-foreground
                  `"
                @click="categoryFilter = option.id"
              >
                {{ option.label }}
              </button>
            </div>
          </div>
        </div>

        <div
          class="
            mt-4 flex flex-wrap items-center justify-between gap-3 border-t
            border-border/60 pt-4
          "
        >
          <p class="text-xs text-muted-foreground" aria-live="polite">
            显示
            <span class="font-semibold text-foreground">{{ filteredDeals.length }}</span>
            / {{ deals.length }} 篇实测福利
          </p>
          <button
            v-if="hasActiveFilters"
            type="button"
            class="
              inline-flex items-center gap-1.5 text-xs font-medium
              text-muted-foreground transition-colors
              hover:text-foreground
            "
            @click="resetFilters"
          >
            <RotateCcw class="size-3.5" aria-hidden="true" />
            重置筛选
          </button>
        </div>
      </div>

      <div
        v-if="filteredDeals.length"
        class="
          mt-8 grid gap-5
          md:grid-cols-2
          lg:grid-cols-3
        "
      >
        <DealCard
          v-for="deal in filteredDeals"
          :key="deal.slug"
          :deal="deal"
        />
      </div>

      <div
        v-else
        class="
          mt-8 flex flex-col items-center rounded-2xl border border-dashed
          border-border bg-muted/20 px-6 py-16 text-center
        "
      >
        <span
          class="
            flex size-12 items-center justify-center rounded-2xl bg-muted
            text-muted-foreground
          "
        >
          <SearchX class="size-5" aria-hidden="true" />
        </span>
        <h2 class="mt-4 text-lg font-semibold">
          没有找到匹配的福利
        </h2>
        <p class="mt-2 text-sm text-muted-foreground">
          换个关键词，或清除筛选条件后再看看。
        </p>
        <Button variant="outline" class="mt-5" @click="resetFilters">
          <RotateCcw aria-hidden="true" />
          重置筛选
        </Button>
      </div>

      <div
        class="
          mt-10 flex flex-col items-center justify-between gap-2 rounded-2xl
          border border-dashed border-border/80 bg-muted/20 px-5 py-4
          text-center text-xs text-muted-foreground
          sm:flex-row sm:text-left
        "
      >
        <span class="inline-flex items-center gap-2">
          <ShieldCheck class="size-4 text-emerald-500" aria-hidden="true" />
          每篇福利均人工核验额度与领取路径
        </span>
        <span>活动随时可能调整，请以官方页面最新说明为准</span>
      </div>
    </section>
  </div>
</template>
