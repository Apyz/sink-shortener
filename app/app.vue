<script setup lang="ts">
import 'vue-sonner/style.css'

const { title, image } = useAppConfig()
const { t } = useI18n()
const localeHead = useLocaleHead()
const colorMode = useColorMode()

const seoTitle = computed(() => `${title} - ${t('home.hero.title')}`)
const seoDescription = computed(() => t('home.hero.description'))

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogType: 'website',
  ogTitle: title,
  ogSiteName: title,
  ogDescription: seoDescription,
  ogImage: image,
})

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  meta: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1, viewport-fit=cover',
    },
    {
      name: 'theme-color',
      content: colorMode.value === 'dark' ? '#09090b' : '#ffffff',
    },
  ],
  link: [
    {
      rel: 'icon',
      type: 'image/png',
      href: '/icon-192.png',
    },
    {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png',
    },
  ],
}))
</script>

<template>
  <NuxtLayout>
    <NuxtLoadingIndicator color="var(--primary)" />
    <NuxtPage />
    <Toaster position="top-center" rich-colors />
  </NuxtLayout>
</template>
