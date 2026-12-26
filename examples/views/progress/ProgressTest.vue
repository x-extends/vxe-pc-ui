<template>
  <div>
    <div>
      <vxe-progress v-model="val1"></vxe-progress>
      <vxe-progress v-model="val2" status="success"></vxe-progress>
      <vxe-progress v-model="val3" :width="240" :stroke-width="16" text-inside></vxe-progress>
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

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      val1: 40,
      val2: 60,
      val3: 70,
      val4: 50,
      val5: 80,
      val6: 90,
      val7: 55,
      val8: 30,
      val9: 45,
      val10: 65
    }
  },
  methods: {
    formatMethod ({ percentage }: { percentage: number }) {
      return `进度 ${percentage}%`
    }
  }
})
</script>
