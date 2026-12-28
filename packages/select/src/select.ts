import { h, Teleport, PropType, ref, inject, computed, provide, onUnmounted, reactive, nextTick, watch, onMounted, onBeforeUnmount } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getEventTargetNode, toCssUnit } from '../../ui/src/dom'
import { getLastZIndex, nextZIndex, getFuncText, eqEmptyValue } from '../../ui/src/utils'
import { getSlotVNs } from '../../ui/src/vn'
import { createComponentLog } from '../../ui/src/log'
import VxeInputComponent from '../../input'
import VxeButtonComponent from '../../button'

import type {
  VxeSelectPropTypes,
  VxeSelectConstructor,
  SelectInternalData,
  SelectReactData,
  VxeButtonEvents,
  ValueOf,
  VxeSelectEmits,
  VxeComponentSlotType,
  VxeInputConstructor,
  SelectMethods,
  SelectPrivateRef,
  VxeSelectMethods,
  VxeOptionProps,
  VxeDrawerConstructor,
  VxeDrawerMethods,
  VxeFormDefines,
  VxeFormConstructor,
  VxeFormPrivateMethods,
  VxeModalConstructor,
  VxeModalMethods,
  VxeInputEvents,
  VxeComponentStyleType,
  VxeCardConstructor,
  VxeCardPrivateMethods
} from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods } from '../../../types/components/table'

const { getConfig, getIcon, getI18n, baseUtils, domUtils, popperUtils, useFns, globalEvents, GLOBAL_EVENT_KEYS, globalResize, createEvent, renderEmptyElement } = VxeUI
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
  props: {
    modelValue: [String, Number, Boolean, Array] as PropType<VxeSelectPropTypes.ModelValue>,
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
  emits: ['update:modelValue', 'change', 'default-change', 'all-change', 'clear', 'blur', 'focus', 'click', 'scroll', 'visible-change'] as VxeSelectEmits,
  setup(props, context) {
    const { slots, emit } = context

    const $xeModal = inject<(VxeModalConstructor & VxeModalMethods) | null>('$xeModal', null)
    const $xeDrawer = inject<(VxeDrawerConstructor & VxeDrawerMethods) | null>('$xeDrawer', null)
    const $xeTable = inject<(VxeTableConstructor & VxeTablePrivateMethods) | null>('$xeTable', null)
    const $xeCard = inject<(VxeCardConstructor & VxeCardPrivateMethods) | null>('$xeCard', null)
    const $xeForm = inject<(VxeFormConstructor & VxeFormPrivateMethods) | null>('$xeForm', null)
    const formItemInfo = inject<VxeFormDefines.ProvideItemInfo | null>('xeFormItemInfo', null)

    const xID = XEUtils.uniqueId()

    const refElem = ref<HTMLDivElement>()
    const refInput = ref<VxeInputConstructor>()
    const refInpSearch = ref<VxeInputConstructor>()
    const refVirtualWrapper = ref<HTMLDivElement>()
    const refOptionPanel = ref<HTMLDivElement>()
    const refVirtualSpaceElem = ref<HTMLDivElement>()
    const refVirtualBody = ref<HTMLDivElement>()

    const { computeSize } = useFns.useSize(props)
    const { computePermissionInfo } = useFns.usePermission(props)
    const { computeIsVScrollbar } = useFns.useVScrollbar(props)

    const reactData = reactive(createReactData())

    const internalData = createInternalData()

    const refMaps: SelectPrivateRef = {
      refElem
    }

    const $xeSelect = {
      xID,
      props,
      context,
      reactData,
      internalData,
      getRefMaps: () => refMaps
    } as unknown as VxeSelectConstructor & VxeSelectMethods

    const { refTrackXElem, refTrackYElem, refThumbXElem, refThumbYElem, updateThumbSize, updateThumbOffset, clickTrackXEvent, clickTrackYEvent, pointerdownThumbXEvent, pointermoveThumbXEvent, cleatPointerThumbEvent, pointerdownThumbYEvent, pointermoveThumbYEvent } = useFns.useInitVScrollbar($xeSelect)

    const computeFormReadonly = computed(() => {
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

    const computeBtnTransfer = computed(() => {
      const { transfer } = props
      const popupOpts = computePopupOpts.value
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
    })

    const computeInpPlaceholder = computed(() => {
      const { placeholder } = props
      if (placeholder) {
        return getFuncText(placeholder)
      }
      const globalPlaceholder = getConfig().select.placeholder
      if (globalPlaceholder) {
        return getFuncText(globalPlaceholder)
      }
      return getI18n('vxe.base.pleaseSelect')
    })

    const computeDefaultOpts = computed(() => {
      return Object.assign({}, props.defaultConfig)
    })
    const computePropsOpts = computed(() => {
      return Object.assign({}, getConfig().select.optionProps, props.optionProps)
    })

    const computeGroupPropsOpts = computed(() => {
      return Object.assign({}, getConfig().select.optionGroupProps, props.optionGroupProps)
    })

    const computeLabelField = computed(() => {
      const propsOpts = computePropsOpts.value
      return propsOpts.label || 'label'
    })

    const computeValueField = computed(() => {
      const propsOpts = computePropsOpts.value
      return propsOpts.value || 'value'
    })

    const computeGroupLabelField = computed(() => {
      const groupPropsOpts = computeGroupPropsOpts.value
      return groupPropsOpts.label || 'label'
    })

    const computeGroupOptionsField = computed(() => {
      const groupPropsOpts = computeGroupPropsOpts.value
      return groupPropsOpts.options || 'options'
    })

    const computeIsMaximize = computed(() => {
      const selectVals = computeSelectVals.value
      return checkMaxLimit(selectVals)
    })

    const computePopupOpts = computed(() => {
      return Object.assign({}, getConfig().select.popupConfig, props.popupConfig)
    })

    const computeVirtualYOpts = computed(() => {
      return Object.assign({} as { gt: number }, getConfig().select.virtualYConfig || getConfig().select.scrollY, props.virtualYConfig || props.scrollY)
    })

    const computeRemoteOpts = computed(() => {
      return Object.assign({}, getConfig().select.remoteConfig, props.remoteConfig)
    })

    const computeBadgeOpts = computed(() => {
      return Object.assign({}, getConfig().select.badgeConfig, props.badgeConfig)
    })
    const computeBadgeCountNum = computed(() => {
      const { showBadge } = props
      if (!showBadge) {
        return 0
      }
      const badgeOpts = computeBadgeOpts.value
      const { count } = badgeOpts
      return count ? XEUtils.toNumber(count) : 0
    })
    const computeBadgeLabel = computed(() => {
      const { showBadge } = props
      if (!showBadge) {
        return ''
      }
      const badgeOpts = computeBadgeOpts.value
      const { dot, text, max } = badgeOpts
      if (dot) {
        return ''
      }
      if (text) {
        return `${text}`
      }
      const countNum = computeBadgeCountNum.value
      if (countNum) {
        const maxNum = max ? XEUtils.toNumber(max) : 99
        return countNum > maxNum ? `${maxNum}+` : `${countNum}`
      }
      return ''
    })

    const computeFilterOpts = computed(() => {
      return Object.assign({}, getConfig().select.filterConfig, props.filterConfig)
    })

    const computeOptionOpts = computed(() => {
      return Object.assign({}, getConfig().select.optionConfig, props.optionConfig)
    })

    const computeRadioOpts = computed(() => {
      return Object.assign({}, getConfig().select.radioConfig, props.radioConfig)
    })

    const computeCheckboxOpts = computed(() => {
      return Object.assign({}, getConfig().select.checkboxConfig, props.checkboxConfig)
    })

    const computeMultiMaxCharNum = computed(() => {
      return XEUtils.toNumber(props.multiCharOverflow)
    })

    const computeCurrStyle = computed(() => {
      const { width } = props
      const stys: VxeComponentStyleType = {}
      if (width) {
        stys.width = toCssUnit(width)
      }
      return stys
    })

    const computePopupWrapperStyle = computed(() => {
      const popupOpts = computePopupOpts.value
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
    })

    const computeSelectVals = computed(() => {
      const { modelValue, multiple } = props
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
    })

    const computeFullLabel = computed(() => {
      const { remote } = props
      const { reactFlag } = reactData
      const selectVals = computeSelectVals.value
      if (remote && reactFlag) {
        return selectVals.map((val) => getRemoteSelectLabel(val)).join(', ')
      }
      return selectVals.map((val) => getSelectLabel(val)).join(', ')
    })

    const computeSelectLabel = computed(() => {
      const { remote, multiple } = props
      const { reactFlag } = reactData
      const multiMaxCharNum = computeMultiMaxCharNum.value
      const selectVals = computeSelectVals.value
      if (remote && reactFlag) {
        return selectVals.map((val) => getRemoteSelectLabel(val)).join(', ')
      }
      const labels = selectVals.map((val) => getSelectLabel(val))
      if (multiple && multiMaxCharNum > 0 && labels.length > multiMaxCharNum) {
        return `${labels.slice(0, multiMaxCharNum)}...`
      }
      return labels.join(', ')
    })

    const computeScrollbarOpts = computed(() => {
      return Object.assign({}, getConfig().tree.scrollbarConfig, props.scrollbarConfig)
    })

    const computeScrollbarXOpts = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      return Object.assign({}, getConfig().scrollbar.xConfig, scrollbarOpts.xConfig, {
        visible: false
      })
    })

    const computeScrollbarYOpts = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      return Object.assign({}, getConfig().scrollbar.yConfig, scrollbarOpts.yConfig)
    })

    const computeScrollXHeight = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollbarXOpts = computeScrollbarXOpts.value
      return getDefVal(getDefVal(scrollbarXOpts.height, scrollbarOpts.height), getConfig().scrollbar.height)
    })

    const computeScrollYWidth = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollbarYOpts = computeScrollbarYOpts.value
      return getDefVal(getDefVal(scrollbarYOpts.width, scrollbarOpts.width), getConfig().scrollbar.width)
    })

    const computeScrollXVisible = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollbarXOpts = computeScrollbarXOpts.value
      return getDefVal(scrollbarXOpts.visible, scrollbarOpts.visible)
    })

    const computeScrollYVisible = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollbarYOpts = computeScrollbarYOpts.value
      return getDefVal(scrollbarYOpts.visible, scrollbarOpts.visible)
    })

    const computeScrollXAutoHide = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollbarXOpts = computeScrollbarXOpts.value
      return getDefVal(getDefVal(scrollbarXOpts.autoHide, scrollbarOpts.autoHide), getConfig().scrollbar.autoHide)
    })

    const computeScrollYAutoHide = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollbarYOpts = computeScrollbarYOpts.value
      return getDefVal(getDefVal(scrollbarYOpts.autoHide, scrollbarOpts.autoHide), getConfig().scrollbar.autoHide)
    })

    const computeScrollbarWrapperClss = computed(() => {
      const { yThumbHeight, xThumbWidth } = reactData
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollbarXToTop = computeScrollbarXToTop.value
      const scrollbarYToLeft = computeScrollbarYToLeft.value
      const scrollXVisible = computeScrollXVisible.value
      const scrollYVisible = computeScrollYVisible.value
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
    })

    const computeScrollbarXToTop = computed(() => {
      const scrollbarXOpts = computeScrollbarXOpts.value
      return scrollbarXOpts.position === 'top'
    })

    const computeScrollbarYToLeft = computed(() => {
      const scrollbarYOpts = computeScrollbarYOpts.value
      return scrollbarYOpts.position === 'left'
    })

    const callSlot = <T>(slotFunc: ((params: T) => VxeComponentSlotType | VxeComponentSlotType[]) | string | null, params: T) => {
      if (slotFunc) {
        if (XEUtils.isString(slotFunc)) {
          slotFunc = slots[slotFunc] || null
        }
        if (XEUtils.isFunction(slotFunc)) {
          return getSlotVNs(slotFunc(params))
        }
      }
      return []
    }

    const dispatchEvent = (type: ValueOf<VxeSelectEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $select: $xeSelect }, params))
    }

    const emitModel = (value: any) => {
      emit('update:modelValue', value)
    }

    const emitDefaultValue = (value: any) => {
      emitModel(value)
      dispatchEvent('default-change', { value }, null)
    }

    const getOptKey = () => {
      const optionOpts = computeOptionOpts.value
      return optionOpts.keyField || props.optionId || '_X_OPTION_KEY'
    }

    const getOptId = (option: any) => {
      const optid = option[getOptKey()]
      return optid ? encodeURIComponent(optid) : ''
    }

    const checkMaxLimit = (selectVals: VxeSelectPropTypes.ModelValue[]) => {
      const { multiple, max } = props
      if (multiple && max) {
        return selectVals.length >= XEUtils.toNumber(max)
      }
      return false
    }

    const getRemoteSelectLabel = (value: any) => {
      const { lazyOptions } = props
      const { remoteValMaps, optFullValMaps } = internalData
      const valueField = computeValueField.value
      const labelField = computeLabelField.value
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
    }

    const getSelectLabel = (value: any) => {
      const { lazyOptions } = props
      const { optFullValMaps } = internalData
      const valueField = computeValueField.value
      const labelField = computeLabelField.value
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
    }

    const cacheItemMap = (datas: any[]) => {
      const { optGroupKeyMaps, optFullValMaps } = internalData
      const groupOptionsField = computeGroupOptionsField.value
      const valueField = computeValueField.value
      const key = getOptKey()
      const list: any[] = []
      optGroupKeyMaps.clear()
      optFullValMaps.clear()
      const handleOptItem = (item: any) => {
        list.push(item)
        let optid = getOptId(item)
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
      handleOption()
    }

    /**
     * 处理选项，当选项被动态显示/隐藏时可能会用到
     */
    const handleOption = () => {
      const { remote, modelValue, filterable } = props
      const { searchValue } = reactData
      const { fullData, optFullValMaps } = internalData
      const labelField = computeLabelField.value
      const valueField = computeValueField.value
      const filterOpts = computeFilterOpts.value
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
      return nextTick()
    }

    const setCurrentOption = (option: any) => {
      if (option) {
        reactData.currentOption = option
      }
    }

    const updateZIndex = () => {
      const popupOpts = computePopupOpts.value
      const customZIndex = popupOpts.zIndex || props.zIndex
      if (customZIndex) {
        reactData.panelIndex = XEUtils.toNumber(customZIndex)
      } else if (reactData.panelIndex < getLastZIndex()) {
        reactData.panelIndex = nextZIndex()
      }
    }

    const handlePlacement = () => {
      const { placement } = props
      const { panelIndex } = reactData
      const targetElem = refElem.value
      const panelElem = refOptionPanel.value
      const btnTransfer = computeBtnTransfer.value
      const popupOpts = computePopupOpts.value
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
      return nextTick().then(handleStyle)
    }

    const handleScrollSelect = () => {
      nextTick(() => {
        const { isAniVisible, visiblePanel } = reactData
        const { optFullValMaps } = internalData
        const selectVals = computeSelectVals.value
        if (selectVals.length && isAniVisible && visiblePanel) {
          const cacheItem = reactData.reactFlag ? optFullValMaps.get(selectVals[0]) : null
          if (cacheItem) {
            reactData.currentOption = cacheItem.item
            handleScrollToOption(cacheItem.item)
          }
        }
      })
    }

    const showOptionPanel = () => {
      const { loading, filterable, remote } = props
      const { fullData, hpTimeout } = internalData
      const isDisabled = computeIsDisabled.value
      const remoteOpts = computeRemoteOpts.value
      const selectVals = computeSelectVals.value
      if (!loading && !isDisabled) {
        if (hpTimeout) {
          clearTimeout(hpTimeout)
          internalData.hpTimeout = undefined
        }
        if (!reactData.initialized) {
          reactData.initialized = true
          nextTick(() => {
            bindScrollbarResize()
          })
        }
        reactData.isActivated = true
        reactData.isAniVisible = true
        if (filterable) {
          if (remote && remoteOpts.enabled && ((remoteOpts.autoLoad && !fullData.length) || (fullData.length && remoteOpts.clearOnClose))) {
            handleSearchEvent()
          } else {
            handleOption()
            updateYData()
          }
        }
        setTimeout(() => {
          reactData.visiblePanel = true
          handleFocusSearch()
          recalculate().then(() => {
            if (selectVals && selectVals.length) {
              handleScrollSelect()
            } else {
              refreshScroll()
            }
          })
          handlePlacement()
        }, 10)
        setTimeout(() => {
          recalculate().then(() => refreshScroll())
        }, 100)
        updateZIndex()
        handlePlacement()
        dispatchEvent('visible-change', { visible: true }, null)
      }
    }

    const hideOptionPanel = (evnt?: Event) => {
      const { filterable, remote } = props
      const filterOpts = computeFilterOpts.value
      const remoteOpts = computeRemoteOpts.value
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
      dispatchEvent('visible-change', { visible: false }, evnt || null)
    }

    const changeEvent = (evnt: Event, selectValue: any, option: any) => {
      emitModel(selectValue)
      if (selectValue !== props.modelValue) {
        dispatchEvent('change', { value: selectValue, option }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, selectValue)
        }
      }
    }

    const clearValueEvent = (evnt: Event, selectValue: any) => {
      const { remoteValMaps } = internalData
      remoteValMaps.clear()
      changeEvent(evnt, selectValue, null)
      dispatchEvent('clear', { value: selectValue }, evnt)
    }

    const clearEvent: VxeInputEvents.Clear = (params) => {
      const { emptyValue } = props
      const { $event } = params
      clearValueEvent($event, emptyValue)
      hideOptionPanel($event)
    }

    const allCheckedPanelEvent: VxeButtonEvents.Click = (params) => {
      const { $event } = params
      const { multiple, max, checkedClosable } = props
      const { optList } = reactData
      const valueField = computeValueField.value
      if (multiple) {
        const selectVals = computeSelectVals.value
        const currVlas = selectVals.slice(0)
        for (let i = 0; i < optList.length; i++) {
          const option = optList[i]
          const selectValue = option[valueField]
          // 检测是否超过最大可选数量
          if (checkMaxLimit(currVlas)) {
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
        changeEvent($event, currVlas, optList[0])
        if (checkedClosable) {
          hideOptionPanel($event)
        }
        dispatchEvent('all-change', { value: currVlas }, $event)
      }
    }

    const clearCheckedPanelEvent: VxeButtonEvents.Click = (params) => {
      const { emptyValue, clearClosable } = props
      const { $event } = params
      clearValueEvent($event, emptyValue)
      if (clearClosable) {
        hideOptionPanel($event)
      }
    }

    const closePanelEvent: VxeButtonEvents.Click = (params) => {
      const { $event } = params
      hideOptionPanel($event)
    }

    const changeOptionEvent = (evnt: Event, option: any) => {
      const { multiple } = props
      const { remoteValMaps } = internalData
      const valueField = computeValueField.value
      const selectValue = option[valueField]
      const remoteItem = remoteValMaps.get(selectValue)
      if (!reactData.visiblePanel) {
        return
      }
      if (remoteItem) {
        remoteItem.item = option
      } else {
        remoteValMaps.set(selectValue, {
          key: getOptId(option),
          item: option,
          _index: -1
        })
      }
      if (multiple) {
        let multipleValue: any[] = []
        const selectVals = computeSelectVals.value
        const index = XEUtils.findIndexOf(selectVals, (val) => val === selectValue)
        if (index === -1) {
          multipleValue = selectVals.concat([selectValue])
        } else {
          multipleValue = selectVals.filter((val) => val !== selectValue)
        }
        changeEvent(evnt, multipleValue, option)
      } else {
        changeEvent(evnt, selectValue, option)
        hideOptionPanel(evnt)
      }
      reactData.reactFlag++
    }

    const handleGlobalMousedownEvent = (evnt: MouseEvent) => {
      const { visiblePanel } = reactData
      const isDisabled = computeIsDisabled.value
      const popupOpts = computePopupOpts.value
      const { trigger } = popupOpts
      if (!isDisabled) {
        const el = refElem.value
        const panelElem = refOptionPanel.value
        reactData.isActivated = getEventTargetNode(evnt, el).flag || getEventTargetNode(evnt, panelElem).flag
        if (visiblePanel && !reactData.isActivated) {
          if (trigger !== 'manual') {
            hideOptionPanel(evnt)
          }
        }
      }
    }

    const validOffsetOption = (option: any) => {
      const isDisabled = option.disabled
      const optid = getOptId(option)
      if (!isDisabled && !hasOptGroupById(optid)) {
        return true
      }
      return false
    }

    const findOffsetOption = (option: any, isDwArrow: boolean) => {
      const { allowCreate } = props
      const { optList } = reactData
      const { optFullValMaps, optAddMaps, afterVisibleList } = internalData
      const valueField = computeValueField.value
      let fullList = afterVisibleList
      let offsetAddIndex = 0
      if (allowCreate && optList.length) {
        const firstItem = optList[0]
        const optid = getOptId(firstItem)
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
            if (validOffsetOption(item)) {
              return item
            }
          }
        } else {
          for (let len = fullList.length - 1; len >= 0; len--) {
            const item = fullList[len]
            if (validOffsetOption(item)) {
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
            if (validOffsetOption(item)) {
              return item
            }
          }
        } else {
          if (avIndex > 0) {
            for (let len = avIndex - 1; len >= 0; len--) {
              const item = fullList[len]
              if (validOffsetOption(item)) {
                return item
              }
            }
          }
        }
      }
      return null
    }

    const handleGlobalKeydownEvent = (evnt: KeyboardEvent) => {
      const { emptyValue, clearable } = props
      const { visiblePanel, currentOption } = reactData
      const isDisabled = computeIsDisabled.value
      const popupOpts = computePopupOpts.value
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
              hideOptionPanel(evnt)
            }
          } else if (isEnter) {
            if (currentOption) {
              evnt.preventDefault()
              evnt.stopPropagation()
              changeOptionEvent(evnt, currentOption)
            }
          } else if (isUpArrow || isDwArrow) {
            evnt.preventDefault()
            let offsetOption = findOffsetOption(currentOption, isDwArrow)
            // 如果不匹配，默认最接近一个
            if (!offsetOption) {
              offsetOption = findOffsetOption(null, isDwArrow)
            }
            if (offsetOption) {
              setCurrentOption(offsetOption)
              handleScrollToOption(offsetOption, isDwArrow)
            }
          }
        } else if ((isUpArrow || isDwArrow || isEnter) && reactData.isActivated) {
          evnt.preventDefault()
          showOptionPanel()
        }
        if (reactData.isActivated) {
          if (isDel && clearable) {
            clearValueEvent(evnt, emptyValue)
          }
        }
      }
    }

    const handleGlobalBlurEvent = (evnt: Event) => {
      const { visiblePanel, isActivated } = reactData
      const popupOpts = computePopupOpts.value
      const { trigger } = popupOpts
      if (visiblePanel) {
        if (trigger !== 'manual') {
          hideOptionPanel(evnt)
        }
      }
      if (isActivated) {
        reactData.isActivated = false
      }
      if (visiblePanel || isActivated) {
        const $input = refInput.value
        if ($input) {
          $input.blur()
        }
      }
    }

    const handleGlobalResizeEvent = () => {
      const { visiblePanel } = reactData
      if (visiblePanel) {
        handlePlacement()
      }
    }

    const handleGlobalScrollEvent = () => {
      const { visiblePanel } = reactData
      if (visiblePanel) {
        handlePlacement()
      }
    }

    const handleFocusSearch = () => {
      if (props.filterable) {
        nextTick(() => {
          const inpSearch = refInpSearch.value
          if (inpSearch) {
            inpSearch.focus()
          }
        })
      }
    }

    const focusEvent = (evnt: FocusEvent) => {
      const isDisabled = computeIsDisabled.value
      const popupOpts = computePopupOpts.value
      const { trigger } = popupOpts
      if (!isDisabled) {
        if (!reactData.visiblePanel) {
          if (!trigger || trigger === 'default') {
            reactData.triggerFocusPanel = true
            showOptionPanel()
            setTimeout(() => {
              reactData.triggerFocusPanel = false
            }, 500)
          }
        }
      }
      dispatchEvent('focus', {}, evnt)
    }

    const clickEvent = (evnt: MouseEvent) => {
      const popupOpts = computePopupOpts.value
      const { trigger } = popupOpts
      if (!trigger || trigger === 'default') {
        togglePanelEvent(evnt)
      }
      dispatchEvent('click', { triggerButton: false, visible: reactData.visiblePanel }, evnt)
    }

    const blurEvent = (evnt: FocusEvent) => {
      reactData.isActivated = false
      dispatchEvent('blur', {}, evnt)
    }

    const suffixClickEvent = (evnt: MouseEvent) => {
      const popupOpts = computePopupOpts.value
      const { trigger } = popupOpts
      if (!trigger || trigger === 'default' || trigger === 'icon') {
        togglePanelEvent(evnt)
      }
      dispatchEvent('click', { triggerButton: true, visible: reactData.visiblePanel }, evnt)
    }

    const modelSearchEvent = (value: string) => {
      reactData.searchValue = value
    }

    const focusSearchEvent = () => {
      reactData.isActivated = true
    }

    const handleSearchEvent = () => {
      const { modelValue, remote } = props
      const { searchValue } = reactData
      const remoteOpts = computeRemoteOpts.value
      const qyMethod = remoteOpts.queryMethod || props.remoteMethod
      if (remote && qyMethod && remoteOpts.enabled) {
        reactData.searchLoading = true
        Promise.resolve(qyMethod({ $select: $xeSelect, searchValue, value: modelValue }))
          .then(() => nextTick())
          .catch(() => nextTick())
          .finally(() => {
            reactData.searchLoading = false
            handleOption()
            updateYData()
            reScrollFlag.value++
          })
      } else {
        handleOption()
        updateYData()
        reScrollFlag.value++
      }
    }

    const triggerSearchEvent = XEUtils.debounce(handleSearchEvent, 350, { trailing: true })

    const togglePanelEvent = (params: any) => {
      const { $event } = params
      $event.preventDefault()
      if (reactData.triggerFocusPanel) {
        reactData.triggerFocusPanel = false
      } else {
        if (reactData.visiblePanel) {
          hideOptionPanel($event)
        } else {
          showOptionPanel()
        }
      }
    }

    const checkOptionDisabled = (isSelected: any, option: VxeOptionProps) => {
      if (option.disabled) {
        return true
      }
      const isMaximize = computeIsMaximize.value
      if (isMaximize && !isSelected) {
        return true
      }
      return false
    }

    const updateYSpace = () => {
      const { scrollYLoad } = reactData
      const { scrollYStore, afterVisibleList } = internalData
      reactData.bodyHeight = scrollYLoad ? afterVisibleList.length * scrollYStore.rowHeight : 0
      reactData.topSpaceHeight = scrollYLoad ? Math.max(scrollYStore.startIndex * scrollYStore.rowHeight, 0) : 0
    }

    const handleData = () => {
      const { filterable, allowCreate } = props
      const { scrollYLoad, searchValue } = reactData
      const { optAddMaps, scrollYStore, afterVisibleList } = internalData
      const labelField = computeLabelField.value
      const valueField = computeValueField.value
      const restList = scrollYLoad ? afterVisibleList.slice(scrollYStore.startIndex, scrollYStore.endIndex) : afterVisibleList.slice(0)
      if (filterable && allowCreate && searchValue) {
        if (!restList.some((option) => option[labelField] === searchValue)) {
          const addItem = optAddMaps.get(searchValue) || reactive({
            [getOptKey()]: searchValue,
            [labelField]: searchValue,
            [valueField]: searchValue
          })
          optAddMaps.set(searchValue, addItem)
          restList.unshift(addItem)
        }
      }
      reactData.optList = restList
      return nextTick()
    }

    const updateYData = () => {
      handleData()
      updateYSpace()
    }

    const computeScrollLoad = () => {
      return nextTick().then(() => {
        const { scrollYLoad } = reactData
        const { scrollYStore } = internalData
        const virtualBodyElem = refVirtualBody.value
        const virtualYOpts = computeVirtualYOpts.value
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
          const scrollBodyElem = refVirtualWrapper.value
          const visibleYSize = Math.max(8, scrollBodyElem ? Math.ceil(scrollBodyElem.clientHeight / rowHeight) : 0)
          const offsetYSize = Math.max(0, Math.min(2, XEUtils.toNumber(virtualYOpts.oSize)))
          scrollYStore.offsetSize = offsetYSize
          scrollYStore.visibleSize = visibleYSize
          scrollYStore.endIndex = Math.max(scrollYStore.startIndex, visibleYSize + offsetYSize, scrollYStore.endIndex)
          updateYData()
        } else {
          updateYSpace()
        }
      })
    }

    const handleScrollToOption = (option: any, isDwArrow?: boolean) => {
      const { optFullValMaps, scrollYStore } = internalData
      const valueField = computeValueField.value
      const cacheItem = optFullValMaps.get(option[valueField])
      if (cacheItem) {
        const optid = cacheItem.key
        const avIndex = cacheItem._index
        if (avIndex > -1) {
          const optWrapperElem = refVirtualWrapper.value
          const panelElem = refOptionPanel.value
          if (!panelElem) {
            return
          }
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
    }

    /**
     * 如果有滚动条，则滚动到对应的位置
     * @param {Number} scrollLeft 左距离
     * @param {Number} scrollTop 上距离
     */
    const scrollTo = (scrollLeft: number | null, scrollTop?: number | null) => {
      const scrollBodyElem = refVirtualWrapper.value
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
            nextTick(() => {
              resolve()
            })
          }, 50)
        })
      }
      return nextTick()
    }

    /**
     * 刷新滚动条
     */
    const refreshScroll = () => {
      const { lastScrollLeft, lastScrollTop } = internalData
      return clearScroll().then(() => {
        if (lastScrollLeft || lastScrollTop) {
          internalData.lastScrollLeft = 0
          internalData.lastScrollTop = 0
          return scrollTo(lastScrollLeft, lastScrollTop)
        }
      })
    }

    const updateScrollbar = () => {
      const isVScrollbar = computeIsVScrollbar.value
      if (isVScrollbar) {
        return nextTick().then(() => {
          updateThumbSize()
          updateThumbOffset()
        })
      }
      return Promise.resolve()
    }

    /**
     * 重新计算列表
     */
    const recalculate = () => {
      const el = refElem.value
      if (el && el.clientWidth && el.clientHeight) {
        return computeScrollLoad().then(() => {
          return updateScrollbar()
        })
      }
      return Promise.resolve()
    }

    const loadYData = (evnt: Event) => {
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
          updateYData()
        }
      }
    }

    // 滚动、拖动过程中不需要触发
    const isVMScrollProcess = () => {
      const delayHover = 250
      const { lastScrollTime } = internalData
      return !!(lastScrollTime && Date.now() < lastScrollTime + delayHover)
    }

    const scrollEvent = (evnt: Event) => {
      const scrollBodyElem = evnt.target as HTMLDivElement
      const scrollTop = scrollBodyElem.scrollTop
      const scrollLeft = scrollBodyElem.scrollLeft
      const isX = scrollLeft !== internalData.lastScrollLeft
      const isY = scrollTop !== internalData.lastScrollTop
      const isVScrollbar = computeIsVScrollbar.value
      if (isVScrollbar) {
        updateThumbOffset()
      }
      internalData.lastScrollTop = scrollTop
      internalData.lastScrollLeft = scrollLeft
      if (reactData.scrollYLoad) {
        loadYData(evnt)
      }
      internalData.lastScrollTime = Date.now()
      dispatchEvent('scroll', { scrollLeft, scrollTop, isX, isY }, evnt)
    }

    /**
     * 加载数据
     * @param {Array} datas 数据
     */
    const loadData = (datas: any[]) => {
      cacheItemMap(datas || [])
      const { multiple } = props
      const { isLoaded, fullData, scrollYStore } = internalData
      const defaultOpts = computeDefaultOpts.value
      const virtualYOpts = computeVirtualYOpts.value
      const valueField = computeValueField.value
      Object.assign(scrollYStore, {
        startIndex: 0,
        endIndex: 1,
        visibleSize: 0
      })
      internalData.synchData = datas || []
      // 如果gt为0，则总是启用
      reactData.scrollYLoad = !!virtualYOpts.enabled && virtualYOpts.gt > -1 && (virtualYOpts.gt === 0 || virtualYOpts.gt <= fullData.length)
      handleData()
      if (!isLoaded) {
        const { selectMode } = defaultOpts
        if (datas.length > 0 && XEUtils.eqNull(props.modelValue)) {
          if (selectMode === 'all') {
            if (multiple) {
              nextTick(() => {
                emitDefaultValue(datas.map((item) => item[valueField]))
              })
            } else {
              errLog('vxe.error.notConflictProp', ['default-config.selectMode=all', 'multiple=true'])
            }
          } else if (selectMode === 'first' || selectMode === 'last') {
            const selectItem = XEUtils[selectMode](datas)
            if (selectItem) {
              nextTick(() => {
                if (XEUtils.eqNull(props.modelValue)) {
                  emitDefaultValue(selectItem[valueField])
                }
              })
            }
          }
          internalData.isLoaded = true
        }
      }
      return computeScrollLoad().then(() => {
        refreshScroll()
      })
    }

    const clearScroll = () => {
      const scrollBodyElem = refVirtualWrapper.value
      if (scrollBodyElem) {
        scrollBodyElem.scrollTop = 0
        scrollBodyElem.scrollLeft = 0
      }
      internalData.lastScrollTop = 0
      internalData.lastScrollLeft = 0
      return nextTick()
    }

    const hasOptGroupById = (optid: any) => {
      const { optGroupKeyMaps } = internalData
      return !!optGroupKeyMaps.has(optid)
    }

    const selectMethods: SelectMethods = {
      dispatchEvent,
      getScrollViewElem() {
        const viewEl = refVirtualWrapper.value
        return viewEl || null
      },
      loadData,
      reloadData(datas) {
        internalData.isLoaded = false
        clearScroll()
        return loadData(datas)
      },
      isPanelVisible() {
        return reactData.visiblePanel
      },
      togglePanel() {
        if (reactData.visiblePanel) {
          hideOptionPanel()
        } else {
          showOptionPanel()
        }
        return nextTick()
      },
      hidePanel() {
        if (reactData.visiblePanel) {
          hideOptionPanel()
        }
        return nextTick()
      },
      showPanel() {
        if (!reactData.visiblePanel) {
          showOptionPanel()
        }
        return nextTick()
      },
      refreshOption() {
        handleOption()
        updateYData()
        return nextTick()
      },
      focus() {
        const $input = refInput.value
        if ($input) {
          $input.blur()
        }
        reactData.isActivated = true
        return nextTick()
      },
      blur() {
        const $input = refInput.value
        if ($input) {
          $input.blur()
        }
        reactData.isActivated = false
        return nextTick()
      },
      recalculate,
      clearScroll
    }

    const bindScrollbarResize = () => {
      const isVScrollbar = computeIsVScrollbar.value
      const { scrollObserver } = internalData
      if (isVScrollbar) {
        if (!scrollObserver) {
          const el = refElem.value
          const viewSpaceEl = refVirtualSpaceElem.value
          const viewInnerEl = refVirtualBody.value
          const scrollObserver = globalResize.create(() => {
            reScrollFlag.value++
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
    }

    Object.assign($xeSelect, selectMethods)

    const renderRadio = (option: VxeOptionProps, isOptGroup: boolean, isChecked: boolean, isDisabled: boolean) => {
      const radioOpts = computeRadioOpts.value
      const { showIcon, trigger } = radioOpts
      if (isOptGroup || showIcon === false) {
        return renderEmptyElement($xeSelect)
      }
      const ons: {
        onClick?(evnt: MouseEvent): void
      } = {}
      if (!trigger || trigger === 'default') {
        ons.onClick = (evnt) => {
          if (!isDisabled && !isOptGroup) {
            changeOptionEvent(evnt, option)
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
          ...ons
        },
        [
          h('span', {
            class: ['vxe-radio--icon', isChecked ? getIcon().RADIO_CHECKED : isDisabled ? getIcon().RADIO_DISABLED_UNCHECKED : getIcon().RADIO_UNCHECKED]
          })
        ]
      )
    }

    const renderCheckbox = (option: VxeOptionProps, isOptGroup: boolean, isChecked: boolean, isDisabled: boolean) => {
      const checkboxOpts = computeCheckboxOpts.value
      const { showIcon, trigger } = checkboxOpts
      if (isOptGroup || showIcon === false) {
        return renderEmptyElement($xeSelect)
      }
      const ons: {
        onClick?(evnt: MouseEvent): void
      } = {}
      if (!trigger || trigger === 'default') {
        ons.onClick = (evnt) => {
          if (!isDisabled && !isOptGroup) {
            changeOptionEvent(evnt, option)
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
          ...ons
        },
        [
          h('span', {
            class: ['vxe-checkbox--icon', isChecked ? getIcon().CHECKBOX_CHECKED : isDisabled ? getIcon().CHECKBOX_DISABLED_UNCHECKED : getIcon().CHECKBOX_UNCHECKED]
          })
        ]
      )
    }

    const renderOption = (list: VxeOptionProps[]) => {
      const { allowCreate, optionKey, multiple, showRadio, showCheckbox } = props
      const { currentOption } = reactData
      const { optAddMaps } = internalData
      const optionOpts = computeOptionOpts.value
      const labelField = computeLabelField.value
      const valueField = computeValueField.value
      const groupLabelField = computeGroupLabelField.value
      const selectVals = computeSelectVals.value
      const radioOpts = computeRadioOpts.value
      const checkboxOpts = computeCheckboxOpts.value
      const { useKey, height } = optionOpts
      const optionSlot = slots.option
      const isCheckboxMode = showCheckbox && multiple
      const isRadioMode = showRadio && !multiple
      return list.map((option, cIndex) => {
        const { slots, className } = option
        const optid = getOptId(option)
        const optionValue = option[valueField as 'value']
        const isOptGroup = hasOptGroupById(optid)
        const isAdd = !!(allowCreate && optAddMaps.has(optid))
        const isSelected = !isAdd && selectVals.indexOf(optionValue) > -1
        const isVisible = isAdd || !isOptGroup || isOptionVisible(option)
        const isDisabled = !isAdd && checkOptionDisabled(isSelected, option)
        const defaultSlot = slots ? slots.default : null
        const optSlot = defaultSlot || optionSlot
        const optParams = { option, group: isOptGroup ? option : null, $select: $xeSelect }
        let optLabel = ''
        const optVNs: VxeComponentSlotType[] = []
        if (isCheckboxMode) {
          optVNs.push(renderCheckbox(option, isOptGroup, isSelected, isDisabled))
        } else if (isRadioMode) {
          optVNs.push(renderRadio(option, isOptGroup, isSelected, isDisabled))
        }
        let otlbVNs: string | VxeComponentSlotType[] = []
        if (optSlot) {
          otlbVNs = callSlot(optSlot, optParams)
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
          onMousedown(evnt: MouseEvent): void
          onMouseenter(evnt: MouseEvent): void
          onClick?(evnt: MouseEvent): void
        } = {
          onMousedown: (evnt) => {
            const isLeftBtn = evnt.button === 0
            if (isLeftBtn) {
              evnt.stopPropagation()
            }
          },
          onMouseenter: () => {
            if (!isDisabled && !isOptGroup && !isVMScrollProcess()) {
              setCurrentOption(option)
            }
          }
        }

        if (isCheckboxMode ? checkboxOpts.trigger === 'option' : isRadioMode ? radioOpts.trigger === 'option' : true) {
          ons.onClick = (evnt) => {
            if (!isDisabled && !isOptGroup) {
              changeOptionEvent(evnt, option)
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
                  'is--hover': currentOption && getOptId(currentOption) === optid
                }
              ],
              optid: optid,
              title: optLabel || null,
              style: height
                ? {
                    height: toCssUnit(height)
                  }
                : undefined,
              ...ons
            },
            allowCreate
              ? [
                  h(
                    'div',
                    {
                      key: 1,
                      class: 'vxe-select-option--add-label'
                    },
                    optVNs
                  ),
                  isAdd
                    ? h(
                      'div',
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
    }

    const renderOpts = () => {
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
        return renderOption(optList)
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
    }

    const renderVN = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeSelect)
      }
      const { className, multiple, loading, filterable, showTotalButton, showCheckedButton, showClearButton, showCloseButton, showBadge } = props
      const { initialized, isActivated, isAniVisible, optList, visiblePanel, bodyHeight, topSpaceHeight, xThumbWidth, yThumbHeight } = reactData
      const vSize = computeSize.value
      const isVScrollbar = computeIsVScrollbar.value
      const isDisabled = computeIsDisabled.value
      const selectLabel = computeSelectLabel.value
      const fullLabel = computeFullLabel.value
      const btnTransfer = computeBtnTransfer.value
      const formReadonly = computeFormReadonly.value
      const inpPlaceholder = computeInpPlaceholder.value
      const badgeOpts = computeBadgeOpts.value
      const badgeLabel = computeBadgeLabel.value
      const defaultSlot = slots.default
      if (formReadonly) {
        return h(
          'div',
          {
            ref: refElem,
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
              defaultSlot ? defaultSlot({}) : []
            ),
            h(
              'span',
              {
                class: 'vxe-select-label',
                title: fullLabel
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
      const currStyle = computeCurrStyle.value
      const selectVals = computeSelectVals.value
      const popupWrapperStyle = computePopupWrapperStyle.value
      const popupOpts = computePopupOpts.value
      const headerSlot = slots.header
      const footerSlot = slots.footer
      const prefixSlot = slots.prefix
      const { appendTo } = popupOpts
      const ppClassName = popupOpts.className || props.popupClassName
      const scrollbarOpts = computeScrollbarOpts.value
      const scrollXVisible = computeScrollXVisible.value
      const scrollYVisible = computeScrollYVisible.value
      const scrollbarXToTop = computeScrollbarXToTop.value
      const scrollbarYToLeft = computeScrollbarYToLeft.value
      const scrollXAutoHide = computeScrollXAutoHide.value
      const scrollYAutoHide = computeScrollYAutoHide.value
      const scrollbarWrapperClss = computeScrollbarWrapperClss.value
      return h(
        'div',
        {
          ref: refElem,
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
            defaultSlot ? defaultSlot({}) : []
          ),
          h(
            VxeInputComponent,
            {
              ref: refInput,
              clearable: props.clearable,
              placeholder: inpPlaceholder,
              editable: false,
              disabled: isDisabled,
              type: 'text',
              prefixIcon: props.prefixIcon,
              suffixIcon: loading ? getIcon().SELECT_LOADED : visiblePanel ? getIcon().SELECT_OPEN : getIcon().SELECT_CLOSE,
              autoFocus: false,
              title: fullLabel,
              modelValue: selectLabel,
              onClear: clearEvent,
              onClick: clickEvent,
              onFocus: focusEvent,
              onBlur: blurEvent,
              onSuffixClick: suffixClickEvent
            },
            prefixSlot
              ? {
                  prefix: () => prefixSlot({})
                }
              : {}
          ),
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
            Teleport,
            {
              to: popperUtils.getAppendSelector(appendTo),
              disabled: btnTransfer ? !initialized : true
            },
            [
              h(
                'div',
                {
                  ref: refOptionPanel,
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
                  placement: reactData.panelPlacement,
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
                                  ref: refInpSearch,
                                  class: 'vxe-select-search--input',
                                  modelValue: reactData.searchValue,
                                  type: 'text',
                                  clearable: true,
                                  disabled: false,
                                  readonly: false,
                                  placeholder: getI18n('vxe.select.search'),
                                  prefixIcon: getIcon().INPUT_SEARCH,
                                  'onUpdate:modelValue': modelSearchEvent,
                                  onFocus: focusSearchEvent,
                                  onChange: triggerSearchEvent,
                                  onSearch: triggerSearchEvent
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
                                ? callSlot(headerSlot, {})
                                : [
                                    h(
                                      'div',
                                      {
                                        class: 'vxe-select--header-button'
                                      },
                                      [
                                        h(
                                          'div',
                                          {
                                            class: 'vxe-select--header-btns'
                                          },
                                          [
                                            showCheckedButton && multiple
                                              ? h(VxeButtonComponent, {
                                                content: getI18n('vxe.select.allChecked'),
                                                mode: 'text',
                                                onClick: allCheckedPanelEvent
                                              })
                                              : renderEmptyElement($xeSelect),
                                            showClearButton
                                              ? h(VxeButtonComponent, {
                                                content: getI18n('vxe.select.clear'),
                                                mode: 'text',
                                                onClick: clearCheckedPanelEvent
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
                                  ref: refVirtualWrapper,
                                  class: 'vxe-select-option--wrapper',
                                  onScroll: scrollEvent
                                },
                                [
                                  h('div', {
                                    ref: refVirtualSpaceElem,
                                    class: 'vxe-select--y-space',
                                    style: {
                                      height: bodyHeight ? `${bodyHeight}px` : ''
                                    }
                                  }),
                                  h(
                                    'div',
                                    {
                                      ref: refVirtualBody,
                                      class: 'vxe-select--body',
                                      style: {
                                        marginTop: `${topSpaceHeight}px`
                                      }
                                    },
                                    renderOpts()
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
                                          ref: refTrackXElem,
                                          class: 'vxe-scrollbar--track-x',
                                          onClick: clickTrackXEvent
                                        },
                                        [
                                          h('div', {
                                            ref: refThumbXElem,
                                            class: 'vxe-scrollbar--thumb-x',
                                            onPointerdown: pointerdownThumbXEvent,
                                            onPointermove: pointermoveThumbXEvent,
                                            onPointerup: cleatPointerThumbEvent,
                                            onPointercancel: cleatPointerThumbEvent,
                                            onLostpointercapture: cleatPointerThumbEvent
                                          })
                                        ]
                                      ),
                                    scrollYVisible === false
                                      ? renderEmptyElement($xeSelect)
                                      : h(
                                        'div',
                                        {
                                          ref: refTrackYElem,
                                          class: 'vxe-scrollbar--track-y',
                                          onClick: clickTrackYEvent
                                        },
                                        [
                                          h('div', {
                                            ref: refThumbYElem,
                                            class: 'vxe-scrollbar--thumb-y',
                                            onPointerdown: pointerdownThumbYEvent,
                                            onPointermove: pointermoveThumbYEvent,
                                            onPointerup: cleatPointerThumbEvent,
                                            onPointercancel: cleatPointerThumbEvent,
                                            onLostpointercapture: cleatPointerThumbEvent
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
                                ? callSlot(footerSlot, {})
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
                                                content: getI18n('vxe.select.close'),
                                                mode: 'text',
                                                onClick: closePanelEvent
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
        ]
      )
    }

    watch(
      () => reactData.staticOptions,
      (val) => {
        loadData(val)
      }
    )

    const refOptsFlag = ref(0)
    watch(
      () => props.options,
      () => {
        refOptsFlag.value++
      }
    )
    watch(
      () => (props.options ? props.options.length : -1),
      () => {
        refOptsFlag.value++
      }
    )
    watch(refOptsFlag, () => {
      loadData(props.options || [])
    })

    const refOptGrpsFlag = ref(0)
    watch(
      () => props.optionGroups,
      () => {
        refOptGrpsFlag.value++
      }
    )
    watch(
      () => (props.optionGroups ? props.optionGroups.length : -1),
      () => {
        refOptGrpsFlag.value++
      }
    )
    watch(refOptGrpsFlag, () => {
      loadData(props.optionGroups || [])
    })

    const reScrollFlag = ref(0)
    const reLayoutFlag = ref(0)
    watch(computeIsVScrollbar, () => {
      nextTick(() => {
        bindScrollbarResize()
        nextTick(() => {
          reLayoutFlag.value++
        })
      })
    })
    watch(computeScrollYWidth, () => {
      reLayoutFlag.value++
    })
    watch(computeScrollXHeight, () => {
      reLayoutFlag.value++
    })
    watch(computeScrollXVisible, () => {
      nextTick(() => {
        reLayoutFlag.value++
      })
    })
    watch(computeScrollYVisible, () => {
      nextTick(() => {
        reLayoutFlag.value++
      })
    })
    watch(reLayoutFlag, () => {
      recalculate().then(() => {
        recalculate()
      })
    })

    watch(reScrollFlag, () => {
      updateScrollbar().then(() => {
        updateScrollbar()
      })
    })

    onMounted(() => {
      nextTick(() => {
        const { options, optionGroups } = props
        if (optionGroups) {
          loadData(optionGroups)
        } else if (options) {
          loadData(options)
        }
      })
      reLayoutFlag.value++
      globalEvents.on($xeSelect, 'mousedown', handleGlobalMousedownEvent)
      globalEvents.on($xeSelect, 'keydown', handleGlobalKeydownEvent)
      globalEvents.on($xeSelect, 'blur', handleGlobalBlurEvent)
      globalEvents.on($xeSelect, 'resize', handleGlobalResizeEvent)
      globalEvents.on($xeSelect, 'scroll', handleGlobalScrollEvent)
    })

    onBeforeUnmount(() => {
      const { scrollObserver } = internalData
      if (scrollObserver) {
        scrollObserver.disconnect()
      }
    })

    onUnmounted(() => {
      globalEvents.off($xeSelect, 'mousedown')
      globalEvents.off($xeSelect, 'keydown')
      globalEvents.off($xeSelect, 'blur')
      globalEvents.off($xeSelect, 'resize')
      globalEvents.off($xeSelect, 'scroll')
      XEUtils.assign(reactData, createReactData())
      XEUtils.assign(internalData, createInternalData())
    })

    provide('$xeSelect', $xeSelect)

    $xeSelect.renderVN = renderVN

    return $xeSelect
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
