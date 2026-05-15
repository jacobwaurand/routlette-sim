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

.icon-button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin: 0.375rem;
  min-width: 7rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  border: none;
  border-radius: 0.375rem;
  overflow: hidden;
  outline: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 150ms ease-in-out;

  &:hover:not(:disabled) {
    filter: brightness(1.1);
  }

  // Variant colors
  &[data-variant='primary'] {
    background-color: theme.$color-primary;
    color: #000;
  }

  &[data-variant='secondary'] {
    background-color: theme.$color-secondary;
    color: #000;
  }

  &[data-variant='tertiary'] {
    background-color: theme.$color-tertiary;
    color: #000;
  }

  &[data-variant='quaternary'] {
    background-color: theme.$color-quaternary;
    color: #000;
  }

  // Active state
  &:active:not(:disabled) {
    transform: scale(0.95);
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  // Disabled state
  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;

    &:active {
      transform: scale(1);
    }
  }
}

.icon-button__shimmer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(110deg, transparent, rgba(255, 255, 255, 0.15), transparent);
  transform: translateX(-100%) skewX(-20deg);
  transition: transform 500ms ease-in-out;

  .icon-button:hover & {
    transform: translateX(200%) skewX(-20deg);
  }
}

.icon-button__icon {
  width: 1.125rem;
  height: 1.125rem;
  color: #000;
  stroke: #000;
}

.icon-button__label {
  display: inline;
  color: #000;
}
</style>
