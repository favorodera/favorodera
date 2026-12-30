<script setup lang="ts">
import { projects } from '~/data/projects'
</script>

<template>
  <BaseSection title="Projects">
    <ul class="flex flex-col gap-5">
      <li
        v-for="item in projects"
        :key="item.id"
      >
        <NuxtLink
          :to="item.url"
          target="_blank"
          class="
            text-sm

            hover:*:underline
          "
        >
          <h3>
            {{ item.title }}
          </h3>

          <p class="text-muted-foreground">
            {{ item.description }}
          </p>
        </NuxtLink>
      </li>
    </ul>
  </BaseSection>
</template>
