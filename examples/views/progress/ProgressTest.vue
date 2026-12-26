<template>
  <div>
    <div>
      <vxe-progress v-model="val1"></vxe-progress>
      <vxe-progress v-model="val2" status="success" show-text></vxe-progress>
      <vxe-progress v-model="val3" :width="240" :stroke-width="16" text-inside show-text></vxe-progress>
      <vxe-progress v-model="val4" type="circle"></vxe-progress>
      <vxe-progress v-model="val5" type="circle" status="warning"></vxe-progress>
      <vxe-progress v-model="val6" type="dashboard" status="danger"></vxe-progress>
      <vxe-progress v-model="val7" striped animated></vxe-progress>
      <vxe-progress v-model="val8" indeterminate></vxe-progress>
      <vxe-progress v-model="val9" vertical :width="160"></vxe-progress>
      <vxe-progress v-model="val10" :format-method="formatMethod"></vxe-progress>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const val1 = ref(40)
const val2 = ref(60)
const val3 = ref(70)
const val4 = ref(50)
const val5 = ref(80)
const val6 = ref(90)
const val7 = ref(55)
const val8 = ref(30)
const val9 = ref(45)
const val10 = ref(65)

const formatMethod = ({ percentage }: { percentage: number }) => `进度 ${percentage}%`
</script>
