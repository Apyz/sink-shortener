<script setup lang="ts">
const { title } = useAppConfig()
</script>

<template>
  <div class="flex min-h-svh flex-col overflow-x-clip">
    <a
      href="#main-content"
      class="
        fixed top-4 left-4 z-50 -translate-y-24 rounded-md bg-background px-4
        py-2 text-sm font-medium shadow-lg
        focus:translate-y-0
        focus-visible:ring-2 focus-visible:ring-ring
      "
    >
      {{ $t('layouts.links.skip_to_content') }}
    </a>

    <!-- Header -->
    <header>
      <div
        class="
          fixed z-20 w-full border-b bg-background/80
          pt-[env(safe-area-inset-top)] text-foreground backdrop-blur-3xl
        "
      >
        <div class="mx-auto max-w-6xl px-6">
          <div
            class="
              flex items-center justify-between gap-4 py-3
              lg:py-4
            "
          >
            <NuxtLink
              to="/"
              :title="title"
              :aria-label="$t('layouts.links.home_aria_label')"
              class="flex min-w-0 items-center space-x-2"
            >
              <span
                class="
                  flex size-8 shrink-0 items-center justify-center rounded-full
                "
              >
                <img
                  src="/sink.png"
                  :alt="`${title} Logo`"
                  width="32"
                  height="32"
                  class="size-full rounded-full"
                >
              </span>
              <span class="truncate text-xl font-black">{{ title }}</span>
            </NuxtLink>

            <div class="flex shrink-0 items-center gap-1">
              <SwitchLanguage />
              <SwitchTheme />
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main
      id="main-content"
      tabindex="-1"
      class="flex flex-1 flex-col pt-[calc(5rem+env(safe-area-inset-top))]"
    >
      <slot />
    </main>

    <!-- Footer -->
    <footer
      class="
        border-t bg-background pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))]
        text-foreground
      "
    >
      <div class="mx-auto max-w-6xl px-6">
        <div class="flex justify-center pt-2">
          <NuxtLink
            to="/"
            :title="title"
            :aria-label="$t('layouts.links.home_aria_label')"
            class="block size-fit"
          >
            <div class="flex items-center space-x-2">
              <span
                class="flex size-8 items-center justify-center rounded-full"
              >
                <img
                  src="/sink.png"
                  :alt="`${title} Logo`"
                  width="32"
                  height="32"
                  loading="lazy"
                  class="size-full rounded-full"
                >
              </span>
              <span class="text-xl font-black">{{ title }}</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
