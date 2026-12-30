<script setup lang="ts">
import { experience } from '~/data/experience'
</script>

<template>
  <BaseSection title="Experience">
    <template #action>
      <BaseButton
        external
        to="/resume"
        target="_blank"
        rel="noopener"
        variant="text"
        class="text-[10px] tracking-widest uppercase"
      >
        View resume
      </BaseButton>
    </template>

    <ul class="flex flex-col gap-5">
      <li
        v-for="item in experience"
        :key="item.id"
      >
        <article>
          <h3 class="text-sm">
            {{ item.role }}
          </h3>

          <div
            class="
              flex flex-wrap items-baseline justify-between gap-x-6 text-xs
              text-muted-foreground inline-full
            "
          >
            <BaseButton
              v-if="item.url"
              external
              :to="item.url"
              target="_blank"
              rel="noopener"
              variant="text"
            >
              {{ item.company }}
            </BaseButton>

            <span v-else>
              {{ item.company }}
            </span>

            <span class="tabular-nums">
              {{ item.from }} - {{ item.to ?? 'Present' }}
            </span>
          </div>
        </article>
      </li>
    </ul>
  </BaseSection>
</template>
