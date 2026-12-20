<script setup lang="ts">
const { title } = useAppConfig()
</script>

<template>
  <section
    class="
      flex flex-1 items-center justify-center bg-background px-6 py-20
      text-foreground
      md:py-28
    "
  >
    <div class="mx-auto flex max-w-xl flex-col items-center gap-5 text-center">
      <img
        src="/sink.png"
        :alt="`${title} Logo`"
        width="56"
        height="56"
        class="size-14 rounded-full"
      >
      <h1
        class="
          text-4xl font-semibold tracking-tight text-balance
          md:text-5xl
        "
      >
        {{ $t('home.hero.title') }}
      </h1>
      <p class="max-w-md text-lg text-pretty text-muted-foreground">
        {{ $t('home.hero.description') }}
      </p>
      <Button as-child size="lg" class="mt-3">
        <NuxtLink to="/dashboard">
          <span class="text-nowrap">{{ $t('dashboard.title') }}</span>
        </NuxtLink>
      </Button>
    </div>
  </section>
</template>
