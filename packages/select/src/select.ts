import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getEventTargetNode, toCssUnit } from '../../ui/src/dom'
import { getLastZIndex, nextZIndex, getFuncText, eqEmptyValue } from '../../ui/src/utils'
import { getSlotVNs, handleEmitModelVal } from '../../ui/src/vn'
import { createComponentLog } from '../../ui/src/log'
import VxeInputComponent from '../../input'
import VxeButtonComponent from '../../button'

import type {
  VxeComponentPermissionInfo,
  VxeSelectPropTypes,
  SelectInternalData,
  ValueOf,
  VxeUseSizeComputed,
  VxeUseVScrollbarComputed,
  VxeUseInitVScrollbarComputed,
  SelectReactData,
  VxeSelectEmits,
  VxeButtonDefines,
  VxeInputDefines,
  VxeSelectDefines,
  VxeOptionProps,
  VxeDrawerConstructor,
  VxeDrawerMethods,
  VxeFormDefines,
  VxeFormConstructor,
  VxeFormPrivateMethods,
  VxeModalConstructor,
  VxeModalMethods,
  VxeInputConstructor,
  VxeComponentSlotType,
  VxeComponentStyleType,
  VxeCardConstructor,
  VxeCardPrivateMethods,
  VxeScrollbarPropTypes
} from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods } from '../../../types/components/table'

const { getConfig, getIcon, getI18n, baseUtils, domUtils, popperUtils, globalEvents, GLOBAL_EVENT_KEYS, globalMixins, globalResize, createEvent, renderEmptyElement } = VxeUI
const { getDefVal } = baseUtils

const { errLog } = createComponentLog('select')

function isOptionVisible(option: any) {
  return option.visible !== false
}

function getOptUniqueId() {
  return XEUtils.uniqueId('opt_')
}

function createReactData(): SelectReactData {
  return {
    initialized: false,
    scrollYLoad: false,
    bodyHeight: 0,
    topSpaceHeight: 0,
    optList: [],
    staticOptions: [],
    reactFlag: 0,

    currentOption: null,
    searchValue: '',
    searchLoading: false,

    // 滚动条
    yThumbHeight: 0,
    xThumbWidth: 0,

    panelIndex: 0,
    panelStyle: {},
    panelPlacement: null,
    triggerFocusPanel: false,
    visiblePanel: false,
    isAniVisible: false,
    isActivated: false
  }
}

function createInternalData(): SelectInternalData {
  return {
    // isLoaded: false,
    synchData: [],
    fullData: [],
    afterVisibleList: [],
    optAddMaps: new Map(),
    optGroupKeyMaps: new Map(),
    optFullValMaps: new Map(),
    remoteValMaps: new Map(),

    // 滚动条
    // scrollObserver: undefined,
    // isThumbDrag: false,
    thumbDragOffset: 0,
    yThumbTop: 0,
    xThumbLeft: 0,
    lastScrollTop: 0,
    lastScrollLeft: 0,

    scrollYStore: {
      startIndex: 0,
      endIndex: 0,
      visibleSize: 0,
      offsetSize: 0,
      rowHeight: 0
    },

    lastScrollTime: 0,
    hpTimeout: undefined
  }
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeSelect',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin, globalMixins.vScrollbarMixin, globalMixins.initVScrollbarMixin],
  model: {
    prop: 'value',
    event: 'modelValue'
  },
  props: {
    value: [String, Number, Boolean, Array] as PropType<VxeSelectPropTypes.ModelValue>,
    defaultConfig: Object as PropType<VxeSelectPropTypes.DefaultConfig>,
    emptyValue: {
      type: [String, Number, Boolean, Array] as PropType<VxeSelectPropTypes.EmptyValue>,
      default: () => getConfig().select.emptyValue
    },
    clearable: {
      type: Boolean as PropType<VxeSelectPropTypes.Clearable>,
      default: () => getConfig().select.clearable
    },
    placeholder: String as PropType<VxeSelectPropTypes.Placeholder>,
    readonly: {
      type: Boolean as PropType<VxeSelectPropTypes.Readonly>,
      default: null
    },
    loading: Boolean as PropType<VxeSelectPropTypes.Loading>,
    disabled: {
      type: Boolean as PropType<VxeSelectPropTypes.Disabled>,
      default: null
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeSelectPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeSelectPropTypes.PermissionMethod>,
    multiple: Boolean as PropType<VxeSelectPropTypes.Multiple>,
    multiCharOverflow: {
      type: [Number, String] as PropType<VxeSelectPropTypes.MultiCharOverflow>,
      default: () => getConfig().select.multiCharOverflow
    },
    prefixIcon: String as PropType<VxeSelectPropTypes.PrefixIcon>,
    allowCreate: {
      type: Boolean as PropType<VxeSelectPropTypes.AllowCreate>,
      default: () => getConfig().select.allowCreate
    },
    placement: String as PropType<VxeSelectPropTypes.Placement>,
    lazyOptions: Array as PropType<VxeSelectPropTypes.LazyOptions>,
    options: Array as PropType<VxeSelectPropTypes.Options>,
    optionProps: Object as PropType<VxeSelectPropTypes.OptionProps>,
    optionGroups: Array as PropType<VxeSelectPropTypes.OptionGroups>,
    optionGroupProps: Object as PropType<VxeSelectPropTypes.OptionGroupProps>,
    optionConfig: Object as PropType<VxeSelectPropTypes.OptionConfig>,
    className: [String, Function] as PropType<VxeSelectPropTypes.ClassName>,
    /**
     * 已废弃，请使用 popupConfig.className
     * @deprecated
     */
    popupClassName: [String, Function] as PropType<VxeSelectPropTypes.PopupClassName>,
    width: [String, Number] as PropType<VxeSelectPropTypes.Width>,
    max: {
      type: [String, Number] as PropType<VxeSelectPropTypes.Max>,
      default: null
    },
    showRadio: {
      type: Boolean as PropType<VxeSelectPropTypes.ShowCloseButton>,
      default: () => getConfig().select.showRadio
    },
    radioConfig: Object as PropType<VxeSelectPropTypes.RadioConfig>,
    showCheckbox: {
      type: Boolean as PropType<VxeSelectPropTypes.ShowCloseButton>,
      default: () => getConfig().select.showCheckedButton
    },
    checkboxConfig: Object as PropType<VxeSelectPropTypes.CheckboxConfig>,
    /**
     * 已废弃，请使用 popupConfig.zIndex
     * @deprecated
     */
    zIndex: Number as PropType<VxeSelectPropTypes.ZIndex>,
    size: {
      type: String as PropType<VxeSelectPropTypes.Size>,
      default: () => getConfig().select.size || getConfig().size
    },
    filterable: Boolean as PropType<VxeSelectPropTypes.Filterable>,
    /**
     * 已废弃，被 filter-config.filterMethod 替换
     * @deprecated
     */
    filterMethod: Function as PropType<VxeSelectPropTypes.FilterMethod>,
    filterConfig: Object as PropType<VxeSelectPropTypes.FilterConfig>,
    remote: Boolean as PropType<VxeSelectPropTypes.Remote>,
    remoteConfig: Object as PropType<VxeSelectPropTypes.RemoteConfig>,
    showBadge: Boolean as PropType<VxeSelectPropTypes.ShowBadge>,
    badgeConfig: Object as PropType<VxeSelectPropTypes.BadgeConfig>,
    emptyText: String as PropType<VxeSelectPropTypes.EmptyText>,
    checkedClosable: {
      type: Boolean as PropType<VxeSelectPropTypes.CheckedClosable>,
      default: () => getConfig().select.checkedClosable
    },
    clearClosable: {
      type: Boolean as PropType<VxeSelectPropTypes.ClearClosable>,
      default: () => getConfig().select.clearClosable
    },
    showCloseButton: {
      type: Boolean as PropType<VxeSelectPropTypes.ShowCloseButton>,
      default: () => getConfig().select.showCloseButton
    },
    showTotalButton: {
      type: Boolean as PropType<VxeSelectPropTypes.ShowTotalButton>,
      default: () => getConfig().select.showTotalButton
    },
    showCheckedButton: {
      type: Boolean as PropType<VxeSelectPropTypes.ShowCheckedButton>,
      default: () => getConfig().select.showCheckedButton
    },
    showClearButton: {
      type: Boolean as PropType<VxeSelectPropTypes.ShowClearButton>,
      default: () => getConfig().select.showClearButton
    },
    transfer: {
      type: Boolean as PropType<VxeSelectPropTypes.Transfer>,
      default: null
    },
    popupConfig: Object as PropType<VxeSelectPropTypes.PopupConfig>,
    virtualYConfig: Object as PropType<VxeSelectPropTypes.VirtualYConfig>,
    scrollY: Object as PropType<VxeSelectPropTypes.ScrollY>,
    useScrollbar: {
      type: Boolean as PropType<VxeSelectPropTypes.UseScrollbar>,
      default: () => getDefVal(getConfig().select.useScrollbar, getConfig().useScrollbar)
    },
    scrollbarConfig: Object as PropType<VxeSelectPropTypes.ScrollbarConfig>,

    /**
     * 已废弃，被 remote-config.queryMethod 替换
     * @deprecated
     */
    remoteMethod: Function as PropType<VxeSelectPropTypes.RemoteMethod>,
    /**
     * 已废弃，被 option-config.keyField 替换
     * @deprecated
     */
    optionId: {
      type: String as PropType<VxeSelectPropTypes.OptionId>,
      default: () => getConfig().select.optionId
    },
    /**
     * 已废弃，被 option-config.useKey 替换
     * @deprecated
     */
    optionKey: Boolean as PropType<VxeSelectPropTypes.OptionKey>
  },
  inject: {
    $xeModal: {
      default: null
    },
    $xeDrawer: {
      default: null
    },
    $xeTable: {
      default: null
    },
    $xeForm: {
      default: null
    },
    formItemInfo: {
      from: 'xeFormItemInfo',
      default: null
    }
  },
  provide() {
    const $xeSelect = this
    return {
      $xeSelect
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData = createReactData()

    return {
      ...({} as {
        internalData: SelectInternalData
      }),
      xID,
      reactData,

      reLayoutFlag: 0,
      reScrollFlag: 0
    }
  },
  computed: {
    ...({} as VxeUseSizeComputed &
      VxeUseVScrollbarComputed &
      VxeUseInitVScrollbarComputed & {
      computePermissionInfo(): VxeComponentPermissionInfo
        $xeModal(): (VxeModalConstructor & VxeModalMethods) | null
        $xeDrawer(): (VxeDrawerConstructor & VxeDrawerMethods) | null
        $xeTable(): (VxeTableConstructor & VxeTablePrivateMethods) | null
        $xeCard(): (VxeCardConstructor & VxeCardPrivateMethods) | null
        $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
        formItemInfo(): VxeFormDefines.ProvideItemInfo | null
      }
    ),
    computeFormReadonly() {
      const $xeSelect = this
      const props = $xeSelect
      const $xeForm = $xeSelect.$xeForm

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
      const $xeSelect = this
      const props = $xeSelect
      const $xeForm = $xeSelect.$xeForm

      const { disabled } = props
      const permissionInfo = $xeSelect.computePermissionInfo
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    },
    computeBtnTransfer() {
      const $xeSelect = this
      const props = $xeSelect
      const $xeTable = $xeSelect.$xeTable
      const $xeModal = $xeSelect.$xeModal
      const $xeDrawer = $xeSelect.$xeDrawer
      const $xeCard = $xeSelect.$xeCard
      const $xeForm = $xeSelect.$xeForm

      const { transfer } = props
      const popupOpts = $xeSelect.computePopupOpts as VxeSelectPropTypes.PopupConfig
      if (XEUtils.isBoolean(popupOpts.transfer)) {
        return popupOpts.transfer
      }
      if (transfer === null) {
        const globalTransfer = getConfig().select.transfer
        if (XEUtils.isBoolean(globalTransfer)) {
          return globalTransfer
        }
        if ($xeTable || $xeModal || $xeDrawer || $xeCard || $xeForm) {
          return true
        }
      }
      return transfer
    },
    computeInpPlaceholder() {
      const $xeSelect = this
      const props = $xeSelect

      const { placeholder } = props
      if (placeholder) {
        return getFuncText(placeholder)
      }
      const globalPlaceholder = getConfig().select.placeholder
      if (globalPlaceholder) {
        return getFuncText(globalPlaceholder)
      }
      return getI18n('vxe.base.pleaseSelect')
    },
    computeDefaultOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, props.defaultConfig)
    },
    computePropsOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.optionProps, props.optionProps)
    },
    computeGroupPropsOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.optionGroupProps, props.optionGroupProps)
    },
    computeLabelField() {
      const $xeSelect = this

      const propsOpts = $xeSelect.computePropsOpts as VxeSelectPropTypes.OptionProps
      return propsOpts.label || 'label'
    },
    computeValueField() {
      const $xeSelect = this

      const propsOpts = $xeSelect.computePropsOpts as VxeSelectPropTypes.OptionProps
      return propsOpts.value || 'value'
    },
    computeGroupLabelField() {
      const $xeSelect = this

      const groupPropsOpts = $xeSelect.computeGroupPropsOpts as VxeSelectPropTypes.OptionGroupProps
      return groupPropsOpts.label || 'label'
    },
    computeGroupOptionsField() {
      const $xeSelect = this

      const groupPropsOpts = $xeSelect.computeGroupPropsOpts as VxeSelectPropTypes.OptionGroupProps
      return groupPropsOpts.options || 'options'
    },
    computeIsMaximize() {
      const $xeSelect = this

      const selectVals = $xeSelect.computeSelectVals
      return ($xeSelect as any).checkMaxLimit(selectVals) as boolean
    },
    computePopupOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.popupConfig, props.popupConfig)
    },
    computeVirtualYOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({} as { gt: number }, getConfig().select.virtualYConfig || getConfig().select.scrollY, props.virtualYConfig || props.scrollY)
    },
    computeRemoteOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.remoteConfig, props.remoteConfig)
    },
    computeBadgeOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.badgeConfig, props.badgeConfig)
    },
    computeBadgeCountNum() {
      const $xeSelect = this
      const props = $xeSelect

      const { showBadge } = props
      if (!showBadge) {
        return 0
      }
      const badgeOpts = $xeSelect.computeBadgeOpts as VxeSelectPropTypes.BadgeConfig
      const { count } = badgeOpts
      return count ? XEUtils.toNumber(count) : 0
    },
    computeBadgeLabel() {
      const $xeSelect = this
      const props = $xeSelect

      const badgeOpts = $xeSelect.computeBadgeOpts as VxeSelectPropTypes.BadgeConfig
      const { showBadge } = props
      if (!showBadge) {
        return ''
      }
      const { dot, text, max } = badgeOpts
      if (dot) {
        return ''
      }
      if (text) {
        return `${text}`
      }
      const countNum = $xeSelect.computeBadgeCountNum as number
      if (countNum) {
        const maxNum = max ? XEUtils.toNumber(max) : 99
        return countNum > maxNum ? `${maxNum}+` : `${countNum}`
      }
      return ''
    },
    computeFilterOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.filterConfig, props.filterConfig)
    },
    computeOptionOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.optionConfig, props.optionConfig)
    },
    computeRadioOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.radioConfig, props.radioConfig)
    },
    computeCheckboxOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().select.checkboxConfig, props.checkboxConfig)
    },
    computeIsGroup(this: any) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      return reactData.fullGroupList.some((item: any) => item.options && item.options.length)
    },
    computeMultiMaxCharNum() {
      const $xeSelect = this
      const props = $xeSelect

      return XEUtils.toNumber(props.multiCharOverflow)
    },
    computeCurrStyle() {
      const $xeSelect = this
      const props = $xeSelect

      const { width } = props
      const stys: VxeComponentStyleType = {}
      if (width) {
        stys.width = toCssUnit(width)
      }
      return stys
    },
    computePopupWrapperStyle() {
      const $xeSelect = this

      const popupOpts = $xeSelect.computePopupOpts
      const { height, width } = popupOpts
      const stys: VxeComponentStyleType = {}
      if (width) {
        stys.width = toCssUnit(width)
      }
      if (height) {
        stys.height = toCssUnit(height)
        stys.maxHeight = toCssUnit(height)
      }
      return stys
    },
    computeSelectVals() {
      const $xeSelect = this
      const props = $xeSelect

      const { value: modelValue, multiple } = props
      let vals: (string | number | boolean)[] = []
      if (XEUtils.isArray(modelValue)) {
        vals = modelValue
      } else {
        if (multiple) {
          if (!eqEmptyValue(modelValue)) {
            vals = `${modelValue}`.indexOf(',') > -1 ? `${modelValue}`.split(',') : ([modelValue] as any[])
          }
        } else {
          vals = modelValue === null || modelValue === undefined ? [] : [modelValue]
        }
      }
      return vals
    },
    computeFullLabel() {
      const $xeSelect = this as any
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const { remote } = props
      const { reactFlag } = reactData
      const selectVals = $xeSelect.computeSelectVals as string[]
      if (remote && reactFlag) {
        return selectVals.map((val) => $xeSelect.getRemoteSelectLabel(val)).join(', ')
      }
      return selectVals.map((val) => $xeSelect.getSelectLabel(val)).join(', ')
    },
    computeSelectLabel() {
      const $xeSelect = this as any
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const { remote, multiple } = props
      const { reactFlag } = reactData
      const multiMaxCharNum = $xeSelect.computeMultiMaxCharNum
      const selectVals = $xeSelect.computeSelectVals as string[]
      if (remote && reactFlag) {
        return selectVals.map((val) => $xeSelect.getRemoteSelectLabel(val)).join(', ')
      }
      const labels = selectVals.map((val) => $xeSelect.getSelectLabel(val))
      if (multiple && multiMaxCharNum > 0 && labels.length > multiMaxCharNum) {
        return `${labels.slice(0, multiMaxCharNum)}...`
      }
      return labels.join(', ')
    },
    computeScrollbarOpts() {
      const $xeSelect = this
      const props = $xeSelect

      return Object.assign({}, getConfig().tree.scrollbarConfig, props.scrollbarConfig)
    },
    computeScrollbarXOpts() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      return Object.assign({}, getConfig().scrollbar.xConfig, scrollbarOpts.xConfig, {
        visible: false
      })
    },
    computeScrollbarYOpts() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      return Object.assign({}, getConfig().scrollbar.yConfig, scrollbarOpts.yConfig)
    },
    computeScrollXHeight() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      const scrollbarXOpts = $xeSelect.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return getDefVal(getDefVal(scrollbarXOpts.height, scrollbarOpts.height), getConfig().scrollbar.height)
    },
    computeScrollYWidth() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      const scrollbarYOpts = $xeSelect.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return getDefVal(getDefVal(scrollbarYOpts.width, scrollbarOpts.width), getConfig().scrollbar.width)
    },
    computeScrollXVisible() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      const scrollbarXOpts = $xeSelect.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return getDefVal(scrollbarXOpts.visible, scrollbarOpts.visible)
    },
    computeScrollYVisible() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      const scrollbarYOpts = $xeSelect.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return getDefVal(scrollbarYOpts.visible, scrollbarOpts.visible)
    },
    computeScrollXAutoHide() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      const scrollbarXOpts = $xeSelect.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return getDefVal(getDefVal(scrollbarXOpts.autoHide, scrollbarOpts.autoHide), getConfig().scrollbar.autoHide)
    },
    computeScrollYAutoHide() {
      const $xeSelect = this

      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      const scrollbarYOpts = $xeSelect.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return getDefVal(getDefVal(scrollbarYOpts.autoHide, scrollbarOpts.autoHide), getConfig().scrollbar.autoHide)
    },
    computeScrollbarWrapperClss() {
      const $xeSelect = this
      const reactData = ($xeSelect as any).reactData as SelectReactData

      const { yThumbHeight, xThumbWidth } = reactData
      const scrollbarOpts = $xeSelect.computeScrollbarOpts as VxeSelectPropTypes.ScrollbarConfig
      const scrollbarXToTop = $xeSelect.computeScrollbarXToTop
      const scrollbarYToLeft = $xeSelect.computeScrollbarYToLeft
      const scrollXVisible = $xeSelect.computeScrollXVisible
      const scrollYVisible = $xeSelect.computeScrollYVisible
      return domUtils.buildClass(
        [
          'vxe-scrollbar is--virtual',
          scrollbarOpts.fluentOverlay ? 'is--fluent-overlay' : 'is--default-mode',
          `ov-x--${scrollXVisible === false ? 'hidden' : 'visible'}`,
          `ov-y--${scrollYVisible === false ? 'hidden' : 'visible'}`,
          `sx-pos--${scrollbarXToTop ? 'top' : 'bottom'}`,
          `sy-pos--${scrollbarYToLeft ? 'left' : 'right'}`
        ],
        {
          'overflow-y': yThumbHeight,
          'overflow-x': xThumbWidth
        }
      )
    },
    computeScrollbarXToTop() {
      const $xeSelect = this

      const scrollbarXOpts = $xeSelect.computeScrollbarXOpts as VxeScrollbarPropTypes.XConfig
      return scrollbarXOpts.position === 'top'
    },
    computeScrollbarYToLeft() {
      const $xeSelect = this

      const scrollbarYOpts = $xeSelect.computeScrollbarYOpts as VxeScrollbarPropTypes.YConfig
      return scrollbarYOpts.position === 'left'
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeSelectEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeSelect = this
      $xeSelect.$emit(type, createEvent(evnt, { $select: $xeSelect }, params))
    },
    emitModel(value: any) {
      const $xeSelect = this

      handleEmitModelVal($xeSelect, value)
    },
    emitDefaultValue(value: any) {
      const $xeSelect = this

      $xeSelect.emitModel(value)
      $xeSelect.dispatchEvent('default-change', { value }, null)
    },
    getScrollViewElem() {
      const $xeSelect = this

      const viewEl = $xeSelect.$refs.refVirtualWrapper as HTMLDivElement
      return viewEl || null
    },
    isPanelVisible() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      return reactData.visiblePanel
    },
    togglePanel() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      if (reactData.visiblePanel) {
        $xeSelect.hideOptionPanel()
      } else {
        $xeSelect.showOptionPanel()
      }
      return $xeSelect.$nextTick()
    },
    hidePanel() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      if (reactData.visiblePanel) {
        $xeSelect.hideOptionPanel()
      }
      return $xeSelect.$nextTick()
    },
    showPanel() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      if (!reactData.visiblePanel) {
        $xeSelect.showOptionPanel()
      }
      return $xeSelect.$nextTick()
    },
    focus() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const $input = $xeSelect.$refs.refInput as VxeInputConstructor
      if ($input) {
        $input.blur()
      }
      reactData.isActivated = true
      return $xeSelect.$nextTick()
    },
    blur() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const $input = $xeSelect.$refs.refInput as VxeInputConstructor
      if ($input) {
        $input.blur()
      }
      reactData.isActivated = false
      return $xeSelect.$nextTick()
    },
    callSlot(slotFunc: any, params: any, h: CreateElement) {
      const $xeSelect = this
      const slots = $xeSelect.$scopedSlots

      if (slotFunc) {
        if (XEUtils.isString(slotFunc)) {
          slotFunc = slots[slotFunc] || null
        }
        if (XEUtils.isFunction(slotFunc)) {
          return getSlotVNs(slotFunc.call($xeSelect, params, h))
        }
      }
      return []
    },
    getOptKey() {
      const $xeSelect = this
      const props = $xeSelect

      const optionOpts = $xeSelect.computeOptionOpts
      return optionOpts.keyField || props.optionId || '_X_OPTION_KEY'
    },
    getOptId(option: any) {
      const $xeSelect = this

      const optid = option[$xeSelect.getOptKey()]
      return optid ? encodeURIComponent(optid) : ''
    },
    checkMaxLimit(selectVals: VxeSelectPropTypes.ModelValue[]) {
      const $xeSelect = this
      const props = $xeSelect

      const { multiple, max } = props
      if (multiple && max) {
        return selectVals.length >= XEUtils.toNumber(max)
      }
      return false
    },
    getRemoteSelectLabel(value: any) {
      const $xeSelect = this
      const props = $xeSelect
      const internalData = $xeSelect.internalData

      const { lazyOptions } = props
      const { remoteValMaps, optFullValMaps } = internalData
      const valueField = $xeSelect.computeValueField
      const labelField = $xeSelect.computeLabelField
      const remoteItem = remoteValMaps.get(value) || optFullValMaps.get(value)
      const item = remoteItem ? remoteItem.item : null
      if (item) {
        return XEUtils.toValueString(item[labelField])
      }
      if (lazyOptions) {
        const lazyItem = lazyOptions.find((item) => item[valueField] === value)
        if (lazyItem) {
          return lazyItem[labelField]
        }
      }
      return value
    },
    getSelectLabel(value: any) {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { lazyOptions } = props
      const { optFullValMaps } = internalData
      const valueField = $xeSelect.computeValueField
      const labelField = $xeSelect.computeLabelField
      const cacheItem = reactData.reactFlag ? optFullValMaps.get(value) : null
      if (cacheItem) {
        return cacheItem.item[labelField as 'label']
      }
      if (lazyOptions) {
        const lazyItem = lazyOptions.find((item) => item[valueField] === value)
        if (lazyItem) {
          return lazyItem[labelField]
        }
      }
      return value
    },
    getOptkey() {
      const $xeSelect = this
      const props = $xeSelect

      const optionOpts = $xeSelect.computeOptionOpts
      return optionOpts.keyField || props.optionId || '_X_OPTION_KEY'
    },
    getOptid(option: any) {
      const $xeSelect = this

      const optid = option[$xeSelect.getOptkey()]
      return optid ? encodeURIComponent(optid) : ''
    },
    /**
     * 处理选项，当选项被动态显示/隐藏时可能会用到
     */
    handleOption() {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { remote, value: modelValue, filterable } = props
      const { searchValue } = reactData
      const { fullData, optFullValMaps } = internalData
      const labelField = $xeSelect.computeLabelField
      const valueField = $xeSelect.computeValueField
      const filterOpts = $xeSelect.computeFilterOpts
      const frMethod = filterOpts.filterMethod || props.filterMethod
      const searchStr = `${searchValue || ''}`.toLowerCase()
      let avList: any[] = []
      if (remote) {
        avList = fullData.filter(isOptionVisible)
      } else {
        if (filterable && frMethod) {
          avList = searchValue
            ? fullData.filter((option) => {
              return (
                isOptionVisible(option) &&
                  frMethod({
                    $select: $xeSelect,
                    group: null,
                    option,
                    filterValue: searchValue,
                    searchValue: searchValue,
                    value: modelValue
                  })
              )
            })
            : fullData
        } else if (filterable) {
          avList = searchStr ? fullData.filter((option) => isOptionVisible(option) && `${option[labelField] || option[valueField]}`.toLowerCase().indexOf(searchStr) > -1) : fullData
        } else {
          avList = fullData.filter(isOptionVisible)
        }
      }
      avList.forEach((item, index) => {
        const cacheItem = optFullValMaps.get(item[valueField])
        if (cacheItem) {
          cacheItem._index = index
        }
      })
      internalData.afterVisibleList = avList
      return $xeSelect.$nextTick()
    },
    refreshOption() {
      const $xeSelect = this

      $xeSelect.handleOption()
      $xeSelect.updateYData()
      return $xeSelect.$nextTick()
    },
    cacheItemMap(datas: any[]) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { optGroupKeyMaps, optFullValMaps } = internalData
      const groupOptionsField = $xeSelect.computeGroupOptionsField
      const valueField = $xeSelect.computeValueField
      const key = $xeSelect.getOptKey()
      const list: any[] = []
      optGroupKeyMaps.clear()
      optFullValMaps.clear()
      const handleOptItem = (item: any) => {
        list.push(item)
        let optid = $xeSelect.getOptId(item)
        if (!optid) {
          optid = getOptUniqueId()
          item[key] = optid
        }
        optFullValMaps.set(item[valueField], {
          key: optid,
          item,
          _index: -1
        })
      }
      datas.forEach((group: any) => {
        handleOptItem(group)
        if (group[groupOptionsField]) {
          optGroupKeyMaps.set(group[key], group)
          group[groupOptionsField].forEach(handleOptItem)
        }
      })
      internalData.fullData = list
      reactData.reactFlag++
      $xeSelect.handleOption()
    },
    setCurrentOption(option: any) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      if (option) {
        reactData.currentOption = option
      }
    },
    scrollToOption(option: any, isAlignBottom?: boolean) {
      const $xeSelect = this

      return $xeSelect.$nextTick().then(() => {
        if (option) {
          const optWrapperElem = $xeSelect.$refs.refOptionWrapper as HTMLDivElement
          const panelElem = $xeSelect.$refs.refOptionPanel as HTMLDivElement
          const optElem = panelElem.querySelector(`[optid='${$xeSelect.getOptid(option)}']`) as HTMLElement
          if (optWrapperElem && optElem) {
            const wrapperHeight = optWrapperElem.offsetHeight
            const offsetPadding = 5
            if (isAlignBottom) {
              if (optElem.offsetTop + optElem.offsetHeight - optWrapperElem.scrollTop > wrapperHeight) {
                optWrapperElem.scrollTop = optElem.offsetTop + optElem.offsetHeight - wrapperHeight
              }
            } else {
              if (optElem.offsetTop + offsetPadding < optWrapperElem.scrollTop || optElem.offsetTop + offsetPadding > optWrapperElem.scrollTop + optWrapperElem.clientHeight) {
                optWrapperElem.scrollTop = optElem.offsetTop - offsetPadding
              }
            }
          }
        }
      })
    },
    updateZindex() {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const popupOpts = $xeSelect.computePopupOpts
      const customZIndex = popupOpts.zIndex || props.zIndex
      if (customZIndex) {
        reactData.panelIndex = XEUtils.toNumber(customZIndex)
      } else if (reactData.panelIndex < getLastZIndex()) {
        reactData.panelIndex = nextZIndex()
      }
    },
    updateZIndex() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      if (reactData.panelIndex < getLastZIndex()) {
        reactData.panelIndex = nextZIndex()
      }
    },
    handlePlacement() {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const { placement } = props
      const { panelIndex } = reactData
      const targetElem = $xeSelect.$refs.refElem as HTMLElement
      const panelElem = $xeSelect.$refs.refOptionPanel as HTMLDivElement
      const btnTransfer = $xeSelect.computeBtnTransfer
      const popupOpts = $xeSelect.computePopupOpts
      const handleStyle = () => {
        const ppObj = popperUtils.updatePlacement(targetElem, panelElem, {
          placement: popupOpts.placement || placement,
          defaultPlacement: popupOpts.defaultPlacement,
          appendTo: popupOpts.appendTo,
          teleportTo: btnTransfer
        })
        const panelStyle: { [key: string]: string | number } = Object.assign(ppObj.style, {
          zIndex: panelIndex
        })
        reactData.panelStyle = panelStyle
        reactData.panelPlacement = ppObj.placement
      }
      handleStyle()
      return $xeSelect.$nextTick().then(handleStyle)
    },
    handleScrollSelect() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      $xeSelect.$nextTick(() => {
        const { isAniVisible, visiblePanel } = reactData
        const { optFullValMaps } = internalData
        const selectVals = $xeSelect.computeSelectVals
        if (selectVals.length && isAniVisible && visiblePanel) {
          const cacheItem = reactData.reactFlag ? optFullValMaps.get(selectVals[0]) : null
          if (cacheItem) {
            reactData.currentOption = cacheItem.item
            $xeSelect.handleScrollToOption(cacheItem.item)
          }
        }
      })
    },
    showOptionPanel() {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { loading, filterable, remote } = props
      const { fullData, hpTimeout } = internalData
      const isDisabled = $xeSelect.computeIsDisabled
      const remoteOpts = $xeSelect.computeRemoteOpts
      const selectVals = $xeSelect.computeSelectVals
      const popupOpts = $xeSelect.computePopupOpts
      if (!loading && !isDisabled) {
        if (hpTimeout) {
          clearTimeout(hpTimeout)
          internalData.hpTimeout = undefined
        }
        if (!reactData.initialized) {
          reactData.initialized = true
          const btnTransfer = $xeSelect.computeBtnTransfer
          const panelElem = $xeSelect.$refs.refOptionPanel as HTMLElement
          if (btnTransfer && panelElem) {
            const { appendTo } = popupOpts
            const appendWrapperEl = popperUtils.getAppendElement(appendTo)
            if (appendWrapperEl) {
              appendWrapperEl.appendChild(panelElem)
            }
          }
          $xeSelect.$nextTick(() => {
            $xeSelect.bindScrollbarResize()
          })
        }
        reactData.isActivated = true
        reactData.isAniVisible = true
        if (filterable) {
          if (remote && remoteOpts.enabled && ((remoteOpts.autoLoad && !fullData.length) || (fullData.length && remoteOpts.clearOnClose))) {
            $xeSelect.handleSearchEvent()
          } else {
            $xeSelect.handleOption()
            $xeSelect.updateYData()
          }
        }
        setTimeout(() => {
          reactData.visiblePanel = true
          $xeSelect.handleFocusSearch()
          $xeSelect.recalculate().then(() => {
            if (selectVals && selectVals.length) {
              $xeSelect.handleScrollSelect()
            } else {
              $xeSelect.refreshScroll()
            }
          })
          $xeSelect.handlePlacement()
        }, 10)
        setTimeout(() => {
          $xeSelect.recalculate().then(() => $xeSelect.refreshScroll())
        }, 100)
        $xeSelect.updateZIndex()
        $xeSelect.handlePlacement()
        $xeSelect.dispatchEvent('visible-change', { visible: true }, null)
      }
    },
    hideOptionPanel(evnt?: Event) {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { filterable, remote } = props
      const filterOpts = $xeSelect.computeFilterOpts
      const remoteOpts = $xeSelect.computeRemoteOpts
      if (remote) {
        if (remoteOpts.clearOnClose) {
          reactData.searchValue = ''
        }
      } else if (filterable) {
        if (filterOpts.clearOnClose) {
          reactData.searchValue = ''
        }
      } else {
        reactData.searchValue = ''
      }
      reactData.searchLoading = false
      reactData.visiblePanel = false
      internalData.hpTimeout = setTimeout(() => {
        reactData.isAniVisible = false
      }, 350)
      $xeSelect.dispatchEvent('visible-change', { visible: false }, evnt || null)
    },
    changeEvent(evnt: Event, selectValue: any, option: any) {
      const $xeSelect = this
      const props = $xeSelect
      const $xeForm = $xeSelect.$xeForm
      const formItemInfo = $xeSelect.formItemInfo

      $xeSelect.emitModel(selectValue)
      if (selectValue !== props.value) {
        $xeSelect.dispatchEvent('change', { value: selectValue, option }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, selectValue)
        }
      }
    },
    clearValueEvent(evnt: Event, selectValue: any) {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const { remoteValMaps } = internalData
      remoteValMaps.clear()
      $xeSelect.changeEvent(evnt, selectValue, null)
      $xeSelect.dispatchEvent('clear', { value: selectValue }, evnt)
    },
    clearEvent(params: VxeInputDefines.ClearEventParams) {
      const $xeSelect = this
      const props = $xeSelect

      const { emptyValue } = props
      const { $event } = params
      $xeSelect.clearValueEvent($event, emptyValue)
      $xeSelect.hideOptionPanel($event)
    },
    allCheckedPanelEvent(params: VxeButtonDefines.ClickEventParams) {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const { $event } = params
      const { multiple, max, checkedClosable } = props
      const { optList } = reactData
      const valueField = $xeSelect.computeValueField
      if (multiple) {
        const selectVals = $xeSelect.computeSelectVals
        const currVlas = selectVals.slice(0)
        for (let i = 0; i < optList.length; i++) {
          const option = optList[i]
          const selectValue = option[valueField]
          // 检测是否超过最大可选数量
          if ($xeSelect.checkMaxLimit(currVlas)) {
            if (VxeUI) {
              VxeUI.modal.message({
                content: getI18n('vxe.select.overSizeErr', [max]),
                status: 'warning'
              })
            }
            break
          }
          if (!currVlas.some((val) => val === selectValue)) {
            currVlas.push(selectValue)
          }
        }
        $xeSelect.changeEvent($event, currVlas, optList[0])
        if (checkedClosable) {
          $xeSelect.hideOptionPanel($event)
        }
        $xeSelect.dispatchEvent('all-change', { value: currVlas }, $event)
      }
    },
    clearCheckedPanelEvent(params: VxeButtonDefines.ClickEventParams) {
      const $xeSelect = this
      const props = $xeSelect

      const { emptyValue, clearClosable } = props
      const { $event } = params
      $xeSelect.clearValueEvent($event, emptyValue)
      if (clearClosable) {
        $xeSelect.hideOptionPanel($event)
      }
    },
    closePanelEvent(params: VxeButtonDefines.ClickEventParams) {
      const $xeSelect = this

      const { $event } = params
      $xeSelect.hideOptionPanel($event)
    },
    changeOptionEvent(evnt: Event, option: any) {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { multiple } = props
      const { remoteValMaps } = internalData
      const valueField = $xeSelect.computeValueField
      const selectValue = option[valueField]
      const remoteItem = remoteValMaps.get(selectValue)
      if (!reactData.visiblePanel) {
        return
      }
      if (remoteItem) {
        remoteItem.item = option
      } else {
        remoteValMaps.set(selectValue, {
          key: $xeSelect.getOptId(option),
          item: option,
          _index: -1
        })
      }
      if (multiple) {
        let multipleValue: any[] = []
        const selectVals = $xeSelect.computeSelectVals
        const index = XEUtils.findIndexOf(selectVals, (val) => val === selectValue)
        if (index === -1) {
          multipleValue = selectVals.concat([selectValue])
        } else {
          multipleValue = selectVals.filter((val) => val !== selectValue)
        }
        $xeSelect.changeEvent(evnt, multipleValue, option)
      } else {
        $xeSelect.changeEvent(evnt, selectValue, option)
        $xeSelect.hideOptionPanel(evnt)
      }
      reactData.reactFlag++
    },
    handleGlobalMousedownEvent(evnt: MouseEvent) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const { visiblePanel } = reactData
      const isDisabled = $xeSelect.computeIsDisabled
      const popupOpts = $xeSelect.computePopupOpts
      const { trigger } = popupOpts
      if (!isDisabled) {
        const el = $xeSelect.$refs.refElem as HTMLDivElement
        const panelElem = $xeSelect.$refs.refOptionPanel as HTMLDivElement
        reactData.isActivated = getEventTargetNode(evnt, el).flag || getEventTargetNode(evnt, panelElem).flag
        if (visiblePanel && !reactData.isActivated) {
          if (trigger !== 'manual') {
            $xeSelect.hideOptionPanel(evnt)
          }
        }
      }
    },
    validOffsetOption(option: any) {
      const $xeSelect = this

      const isDisabled = option.disabled
      const optid = $xeSelect.getOptId(option)
      if (!isDisabled && !$xeSelect.hasOptGroupById(optid)) {
        return true
      }
      return false
    },
    findOffsetOption(option: any, isDwArrow: boolean) {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { allowCreate } = props
      const { optList } = reactData
      const { optFullValMaps, optAddMaps, afterVisibleList } = internalData
      const valueField = $xeSelect.computeValueField
      let fullList = afterVisibleList
      let offsetAddIndex = 0
      if (allowCreate && optList.length) {
        const firstItem = optList[0]
        const optid = $xeSelect.getOptId(firstItem)
        const oaOption = optAddMaps.get(optid)
        if (oaOption) {
          offsetAddIndex = 1
          fullList = [oaOption].concat(fullList)
        }
      }
      if (!option) {
        if (isDwArrow) {
          for (let i = 0; i < fullList.length; i++) {
            const item = fullList[i]
            if ($xeSelect.validOffsetOption(item)) {
              return item
            }
          }
        } else {
          for (let len = fullList.length - 1; len >= 0; len--) {
            const item = fullList[len]
            if ($xeSelect.validOffsetOption(item)) {
              return item
            }
          }
        }
      }
      let avIndex = 0
      const cacheItem = option ? optFullValMaps.get(option[valueField]) : null
      if (cacheItem) {
        avIndex = cacheItem._index + offsetAddIndex
      }
      if (avIndex > -1) {
        if (isDwArrow) {
          for (let i = avIndex + 1; i <= fullList.length - 1; i++) {
            const item = fullList[i]
            if ($xeSelect.validOffsetOption(item)) {
              return item
            }
          }
        } else {
          if (avIndex > 0) {
            for (let len = avIndex - 1; len >= 0; len--) {
              const item = fullList[len]
              if ($xeSelect.validOffsetOption(item)) {
                return item
              }
            }
          }
        }
      }
      return null
    },
    handleGlobalKeydownEvent(evnt: KeyboardEvent) {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const { emptyValue, clearable } = props
      const { visiblePanel, currentOption } = reactData
      const isDisabled = $xeSelect.computeIsDisabled
      const popupOpts = $xeSelect.computePopupOpts
      const { trigger } = popupOpts
      if (!isDisabled) {
        const isTab = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.TAB)
        const isEnter = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ENTER)
        const isEsc = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ESCAPE)
        const isUpArrow = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ARROW_UP)
        const isDwArrow = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ARROW_DOWN)
        const isDel = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.DELETE)
        if (isTab) {
          reactData.isActivated = false
        }
        if (visiblePanel) {
          if (isEsc || isTab) {
            if (trigger !== 'manual') {
              $xeSelect.hideOptionPanel(evnt)
            }
          } else if (isEnter) {
            if (currentOption) {
              evnt.preventDefault()
              evnt.stopPropagation()
              $xeSelect.changeOptionEvent(evnt, currentOption)
            }
          } else if (isUpArrow || isDwArrow) {
            evnt.preventDefault()
            let offsetOption = $xeSelect.findOffsetOption(currentOption, isDwArrow)
            // 如果不匹配，默认最接近一个
            if (!offsetOption) {
              offsetOption = $xeSelect.findOffsetOption(null, isDwArrow)
            }
            if (offsetOption) {
              $xeSelect.setCurrentOption(offsetOption)
              $xeSelect.handleScrollToOption(offsetOption, isDwArrow)
            }
          }
        } else if ((isUpArrow || isDwArrow || isEnter) && reactData.isActivated) {
          evnt.preventDefault()
          $xeSelect.showOptionPanel()
        }
        if (reactData.isActivated) {
          if (isDel && clearable) {
            $xeSelect.clearValueEvent(evnt, emptyValue)
          }
        }
      }
    },
    handleGlobalBlurEvent(evnt: Event) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const { visiblePanel, isActivated } = reactData
      const popupOpts = $xeSelect.computePopupOpts
      const { trigger } = popupOpts
      if (visiblePanel) {
        if (trigger !== 'manual') {
          $xeSelect.hideOptionPanel(evnt)
        }
      }
      if (isActivated) {
        reactData.isActivated = false
      }
      if (visiblePanel || isActivated) {
        const $input = $xeSelect.$refs.refInput as VxeInputConstructor
        if ($input) {
          $input.blur()
        }
      }
    },
    handleGlobalResizeEvent() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xeSelect.handlePlacement()
      }
    },
    handleGlobalScrollEvent() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xeSelect.handlePlacement()
      }
    },
    handleFocusSearch() {
      const $xeSelect = this
      const props = $xeSelect

      if (props.filterable) {
        $xeSelect.$nextTick(() => {
          const inpSearch = $xeSelect.$refs.refInpSearch as VxeInputConstructor
          if (inpSearch) {
            inpSearch.focus()
          }
        })
      }
    },
    focusEvent(evnt: FocusEvent) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const isDisabled = $xeSelect.computeIsDisabled
      const popupOpts = $xeSelect.computePopupOpts
      const { trigger } = popupOpts
      if (!isDisabled) {
        if (!reactData.visiblePanel) {
          if (!trigger || trigger === 'default') {
            reactData.triggerFocusPanel = true
            $xeSelect.showOptionPanel()
            setTimeout(() => {
              reactData.triggerFocusPanel = false
            }, 500)
          }
        }
      }
      $xeSelect.dispatchEvent('focus', {}, evnt)
    },
    clickEvent(evnt: MouseEvent) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const popupOpts = $xeSelect.computePopupOpts
      const { trigger } = popupOpts
      if (!trigger || trigger === 'default') {
        $xeSelect.togglePanelEvent(evnt)
      }
      $xeSelect.dispatchEvent('click', { triggerButton: false, visible: reactData.visiblePanel }, evnt)
    },
    blurEvent(evnt: FocusEvent) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      reactData.isActivated = false
      $xeSelect.dispatchEvent('blur', {}, evnt)
    },
    suffixClickEvent(evnt: MouseEvent) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const popupOpts = $xeSelect.computePopupOpts
      const { trigger } = popupOpts
      if (!trigger || trigger === 'default' || trigger === 'icon') {
        $xeSelect.togglePanelEvent(evnt)
      }
      $xeSelect.dispatchEvent('click', { triggerButton: true, visible: reactData.visiblePanel }, evnt)
    },
    modelSearchEvent(value: string) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      reactData.searchValue = value
    },
    focusSearchEvent() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      reactData.isActivated = true
    },
    handleSearchEvent() {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const { value, remote } = props
      const { searchValue } = reactData
      const remoteOpts = $xeSelect.computeRemoteOpts
      const qyMethod = remoteOpts.queryMethod || props.remoteMethod
      if (remote && qyMethod && remoteOpts.enabled) {
        reactData.searchLoading = true
        Promise.resolve(qyMethod({ $select: $xeSelect, searchValue, value }))
          .then(() => $xeSelect.$nextTick())
          .catch(() => $xeSelect.$nextTick())
          .finally(() => {
            reactData.searchLoading = false
            $xeSelect.handleOption()
            $xeSelect.updateYData()
            $xeSelect.reScrollFlag++
          })
      } else {
        $xeSelect.handleOption()
        $xeSelect.updateYData()
        $xeSelect.reScrollFlag++
      }
    },
    triggerSearchEvent: XEUtils.debounce(
      function (this: any) {
        const $xeSelect = this

        $xeSelect.handleSearchEvent()
      },
      350,
      { trailing: true }
    ),
    togglePanelEvent(params: any) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const { $event } = params
      $event.preventDefault()
      if (reactData.triggerFocusPanel) {
        reactData.triggerFocusPanel = false
      } else {
        if (reactData.visiblePanel) {
          $xeSelect.hideOptionPanel($event)
        } else {
          $xeSelect.showOptionPanel()
        }
      }
    },
    checkOptionDisabled(isSelected: any, option: VxeOptionProps) {
      const $xeSelect = this

      if (option.disabled) {
        return true
      }
      const isMaximize = $xeSelect.computeIsMaximize
      if (isMaximize && !isSelected) {
        return true
      }
      return false
    },
    updateYSpace() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { scrollYLoad } = reactData
      const { scrollYStore, afterVisibleList } = internalData
      reactData.bodyHeight = scrollYLoad ? afterVisibleList.length * scrollYStore.rowHeight : 0
      reactData.topSpaceHeight = scrollYLoad ? Math.max(scrollYStore.startIndex * scrollYStore.rowHeight, 0) : 0
    },
    handleData() {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { filterable, allowCreate } = props
      const { scrollYLoad, searchValue } = reactData
      const { optAddMaps, scrollYStore, afterVisibleList } = internalData
      const labelField = $xeSelect.computeLabelField
      const valueField = $xeSelect.computeValueField
      const restList = scrollYLoad ? afterVisibleList.slice(scrollYStore.startIndex, scrollYStore.endIndex) : afterVisibleList.slice(0)
      if (filterable && allowCreate && searchValue) {
        if (!restList.some((option) => option[labelField] === searchValue)) {
          const addItem = optAddMaps.get(searchValue) || {
            [$xeSelect.getOptKey()]: searchValue,
            [labelField]: searchValue,
            [valueField]: searchValue
          }
          optAddMaps.set(searchValue, addItem)
          restList.unshift(addItem)
        }
      }
      reactData.optList = restList
      return $xeSelect.$nextTick()
    },
    updateYData() {
      const $xeSelect = this

      $xeSelect.handleData()
      $xeSelect.updateYSpace()
    },
    computeScrollLoad() {
      const $xeSelect = this
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      return $xeSelect.$nextTick().then(() => {
        const { scrollYLoad } = reactData
        const { scrollYStore } = internalData
        const virtualBodyElem = $xeSelect.$refs.refVirtualBody as HTMLDivElement
        const virtualYOpts = $xeSelect.computeVirtualYOpts
        let rowHeight = 0
        let firstItemElem: HTMLElement | undefined
        if (virtualBodyElem) {
          if (!firstItemElem) {
            firstItemElem = virtualBodyElem.children[0] as HTMLElement
          }
        }
        if (firstItemElem) {
          rowHeight = firstItemElem.offsetHeight
        }
        rowHeight = Math.max(20, rowHeight)
        scrollYStore.rowHeight = rowHeight
        // 计算 Y 逻辑
        if (scrollYLoad) {
          const scrollBodyElem = $xeSelect.$refs.refVirtualWrapper as HTMLDivElement
          const visibleYSize = Math.max(8, scrollBodyElem ? Math.ceil(scrollBodyElem.clientHeight / rowHeight) : 0)
          const offsetYSize = Math.max(0, Math.min(2, XEUtils.toNumber(virtualYOpts.oSize)))
          scrollYStore.offsetSize = offsetYSize
          scrollYStore.visibleSize = visibleYSize
          scrollYStore.endIndex = Math.max(scrollYStore.startIndex, visibleYSize + offsetYSize, scrollYStore.endIndex)
          $xeSelect.updateYData()
        } else {
          $xeSelect.updateYSpace()
        }
      })
    },
    handleScrollToOption(option: any, isDwArrow?: boolean) {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const { optFullValMaps, scrollYStore } = internalData
      const valueField = $xeSelect.computeValueField
      const cacheItem = optFullValMaps.get(option[valueField])
      if (cacheItem) {
        const optid = cacheItem.key
        const avIndex = cacheItem._index
        if (avIndex > -1) {
          const optWrapperElem = $xeSelect.$refs.refVirtualWrapper as HTMLDivElement
          const panelElem = $xeSelect.$refs.refOptionPanel as HTMLDivElement
          const optElem = panelElem.querySelector(`[optid='${optid}']`) as HTMLElement
          if (optWrapperElem) {
            if (optElem) {
              const wrapperHeight = optWrapperElem.offsetHeight
              const offsetPadding = 1
              if (isDwArrow) {
                if (Math.ceil(optElem.offsetTop + optElem.offsetHeight - optWrapperElem.scrollTop) >= wrapperHeight) {
                  optWrapperElem.scrollTop = optElem.offsetTop + optElem.offsetHeight - wrapperHeight
                } else if (optElem.offsetTop + offsetPadding < optWrapperElem.scrollTop || optElem.offsetTop + offsetPadding > optWrapperElem.scrollTop + optWrapperElem.clientHeight) {
                  optWrapperElem.scrollTop = optElem.offsetTop - offsetPadding
                }
              } else {
                if (optElem.offsetTop + offsetPadding < optWrapperElem.scrollTop || optElem.offsetTop + offsetPadding > optWrapperElem.scrollTop + optWrapperElem.clientHeight) {
                  optWrapperElem.scrollTop = optElem.offsetTop - offsetPadding
                } else if (optElem.offsetTop + optElem.offsetHeight - optWrapperElem.scrollTop > wrapperHeight) {
                  optWrapperElem.scrollTop = optElem.offsetTop + optElem.offsetHeight - wrapperHeight
                }
              }
            } else {
              if (isDwArrow) {
                optWrapperElem.scrollTop = avIndex * scrollYStore.rowHeight - optWrapperElem.clientHeight + scrollYStore.rowHeight
              } else {
                optWrapperElem.scrollTop = avIndex * scrollYStore.rowHeight
              }
            }
          }
        }
      }
    },
    /**
     * 如果有滚动条，则滚动到对应的位置
     * @param {Number} scrollLeft 左距离
     * @param {Number} scrollTop 上距离
     */
    scrollTo(scrollLeft: number | null, scrollTop?: number | null) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData

      const scrollBodyElem = $xeSelect.$refs.refVirtualWrapper as HTMLDivElement
      if (scrollBodyElem) {
        if (XEUtils.isNumber(scrollLeft)) {
          scrollBodyElem.scrollLeft = scrollLeft
        }
        if (XEUtils.isNumber(scrollTop)) {
          scrollBodyElem.scrollTop = scrollTop
        }
      }
      if (reactData.scrollYLoad) {
        return new Promise<void>((resolve) => {
          setTimeout(() => {
            $xeSelect.$nextTick(() => {
              resolve()
            })
          }, 50)
        })
      }
      return $xeSelect.$nextTick()
    },
    /**
     * 刷新滚动条
     */
    refreshScroll() {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const { lastScrollLeft, lastScrollTop } = internalData
      return $xeSelect.clearScroll().then(() => {
        if (lastScrollLeft || lastScrollTop) {
          internalData.lastScrollLeft = 0
          internalData.lastScrollTop = 0
          return $xeSelect.scrollTo(lastScrollLeft, lastScrollTop)
        }
      })
    },
    updateScrollbar() {
      const $xeSelect = this

      const isVScrollbar = $xeSelect.computeIsVScrollbar
      if (isVScrollbar) {
        return $xeSelect.$nextTick().then(() => {
          $xeSelect.updateThumbSize()
          $xeSelect.updateThumbOffset()
        })
      }
      return Promise.resolve()
    },
    /**
     * 重新计算列表
     */
    recalculate() {
      const $xeSelect = this

      const el = $xeSelect.$refs.refElem as HTMLDivElement
      if (el && el.clientWidth && el.clientHeight) {
        return $xeSelect.computeScrollLoad().then(() => {
          return $xeSelect.updateScrollbar()
        })
      }
      return Promise.resolve()
    },
    loadYData(evnt: Event) {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const { scrollYStore } = internalData
      const { startIndex, endIndex, visibleSize, offsetSize, rowHeight } = scrollYStore
      const scrollBodyElem = evnt.target as HTMLDivElement
      const scrollTop = scrollBodyElem.scrollTop
      const toVisibleIndex = Math.floor(scrollTop / rowHeight)
      const offsetStartIndex = Math.max(0, toVisibleIndex - 1 - offsetSize)
      const offsetEndIndex = toVisibleIndex + visibleSize + offsetSize
      if (toVisibleIndex <= startIndex || toVisibleIndex >= endIndex - visibleSize - 1) {
        if (startIndex !== offsetStartIndex || endIndex !== offsetEndIndex) {
          scrollYStore.startIndex = offsetStartIndex
          scrollYStore.endIndex = offsetEndIndex
          $xeSelect.updateYData()
        }
      }
    },
    // 滚动、拖动过程中不需要触发
    isVMScrollProcess() {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const delayHover = 250
      const { lastScrollTime } = internalData
      return !!(lastScrollTime && Date.now() < lastScrollTime + delayHover)
    },
    scrollEvent(evnt: Event) {
      const $xeSelect = this
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const scrollBodyElem = evnt.target as HTMLDivElement
      const scrollTop = scrollBodyElem.scrollTop
      const scrollLeft = scrollBodyElem.scrollLeft
      const isVScrollbar = $xeSelect.computeIsVScrollbar
      if (isVScrollbar) {
        $xeSelect.updateThumbOffset()
      }
      const isX = scrollLeft !== internalData.lastScrollLeft
      const isY = scrollTop !== internalData.lastScrollTop
      internalData.lastScrollTop = scrollTop
      internalData.lastScrollLeft = scrollLeft
      if (reactData.scrollYLoad) {
        $xeSelect.loadYData(evnt)
      }
      internalData.lastScrollTime = Date.now()
      $xeSelect.dispatchEvent('scroll', { scrollLeft, scrollTop, isX, isY }, evnt)
    },
    /**
     * 加载数据
     * @param {Array} datas 数据
     */
    loadData(datas: any[]) {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      $xeSelect.cacheItemMap(datas || [])
      const { multiple } = props
      const { isLoaded, fullData, scrollYStore } = internalData
      const defaultOpts = $xeSelect.computeDefaultOpts
      const virtualYOpts = $xeSelect.computeVirtualYOpts
      const valueField = $xeSelect.computeValueField
      Object.assign(scrollYStore, {
        startIndex: 0,
        endIndex: 1,
        visibleSize: 0
      })
      internalData.synchData = datas || []
      // 如果gt为0，则总是启用
      reactData.scrollYLoad = !!virtualYOpts.enabled && virtualYOpts.gt > -1 && (virtualYOpts.gt === 0 || virtualYOpts.gt <= fullData.length)
      $xeSelect.handleData()
      if (!isLoaded) {
        const { selectMode } = defaultOpts
        if (datas.length > 0 && XEUtils.eqNull(props.value)) {
          if (selectMode === 'all') {
            if (multiple) {
              $xeSelect.$nextTick(() => {
                $xeSelect.emitDefaultValue(datas.map((item) => item[valueField]))
              })
            } else {
              errLog('vxe.error.notConflictProp', ['default-config.selectMode=all', 'multiple=true'])
            }
          } else if (selectMode === 'first' || selectMode === 'last') {
            const selectItem = XEUtils[selectMode](datas)
            if (selectItem) {
              $xeSelect.$nextTick(() => {
                if (XEUtils.eqNull(props.value)) {
                  $xeSelect.emitDefaultValue(selectItem[valueField])
                }
              })
            }
          }
          internalData.isLoaded = true
        }
      }
      return $xeSelect.computeScrollLoad().then(() => {
        $xeSelect.refreshScroll()
      })
    },
    reloadData(datas: any[]) {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      internalData.isLoaded = false
      $xeSelect.clearScroll()
      return $xeSelect.loadData(datas)
    },
    clearScroll() {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const scrollBodyElem = $xeSelect.$refs.refVirtualWrapper as HTMLDivElement
      if (scrollBodyElem) {
        scrollBodyElem.scrollTop = 0
        scrollBodyElem.scrollLeft = 0
      }
      internalData.lastScrollTop = 0
      internalData.lastScrollLeft = 0
      return $xeSelect.$nextTick()
    },
    hasOptGroupById(optid: any) {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const { optGroupKeyMaps } = internalData
      return !!optGroupKeyMaps.has(optid)
    },
    // 滚动条
    bindScrollbarResize() {
      const $xeSelect = this
      const internalData = $xeSelect.internalData

      const isVScrollbar = $xeSelect.computeIsVScrollbar
      const { scrollObserver } = internalData
      if (isVScrollbar) {
        if (!scrollObserver) {
          const el = $xeSelect.$refs.refElem as HTMLDivElement
          const viewSpaceEl = $xeSelect.$refs.refVirtualSpaceElem as HTMLDivElement
          const viewInnerEl = $xeSelect.$refs.refVirtualBody as HTMLDivElement
          const scrollObserver = globalResize.create(() => {
            $xeSelect.reScrollFlag++
          })
          if (el) {
            scrollObserver.observe(el)
          }
          if (viewSpaceEl) {
            scrollObserver.observe(viewSpaceEl)
          }
          if (viewInnerEl) {
            scrollObserver.observe(viewInnerEl)
          }
          internalData.scrollObserver = scrollObserver
        }
      }
    },

    //
    // Render
    //
    renderRadio(h: CreateElement, option: VxeOptionProps, isOptGroup: boolean, isChecked: boolean, isDisabled: boolean) {
      const $xeSelect = this

      const radioOpts = $xeSelect.computeRadioOpts
      const { showIcon, trigger } = radioOpts
      if (isOptGroup || showIcon === false) {
        return renderEmptyElement($xeSelect)
      }
      const ons: {
        click?(evnt: MouseEvent): void
      } = {}
      if (!trigger || trigger === 'default') {
        ons.click = (evnt) => {
          if (!isDisabled && !isOptGroup) {
            $xeSelect.changeOptionEvent(evnt, option)
          }
        }
      }
      return h(
        'div',
        {
          key: 2,
          class: [
            'vxe-select-option--radio',
            {
              'is--checked': isChecked,
              'is--disabled': isDisabled
            }
          ],
          on: ons
        },
        [
          h('span', {
            class: ['vxe-radio--icon', isChecked ? getIcon().RADIO_CHECKED : isDisabled ? getIcon().RADIO_DISABLED_UNCHECKED : getIcon().RADIO_UNCHECKED]
          })
        ]
      )
    },
    renderCheckbox(h: CreateElement, option: VxeOptionProps, isOptGroup: boolean, isChecked: boolean, isDisabled: boolean) {
      const $xeSelect = this

      const checkboxOpts = $xeSelect.computeCheckboxOpts
      const { showIcon, trigger } = checkboxOpts
      if (isOptGroup || showIcon === false) {
        return renderEmptyElement($xeSelect)
      }
      const ons: {
        click?(evnt: MouseEvent): void
      } = {}
      if (!trigger || trigger === 'default') {
        ons.click = (evnt) => {
          if (!isDisabled && !isOptGroup) {
            $xeSelect.changeOptionEvent(evnt, option)
          }
        }
      }
      return h(
        'div',
        {
          key: 3,
          class: [
            'vxe-select-option--checkbox',
            {
              'is--checked': isChecked,
              'is--disabled': isDisabled
            }
          ],
          on: ons
        },
        [
          h('span', {
            class: ['vxe-checkbox--icon', isChecked ? getIcon().CHECKBOX_CHECKED : isDisabled ? getIcon().CHECKBOX_DISABLED_UNCHECKED : getIcon().CHECKBOX_UNCHECKED]
          })
        ]
      )
    },
    renderOption(h: CreateElement, list: VxeOptionProps[]) {
      const $xeSelect = this
      const props = $xeSelect
      const slots = $xeSelect.$scopedSlots
      const reactData = $xeSelect.reactData
      const internalData = $xeSelect.internalData

      const { allowCreate, optionKey, multiple, showRadio, showCheckbox } = props
      const { currentOption } = reactData
      const { optAddMaps } = internalData
      const optionOpts = $xeSelect.computeOptionOpts
      const labelField = $xeSelect.computeLabelField
      const valueField = $xeSelect.computeValueField
      const groupLabelField = $xeSelect.computeGroupLabelField
      const selectVals = $xeSelect.computeSelectVals
      const radioOpts = $xeSelect.computeRadioOpts
      const checkboxOpts = $xeSelect.computeCheckboxOpts
      const { useKey, height } = optionOpts
      const optionSlot = slots.option
      const isCheckboxMode = showCheckbox && multiple
      const isRadioMode = showRadio && !multiple
      return list.map((option, cIndex) => {
        const { slots, className } = option
        const optid = $xeSelect.getOptId(option)
        const optionValue = option[valueField as 'value']
        const isOptGroup = $xeSelect.hasOptGroupById(optid)
        const isAdd = !!(allowCreate && optAddMaps.has(optid))
        const isSelected = !isAdd && selectVals.indexOf(optionValue) > -1
        const isVisible = isAdd || !isOptGroup || isOptionVisible(option)
        const isDisabled = !isAdd && $xeSelect.checkOptionDisabled(isSelected, option)
        const defaultSlot = slots ? slots.default : null
        const optSlot = defaultSlot || optionSlot
        const optParams = { option, group: isOptGroup ? option : null, $select: $xeSelect }
        let optLabel = ''
        const optVNs: VxeComponentSlotType[] = []
        if (isCheckboxMode) {
          optVNs.push($xeSelect.renderCheckbox(h, option, isOptGroup, isSelected, isDisabled))
        } else if (isRadioMode) {
          optVNs.push($xeSelect.renderRadio(h, option, isOptGroup, isSelected, isDisabled))
        }
        let otlbVNs: string | VxeComponentSlotType[] = []
        if (optSlot) {
          otlbVNs = $xeSelect.callSlot(optSlot, optParams, h)
        } else {
          optLabel = getFuncText(option[(isOptGroup ? groupLabelField : labelField) as 'label'] || optionValue)
          otlbVNs = [optLabel]
        }
        optVNs.push(
          h(
            'div',
            {
              key: 1,
              class: 'vxe-select-option--label'
            },
            otlbVNs
          )
        )

        const ons: {
          mousedown(evnt: MouseEvent): void
          mouseenter(evnt: MouseEvent): void
          click?(evnt: MouseEvent): void
        } = {
          mousedown: (evnt) => {
            const isLeftBtn = evnt.button === 0
            if (isLeftBtn) {
              evnt.stopPropagation()
            }
          },
          mouseenter: () => {
            if (!isDisabled && !isOptGroup && !$xeSelect.isVMScrollProcess()) {
              $xeSelect.setCurrentOption(option)
            }
          }
        }

        if (isCheckboxMode ? checkboxOpts.trigger === 'option' : isRadioMode ? radioOpts.trigger === 'option' : true) {
          ons.click = (evnt) => {
            if (!isDisabled && !isOptGroup) {
              $xeSelect.changeOptionEvent(evnt, option)
            }
          }
        }

        return isVisible
          ? h(
            'div',
            {
              key: useKey || optionKey ? optid : cIndex,
              class: [
                'vxe-select-option',
                className ? (XEUtils.isFunction(className) ? className(optParams) : className) : '',
                {
                  'vxe-select-optgroup': isOptGroup,
                  'is--disabled': isDisabled,
                  'is--selected': isSelected,
                  'is--add': isAdd,
                  'is--hover': currentOption && $xeSelect.getOptId(currentOption) === optid
                }
              ],
              attrs: {
                optid: optid,
                title: optLabel || null
              },
              style: height
                ? {
                    height: toCssUnit(height)
                  }
                : undefined,
              on: ons
            },
            allowCreate
              ? [
                  h(
                    'span',
                    {
                      key: 1,
                      class: 'vxe-select-option--add-label'
                    },
                    optVNs
                  ),
                  isAdd
                    ? h(
                      'span',
                      {
                        key: 2,
                        class: 'vxe-select-option--add-icon'
                      },
                      [
                        h('i', {
                          class: getIcon().SELECT_ADD_OPTION
                        })
                      ]
                    )
                    : renderEmptyElement($xeSelect)
                ]
              : optVNs
          )
          : renderEmptyElement($xeSelect)
      })
    },
    renderOpts(h: CreateElement): VNode[] {
      const $xeSelect = this
      const props = $xeSelect
      const reactData = $xeSelect.reactData

      const { optList, searchLoading } = reactData
      if (searchLoading) {
        return [
          h(
            'div',
            {
              class: 'vxe-select--search-loading'
            },
            [
              h('i', {
                class: ['vxe-select--search-icon', getIcon().SELECT_LOADED]
              }),
              h(
                'span',
                {
                  class: 'vxe-select--search-text'
                },
                getI18n('vxe.select.loadingText')
              )
            ]
          )
        ]
      }
      if (optList.length) {
        return $xeSelect.renderOption(h, optList)
      }
      return [
        h(
          'div',
          {
            class: 'vxe-select--empty-placeholder'
          },
          props.emptyText || getI18n('vxe.select.emptyText')
        )
      ]
    },
    renderVN(h: CreateElement): VNode {
      const $xeSelect = this
      const props = $xeSelect
      const permissionInfo = $xeSelect.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeSelect)
      }
      const slots = $xeSelect.$scopedSlots
      const reactData = $xeSelect.reactData

      const { className, multiple, loading, filterable, showTotalButton, showCheckedButton, showClearButton, showCloseButton, showBadge } = props
      const { initialized, isActivated, isAniVisible, optList, visiblePanel, bodyHeight, topSpaceHeight, xThumbWidth, yThumbHeight } = reactData
      const vSize = $xeSelect.computeSize
      const isVScrollbar = $xeSelect.computeIsVScrollbar
      const isDisabled = $xeSelect.computeIsDisabled
      const selectLabel = $xeSelect.computeSelectLabel
      const fullLabel = $xeSelect.computeFullLabel
      const btnTransfer = $xeSelect.computeBtnTransfer
      const formReadonly = $xeSelect.computeFormReadonly
      const inpPlaceholder = $xeSelect.computeInpPlaceholder
      const badgeOpts = $xeSelect.computeBadgeOpts
      const badgeLabel = $xeSelect.computeBadgeLabel
      const defaultSlot = slots.default
      if (formReadonly) {
        return h(
          'div',
          {
            ref: 'refElem',
            class: [
              'vxe-select--readonly',
              className,
              {
                'is--badge': showBadge && badgeLabel,
                'is--badge-dot': showBadge && badgeOpts.dot
              }
            ]
          },
          [
            h(
              'div',
              {
                class: 'vxe-select-slots',
                ref: 'hideOption'
              },
              defaultSlot ? $xeSelect.callSlot(defaultSlot, {}, h) : []
            ),
            h(
              'span',
              {
                class: 'vxe-select-label',
                attrs: {
                  fullLabel
                }
              },
              selectLabel
            ),
            showBadge && badgeLabel
              ? h(
                'div',
                {
                  class: 'vxe-badge--label'
                },
                badgeLabel
              )
              : renderEmptyElement($xeSelect)
          ]
        )
      }
      const currStyle = $xeSelect.computeCurrStyle
      const selectVals = $xeSelect.computeSelectVals
      const popupOpts = $xeSelect.computePopupOpts
      const popupWrapperStyle = $xeSelect.computePopupWrapperStyle
      const headerSlot = slots.header
      const footerSlot = slots.footer
      const prefixSlot = slots.prefix
      const ppClassName = popupOpts.className || props.popupClassName
      const scrollbarOpts = $xeSelect.computeScrollbarOpts
      const scrollXVisible = $xeSelect.computeScrollXVisible
      const scrollYVisible = $xeSelect.computeScrollYVisible
      const scrollbarXToTop = $xeSelect.computeScrollbarXToTop
      const scrollbarYToLeft = $xeSelect.computeScrollbarYToLeft
      const scrollXAutoHide = $xeSelect.computeScrollXAutoHide
      const scrollYAutoHide = $xeSelect.computeScrollYAutoHide
      const scrollbarWrapperClss = $xeSelect.computeScrollbarWrapperClss
      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-select',
            className ? (XEUtils.isFunction(className) ? className({ $select: $xeSelect }) : className) : '',
            {
              [`size--${vSize}`]: vSize,
              'is--badge': showBadge && badgeLabel,
              'is--badge-dot': showBadge && badgeOpts.dot,
              'is--visible': visiblePanel,
              'is--disabled': isDisabled,
              'is--filter': filterable,
              'is--loading': loading,
              'is--active': isActivated
            }
          ],
          style: currStyle
        },
        [
          h(
            'div',
            {
              class: 'vxe-select-slots',
              ref: 'hideOption'
            },
            defaultSlot ? defaultSlot.call($xeSelect, {}) : []
          ),
          h(VxeInputComponent, {
            ref: 'refInput',
            props: {
              clearable: props.clearable,
              placeholder: inpPlaceholder,
              editable: false,
              disabled: isDisabled,
              type: 'text',
              prefixIcon: props.prefixIcon,
              suffixIcon: loading ? getIcon().SELECT_LOADED : visiblePanel ? getIcon().SELECT_OPEN : getIcon().SELECT_CLOSE,
              autoFocus: false,
              title: fullLabel,
              value: selectLabel
            },
            on: {
              clear: $xeSelect.clearEvent,
              click: $xeSelect.clickEvent,
              focus: $xeSelect.focusEvent,
              blur: $xeSelect.blurEvent,
              'suffix-click': $xeSelect.suffixClickEvent
            },
            scopedSlots: prefixSlot
              ? {
                  prefix: () => prefixSlot({})
                }
              : {}
          }),
          showBadge && badgeLabel
            ? h(
              'div',
              {
                class: 'vxe-badge--label'
              },
              badgeLabel
            )
            : renderEmptyElement($xeSelect),
          h(
            'div',
            {
              ref: 'refOptionPanel',
              class: [
                'vxe-table--ignore-clear vxe-select--panel',
                ppClassName ? (XEUtils.isFunction(ppClassName) ? ppClassName({ $select: $xeSelect }) : ppClassName) : '',
                {
                  [`size--${vSize}`]: vSize,
                  'is--transfer': btnTransfer,
                  'ani--leave': !loading && isAniVisible,
                  'ani--enter': !loading && visiblePanel
                }
              ],
              attrs: {
                placement: reactData.panelPlacement
              },
              style: reactData.panelStyle
            },
            initialized && (visiblePanel || isAniVisible)
              ? [
                  h(
                    'div',
                    {
                      class: 'vxe-select--panel-wrapper',
                      style: popupWrapperStyle
                    },
                    [
                      filterable
                        ? h(
                          'div',
                          {
                            class: 'vxe-select--panel-search'
                          },
                          [
                            h(VxeInputComponent, {
                              ref: 'refInpSearch',
                              class: 'vxe-select-search--input',
                              props: {
                                value: reactData.searchValue,
                                type: 'text',
                                clearable: true,
                                disabled: false,
                                readonly: false,
                                placeholder: getI18n('vxe.select.search'),
                                prefixIcon: getIcon().INPUT_SEARCH
                              },
                              on: {
                                'model-value': $xeSelect.modelSearchEvent,
                                focus: $xeSelect.focusSearchEvent,
                                change: $xeSelect.triggerSearchEvent,
                                search: $xeSelect.triggerSearchEvent
                              }
                            })
                          ]
                        )
                        : renderEmptyElement($xeSelect),
                      (showCheckedButton && multiple) || showClearButton || headerSlot
                        ? h(
                          'div',
                          {
                            class: 'vxe-select--panel-header'
                          },
                          headerSlot
                            ? $xeSelect.callSlot(headerSlot, {}, h)
                            : [
                                h(
                                  'div',
                                  {
                                    class: 'vxe-tree-select--header-button'
                                  },
                                  [
                                    h(
                                      'div',
                                      {
                                        class: 'vxe-tree-select--header-btns'
                                      },
                                      [
                                        showCheckedButton && multiple
                                          ? h(VxeButtonComponent, {
                                            props: {
                                              content: getI18n('vxe.select.allChecked'),
                                              mode: 'text'
                                            },
                                            on: {
                                              click: $xeSelect.allCheckedPanelEvent
                                            }
                                          })
                                          : renderEmptyElement($xeSelect),
                                        showClearButton
                                          ? h(VxeButtonComponent, {
                                            props: {
                                              content: getI18n('vxe.select.clear'),
                                              mode: 'text'
                                            },
                                            on: {
                                              click: $xeSelect.clearCheckedPanelEvent
                                            }
                                          })
                                          : renderEmptyElement($xeSelect)
                                      ]
                                    )
                                  ]
                                )
                              ]
                        )
                        : renderEmptyElement($xeSelect),
                      h(
                        'div',
                        {
                          class: [
                            'vxe-select--panel-body',
                            isVScrollbar ? `ov-x--${scrollXVisible === false ? 'hidden' : 'visible'}` : '',
                            isVScrollbar ? `ov-y--${scrollYVisible === false ? 'hidden' : 'visible'}` : '',
                            isVScrollbar ? `sx-pos--${scrollbarXToTop ? 'top' : 'bottom'}` : '',
                            isVScrollbar ? `sy-pos--${scrollbarYToLeft ? 'left' : 'right'}` : '',
                            {
                              'is--virtual-scrollbar': isVScrollbar,
                              'ov-padding': isVScrollbar && scrollbarOpts.padding,
                              'ov-x--auto-hide': isVScrollbar && scrollXAutoHide,
                              'ov-y--auto-hide': isVScrollbar && scrollYAutoHide,
                              'overflow-y': yThumbHeight,
                              'overflow-x': xThumbWidth
                            }
                          ]
                        },
                        [
                          h(
                            'div',
                            {
                              ref: 'refVirtualWrapper',
                              class: 'vxe-select-option--wrapper',
                              on: {
                                scroll: $xeSelect.scrollEvent
                              }
                            },
                            [
                              h('div', {
                                ref: 'refVirtualSpaceElem',
                                class: 'vxe-select--y-space',
                                style: {
                                  height: bodyHeight ? `${bodyHeight}px` : ''
                                }
                              }),
                              h(
                                'div',
                                {
                                  ref: 'refVirtualBody',
                                  class: 'vxe-select--body',
                                  style: {
                                    transform: `translateY(${topSpaceHeight}px)`
                                  }
                                },
                                $xeSelect.renderOpts(h)
                              )
                            ]
                          ),
                          /**
                           * 滚动条
                           */
                          isVScrollbar
                            ? h(
                              'div',
                              {
                                class: scrollbarWrapperClss
                              },
                              [
                                scrollXVisible === false
                                  ? renderEmptyElement($xeSelect)
                                  : h(
                                    'div',
                                    {
                                      ref: 'refTrackXElem',
                                      class: 'vxe-scrollbar--track-x',
                                      on: {
                                        click: $xeSelect.clickTrackXEvent
                                      }
                                    },
                                    [
                                      h('div', {
                                        ref: 'refThumbXElem',
                                        class: 'vxe-scrollbar--thumb-x',
                                        on: {
                                          pointerdown: $xeSelect.pointerdownThumbXEvent,
                                          pointermove: $xeSelect.pointermoveThumbXEvent,
                                          pointerup: $xeSelect.cleatPointerThumbEvent,
                                          pointercancel: $xeSelect.cleatPointerThumbEvent,
                                          lostpointercapture: $xeSelect.cleatPointerThumbEvent
                                        }
                                      })
                                    ]
                                  ),
                                scrollYVisible === false
                                  ? renderEmptyElement($xeSelect)
                                  : h(
                                    'div',
                                    {
                                      ref: 'refTrackYElem',
                                      class: 'vxe-scrollbar--track-y',
                                      on: {
                                        click: $xeSelect.clickTrackYEvent
                                      }
                                    },
                                    [
                                      h('div', {
                                        ref: 'refThumbYElem',
                                        class: 'vxe-scrollbar--thumb-y',
                                        on: {
                                          pointerdown: $xeSelect.pointerdownThumbYEvent,
                                          pointermove: $xeSelect.pointermoveThumbYEvent,
                                          pointerup: $xeSelect.cleatPointerThumbEvent,
                                          pointercancel: $xeSelect.cleatPointerThumbEvent,
                                          lostpointercapture: $xeSelect.cleatPointerThumbEvent
                                        }
                                      })
                                    ]
                                  )
                              ]
                            )
                            : renderEmptyElement($xeSelect)
                        ]
                      ),
                      footerSlot || showTotalButton || (showCloseButton && multiple)
                        ? h(
                          'div',
                          {
                            class: 'vxe-select--panel-footer'
                          },
                          footerSlot
                            ? $xeSelect.callSlot(footerSlot, {}, h)
                            : [
                                h(
                                  'div',
                                  {
                                    class: 'vxe-select--footer-button'
                                  },
                                  [
                                    showTotalButton
                                      ? h(
                                        'div',
                                        {
                                          class: 'vxe-select--total-btns'
                                        },
                                        getI18n('vxe.select.total', [selectVals.length, optList.length])
                                      )
                                      : renderEmptyElement($xeSelect),
                                    showCloseButton && multiple
                                      ? h(
                                        'div',
                                        {
                                          class: 'vxe-select--oper-btns'
                                        },
                                        [
                                          h(VxeButtonComponent, {
                                            props: {
                                              content: getI18n('vxe.select.close'),
                                              mode: 'text'
                                            },
                                            on: {
                                              click: $xeSelect.closePanelEvent
                                            }
                                          })
                                        ]
                                      )
                                      : renderEmptyElement($xeSelect)
                                  ]
                                )
                              ]
                        )
                        : renderEmptyElement($xeSelect)
                    ]
                  )
                ]
              : []
          )
        ]
      )
    }
  },
  watch: {
    'reactData.staticOptions'(val: VxeSelectDefines.OptionInfo[]) {
      const $xeSelect = this

      $xeSelect.loadData(val)
    },
    options(val) {
      const $xeSelect = this

      $xeSelect.loadData(val)
    },
    optionGroups(val) {
      const $xeSelect = this

      $xeSelect.loadData(val)
    },
    computeIsVScrollbar() {
      const $xeSelect = this

      $xeSelect.$nextTick(() => {
        $xeSelect.bindScrollbarResize()
        $xeSelect.$nextTick(() => {
          $xeSelect.reLayoutFlag++
        })
      })
    },
    computeScrollYWidth() {
      const $xeSelect = this

      $xeSelect.reLayoutFlag++
    },
    computeScrollXHeight() {
      const $xeSelect = this

      $xeSelect.reLayoutFlag++
    },
    computeScrollXVisible() {
      const $xeSelect = this

      $xeSelect.$nextTick(() => {
        $xeSelect.reLayoutFlag++
      })
    },
    computeScrollYVisible() {
      const $xeSelect = this

      $xeSelect.$nextTick(() => {
        $xeSelect.reLayoutFlag++
      })
    },
    reLayoutFlag() {
      const $xeSelect = this

      $xeSelect.recalculate().then(() => {
        $xeSelect.recalculate()
      })
    },
    reScrollFlag() {
      const $xeSelect = this

      $xeSelect.updateScrollbar().then(() => {
        $xeSelect.updateScrollbar()
      })
    }
  },
  created() {
    const $xeSelect = this

    $xeSelect.internalData = createInternalData()
  },
  mounted() {
    const $xeSelect = this
    const props = $xeSelect

    $xeSelect.$nextTick(() => {
      const { options, optionGroups } = props
      if (optionGroups) {
        $xeSelect.loadData(optionGroups)
      } else if (options) {
        $xeSelect.loadData(options)
      }
    })
    $xeSelect.reLayoutFlag++
    globalEvents.on($xeSelect, 'mousedown', $xeSelect.handleGlobalMousedownEvent)
    globalEvents.on($xeSelect, 'keydown', $xeSelect.handleGlobalKeydownEvent)
    globalEvents.on($xeSelect, 'blur', $xeSelect.handleGlobalBlurEvent)
    globalEvents.on($xeSelect, 'resize', $xeSelect.handleGlobalResizeEvent)
    globalEvents.on($xeSelect, 'scroll', $xeSelect.handleGlobalScrollEvent)
  },
  beforeDestroy() {
    const $xeSelect = this
    const internalData = $xeSelect.internalData

    const { scrollObserver } = internalData
    const panelElem = $xeSelect.$refs.refOptionPanel as HTMLElement | undefined
    if (panelElem && panelElem.parentNode) {
      panelElem.parentNode.removeChild(panelElem)
    }
    if (scrollObserver) {
      scrollObserver.disconnect()
    }
    globalEvents.off($xeSelect, 'mousedown')
    globalEvents.off($xeSelect, 'keydown')
    globalEvents.off($xeSelect, 'blur')
    globalEvents.off($xeSelect, 'resize')
    globalEvents.off($xeSelect, 'scroll')
  },
  destroyed() {
    const $xeSelect = this
    const reactData = $xeSelect.reactData
    const internalData = $xeSelect.internalData

    XEUtils.assign(reactData, createReactData())
    XEUtils.assign(internalData, createInternalData())
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
