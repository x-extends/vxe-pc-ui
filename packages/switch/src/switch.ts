import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getFuncText } from '../../ui/src/utils'
import { handleEmitModelVal } from '../../ui/src/vn'

import type { VxeSwitchPropTypes, VxeSwitchEmits, VxeFormConstructor, VxeFormPrivateMethods, VxeFormDefines, SwitchReactData, SwitchInternalData, VxeComponentPermissionInfo, VxeComponentSizeType, ValueOf } from '../../../types'

const { getConfig, getI18n, getIcon, createEvent, globalMixins, renderEmptyElement } = VxeUI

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
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  props: {
    value: [String, Number, Boolean] as PropType<VxeSwitchPropTypes.ModelValue>,
    disabled: {
      type: Boolean as PropType<VxeSwitchPropTypes.Disabled>,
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
    readonly: {
      type: Boolean as PropType<VxeSwitchPropTypes.Readonly>,
      default: null
    },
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
  inject: {
    $xeForm: {
      default: null
    },
    formItemInfo: {
      from: 'xeFormItemInfo',
      default: null
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData = createReactData()

    return {
      ...({} as {
        internalData: SwitchInternalData
      }),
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
    computeIsReadonly() {
      const $xeSwitch = this
      const props = $xeSwitch
      const $xeForm = $xeSwitch.$xeForm

      const { readonly } = props
      if (readonly === null) {
        if ($xeForm) {
          return $xeForm.readonly
        }
        return false
      }
      return readonly
    },
    computeIsDisabled() {
      const $xeSwitch = this
      const props = $xeSwitch
      const $xeForm = $xeSwitch.$xeForm

      const { disabled } = props
      const permissionInfo = $xeSwitch.computePermissionInfo
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    },
    computeOnShowLabel() {
      const $xeSwitch = this
      const props = $xeSwitch

      return getFuncText(props.openLabel)
    },
    computeOffShowLabel() {
      const $xeSwitch = this
      const props = $xeSwitch

      return getFuncText(props.closeLabel)
    },
    computeIsChecked() {
      const $xeSwitch = this
      const props = $xeSwitch

      return props.value === props.openValue
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeSwitchEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeSwitch = this
      $xeSwitch.$emit(type, createEvent(evnt, { $switch: $xeSwitch }, params))
    },
    emitModel(value: any) {
      const $xeSwitch = this

      $xeSwitch.$emit('input', value)
      handleEmitModelVal($xeSwitch, value)
    },
    focus() {
      const $xeSwitch = this
      const reactData = $xeSwitch.reactData

      const btnElem = $xeSwitch.$refs.refButton as HTMLButtonElement
      reactData.isActivated = true
      if (btnElem) {
        btnElem.focus()
      }
      return $xeSwitch.$nextTick()
    },
    blur() {
      const $xeSwitch = this
      const reactData = $xeSwitch.reactData

      const btnElem = $xeSwitch.$refs.refButton as HTMLButtonElement
      if (btnElem) {
        btnElem.blur()
      }
      reactData.isActivated = false
      return $xeSwitch.$nextTick()
    },
    changeValueEvent(evnt: Event, value: any) {
      const $xeSwitch = this
      const reactData = $xeSwitch.reactData
      const internalData = $xeSwitch.internalData
      const $xeForm = $xeSwitch.$xeForm
      const formItemInfo = $xeSwitch.formItemInfo

      const { atTimeout } = internalData
      if (atTimeout) {
        clearTimeout(atTimeout)
      }
      reactData.hasAnimat = true
      $xeSwitch.emitModel(value)
      $xeSwitch.dispatchEvent('change', { value }, evnt)
      // 自动更新校验状态
      if ($xeForm && formItemInfo) {
        $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, value)
      }
      internalData.atTimeout = setTimeout(() => {
        reactData.hasAnimat = false
        internalData.atTimeout = undefined
      }, 400)
    },
    clickEvent(evnt: Event) {
      const $xeSwitch = this
      const props = $xeSwitch

      const isDisabled = $xeSwitch.computeIsDisabled
      const isReadonly = $xeSwitch.computeIsReadonly
      const { loading, beforeChangeMethod } = props
      if (!(isDisabled || isReadonly || loading)) {
        const isChecked = $xeSwitch.computeIsChecked
        const oldValue = props.value
        const value = isChecked ? props.closeValue : props.openValue
        if (beforeChangeMethod) {
          Promise.resolve(beforeChangeMethod({ $switch: $xeSwitch, value, oldValue })).then((status) => {
            if (status) {
              $xeSwitch.changeValueEvent(evnt, value)
            }
          }).catch(() => {})
        } else {
          $xeSwitch.changeValueEvent(evnt, value)
        }
      }
    },
    focusEvent(evnt: Event) {
      const $xeSwitch = this
      const props = $xeSwitch
      const reactData = $xeSwitch.reactData

      reactData.isActivated = true
      $xeSwitch.dispatchEvent('focus', { value: props.value }, evnt)
    },
    blurEvent(evnt: Event) {
      const $xeSwitch = this
      const props = $xeSwitch
      const reactData = $xeSwitch.reactData

      reactData.isActivated = false
      $xeSwitch.dispatchEvent('blur', { value: props.value }, evnt)
    },

    //
    // Render
    //
    renderVN(h: CreateElement): VNode {
      const $xeSwitch = this
      const permissionInfo = $xeSwitch.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeSwitch)
      }
      const props = $xeSwitch
      const reactData = $xeSwitch.reactData

      const { openIcon, closeIcon, openActiveIcon, closeActiveIcon, loading, status } = props
      const { hasAnimat, isActivated } = reactData
      const vSize = $xeSwitch.computeSize
      const isChecked = $xeSwitch.computeIsChecked
      const onShowLabel = $xeSwitch.computeOnShowLabel
      const offShowLabel = $xeSwitch.computeOffShowLabel
      const isDisabled = $xeSwitch.computeIsDisabled
      const isReadonly = $xeSwitch.computeIsReadonly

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
              ref: 'refButton',
              class: 'vxe-switch--button',
              attrs: {
                type: 'button',
                disabled: isDisabled || isReadonly || loading
              },
              on: {
                click: $xeSwitch.clickEvent,
                focus: $xeSwitch.focusEvent,
                blur: $xeSwitch.blurEvent
              }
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
  },
  created() {
    const $xeSwitch = this

    $xeSwitch.internalData = createInternalData()
  },
  beforeDestroy() {
    const $xeSwitch = this
    const internalData = $xeSwitch.internalData

    const { atTimeout } = internalData
    if (atTimeout) {
      clearTimeout(atTimeout)
    }
  },
  destroyed() {
    const $xeSwitch = this
    const reactData = $xeSwitch.reactData
    const internalData = $xeSwitch.internalData

    XEUtils.assign(reactData, createReactData())
    XEUtils.assign(internalData, createInternalData())
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
