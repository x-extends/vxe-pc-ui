import { h, ref, Ref, computed, reactive, nextTick, PropType, inject, onUnmounted, onBeforeUnmount } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getFuncText } from '../../ui/src/utils'

import type { VxeSwitchPropTypes, VxeSwitchConstructor, VxeSwitchEmits, SwitchInternalData, ValueOf, SwitchReactData, SwitchMethods, VxeFormConstructor, VxeFormPrivateMethods, VxeFormDefines } from '../../../types'

const { getConfig, getIcon, getI18n, createEvent, useFns, renderEmptyElement } = VxeUI

function createReactData(): SwitchReactData {
  return {
    isActivated: false,
    hasAnimat: false,
    offsetLeft: 0
  }
}

function createInternalData(): SwitchInternalData {
  return {
    // atTimeout: undefined
  }
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeSwitch',
  props: {
    modelValue: [String, Number, Boolean] as PropType<VxeSwitchPropTypes.ModelValue>,
    disabled: {
      type: Boolean as PropType<VxeSwitchPropTypes.Disabled>,
      default: null
    },
    readonly: {
      type: Boolean as PropType<VxeSwitchPropTypes.Readonly>,
      default: null
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeSwitchPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeSwitchPropTypes.PermissionMethod>,
    size: {
      type: String as PropType<VxeSwitchPropTypes.Size>,
      default: () => getConfig().switch.size || getConfig().size
    },
    openLabel: String as PropType<VxeSwitchPropTypes.OpenLabel>,
    closeLabel: String as PropType<VxeSwitchPropTypes.CloseLabel>,
    openValue: {
      type: [String, Number, Boolean] as PropType<VxeSwitchPropTypes.OpenValue>,
      default: true
    },
    closeValue: {
      type: [String, Number, Boolean] as PropType<VxeSwitchPropTypes.CloseValue>,
      default: false
    },
    openIcon: String as PropType<VxeSwitchPropTypes.OpenIcon>,
    closeIcon: String as PropType<VxeSwitchPropTypes.CloseIcon>,
    openActiveIcon: String as PropType<VxeSwitchPropTypes.OpenActiveIcon>,
    closeActiveIcon: String as PropType<VxeSwitchPropTypes.CloseActiveIcon>,
    loading: Boolean as PropType<VxeSwitchPropTypes.Loading>,
    status: String as PropType<VxeSwitchPropTypes.Status>,
    beforeChangeMethod: Function as PropType<VxeSwitchPropTypes.BeforeChangeMethod>
  },
  emits: ['update:modelValue', 'change', 'focus', 'blur'] as VxeSwitchEmits,
  setup(props, context) {
    const { emit } = context
    const $xeForm = inject<(VxeFormConstructor & VxeFormPrivateMethods) | null>('$xeForm', null)
    const formItemInfo = inject<VxeFormDefines.ProvideItemInfo | null>('xeFormItemInfo', null)

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)

    const { computePermissionInfo } = useFns.usePermission(props)

    const reactData = reactive(createReactData())

    const internalData = createInternalData()

    const $xeSwitch = {
      xID,
      props,
      context,
      reactData,
      internalData
    } as unknown as VxeSwitchConstructor

    const refButton = ref() as Ref<HTMLButtonElement>

    let switchMethods = {} as SwitchMethods

    const computeIsReadonly = computed(() => {
      const { readonly } = props
      if (readonly === null) {
        if ($xeForm) {
          return $xeForm.props.readonly
        }
        return false
      }
      return readonly
    })

    const computeIsDisabled = computed(() => {
      const { disabled } = props
      const permissionInfo = computePermissionInfo.value
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.props.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    })

    const computeOnShowLabel = computed(() => {
      return getFuncText(props.openLabel)
    })

    const computeOffShowLabel = computed(() => {
      return getFuncText(props.closeLabel)
    })

    const computeIsChecked = computed(() => {
      return props.modelValue === props.openValue
    })

    const emitModel = (value: any) => {
      emit('update:modelValue', value)
    }

    const changeValueEvent = (evnt: Event, value: any) => {
      const { atTimeout } = internalData
      if (atTimeout) {
        clearTimeout(atTimeout)
      }
      reactData.hasAnimat = true
      emitModel(value)
      switchMethods.dispatchEvent('change', { value }, evnt)
      // 自动更新校验状态
      if ($xeForm && formItemInfo) {
        $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, value)
      }
      internalData.atTimeout = setTimeout(() => {
        reactData.hasAnimat = false
        internalData.atTimeout = undefined
      }, 400)
    }

    const clickEvent = (evnt: Event) => {
      const { loading, beforeChangeMethod } = props
      const isDisabled = computeIsDisabled.value
      const isReadonly = computeIsReadonly.value
      if (!(isDisabled || isReadonly || loading)) {
        const isChecked = computeIsChecked.value
        const oldValue = props.modelValue
        const value = isChecked ? props.closeValue : props.openValue
        if (beforeChangeMethod) {
          Promise.resolve(beforeChangeMethod({ $switch: $xeSwitch, value, oldValue })).then((status) => {
            if (status) {
              changeValueEvent(evnt, value)
            }
          }).catch(() => {})
        } else {
          changeValueEvent(evnt, value)
        }
      }
    }

    const dispatchEvent = (type: ValueOf<VxeSwitchEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $switch: $xeSwitch }, params))
    }

    const focusEvent = (evnt: Event) => {
      reactData.isActivated = true
      switchMethods.dispatchEvent('focus', { value: props.modelValue }, evnt)
    }

    const blurEvent = (evnt: Event) => {
      reactData.isActivated = false
      switchMethods.dispatchEvent('blur', { value: props.modelValue }, evnt)
    }

    switchMethods = {
      dispatchEvent,
      focus() {
        const btnElem = refButton.value
        reactData.isActivated = true
        if (btnElem) {
          btnElem.focus()
        }
        return nextTick()
      },
      blur() {
        const btnElem = refButton.value
        if (btnElem) {
          btnElem.blur()
        }
        reactData.isActivated = false
        return nextTick()
      }
    }

    Object.assign($xeSwitch, switchMethods)

    const renderVN = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeSwitch)
      }
      const { openIcon, closeIcon, openActiveIcon, closeActiveIcon, loading, status } = props
      const { hasAnimat, isActivated } = reactData
      const vSize = computeSize.value
      const isChecked = computeIsChecked.value
      const onShowLabel = computeOnShowLabel.value
      const offShowLabel = computeOffShowLabel.value
      const isDisabled = computeIsDisabled.value
      const isReadonly = computeIsReadonly.value

      if (isReadonly) {
        return h(
          'div',
          {
            class: [
              'vxe-switch',
              isChecked ? 'is--on' : 'is--off',
              {
                [`size--${vSize}`]: vSize,
                'is--readonly': isReadonly
              }
            ]
          },
          isChecked ? onShowLabel || getI18n('vxe.switch.onText') : offShowLabel || getI18n('vxe.switch.offText')
        )
      }
      return h(
        'div',
        {
          class: [
            'vxe-switch',
            isChecked ? 'is--on' : 'is--off',
            {
              [`size--${vSize}`]: vSize,
              [`theme--${status}`]: status,
              'is--active': isActivated,
              'is--disabled': isDisabled,
              'is--readonly': isReadonly,
              'is--loading': loading,
              'is--animat': hasAnimat
            }
          ]
        },
        [
          h(
            'button',
            {
              ref: refButton,
              class: 'vxe-switch--button',
              type: 'button',
              disabled: isDisabled || isReadonly || loading,
              onClick: clickEvent,
              onFocus: focusEvent,
              onBlur: blurEvent
            },
            [
              h(
                'span',
                {
                  class: 'vxe-switch--label vxe-switch--label-on'
                },
                [
                  openIcon
                    ? h('i', {
                      class: ['vxe-switch--label-icon', openIcon]
                    })
                    : renderEmptyElement($xeSwitch),
                  onShowLabel
                ]
              ),
              h(
                'span',
                {
                  class: 'vxe-switch--label vxe-switch--label-off'
                },
                [
                  closeIcon
                    ? h('i', {
                      class: ['vxe-switch--label-icon', closeIcon]
                    })
                    : renderEmptyElement($xeSwitch),
                  offShowLabel
                ]
              ),
              h(
                'span',
                {
                  class: ['vxe-switch--icon']
                },
                loading
                  ? [
                      h('i', {
                        class: ['vxe-switch--loading-icon', getIcon().SWITCH_LOADING]
                      })
                    ]
                  : openActiveIcon || closeActiveIcon
                    ? [
                        h('i', {
                          class: isChecked ? openActiveIcon : closeActiveIcon
                        })
                      ]
                    : []
              )
            ]
          )
        ]
      )
    }

    onBeforeUnmount(() => {
      const { atTimeout } = internalData
      if (atTimeout) {
        clearTimeout(atTimeout)
      }
    })

    onUnmounted(() => {
      XEUtils.assign(reactData, createReactData())
      XEUtils.assign(internalData, createInternalData())
    })

    $xeSwitch.renderVN = renderVN

    return $xeSwitch
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
