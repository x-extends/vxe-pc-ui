import { ref, h, PropType, inject, reactive, computed } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'

import type { RateReactData, VxeRateEmits, RateMethods, VxeRatePropTypes, RatePrivateMethods, VxeFormDefines, ValueOf, VxeFormConstructor, VxeFormPrivateMethods, RatePrivateRef, VxeRatePrivateComputed, VxeRateConstructor, VxeRatePrivateMethods } from '../../../types'

const { getConfig, getIcon, createEvent, useFns, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeRate',
  props: {
    modelValue: [Number, String] as PropType<VxeRatePropTypes.ModelValue>,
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
    readonly: {
      type: Boolean as PropType<VxeRatePropTypes.Readonly>,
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
    size: {
      type: String as PropType<VxeRatePropTypes.Size>,
      default: () => getConfig().rate.size || getConfig().size
    },
    status: String as PropType<VxeRatePropTypes.Status>
  },
  emits: ['update:modelValue', 'change'] as VxeRateEmits,
  setup(props, context) {
    const { emit } = context

    const $xeForm = inject<(VxeFormConstructor & VxeFormPrivateMethods) | null>('$xeForm', null)
    const formItemInfo = inject<VxeFormDefines.ProvideItemInfo | null>('xeFormItemInfo', null)

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)

    const { computePermissionInfo } = useFns.usePermission(props)

    const refElem = ref<HTMLDivElement>()

    const reactData = reactive<RateReactData>({
      activeValue: null
    })

    const refMaps: RatePrivateRef = {
      refElem
    }

    const computeIsDisabled = computed(() => {
      const { disabled } = props
      const permissionInfo = computePermissionInfo.value
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.props.readonly || $xeForm.props.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    })

    const computeIsReadonly = computed(() => {
      const { readonly } = props
      if (readonly === null) {
        if ($xeForm) {
          return $xeForm.props.readonly || $xeForm.props.disabled
        }
        return false
      }
      return readonly
    })

    const computeNumVal = computed(() => {
      const { modelValue } = props
      const { activeValue } = reactData
      return XEUtils.toNumber(activeValue === null ? modelValue : activeValue)
    })

    const computeItemList = computed(() => {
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
    })

    const getItemEventValue = (evnt: MouseEvent, item: any) => {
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
    }

    const computeMaps: VxeRatePrivateComputed = {}

    const $xeRate = {
      xID,
      props,
      context,
      reactData,

      getRefMaps: () => refMaps,
      getComputeMaps: () => computeMaps
    } as unknown as VxeRateConstructor & VxeRatePrivateMethods

    const dispatchEvent = (type: ValueOf<VxeRateEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $rate: $xeRate }, params))
    }

    const rateMethods: RateMethods = {
      dispatchEvent
    }

    const ratePrivateMethods: RatePrivateMethods = {}

    const emitModel = (value: any) => {
      emit('update:modelValue', value)
    }

    const computeText = computed(() => {
      const { showText, formatMethod } = props
      if (!showText) {
        return ''
      }
      const value = computeNumVal.value
      if (formatMethod) {
        const text = formatMethod({ $rate: $xeRate, value })
        return XEUtils.eqNull(text) ? '' : `${text}`
      }
      return `${value}`
    })

    const mouseenterEvent = (evnt: MouseEvent, item: any) => {
      const isDisabled = computeIsDisabled.value
      const isReadonly = computeIsReadonly.value
      if (!(isDisabled || isReadonly)) {
        const value = getItemEventValue(evnt, item)
        reactData.activeValue = value
      }
    }

    const mouseleaveEvent = () => {
      reactData.activeValue = null
    }

    const clickEvent = (evnt: MouseEvent, item: any) => {
      const isDisabled = computeIsDisabled.value
      const isReadonly = computeIsReadonly.value
      const { clearable } = props
      if (!(isDisabled || isReadonly)) {
        const value = getItemEventValue(evnt, item)
        const oldValue = XEUtils.toNumber(props.modelValue)
        const emitValue = clearable && oldValue === value ? null : value
        emitModel(emitValue)
        dispatchEvent('change', { value: emitValue }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, emitValue)
        }
      }
    }

    Object.assign($xeRate, rateMethods, ratePrivateMethods)

    const renderVN = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeRate)
      }
      const { status, allowHalf } = props
      const isDisabled = computeIsDisabled.value
      const isReadonly = computeIsReadonly.value
      const itemList = computeItemList.value
      const vSize = computeSize.value
      const numVal = computeNumVal.value
      const text = computeText.value

      return h(
        'div',
        {
          ref: refElem,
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
                onMouseenter(evnt) {
                  if (!(isDisabled || isReadonly)) {
                    mouseenterEvent(evnt, item)
                  }
                },
                onMousemove(evnt) {
                  if (allowHalf && !(isDisabled || isReadonly)) {
                    mouseenterEvent(evnt, item)
                  }
                },
                onMouseleave: mouseleaveEvent,
                onClick(evnt) {
                  if (!(isDisabled || isReadonly)) {
                    clickEvent(evnt, item)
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

    $xeRate.renderVN = renderVN

    return $xeRate
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
