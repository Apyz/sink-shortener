<script setup lang="ts">
import { Sparkles } from '@lucide/vue'
import { DEALS_SITE_BRAND } from '@/data/deals'
</script>

<template>
  <div class="flex min-h-svh flex-col bg-background text-foreground">
    <a
      href="#public-main"
      class="
        fixed top-4 left-4 z-50 -translate-y-24 rounded-md bg-background px-4
        py-2 text-sm font-medium shadow-lg
        focus:translate-y-0
        focus-visible:ring-2 focus-visible:ring-ring
      "
    >
      跳到主要内容
    </a>

    <header
      class="
        sticky top-0 z-30 border-b border-border/70 bg-background/85
        backdrop-blur-xl
      "
    >
      <div
        class="
          mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4
          px-4
          sm:px-6
          lg:px-8
        "
      >
        <NuxtLink
          to="/"
          class="group flex min-w-0 items-center gap-2.5"
          aria-label="免费 AI 与云资源福利精选首页"
        >
          <span
            class="
              flex size-9 shrink-0 items-center justify-center rounded-xl
              bg-linear-to-br from-emerald-500 to-teal-600 text-white shadow-sm
              shadow-emerald-500/20 transition-transform
              group-hover:scale-105
            "
          >
            <Sparkles class="size-4" aria-hidden="true" />
          </span>
          <span class="min-w-0">
            <span
              class="
                block truncate text-sm font-semibold tracking-tight
                sm:text-base
              "
            >
              {{ DEALS_SITE_BRAND }}
            </span>
            <span
              class="
                hidden text-[11px] text-muted-foreground
                sm:block
              "
            >
              免费 AI · Tokens · 云服务器
            </span>
          </span>
        </NuxtLink>

        <PublicThemeToggle />
      </div>
    </header>

    <main id="public-main" class="flex flex-1 flex-col">
      <slot />
    </main>

    <footer class="border-t border-border/70 bg-muted/20">
      <div
        class="
          mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs
          text-muted-foreground
          sm:flex-row sm:items-center sm:justify-between sm:px-6
          lg:px-8
        "
      >
        <p>免费 AI 与云资源福利精选 · 内容经人工核验，活动规则以官方页面为准</p>
        <NuxtLink
          to="/dashboard"
          class="
            w-fit underline-offset-4 transition-colors
            hover:text-foreground hover:underline
          "
        >
          管理后台
        </NuxtLink>
      </div>
    </footer>
  </div>
</template>
