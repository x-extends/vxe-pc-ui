<template>
  <div>
    <p style="position: relative;height: 100px;">
      <vxe-loading v-model="val"></vxe-loading>
    </p>
    <p style="position: relative;height: 100px;">
      <vxe-loading v-model="val" :show-icon="false"></vxe-loading>
    </p>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val = ref(true)
</script>
