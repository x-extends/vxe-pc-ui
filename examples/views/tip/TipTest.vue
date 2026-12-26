<template>
  <div>
    <vxe-tip>
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss" status="primary">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss" status="success">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss" status="info">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss" status="warning">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss" status="error">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss" status="danger">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip title="标题sss" status="primary" icon="vxe-icon-info-circle">
      sadasdsadasdasddaddad
    </vxe-tip>
    <vxe-tip v-if="isShowTip" title="标题sss" status="success" show-icon show-close @close="isShowTip = false">
      点击右侧关闭按钮触发 close 事件
    </vxe-tip>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      isShowTip: true
    }
  }
})
</script>
