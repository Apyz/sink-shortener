<script setup lang="ts">
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarCheck2,
  Check,
  CircleAlert,
  Copy,
  Gift,
  SearchX,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from '@lucide/vue'
import DealBadges from '@/components/deals/DealBadges.vue'
import {
  DEALS_SITE_TITLE,
  formatVerifiedDate,
  getDealBySlug,
} from '@/data/deals'

definePageMeta({
  layout: 'public',
})

const route = useRoute()
const slug = computed(() => {
  const value = route.params.slug
  return Array.isArray(value) ? value[0] ?? '' : value ?? ''
})
const deal = computed(() => getDealBySlug(slug.value))
const verifiedDate = computed(() => deal.value ? formatVerifiedDate(deal.value.lastVerified) : '')
const ctaUrl = computed(() => deal.value?.cta.url.trim() ?? '')
const hasCtaUrl = computed(() => /^(?:https?:\/\/|\/)/i.test(ctaUrl.value))

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

useSeoMeta({
  title: () => deal.value ? `${deal.value.title} | ${DEALS_SITE_TITLE}` : `福利未找到 | ${DEALS_SITE_TITLE}`,
  description: () => deal.value?.highlight ?? '免费 AI 与云资源福利精选，每一条都经人工实测验证。',
})

function copyWithFallback(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  let success = false
  try {
    success = document.execCommand('copy')
  }
  catch {
    success = false
  }
  textarea.remove()
  return success
}

async function copyShareLink() {
  if (!import.meta.client || !deal.value)
    return
  let success = false
  try {
    await navigator.clipboard.writeText(window.location.href)
    success = true
  }
  catch {
    success = copyWithFallback(window.location.href)
  }
  copied.value = success
  if (copyTimer)
    clearTimeout(copyTimer)
  if (success) {
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 2200)
  }
}

onBeforeUnmount(() => {
  if (copyTimer)
    clearTimeout(copyTimer)
})
</script>

<template>
  <div
    v-if="!deal" class="
      mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center
      px-4 py-24 text-center
      sm:px-6
    "
  >
    <span
      class="
        flex size-14 items-center justify-center rounded-2xl bg-muted
        text-muted-foreground
      "
    >
      <SearchX class="size-6" aria-hidden="true" />
    </span>
    <h1 class="mt-6 text-2xl font-semibold tracking-tight">
      没有找到这篇福利
    </h1>
    <p class="mt-2 text-sm text-muted-foreground">
      链接可能已失效，或文章还没有发布。
    </p>
    <Button as-child class="mt-6">
      <NuxtLink to="/">
        <ArrowLeft aria-hidden="true" />
        返回福利首页
      </NuxtLink>
    </Button>
  </div>

  <article
    v-else
    class="
      mx-auto w-full max-w-5xl px-4 py-8
      sm:px-6 sm:py-12
      lg:px-8
    "
  >
    <NuxtLink
      to="/"
      class="
        inline-flex items-center gap-1.5 text-sm text-muted-foreground
        transition-colors
        hover:text-foreground
      "
    >
      <ArrowLeft class="size-4" aria-hidden="true" />
      返回全部福利
    </NuxtLink>

    <header
      class="
        mt-6 rounded-3xl border border-border/70 bg-card p-6 shadow-sm
        sm:p-8
        lg:p-10
      "
    >
      <DealBadges :categories="deal.categories" :status="deal.status" />

      <h1
        class="
          mt-5 max-w-3xl text-3xl/tight font-bold tracking-tight text-balance
          sm:text-4xl
        "
      >
        {{ deal.title }}
      </h1>

      <p
        class="mt-4 max-w-3xl text-base/7 text-pretty text-muted-foreground"
      >
        {{ deal.intro }}
      </p>

      <div
        class="
          mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs
          text-muted-foreground
        "
      >
        <span class="inline-flex items-center gap-1.5">
          <CalendarCheck2 class="size-3.5" aria-hidden="true" />
          最后核验：{{ verifiedDate }}
        </span>
        <span class="inline-flex items-center gap-1.5">
          <ShieldCheck class="size-3.5 text-emerald-500" aria-hidden="true" />
          人工实测整理
        </span>
      </div>
    </header>

    <div
      class="
        mt-6 grid gap-6
        lg:grid-cols-[minmax(0,1fr)_20rem]
      "
    >
      <div class="space-y-6">
        <section
          class="
            rounded-2xl border border-border/70 bg-card p-6
            sm:p-7
          "
        >
          <div class="flex items-center gap-2.5">
            <span
              class="
                flex size-8 items-center justify-center rounded-lg
                bg-emerald-500/10 text-emerald-600
                dark:text-emerald-400
              "
            >
              <Gift class="size-4" aria-hidden="true" />
            </span>
            <h2 class="text-lg font-semibold tracking-tight">
              免费额度与实测效果
            </h2>
          </div>

          <dl
            class="
              mt-5 grid gap-3
              sm:grid-cols-2
            "
          >
            <div
              v-for="item in deal.quotas"
              :key="item.label"
              class="rounded-xl border border-border/70 bg-muted/30 p-4"
            >
              <dt class="text-xs font-medium text-muted-foreground">
                {{ item.label }}
              </dt>
              <dd class="mt-1.5 text-sm/6 font-medium text-foreground">
                {{ item.value }}
              </dd>
            </div>
          </dl>
        </section>

        <section
          class="
            rounded-2xl border border-border/70 bg-card p-6
            sm:p-7
          "
        >
          <div class="flex items-center gap-2.5">
            <span
              class="
                flex size-8 items-center justify-center rounded-lg bg-sky-500/10
                text-sky-600
                dark:text-sky-400
              "
            >
              <Target class="size-4" aria-hidden="true" />
            </span>
            <h2 class="text-lg font-semibold tracking-tight">
              领取步骤与使用说明
            </h2>
          </div>

          <ol class="mt-6 space-y-5">
            <li
              v-for="(step, index) in deal.steps"
              :key="step.title"
              class="flex gap-4"
            >
              <span
                class="
                  flex size-7 shrink-0 items-center justify-center rounded-full
                  bg-primary text-xs font-semibold text-primary-foreground
                "
              >
                {{ index + 1 }}
              </span>
              <div class="min-w-0 pt-0.5">
                <h3 class="text-sm font-semibold">
                  {{ step.title }}
                </h3>
                <p class="mt-1 text-sm/6 text-muted-foreground">
                  {{ step.detail }}
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section
          class="
            rounded-2xl border border-amber-200/80 bg-amber-50/60 p-6
            sm:p-7
            dark:border-amber-500/20 dark:bg-amber-500/5
          "
        >
          <div class="flex items-center gap-2.5">
            <span
              class="
                flex size-8 items-center justify-center rounded-lg
                bg-amber-500/15 text-amber-600
                dark:text-amber-400
              "
            >
              <CircleAlert class="size-4" aria-hidden="true" />
            </span>
            <h2
              class="
                text-lg font-semibold tracking-tight text-amber-950
                dark:text-amber-100
              "
            >
              避坑注意事项
            </h2>
          </div>

          <ul class="mt-5 space-y-3">
            <li
              v-for="pitfall in deal.pitfalls"
              :key="pitfall"
              class="
                flex gap-2.5 text-sm/6 text-amber-950/80
                dark:text-amber-100/80
              "
            >
              <span
                class="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500"
                aria-hidden="true"
              />
              <span>{{ pitfall }}</span>
            </li>
          </ul>
        </section>
      </div>

      <aside
        class="
          space-y-4
          lg:sticky lg:top-24 lg:self-start
        "
      >
        <section
          class="rounded-2xl border border-border/70 bg-card p-5"
        >
          <div class="flex items-center gap-2">
            <Users class="size-4 text-muted-foreground" aria-hidden="true" />
            <h2 class="text-sm font-semibold">
              适合人群
            </h2>
          </div>
          <ul class="mt-4 space-y-3">
            <li
              v-for="item in deal.audience"
              :key="item"
              class="flex gap-2 text-sm/6 text-muted-foreground"
            >
              <Check class="mt-1 size-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </section>

        <section
          class="
            rounded-2xl border border-dashed border-border bg-muted/20 p-5
            text-xs/5 text-muted-foreground
          "
        >
          <p class="font-medium text-foreground">
            核验说明
          </p>
          <p class="mt-2">
            页面内容基于实际体验整理，活动名额、价格与规则可能随时变化，领取前请以官方活动页为准。
          </p>
        </section>
      </aside>
    </div>

    <section
      class="
        mt-6 overflow-hidden rounded-3xl border border-emerald-200/70
        bg-linear-to-br from-emerald-50 via-teal-50/70 to-sky-50 p-6 shadow-sm
        sm:p-8
        dark:border-emerald-500/20 dark:from-emerald-500/10 dark:via-teal-500/5
        dark:to-sky-500/10
      "
    >
      <div
        class="
          flex flex-col items-start justify-between gap-6
          lg:flex-row lg:items-center
        "
      >
        <div class="max-w-2xl">
          <div
            class="
              flex items-center gap-2 text-sm font-semibold text-emerald-700
              dark:text-emerald-300
            "
          >
            <Sparkles class="size-4" aria-hidden="true" />
            活动入口
          </div>
          <h2 class="mt-2 text-2xl font-semibold tracking-tight">
            准备好领取福利了吗？
          </h2>
          <p class="mt-2 text-sm/6 text-muted-foreground">
            活动规则与库存可能随时调整，前往官方页面查看最新说明并完成领取。
          </p>
        </div>

        <div
          class="
            flex w-full flex-col gap-3
            lg:w-auto lg:items-end
          "
        >
          <Button
            v-if="hasCtaUrl"
            as-child
            size="lg"
            class="
              h-11 w-full rounded-full px-6 text-sm font-semibold shadow-lg
              shadow-emerald-600/15
              lg:w-auto
            "
          >
            <a :href="ctaUrl" target="_blank" rel="noopener noreferrer">
              {{ deal.cta.label }}
              <ArrowUpRight class="size-4" aria-hidden="true" />
            </a>
          </Button>
          <Button
            v-else
            size="lg"
            disabled
            class="
              h-11 w-full rounded-full px-6 text-sm font-semibold
              lg:w-auto
            "
          >
            {{ deal.cta.label }}（待配置）
          </Button>

          <p
            v-if="deal.cta.inviteNote"
            class="
              max-w-sm text-xs/5 text-muted-foreground
              lg:text-right
            "
          >
            {{ deal.cta.inviteNote }}
          </p>

          <p
            v-if="!hasCtaUrl"
            class="
              max-w-md rounded-xl border border-dashed border-emerald-500/30
              bg-background/60 px-3 py-2 text-xs/5 text-muted-foreground
            "
          >
            直达链接待配置：请在 Sink 后台生成本活动短链后，将完整链接填入
            <code
              class="
                rounded-sm bg-muted px-1 py-0.5 font-mono text-[11px]
                text-foreground
              "
            >app/data/deals.ts</code>
            对应文章的
            <code
              class="
                rounded-sm bg-muted px-1 py-0.5 font-mono text-[11px]
                text-foreground
              "
            >cta.url</code>。
          </p>
        </div>
      </div>

      <div
        class="
          mt-6 flex flex-wrap items-center gap-2 border-t border-emerald-200/60
          pt-5
          dark:border-emerald-500/15
        "
      >
        <Button variant="outline" class="bg-background/70" @click="copyShareLink">
          <Check v-if="copied" class="size-4 text-emerald-600" aria-hidden="true" />
          <Copy v-else class="size-4" aria-hidden="true" />
          {{ copied ? '分享链接已复制' : '复制本页分享链接' }}
        </Button>
        <Button as-child variant="ghost">
          <NuxtLink to="/">
            <ArrowLeft class="size-4" aria-hidden="true" />
            返回首页
          </NuxtLink>
        </Button>
        <span class="sr-only" aria-live="polite">
          {{ copied ? '分享链接已复制' : '' }}
        </span>
      </div>
    </section>
  </article>
</template>
