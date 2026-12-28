import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { handleEmitModelVal } from '../../ui/src/vn'
import VxeCheckboxComponent from '../../checkbox'
import VxeCheckboxButtonComponent from '../../checkbox-button'

import type { VxeComponentPermissionInfo, VxeCheckboxGroupEmits, CheckboxGroupInternalData, VxeCheckboxPropTypes, ValueOf, CheckboxGroupReactData, VxeComponentSizeType, VxeCheckboxGroupPropTypes, VxeFormConstructor, VxeFormPrivateMethods, VxeFormDefines } from '../../../types'

const { getConfig, createEvent, globalMixins, renderEmptyElement } = VxeUI

function createReactData(): CheckboxGroupReactData {
  return {}
}

function createInternalData(): CheckboxGroupInternalData {
  return {
    // isLoaded: false
  }
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeCheckboxGroup',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  props: {
    value: Array as PropType<VxeCheckboxGroupPropTypes.ModelValue>,
    options: Array as PropType<VxeCheckboxGroupPropTypes.Options>,
    optionProps: Object as PropType<VxeCheckboxGroupPropTypes.OptionProps>,
    readonly: {
      type: Boolean as PropType<VxeCheckboxGroupPropTypes.Readonly>,
      default: null
    },
    type: String as PropType<VxeCheckboxGroupPropTypes.Type>,
    disabled: {
      type: Boolean as PropType<VxeCheckboxGroupPropTypes.Disabled>,
      default: null
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeCheckboxGroupPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeCheckboxGroupPropTypes.PermissionMethod>,
    vertical: {
      type: Boolean as PropType<VxeCheckboxGroupPropTypes.Vertical>,
      default: () => getConfig().checkboxGroup.vertical
    },
    status: {
      type: String as PropType<VxeCheckboxGroupPropTypes.Status>,
      default: () => getConfig().checkboxGroup.status
    },
    max: {
      type: [String, Number] as PropType<VxeCheckboxGroupPropTypes.Max>,
      default: null
    },
    size: {
      type: String as PropType<VxeCheckboxGroupPropTypes.Size>,
      default: () => getConfig().checkboxGroup.size || getConfig().size
    },
    defaultConfig: Object as PropType<VxeCheckboxGroupPropTypes.DefaultConfig>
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
  provide() {
    const $xeCheckboxGroup = this
    return {
      $xeCheckboxGroup
    }
  },
  data() {
    const reactData: CheckboxGroupReactData = createReactData()
    return {
      ...({} as {
        internalData: CheckboxGroupInternalData
      }),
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
    }),
    computeIsReadonly() {
      const $xeCheckboxGroup = this
      const props = $xeCheckboxGroup
      const $xeForm = $xeCheckboxGroup.$xeForm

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
      const $xeCheckboxGroup = this
      const props = $xeCheckboxGroup
      const $xeForm = $xeCheckboxGroup.$xeForm

      const { disabled } = props
      const permissionInfo = $xeCheckboxGroup.computePermissionInfo
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    },
    computeIsMaximize() {
      const $xeCheckboxGroup = this
      const props = $xeCheckboxGroup

      const { value, max } = props
      if (max) {
        return (value ? value.length : 0) >= XEUtils.toNumber(max)
      }
      return false
    },
    computeDefaultOpts() {
      const $xeCheckboxGroup = this
      const props = $xeCheckboxGroup

      return Object.assign({}, props.defaultConfig)
    },
    computePropsOpts() {
      const $xeCheckboxGroup = this
      const props = $xeCheckboxGroup

      return Object.assign({}, props.optionProps)
    },
    computeLabelField() {
      const $xeCheckboxGroup = this

      const propsOpts = $xeCheckboxGroup.computePropsOpts as VxeCheckboxGroupPropTypes.OptionProps
      return propsOpts.label || 'label'
    },
    computeValueField() {
      const $xeCheckboxGroup = this

      const propsOpts = $xeCheckboxGroup.computePropsOpts as VxeCheckboxGroupPropTypes.OptionProps
      return propsOpts.value || 'value'
    },
    computeIconField() {
      const $xeCheckboxGroup = this

      const propsOpts = $xeCheckboxGroup.computePropsOpts as VxeCheckboxGroupPropTypes.OptionProps
      return propsOpts.icon || 'icon'
    },
    computeTitleField() {
      const $xeCheckboxGroup = this

      const propsOpts = $xeCheckboxGroup.computePropsOpts as VxeCheckboxGroupPropTypes.OptionProps
      return propsOpts.title || 'title'
    },
    computeDisabledField() {
      const $xeCheckboxGroup = this

      const propsOpts = $xeCheckboxGroup.computePropsOpts as VxeCheckboxGroupPropTypes.OptionProps
      return propsOpts.disabled || 'disabled'
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeCheckboxGroupEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeCheckboxGroup = this
      $xeCheckboxGroup.$emit(type, createEvent(evnt, { $checkboxGroup: $xeCheckboxGroup }, params))
    },
    emitModel(value: any) {
      const $xeCheckboxGroup = this

      $xeCheckboxGroup.$emit('input', value)
      handleEmitModelVal($xeCheckboxGroup, value)
    },
    emitDefaultValue(value: any) {
      const $xeCheckboxGroup = this

      $xeCheckboxGroup.emitModel(value)
      $xeCheckboxGroup.dispatchEvent('default-change', { value }, null)
    },
    loadData(datas: any[]) {
      const $xeCheckboxGroup = this
      const props = $xeCheckboxGroup
      const internalData = $xeCheckboxGroup.internalData

      const { isLoaded } = internalData
      const defaultOpts = $xeCheckboxGroup.computeDefaultOpts
      const valueField = $xeCheckboxGroup.computeValueField
      if (!isLoaded) {
        const { selectMode } = defaultOpts
        if (datas.length > 0 && XEUtils.eqNull(props.value)) {
          if (selectMode === 'all') {
            $xeCheckboxGroup.$nextTick(() => {
              $xeCheckboxGroup.emitDefaultValue(datas.map((item) => item[valueField]))
            })
          } else if (selectMode === 'first' || selectMode === 'last') {
            const selectItem = XEUtils[selectMode](datas)
            if (selectItem) {
              $xeCheckboxGroup.$nextTick(() => {
                if (XEUtils.eqNull(props.value)) {
                  $xeCheckboxGroup.emitDefaultValue([selectItem[valueField]])
                }
              })
            }
          }
          internalData.isLoaded = true
        }
      }
      return $xeCheckboxGroup.$nextTick()
    },
    handleChecked(
      params: {
        checked: boolean
        value: VxeCheckboxPropTypes.ModelValue
        label: VxeCheckboxPropTypes.Label
      },
      evnt: Event
    ) {
      const $xeCheckboxGroup = this
      const props = $xeCheckboxGroup
      const $xeForm = $xeCheckboxGroup.$xeForm
      const formItemInfo = $xeCheckboxGroup.formItemInfo

      const { checked, label } = params
      const checklist = props.value || []
      const checkIndex = checklist.indexOf(label)
      if (checked) {
        if (checkIndex === -1) {
          checklist.push(label)
        }
      } else {
        checklist.splice(checkIndex, 1)
      }
      $xeCheckboxGroup.emitModel(checklist)
      $xeCheckboxGroup.dispatchEvent('change', Object.assign({}, params, { checklist, value: checklist }), evnt)
      // 自动更新校验状态
      if ($xeForm && formItemInfo) {
        $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, checklist)
      }
    },

    //
    // Render
    //
    renderVN(h: CreateElement): VNode {
      const $xeCheckboxGroup = this
      const permissionInfo = $xeCheckboxGroup.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeCheckboxGroup)
      }
      const props = $xeCheckboxGroup
      const slots = $xeCheckboxGroup.$scopedSlots

      const { status, options, type, vertical } = props
      const defaultSlot = slots.default
      const optionSlot = slots.option
      const valueField = $xeCheckboxGroup.computeValueField
      const labelField = $xeCheckboxGroup.computeLabelField
      const disabledField = $xeCheckboxGroup.computeDisabledField
      const iconField = $xeCheckboxGroup.computeIconField
      const titleField = $xeCheckboxGroup.computeTitleField
      const isReadonly = $xeCheckboxGroup.computeIsReadonly
      const isDisabled = $xeCheckboxGroup.computeIsDisabled
      const btnComp = type === 'button' ? VxeCheckboxButtonComponent : VxeCheckboxComponent
      return h(
        'div',
        {
          class: [
            'vxe-checkbox-group',
            type ? (`type--${type === 'button' ? type : ''}`) : '',
            {
              [`theme--${status}`]: status,
              'is--vertical': vertical,
              'is--readonly': isReadonly,
              'is--disabled': isDisabled
            }
          ]
        },
        defaultSlot
          ? defaultSlot({})
          : options
            ? options.map((item) => {
              return h(btnComp, {
                key: item[valueField],
                props: {
                  checkedValue: item[valueField],
                  content: item[labelField],
                  icon: item[iconField],
                  title: item[titleField],
                  disabled: item[disabledField]
                },
                scopedSlots: optionSlot
                  ? {
                      default: () => optionSlot({ option: item, options })
                    }
                  : undefined
              })
            })
            : []
      )
    }
  },
  watch: {
    options(val) {
      const $xeCheckboxGroup = this

      $xeCheckboxGroup.loadData(val)
    }
  },
  created() {
    const $xeCheckboxGroup = this

    $xeCheckboxGroup.internalData = createInternalData()
  },
  mounted() {
    const $xeCheckboxGroup = this
    const props = $xeCheckboxGroup

    $xeCheckboxGroup.$nextTick(() => {
      const { options } = props
      if (options) {
        $xeCheckboxGroup.loadData(options)
      }
    })
  },
  beforeDestroy() {
    const $xeCheckboxGroup = this
    const reactData = $xeCheckboxGroup.reactData
    const internalData = $xeCheckboxGroup.internalData

    XEUtils.assign(reactData, createReactData())
    XEUtils.assign(internalData, createInternalData())
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
