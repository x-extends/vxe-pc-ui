import { CreateElement, VNode, PropType } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { handleEmitModelVal } from '../../ui/src/vn'

import type { RateReactData, VxeRateEmits, VxeRatePropTypes, ValueOf, VxeFormDefines, VxeFormConstructor, VxeFormPrivateMethods, VxeComponentSizeType, VxeComponentPermissionInfo } from '../../../types'

const { getConfig, getIcon, createEvent, globalMixins, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeRate',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  props: {
    value: [Number, String] as PropType<VxeRatePropTypes.ModelValue>,
    max: {
      type: [Number, String] as PropType<VxeRatePropTypes.Max>,
      default: 5
    },
    allowHalf: Boolean as PropType<VxeRatePropTypes.AllowHalf>,
    clearable: Boolean as PropType<VxeRatePropTypes.Clearable>,
    showText: Boolean as PropType<VxeRatePropTypes.ShowText>,
    formatMethod: Function as PropType<VxeRatePropTypes.FormatMethod>,
    disabled: {
      type: Boolean as PropType<VxeRatePropTypes.Disabled>,
      default: null
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeRatePropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeRatePropTypes.PermissionMethod>,
    readonly: {
      type: Boolean as PropType<VxeRatePropTypes.Readonly>,
      default: null
    },
    size: {
      type: String as PropType<VxeRatePropTypes.Size>,
      default: () => getConfig().rate.size || getConfig().size
    },
    status: String as PropType<VxeRatePropTypes.Status>
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData: RateReactData = {
      activeValue: null
    }
    return {
      xID,
      reactData
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
      formItemInfo(): VxeFormDefines.ProvideItemInfo | null
    }),
    computeIsDisabled() {
      const $xeRate = this
      const props = $xeRate
      const $xeForm = $xeRate.$xeForm

      const { disabled } = props
      const permissionInfo = $xeRate.computePermissionInfo
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.readonly || $xeForm.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    },
    computeIsReadonly() {
      const $xeRate = this
      const props = $xeRate
      const $xeForm = $xeRate.$xeForm

      const { readonly } = props
      if (readonly === null) {
        if ($xeForm) {
          return $xeForm.readonly || $xeForm.disabled
        }
        return false
      }
      return readonly
    },
    computeNumVal() {
      const $xeRate = this
      const props = $xeRate
      const reactData = ($xeRate as any).reactData as RateReactData

      const { value } = props
      const { activeValue } = reactData
      return XEUtils.toNumber(activeValue === null ? value : activeValue)
    },
    computeItemList() {
      const $xeRate = this
      const props = $xeRate

      const { max } = props
      const maxVal = XEUtils.toNumber(max)
      const maxNum = maxVal > 0 ? Math.floor(maxVal) : 5
      const itemList = []
      for (let i = 1; i <= maxNum; i++) {
        itemList.push({
          value: i,
          label: i
        })
      }
      return itemList
    },
    computeText() {
      const $xeRate = this
      const props = $xeRate

      const { showText, formatMethod } = props
      if (!showText) {
        return ''
      }
      const value = $xeRate.computeNumVal as number
      if (formatMethod) {
        const text = formatMethod({ $rate: $xeRate, value })
        return XEUtils.eqNull(text) ? '' : `${text}`
      }
      return `${value}`
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeRateEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeRate = this
      $xeRate.$emit(type, createEvent(evnt, { $rate: $xeRate }, params))
    },
    emitModel(value: any) {
      const $xeRate = this

      $xeRate.$emit('input', value)
      handleEmitModelVal($xeRate, value)
    },
    getItemEventValue(evnt: MouseEvent, item: any) {
      const $xeRate = this
      const props = $xeRate

      const { allowHalf } = props
      if (allowHalf) {
        const target = evnt.currentTarget as HTMLElement
        if (target) {
          const rect = target.getBoundingClientRect()
          const isLeft = evnt.clientX - rect.left <= rect.width / 2
          return isLeft ? item.value - 0.5 : item.value
        }
      }
      return item.value
    },
    mouseenterEvent(evnt: MouseEvent, item: any) {
      const $xeRate = this
      const reactData = $xeRate.reactData

      const isDisabled = $xeRate.computeIsDisabled
      const isReadonly = $xeRate.computeIsReadonly
      if (!(isDisabled || isReadonly)) {
        const value = $xeRate.getItemEventValue(evnt, item)
        reactData.activeValue = value
      }
    },
    mouseleaveEvent() {
      const $xeRate = this
      const reactData = $xeRate.reactData

      reactData.activeValue = null
    },
    clickEvent(evnt: Event, item: any) {
      const $xeRate = this
      const props = $xeRate
      const $xeForm = $xeRate.$xeForm
      const formItemInfo = $xeRate.formItemInfo

      const isDisabled = $xeRate.computeIsDisabled
      const isReadonly = $xeRate.computeIsReadonly
      const { clearable } = props
      if (!(isDisabled || isReadonly)) {
        const value = $xeRate.getItemEventValue(evnt as MouseEvent, item)
        const oldValue = XEUtils.toNumber(props.value)
        const emitValue = clearable && oldValue === value ? null : value
        $xeRate.emitModel(emitValue)
        $xeRate.dispatchEvent('change', { value: emitValue }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, emitValue)
        }
      }
    },

    //
    // Render
    //
    renderVN(h: CreateElement): VNode {
      const $xeRate = this
      const permissionInfo = $xeRate.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeRate)
      }
      const props = $xeRate

      const { status, allowHalf } = props
      const isDisabled = $xeRate.computeIsDisabled
      const isReadonly = $xeRate.computeIsReadonly
      const itemList = $xeRate.computeItemList
      const vSize = $xeRate.computeSize
      const numVal = $xeRate.computeNumVal
      const text = $xeRate.computeText

      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-rate',
            {
              [`size--${vSize}`]: vSize,
              [`theme--${status}`]: status,
              'is--disabled': isDisabled,
              'is--readonly': isReadonly
            }
          ]
        },
        [
          ...itemList.map((item) => {
            const isChecked = numVal >= item.value
            const isHalf = allowHalf && !isChecked && numVal >= item.value - 0.5
            return h(
              'div',
              {
                class: [
                  'vxe-rte--item',
                  {
                    'is--checked': isChecked,
                    'is--half': isHalf
                  }
                ],
                on: {
                  mouseenter(evnt: MouseEvent) {
                    if (!(isDisabled || isReadonly)) {
                      $xeRate.mouseenterEvent(evnt, item)
                    }
                  },
                  mousemove(evnt: MouseEvent) {
                    if (allowHalf && !(isDisabled || isReadonly)) {
                      $xeRate.mouseenterEvent(evnt, item)
                    }
                  },
                  mouseleave: $xeRate.mouseleaveEvent,
                  click(evnt: MouseEvent) {
                    if (!(isDisabled || isReadonly)) {
                      $xeRate.clickEvent(evnt, item)
                    }
                  }
                }
              },
              isHalf
                ? [
                    h('i', {
                      class: getIcon().RATE_UNCHECKED
                    }),
                    h(
                      'span',
                      {
                        class: 'vxe-rate--half-wrapper'
                      },
                      [
                        h('i', {
                          class: getIcon().RATE_CHECKED
                        })
                      ]
                    )
                  ]
                : [
                    h('i', {
                      class: isChecked ? getIcon().RATE_CHECKED : getIcon().RATE_UNCHECKED
                    })
                  ]
            )
          }),
          text
            ? h(
              'span',
              {
                class: 'vxe-rate--text'
              },
              text
            )
            : renderEmptyElement($xeRate)
        ]
      )
    }
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
