<script setup>
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: Object,
    default: null,
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'tertiary', 'quaternary'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <button :disabled="props.disabled" :data-variant="props.variant" class="icon-button" type="button">
    <span class="icon-button__shimmer" />
    <component :is="props.icon" v-if="props.icon" :size="18" :stroke-width="2.5" class="icon-button__icon" />
    <span class="icon-button__label">{{ props.label }}</span>
  </button>
</template>

<style scoped lang="scss">
@use '@/css/theme.scss' as theme;
</style>
