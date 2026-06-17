<template>
  <button :style="cssVars" :disabled="props.content.disabled" class="shadcn-btn">
    
    <i 
      v-if="props.content.contentMode === 'icon' || (props.content.contentMode === 'both' && props.content.iconPosition === 'left')" 
      :class="props.content.icon"
      class="btn-icon"
    ></i>

    <span v-if="props.content.contentMode === 'label' || props.content.contentMode === 'both'">
      {{ props.content.label }}
    </span>

    <i 
      v-if="props.content.contentMode === 'both' && props.content.iconPosition === 'right'" 
      :class="props.content.icon"
      class="btn-icon"
    ></i>

  </button>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  content: { type: Object, required: true }
});

const cssVars = computed(() => {
  const variant = props.content.variant || 'default';
  const shape = props.content.shape || 'pill';
  
  const isIconOnly = props.content.contentMode === 'icon';
  const size = isIconOnly ? 'icon' : (props.content.size || 'default');

  // Hard-linking your exact WeWeb Token IDs as valid CSS variables
 // Hard-linking your exact WeWeb Token IDs as valid CSS variables
  // Removing the incorrect '-ww-color-' prefix
  const backgroundColors = {
    default: "var(--917b37a8-7fe6-4844-a268-9178ccee55df)", // Primary
    accent: "var(--c81c040f-a596-4efd-bdc4-66d90cc2a257)", // Accent
    secondary: "var(--44217583-f10e-4d7c-b2a4-58618c187079)", // Secondary
    destructive: "var(--a82fe2c8-1068-44a2-8e94-c5ad0745892c)", // Destructive
    outline: "transparent",
    ghost: "transparent",
    link: "transparent"
  };

  const textColors = {
    default: "var(--2aab6b09-81b9-480c-a5fe-e3bafd5d1ea5)", // Primary Foreground
    accent: "var(--e06fef0e-137f-4f04-8f10-f410bbef9d2b)", // Accent Foreground
    secondary: "var(--951eb262-20d9-4c35-a11a-95e5b25b36fc)", // Secondary Foreground
    destructive: "var(--61f6231f-f140-4019-85d3-d42c7c0e6871)", // Destructive Foreground
    outline: "var(--917b37a8-7fe6-4844-a268-9178ccee55df)", // Outline uses Primary BG color for text
    ghost: "var(--917b37a8-7fe6-4844-a268-9178ccee55df)", // Ghost uses Primary BG color for text
    link: "var(--917b37a8-7fe6-4844-a268-9178ccee55df)" // Link uses Primary BG color for text
  };

  const paddings = {
    sm: "0 16px",
    default: "0 24px",
    lg: "0 32px",
    icon: "0px" 
  };

  const heights = {
    sm: "36px",
    default: "44px",
    lg: "56px",
    icon: "44px"
  };

  const widths = {
    sm: "auto",
    default: "auto",
    lg: "auto",
    icon: "44px" 
  };

  const radii = {
    pill: "9999px",
    rounded: "12px"
  };

  return {
    '--btn-bg': backgroundColors[variant],
    '--btn-color': textColors[variant],
    '--btn-padding': paddings[size],
    '--btn-height': heights[size],
    '--btn-width': widths[size],
    '--btn-radius': radii[shape],
    // The border now references the exact Primary Token ID
    '--btn-border': variant === 'outline' ? '1px solid var(--ww-color-917b37a8-7fe6-4844-a268-9178ccee55df)' : 'none',
    '--btn-opacity': props.content.disabled ? '0.5' : '1',
    '--btn-pointer': props.content.disabled ? 'none' : 'auto',
    '--btn-text-decor': variant === 'link' ? 'underline' : 'none'
  };
});
</script>

<style scoped>
.shadcn-btn {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 8px !important;
  white-space: nowrap !important;
  font-weight: 500 !important;
  transition: all 0.2s ease-in-out !important;
  box-sizing: border-box !important;

  height: var(--btn-height) !important;
  width: var(--btn-width) !important;
  padding: var(--btn-padding) !important;
  background-color: var(--btn-bg) !important;
  color: var(--btn-color) !important;
  border-radius: var(--btn-radius) !important;
  border: var(--btn-border) !important;
  text-decoration: var(--btn-text-decor) !important;
  opacity: var(--btn-opacity) !important;
  pointer-events: var(--btn-pointer) !important;

  outline: none;
  cursor: pointer;
  font-family: inherit;
  margin: 0;
}

.shadcn-btn:hover {
  filter: brightness(0.9);
}

.btn-icon {
  font-size: 1.1em;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>