import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { getFuncText } from '../../ui/src/utils'
import { VxeUI } from '@vxe-ui/core'
import { createComponentLog } from '../../ui/src/log'
import { handleEmitModelVal } from '../../ui/src/vn'

import type { VxeRadioPropTypes, RadioReactData, VxeRadioEmits, RadioGroupPrivateComputed, VxeRadioGroupConstructor, VxeRadioGroupPrivateMethods, VxeFormConstructor, VxeFormPrivateMethods, VxeComponentPermissionInfo, VxeComponentSizeType, VxeFormDefines, ValueOf } from '../../../types'

const { getConfig, createEvent, globalMixins, getIcon, renderEmptyElement } = VxeUI

const { warnLog } = createComponentLog('radio')

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeRadio',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  props: {
    value: [String, Number, Boolean] as PropType<VxeRadioPropTypes.ModelValue>,
    checkedValue: {
      type: [String, Number, Boolean] as PropType<VxeRadioPropTypes.CheckedValue>,
      default: undefined
    },
    title: [String, Number] as PropType<VxeRadioPropTypes.Title>,
    content: [String, Number] as PropType<VxeRadioPropTypes.Content>,
    disabled: {
      type: Boolean as PropType<VxeRadioPropTypes.Disabled>,
      default: null
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeRadioPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeRadioPropTypes.PermissionMethod>,
    name: String as PropType<VxeRadioPropTypes.Name>,
    strict: {
      type: Boolean as PropType<VxeRadioPropTypes.Strict>,
      default: () => getConfig().radio.strict
    },
    size: {
      type: String as PropType<VxeRadioPropTypes.Size>,
      default: () => getConfig().radio.size || getConfig().size
    },

    /**
     * 已废弃，被 checkedValue 替换
     * @deprecated
     */
    label: {
      type: [String, Number, Boolean] as PropType<VxeRadioPropTypes.Label>,
      default: null
    }
  },
  inject: {
    $xeForm: {
      default: null
    },
    formItemInfo: {
      from: 'xeFormItemInfo',
      default: null
    },
    $xeRadioGroup: {
      default: null
    }
  },
  data() {
    const reactData: RadioReactData = {}
    return {
      xID: XEUtils.uniqueId(),
      reactData
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
      formItemInfo(): VxeFormDefines.ProvideItemInfo | null
      $xeRadioGroup(): (VxeRadioGroupConstructor & RadioGroupPrivateComputed & VxeRadioGroupPrivateMethods) | null
    }),
    computeCheckValue() {
      const $xeRadio = this
      const props = $xeRadio

      const { checkedValue, label } = props
      return XEUtils.isUndefined(checkedValue) ? label : checkedValue
    },
    computeIsDisabled() {
      const $xeRadio = this
      const $xeRadioGroup = $xeRadio.$xeRadioGroup
      const { disabled } = $xeRadio
      const permissionInfo = $xeRadio.computePermissionInfo
      if (disabled === null) {
        if ($xeRadioGroup) {
          const isGroupDisabled = $xeRadioGroup.computeIsDisabled
          const isGroupReadonly = $xeRadioGroup.computeIsReadonly
          return isGroupDisabled || isGroupReadonly || permissionInfo.disabled
        }
      }
      return disabled || permissionInfo.disabled
    },
    computeName() {
      const $xeRadio = this
      const props = $xeRadio

      const $xeRadioGroup = $xeRadio.$xeRadioGroup
      return $xeRadioGroup ? $xeRadioGroup.name : props.name
    },
    computeStrict() {
      const $xeRadio = this
      const props = $xeRadio

      const $xeRadioGroup = $xeRadio.$xeRadioGroup
      return $xeRadioGroup ? $xeRadioGroup.strict : props.strict
    },
    computeIsChecked() {
      const $xeRadio = this
      const props = $xeRadio
      const $xeRadioGroup = $xeRadio.$xeRadioGroup

      const checkValue = $xeRadio.computeCheckValue
      if ($xeRadioGroup) {
        return $xeRadioGroup.value === checkValue
      }
      return props.value === checkValue
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeRadioEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeRadio = this
      $xeRadio.$emit(type, createEvent(evnt, { $radio: $xeRadio }, params))
    },
    emitModel(value: any) {
      const $xeRadio = this

      $xeRadio.$emit('input', value)
      handleEmitModelVal($xeRadio, value)
    },
    handleValue(checkedValue: VxeRadioPropTypes.CheckedValue, evnt: Event) {
      const $xeRadio = this
      const props = $xeRadio
      const formItemInfo = $xeRadio.formItemInfo
      const $xeForm = $xeRadio.$xeForm
      const $xeRadioGroup = $xeRadio.$xeRadioGroup

      const { content } = props
      if ($xeRadioGroup) {
        $xeRadioGroup.handleChecked({ label: checkedValue, checkedValue, checkedLabel: content }, evnt)
      } else {
        $xeRadio.emitModel(checkedValue)
        $xeRadio.dispatchEvent('change', { value: checkedValue, label: checkedValue, checkedValue, checkedLabel: content }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, checkedValue)
        }
      }
    },
    changeEvent(evnt: Event) {
      const $xeRadio = this

      const isDisabled = $xeRadio.computeIsDisabled
      if (!isDisabled) {
        const checkValue = $xeRadio.computeCheckValue
        $xeRadio.handleValue(checkValue, evnt)
      }
    },
    clickEvent(evnt: Event) {
      const $xeRadio = this

      const isDisabled = $xeRadio.computeIsDisabled
      const isStrict = $xeRadio.computeStrict
      if (!isDisabled && !isStrict) {
        const isChecked = $xeRadio.computeIsChecked
        if (isChecked) {
          $xeRadio.handleValue(null, evnt)
        }
      }
    },

    //
    //
    // Render
    //
    renderVN(h: CreateElement): VNode {
      const $xeRadio = this
      const permissionInfo = $xeRadio.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeRadio)
      }
      const props = $xeRadio
      const $xeRadioGroup = $xeRadio.$xeRadioGroup

      const { content } = props
      const slots = $xeRadio.$scopedSlots
      const vSize = $xeRadio.computeSize
      const isDisabled = $xeRadio.computeIsDisabled
      const name = $xeRadio.computeName
      const isChecked = $xeRadio.computeIsChecked
      const checkValue = $xeRadio.computeCheckValue
      const defaultSlot = slots.default

      if ($xeRadioGroup) {
        const isGroupReadonly = $xeRadioGroup.computeIsReadonly
        if (isGroupReadonly) {
          if (isChecked) {
            return h(
              'label',
              {
                class: [
                  'vxe-radio vxe-radio--view',
                  {
                    [`size--${vSize}`]: vSize,
                    'is--readonly': isGroupReadonly
                  }
                ]
              },
              [
                h(
                  'span',
                  {
                    class: 'vxe-checkbox--label'
                  },
                  defaultSlot ? defaultSlot({}) : getFuncText(content)
                )
              ]
            )
          }
          return renderEmptyElement($xeRadio)
        }
      }
      return h(
        'label',
        {
          key: `${checkValue}`,
          class: [
            'vxe-radio vxe-radio--default',
            {
              [`size--${vSize}`]: vSize,
              'is--checked': isChecked,
              'is--disabled': isDisabled
            }
          ],
          attrs: {
            title: props.title
          }
        },
        [
          h('input', {
            class: 'vxe-radio--input',
            domProps: {
              checked: isChecked
            },
            attrs: {
              type: 'radio',
              name,
              disabled: isDisabled
            },
            on: {
              change: $xeRadio.changeEvent,
              click: $xeRadio.clickEvent
            }
          }),
          h('span', {
            class: ['vxe-radio--icon', isChecked ? getIcon().RADIO_CHECKED : isDisabled ? getIcon().RADIO_DISABLED_UNCHECKED : getIcon().RADIO_UNCHECKED]
          }),
          h(
            'span',
            {
              class: 'vxe-radio--label'
            },
            defaultSlot ? defaultSlot({}) : getFuncText(content)
          )
        ]
      )
    }
  },
  mounted() {
    const $xeRadio = this
    const props = $xeRadio

    if (props.label !== null) {
      warnLog('vxe.error.delProp', ['label', 'checked-value'])
    }
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
