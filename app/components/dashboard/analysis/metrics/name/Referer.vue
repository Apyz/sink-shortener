<script setup lang="ts">
defineProps<{
  name?: string
}>()
</script>

<template>
  <div class="flex w-full min-w-0 items-start gap-1">
    <Avatar
      class="size-5 shrink-0 p-0.5"
    >
      <AvatarImage
        src="/icon.png"
        alt=""
        loading="lazy"
        width="20"
        height="20"
      />
      <AvatarFallback>
        <img
          src="/icon.png"
          alt=""
          loading="lazy"
          width="20"
          height="20"
        >
      </AvatarFallback>
    </Avatar>
    <span class="min-w-0 break-all">{{ name }}</span>
  </div>
</template>
