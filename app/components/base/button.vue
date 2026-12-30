<script setup lang="ts">
import { tv } from 'tailwind-variants'
import { type HTMLAttributes, normalizeClass } from 'vue'
import { NuxtLink } from '#components'

defineSlots<{ default?: () => void }>()

const props = withDefaults(defineProps<{
  class?: HTMLAttributes['class']
  iconOnly?: boolean

  /** Where it goes. With it, the button is a link. */
  to?: string
  variant?: 'outline' | 'text'
}>(), {
  class: undefined,
  iconOnly: false,
  to: undefined,
  variant: 'outline',
})

const button = tv({
  base: `
    inline-flex shrink-0 items-center justify-center whitespace-nowrap
    transition-[background-color,color,shadow]

    motion-reduce:transition-none

    [&_svg]:shrink-0
  `,
  variants: {
    variant: {
      outline: `
        gap-2 border border-border bg-clip-border p-2 text-sm font-medium
        block-7

        hover:bg-muted

        data-icon-only:block-7 data-icon-only:inline-7
      `,
      text: `
        underline underline-offset-4

        hover:text-muted-foreground
      `,
    },
  },
})
</script>

<template>
  <component
    :is="props.to ? NuxtLink : 'button'"
    :to="props.to"
    :data-icon-only="props.iconOnly"
    :class="button({ class: normalizeClass(props.class), variant: props.variant })"
  >
    <slot />
  </component>
</template>
