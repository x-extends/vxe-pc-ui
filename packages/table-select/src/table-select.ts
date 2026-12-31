import { CreateElement, PropType, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getEventTargetNode, toCssUnit } from '../../ui/src/dom'
import { getOnName, handleEmitModelVal } from '../../ui/src/vn'
import { getLastZIndex, nextZIndex, getDefaultConfig } from '../../ui/src/utils'
import { createComponentLog } from '../../ui/src/log'
import VxeInputComponent from '../../input'

import type {
  VxeComponentPermissionInfo,
  TableSelectReactData,
  VxeTableSelectPropTypes,
  TableSelectInternalData,
  VxeTableSelectEmits,
  VxeInputConstructor,
  VxeFormDefines,
  ValueOf,
  VxeComponentStyleType,
  VxeComponentSizeType,
  VxeModalConstructor,
  VxeModalMethods,
  VxeDrawerConstructor,
  VxeDrawerMethods,
  VxeFormConstructor,
  VxeFormPrivateMethods
} from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods, VxeTablePropTypes } from '../../../types/components/table'
import type { VxeGridInstance, VxeGridDefines, VxeGridPropTypes } from '../../../types/components/grid'

const { getConfig, getIcon, popperUtils, globalMixins, globalEvents, getI18n, createEvent, GLOBAL_EVENT_KEYS, renderEmptyElement } = VxeUI

const { errLog } = createComponentLog('table-select')

export function getRowUniqueId() {
  return XEUtils.uniqueId('row_')
}

function createReactData(): TableSelectReactData {
  return {
    initialized: false,
    searchValue: '',
    searchLoading: false,
    tableData: [],
    tableColumns: [],
    panelIndex: 0,
    panelStyle: {},
    panelPlacement: null,
    triggerFocusPanel: false,
    visiblePanel: false,
    isAniVisible: false,
    isActivated: false
  }
}

function createInternalData(): TableSelectInternalData {
  return {
    // hpTimeout: undefined,
    // vpTimeout: undefined,
    fullData: [],
    afterVisibleList: [],
    fullValMaps: new Map()
  }
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeTableSelect',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  model: {
    prop: 'value',
    event: 'modelValue'
  },
  props: {
    value: [String, Number, Array] as PropType<VxeTableSelectPropTypes.ModelValue>,
    clearable: {
      type: Boolean as PropType<VxeTableSelectPropTypes.Clearable>,
      default: () => getConfig().tableSelect.clearable
    },
    placeholder: {
      type: String as PropType<VxeTableSelectPropTypes.Placeholder>,
      default: () => (XEUtils.eqNull(getConfig().tableSelect.placeholder) ? getI18n('vxe.base.pleaseSelect') : getConfig().tableSelect.placeholder)
    },
    readonly: {
      type: Boolean as PropType<VxeTableSelectPropTypes.Readonly>,
      default: null
    },
    loading: Boolean as PropType<VxeTableSelectPropTypes.Loading>,
    disabled: {
      type: Boolean as PropType<VxeTableSelectPropTypes.Disabled>,
      default: null
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeTableSelectPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeTableSelectPropTypes.PermissionMethod>,
    multiple: Boolean as PropType<VxeTableSelectPropTypes.Multiple>,
    className: [String, Function] as PropType<VxeTableSelectPropTypes.ClassName>,
    prefixIcon: String as PropType<VxeTableSelectPropTypes.PrefixIcon>,
    placement: String as PropType<VxeTableSelectPropTypes.Placement>,
    columns: Array as PropType<VxeTableSelectPropTypes.Columns>,
    options: Array as PropType<VxeTableSelectPropTypes.Options>,
    optionProps: Object as PropType<VxeTableSelectPropTypes.OptionProps>,
    lazyOptions: Array as PropType<VxeTableSelectPropTypes.LazyOptions>,
    filterable: {
      type: Boolean as PropType<VxeTableSelectPropTypes.Filterable>,
      default: () => getConfig().tableSelect.filterable
    },
    filterConfig: Object as PropType<VxeTableSelectPropTypes.FilterConfig>,
    remote: Boolean as PropType<VxeTableSelectPropTypes.Remote>,
    remoteConfig: Object as PropType<VxeTableSelectPropTypes.RemoteConfig>,
    zIndex: Number as PropType<VxeTableSelectPropTypes.ZIndex>,
    size: {
      type: String as PropType<VxeTableSelectPropTypes.Size>,
      default: () => getConfig().tableSelect.size || getConfig().size
    },
    popupConfig: Object as PropType<VxeTableSelectPropTypes.PopupConfig>,
    gridConfig: Object as PropType<VxeTableSelectPropTypes.GridConfig>,
    transfer: {
      type: Boolean as PropType<VxeTableSelectPropTypes.Transfer>,
      default: null
    },
    emptyText: String as PropType<VxeTableSelectPropTypes.EmptyText>,
    max: {
      type: [String, Number] as PropType<VxeTableSelectPropTypes.Max>,
      default: null
    }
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
    const $xeTableSelect = this
    return {
      $xeTableSelect
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData = createReactData()
    const gridEvents: Record<string, any> = {}

    return {
      ...({} as {
        internalData: TableSelectInternalData
      }),
      xID,
      reactData,
      gridEvents
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      $xeModal(): (VxeModalConstructor & VxeModalMethods) | null
      $xeDrawer(): (VxeDrawerConstructor & VxeDrawerMethods) | null
      $xeTable(): (VxeTableConstructor & VxeTablePrivateMethods) | null
      $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
      formItemInfo(): VxeFormDefines.ProvideItemInfo | null
    }),
    computeFormReadonly() {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const $xeForm = $xeTableSelect.$xeForm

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
      const $xeTableSelect = this
      const props = $xeTableSelect
      const $xeForm = $xeTableSelect.$xeForm

      const { disabled } = props
      const permissionInfo = $xeTableSelect.computePermissionInfo
      if (disabled === null) {
        if ($xeForm) {
          return $xeForm.disabled || permissionInfo.disabled
        }
        return permissionInfo.disabled
      }
      return disabled || permissionInfo.disabled
    },
    computeBtnTransfer() {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const $xeForm = $xeTableSelect.$xeForm
      const $xeTable = $xeTableSelect.$xeTable
      const $xeModal = $xeTableSelect.$xeModal
      const $xeDrawer = $xeTableSelect.$xeDrawer

      const { transfer } = props
      const popupOpts = $xeTableSelect.computePopupOpts as VxeTableSelectPropTypes.PopupConfig
      if (XEUtils.isBoolean(popupOpts.transfer)) {
        return popupOpts.transfer
      }
      if (transfer === null) {
        const globalTransfer = getConfig().tableSelect.transfer
        if (XEUtils.isBoolean(globalTransfer)) {
          return globalTransfer
        }
        if ($xeTable || $xeModal || $xeDrawer || $xeForm) {
          return true
        }
      }
      return transfer
    },
    computePropsOpts() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      return props.optionProps || ({} as VxeTableSelectPropTypes.OptionProps)
    },
    computeCheckboxOpts() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      const { multiple } = props
      const gridOpts = $xeTableSelect.computeGridOpts as VxeTableSelectPropTypes.GridConfig
      return Object.assign(
        {
          reserve: multiple,
          showReserveStatus: multiple
        },
        getConfig().table.checkboxConfig,
        gridOpts.checkboxConfig
      )
    },
    computeRowOpts() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      const { multiple } = props
      const gridOpts = $xeTableSelect.computeGridOpts as VxeTableSelectPropTypes.GridConfig
      const valueField = $xeTableSelect.computeValueField as string
      return Object.assign(
        {
          isCurrent: true
        },
        multiple ? { keyField: valueField } : {},
        getConfig().table.rowConfig,
        gridOpts.rowConfig
      ) as VxeTablePropTypes.RowConfig
    },
    computeRowKeyField() {
      const $xeTableSelect = this

      const rowOpts = $xeTableSelect.computeRowOpts as VxeTablePropTypes.RowConfig
      return rowOpts.keyField || '_X_ROW_KEY'
    },
    computeLabelField() {
      const $xeTableSelect = this

      const propsOpts = $xeTableSelect.computePropsOpts as VxeTableSelectPropTypes.OptionProps
      return propsOpts.label || 'label'
    },
    computeValueField() {
      const $xeTableSelect = this

      const propsOpts = $xeTableSelect.computePropsOpts as VxeTableSelectPropTypes.OptionProps
      return propsOpts.value || 'value'
    },
    computePopupOpts() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      return Object.assign({}, getConfig().tableSelect.popupConfig, props.popupConfig)
    },
    computeGridOpts() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      return Object.assign({}, getConfig().tableSelect.gridConfig, props.gridConfig, {
        data: undefined
      })
    },
    computeRemoteOpts() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      return Object.assign({}, getConfig().tableSelect.remoteConfig, props.remoteConfig)
    },
    computeFilterOpts() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      return Object.assign({}, getConfig().tableSelect.filterConfig, props.filterConfig)
    },
    computeSelectGridOpts() {
      const $xeTableSelect = this

      const gridOpts = $xeTableSelect.computeGridOpts as VxeTableSelectPropTypes.GridConfig
      const checkboxOpts = $xeTableSelect.computeCheckboxOpts as VxeTablePropTypes.CheckboxConfig
      const { pagerConfig, proxyConfig } = gridOpts
      if (proxyConfig) {
        const proxyAjax = proxyConfig.ajax
        if (proxyAjax && proxyAjax.query) {
          const newProxyConfig = XEUtils.clone(proxyConfig, true) as Required<VxeGridPropTypes.ProxyConfig>
          const ajaxMethods = proxyAjax.query
          if (ajaxMethods) {
            const resConfigs = proxyConfig.response || proxyConfig.props || {}
            Object.assign(newProxyConfig.ajax, {
              query(params: VxeGridPropTypes.ProxyAjaxQueryParams, ...args: any[]) {
                return Promise.resolve(ajaxMethods(params, ...args)).then((rest) => {
                  let currData = []
                  if (pagerConfig) {
                    const resultProp = resConfigs.result
                    currData = (XEUtils.isFunction(resultProp) ? resultProp({ data: rest, $table: null as any, $grid: null, $gantt: null }) : XEUtils.get(rest, resultProp || 'result')) || []
                  } else {
                    const listProp = resConfigs.list
                    currData = (listProp ? (XEUtils.isFunction(listProp) ? listProp({ data: rest, $table: null as any, $grid: null, $gantt: null }) : XEUtils.get(rest, listProp)) : rest) || []
                  }
                  $xeTableSelect.cacheDataMap(currData || [])
                  return rest
                })
              }
            })
          }
          return Object.assign({}, gridOpts, { checkboxConfig: checkboxOpts, proxyConfig: newProxyConfig })
        }
      }
      return Object.assign({}, gridOpts, { checkboxConfig: checkboxOpts })
    },
    computeSelectLabel() {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const internalData = ($xeTableSelect as any).internalData as TableSelectInternalData

      const { value, lazyOptions } = props
      const { fullValMaps, fullData } = internalData
      const valueField = $xeTableSelect.computeValueField as string
      const labelField = $xeTableSelect.computeLabelField as string
      if (!fullData) {
        return ''
      }
      return (XEUtils.isArray(value) ? value : [value])
        .map((val) => {
          const cacheItem = fullValMaps.get(val)
          if (cacheItem) {
            return cacheItem.item[labelField]
          }
          if (lazyOptions) {
            const lazyItem = lazyOptions.find((item) => item[valueField] === val)
            if (lazyItem) {
              return lazyItem[labelField]
            }
          }
          return val
        })
        .join(', ')
    },
    computePopupWrapperStyle() {
      const $xeTableSelect = this

      const popupOpts = $xeTableSelect.computePopupOpts
      const { height, width } = popupOpts
      const stys: VxeComponentStyleType = {}
      if (width) {
        stys.width = toCssUnit(width)
      }
      if (height) {
        stys.height = toCssUnit(height)
      }
      return stys
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeTableSelectEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeTableSelect = this
      $xeTableSelect.$emit(type, createEvent(evnt, { $tableSelect: $xeTableSelect }, params))
    },
    emitModel(value: any) {
      const $xeTableSelect = this

      handleEmitModelVal($xeTableSelect, value)
    },
    getRowid(option: any) {
      const $xeTableSelect = this

      const rowKeyField = $xeTableSelect.computeRowKeyField
      const rowid = option[rowKeyField]
      return rowid ? encodeURIComponent(rowid) : ''
    },
    getRowsByValue(modelValue: VxeTableSelectPropTypes.ModelValue) {
      const $xeTableSelect = this
      const internalData = $xeTableSelect.internalData

      const { fullValMaps } = internalData
      const checkboxOpts = $xeTableSelect.computeCheckboxOpts
      const rowKeyField = $xeTableSelect.computeRowKeyField
      const valueField = $xeTableSelect.computeValueField
      const labelField = $xeTableSelect.computeLabelField
      const rows: any[] = []
      const vals = XEUtils.eqNull(modelValue) ? [] : XEUtils.isArray(modelValue) ? modelValue : [modelValue]
      if (checkboxOpts.reserve) {
        vals.forEach((val) => {
          const cacheItem = fullValMaps.get(val)
          rows.push(
            cacheItem
              ? cacheItem.item
              : {
                  [rowKeyField]: val,
                  [valueField]: val,
                  [labelField]: val
                }
          )
        })
      } else {
        vals.forEach((val) => {
          const cacheItem = fullValMaps.get(val)
          if (cacheItem) {
            rows.push(cacheItem.item)
          }
        })
      }
      return rows
    },
    updateModel(modelValue: VxeTableSelectPropTypes.ModelValue) {
      const $xeTableSelect = this
      const props = $xeTableSelect

      const { multiple } = props
      $xeTableSelect.$nextTick(() => {
        const $grid = $xeTableSelect.$refs.refGrid as VxeGridInstance
        if ($grid) {
          const selectList = $xeTableSelect.getRowsByValue(modelValue)
          if (selectList.length) {
            if (multiple) {
              $grid.setCheckboxRow(selectList, true)
            } else {
              $grid.setRadioRow(selectList[0])
            }
          }
        }
      })
    },
    loadData(data: any[]) {
      const $xeTableSelect = this

      $xeTableSelect.cacheDataMap(data)
      $xeTableSelect.handleData()
    },
    loadColumn(columns?: VxeTableSelectPropTypes.Columns) {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData

      if (!columns || !columns.length) {
        return
      }
      const { multiple } = props
      const tableCols: VxeTableSelectPropTypes.Columns = []
      let hasRadioCol = false
      let hasCheckboxCol = false
      columns.forEach((column) => {
        if (!hasRadioCol && column.type === 'radio') {
          hasRadioCol = true
        } else if (!hasCheckboxCol && column.type === 'checkbox') {
          hasCheckboxCol = true
        }
        tableCols.push(column)
      })
      if (multiple) {
        if (!hasCheckboxCol) {
          tableCols.unshift({
            type: 'checkbox',
            width: 70
          })
        }
      } else {
        if (!hasRadioCol) {
          tableCols.unshift({
            type: 'radio',
            width: 70
          })
        }
      }
      reactData.tableColumns = tableCols
    },
    cacheDataMap(dataList?: any[]) {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const internalData = $xeTableSelect.internalData

      const { options } = props
      const { fullValMaps } = internalData
      const rowKeyField = $xeTableSelect.computeRowKeyField
      const valueField = $xeTableSelect.computeValueField
      const gridOpts = $xeTableSelect.computeGridOpts
      const { treeConfig, pagerConfig } = gridOpts
      const keySets = new Set<string | number>()
      const rowSets = new Set<string | number>()
      if (!pagerConfig) {
        fullValMaps.clear()
      }
      if (treeConfig) {
        // 暂不支持
      } else {
        XEUtils.arrayEach(dataList || options || [], (item, index, items) => {
          let rowid = $xeTableSelect.getRowid(item)
          if (!rowid) {
            rowid = getRowUniqueId()
          }
          if (keySets.has(rowid)) {
            errLog('vxe.error.repeatKey', [rowKeyField, rowid])
          }
          keySets.add(rowid)
          const value = item[valueField]
          if (rowSets.has(value)) {
            errLog('vxe.error.repeatKey', [valueField, value])
          }
          const rowRest = { item, index, _index: index, items, parent: null, nodes: [] }
          rowSets.add(value)
          fullValMaps.set(value, rowRest)
        })
      }
      internalData.fullData = dataList || options || []
      $xeTableSelect.handleOptList()
      $xeTableSelect.updateModel(props.value)
    },
    handleOptList() {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData
      const internalData = $xeTableSelect.internalData

      const { remote, value: modelValue, filterable } = props
      const { searchValue } = reactData
      const { fullData, fullValMaps } = internalData
      const valueField = $xeTableSelect.computeValueField
      const labelField = $xeTableSelect.computeLabelField
      const filterOpts = $xeTableSelect.computeFilterOpts
      const frMethod = filterOpts.filterMethod
      const searchStr = `${searchValue || ''}`.toLowerCase()
      let avList: any[] = []
      if (remote) {
        avList = fullData
      } else {
        if (filterable && frMethod) {
          avList = searchStr
            ? fullData.filter((row) =>
              frMethod({
                $tableSelect: $xeTableSelect,
                row,
                filterValue: searchValue,
                value: modelValue
              })
            )
            : fullData
        } else if (filterable) {
          avList = searchStr ? fullData.filter((row) => `${row[labelField] || row[valueField]}`.toLowerCase().indexOf(searchStr) > -1) : fullData
        } else {
          avList = fullData
        }
      }
      avList.forEach((item, index) => {
        const cacheItem = fullValMaps.get(item[valueField])
        if (cacheItem) {
          cacheItem._index = index
        }
      })
      internalData.afterVisibleList = avList
      return $xeTableSelect.$nextTick()
    },
    updateZindex() {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData

      const popupOpts = $xeTableSelect.computePopupOpts
      const customZIndex = popupOpts.zIndex || props.zIndex
      if (customZIndex) {
        reactData.panelIndex = XEUtils.toNumber(customZIndex)
      } else if (reactData.panelIndex < getLastZIndex()) {
        reactData.panelIndex = nextZIndex()
      }
    },
    handlePlacement() {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData

      const { placement } = props
      const { panelIndex } = reactData
      const targetElem = $xeTableSelect.$refs.refElem as HTMLElement
      const panelElem = $xeTableSelect.$refs.refOptionPanel as HTMLDivElement
      const btnTransfer = $xeTableSelect.computeBtnTransfer
      const popupOpts = $xeTableSelect.computePopupOpts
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
      return $xeTableSelect.$nextTick().then(handleStyle)
    },
    showOptionPanel(evnt?: Event) {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData
      const internalData = $xeTableSelect.internalData

      const { loading, remote, filterable } = props
      const { fullData } = internalData
      const isDisabled = $xeTableSelect.computeIsDisabled
      const popupOpts = $xeTableSelect.computePopupOpts
      const remoteOpts = $xeTableSelect.computeRemoteOpts
      if (!loading && !isDisabled) {
        if (internalData.vpTimeout) {
          clearTimeout(internalData.vpTimeout)
        }
        if (internalData.hpTimeout) {
          clearTimeout(internalData.hpTimeout)
        }
        if (!reactData.initialized) {
          reactData.initialized = true
          const btnTransfer = $xeTableSelect.computeBtnTransfer
          const panelElem = $xeTableSelect.$refs.refOptionPanel as HTMLElement
          if (btnTransfer) {
            if (panelElem) {
              const { appendTo } = popupOpts
              const appendWrapperEl = popperUtils.getAppendElement(appendTo)
              if (appendWrapperEl) {
                appendWrapperEl.appendChild(panelElem)
              }
            }
          }
        }
        if (filterable) {
          if (remote && remoteOpts.enabled && remoteOpts.autoLoad && !fullData.length) {
            $xeTableSelect.handleSearchEvent()
          }
        }
        reactData.isActivated = true
        reactData.isAniVisible = true
        internalData.vpTimeout = setTimeout(() => {
          reactData.visiblePanel = true
          $xeTableSelect.updateModel(props.value)
          internalData.vpTimeout = undefined
          $xeTableSelect.handleFocusSearch()
          $xeTableSelect.handlePlacement()
        }, 10)
        $xeTableSelect.updateZindex()
        $xeTableSelect.handlePlacement()
        $xeTableSelect.dispatchEvent('visible-change', { visible: true }, evnt || null)
      }
    },
    hideOptionPanel(evnt?: Event) {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData
      const internalData = $xeTableSelect.internalData

      const { filterable } = props
      const filterOpts = $xeTableSelect.computeFilterOpts
      reactData.visiblePanel = false
      if (filterable) {
        if (filterOpts.clearOnClose) {
          reactData.searchValue = ''
        }
      }
      reactData.visiblePanel = false
      internalData.hpTimeout = setTimeout(() => {
        reactData.isAniVisible = false
      }, 350)
      $xeTableSelect.dispatchEvent('visible-change', { visible: false }, evnt || null)
    },
    handleData() {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData
      const internalData = $xeTableSelect.internalData

      const { afterVisibleList } = internalData
      reactData.tableData = afterVisibleList
      return $xeTableSelect.$nextTick()
    },
    modelSearchEvent(value: string) {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      reactData.searchValue = value
    },
    focusSearchEvent() {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      reactData.isActivated = true
    },
    handleSearchEvent() {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData

      const { value: modelValue, remote } = props
      const { searchValue } = reactData
      const remoteOpts = $xeTableSelect.computeRemoteOpts
      const queryMethod = remoteOpts.queryMethod
      if (remote && queryMethod && remoteOpts.enabled) {
        reactData.searchLoading = true
        Promise.resolve(queryMethod({ $tableSelect: $xeTableSelect, searchValue, value: modelValue }))
          .then(() => $xeTableSelect.$nextTick())
          .catch(() => $xeTableSelect.$nextTick())
          .finally(() => {
            reactData.searchLoading = false
          })
      } else {
        $xeTableSelect.handleOptList()
        $xeTableSelect.handleData()
      }
    },
    triggerSearchEvent: XEUtils.debounce(
      function (this: any) {
        const $xeTableSelect = this

        $xeTableSelect.handleSearchEvent()
      },
      350,
      { trailing: true }
    ),
    showMaxMessage() {
      const $xeTableSelect = this

      const { max } = $xeTableSelect
      if (VxeUI.modal) {
        VxeUI.modal.message({
          content: getI18n('vxe.select.overSizeErr', [max]),
          status: 'warning'
        })
      }
    },
    changeEvent(evnt: Event, selectValue: any, row: any) {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const $xeForm = $xeTableSelect.$xeForm
      const formItemInfo = $xeTableSelect.formItemInfo

      $xeTableSelect.emitModel(selectValue)
      if (selectValue !== props.value) {
        $xeTableSelect.dispatchEvent('change', { value: selectValue, row, option: row }, evnt)
        // 自动更新校验状态
        if ($xeForm && formItemInfo) {
          $xeForm.triggerItemEvent(evnt, formItemInfo.itemConfig.field, selectValue)
        }
      }
    },
    clearValueEvent(evnt: Event, selectValue: any) {
      const $xeTableSelect = this

      $xeTableSelect.changeEvent(evnt, selectValue, null)
      $xeTableSelect.dispatchEvent('clear', { value: selectValue }, evnt)
    },
    clearEvent(params: any, evnt: Event) {
      const $xeTableSelect = this

      const $grid = $xeTableSelect.$refs.refGrid as VxeGridInstance
      if ($grid) {
        $grid.clearRadioRow()
        $grid.clearCheckboxRow()
      }
      $xeTableSelect.clearValueEvent(evnt, null)
      $xeTableSelect.hideOptionPanel(evnt)
    },
    handleGlobalMousedownEvent(evnt: MouseEvent) {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      const { visiblePanel } = reactData
      const isDisabled = $xeTableSelect.computeIsDisabled
      if (!isDisabled) {
        const el = $xeTableSelect.$refs.refElem as HTMLDivElement
        const panelElem = $xeTableSelect.$refs.refOptionPanel as HTMLDivElement
        reactData.isActivated = getEventTargetNode(evnt, el).flag || getEventTargetNode(evnt, panelElem).flag
        if (visiblePanel && !reactData.isActivated) {
          $xeTableSelect.hideOptionPanel(evnt)
        }
      }
    },
    handleGlobalKeydownEvent (evnt: KeyboardEvent) {
      const $xeTableSelect = this
      const props = $xeTableSelect
      const reactData = $xeTableSelect.reactData

      const { clearable } = props
      const { visiblePanel } = reactData
      const isDisabled = $xeTableSelect.computeIsDisabled
      const popupOpts = $xeTableSelect.computePopupOpts
      const { trigger } = popupOpts
      if (!isDisabled) {
        const isTab = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.TAB)
        const isEnter = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ENTER)
        const isEsc = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ESCAPE)
        const isDel = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.DELETE)
        if (isTab) {
          reactData.isActivated = false
        }
        if (visiblePanel) {
          if (isEsc || isTab) {
            if (trigger !== 'manual') {
              $xeTableSelect.hideOptionPanel(evnt)
            }
          }
        } else if (isEnter && reactData.isActivated) {
          evnt.preventDefault()
          $xeTableSelect.showOptionPanel(evnt)
        }
        if (reactData.isActivated) {
          if (isDel && clearable) {
            $xeTableSelect.clearValueEvent(evnt, null)
          }
        }
      }
    },
    handleGlobalBlurEvent(evnt: Event) {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      const { visiblePanel, isActivated } = reactData
      if (visiblePanel) {
        $xeTableSelect.hideOptionPanel(evnt)
      }
      if (isActivated) {
        reactData.isActivated = false
      }
      if (visiblePanel || isActivated) {
        const $input = $xeTableSelect.$refs.refInput as VxeInputConstructor
        if ($input) {
          $input.blur()
        }
      }
    },
    handleGlobalResizeEvent() {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xeTableSelect.handlePlacement()
      }
    },
    handleGlobalScrollEvent() {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xeTableSelect.handlePlacement()
      }
    },
    handleFocusSearch() {
      const $xeTableSelect = this
      const props = $xeTableSelect

      if (props.filterable) {
        $xeTableSelect.$nextTick(() => {
          const inpSearch = $xeTableSelect.$refs.refInpSearch as VxeInputConstructor
          if (inpSearch) {
            inpSearch.focus()
          }
        })
      }
    },
    focusEvent(evnt: FocusEvent) {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      const isDisabled = $xeTableSelect.computeIsDisabled
      if (!isDisabled) {
        if (!reactData.visiblePanel) {
          reactData.triggerFocusPanel = true
          $xeTableSelect.showOptionPanel(evnt)
          setTimeout(() => {
            reactData.triggerFocusPanel = false
          }, 150)
        }
      }
      $xeTableSelect.dispatchEvent('focus', {}, evnt)
    },
    clickEvent(evnt: MouseEvent) {
      const $xeTableSelect = this

      $xeTableSelect.togglePanelEvent(evnt)
      $xeTableSelect.dispatchEvent('click', {}, evnt)
    },
    blurEvent(evnt: FocusEvent) {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      reactData.isActivated = false
      $xeTableSelect.dispatchEvent('blur', {}, evnt)
    },
    togglePanelEvent(params: any) {
      const $xeTableSelect = this
      const reactData = $xeTableSelect.reactData

      const { $event } = params
      $event.preventDefault()
      if (reactData.triggerFocusPanel) {
        reactData.triggerFocusPanel = false
      } else {
        if (reactData.visiblePanel) {
          $xeTableSelect.hideOptionPanel($event)
        } else {
          $xeTableSelect.showOptionPanel($event)
        }
      }
    },
    radioChangeEvent(params: VxeGridDefines.RadioChangeEventParams) {
      const $xeTableSelect = this

      const { $event, row } = params
      const valueField = $xeTableSelect.computeValueField
      const value = row[valueField]
      $xeTableSelect.changeEvent($event, value, row)
      $xeTableSelect.hideOptionPanel($event)
    },
    checkboxChangeEvent(params: VxeGridDefines.CheckboxChangeEventParams) {
      const $xeTableSelect = this
      const props = $xeTableSelect

      const { $grid, $event, row } = params
      const { multiple, max, value: modelValue } = props
      const checkboxOpts = $xeTableSelect.computeCheckboxOpts
      const valueField = $xeTableSelect.computeValueField
      if ($grid) {
        const checkboxRecords = $grid.getCheckboxRecords()
        if (checkboxOpts.reserve) {
          checkboxRecords.push(...$grid.getCheckboxReserveRecords())
        }
        const value = checkboxRecords.map((row) => {
          return row[valueField]
        })
        if (multiple && max && value.length > XEUtils.toNumber(max)) {
          $xeTableSelect.showMaxMessage()
          const maxNum = XEUtils.toNumber(max)
          const lockRecords = checkboxRecords.filter((rec) => rec !== row).slice(0, maxNum)
          $grid.setCheckboxRow(row, false)
          const lockValue = lockRecords.map((rec) => rec[valueField])
          if (!XEUtils.isEqual(modelValue, lockValue)) {
            $xeTableSelect.changeEvent($event, lockValue, lockRecords[lockRecords.length - 1] || null)
          }
          return
        }
        $xeTableSelect.changeEvent($event, value, row)
      }
    },
    checkboxAllEvent(params: VxeGridDefines.CheckboxAllEventParams) {
      const $xeTableSelect = this
      const props = $xeTableSelect

      const { $grid, $event } = params
      const { multiple, max, value: modelValue } = props
      const maxNum = max ? XEUtils.toNumber(max) : 0
      if ($grid && multiple && maxNum > 0) {
        const checkboxRecords = $grid.getCheckboxRecords()
        if (checkboxRecords.length > maxNum) {
          $xeTableSelect.showMaxMessage()
          const valueField = $xeTableSelect.computeValueField
          const checkedRecords = checkboxRecords.concat($grid.getCheckboxReserveRecords())
          const lockRecords = checkboxRecords.slice(0, maxNum)
          $grid.setCheckboxRow(checkedRecords, false)
          $grid.setCheckboxRow(lockRecords, true)
          const value = lockRecords.map((row) => row[valueField])
          if (!XEUtils.isEqual(modelValue, value)) {
            $xeTableSelect.changeEvent($event, value, lockRecords[lockRecords.length - 1] || null)
          }
          return
        }
      }
      $xeTableSelect.checkboxChangeEvent(params as any)
    },

    //
    // Render
    //
    renderVN(h: CreateElement): VNode {
      const VxeTableGridComponent = VxeUI.getComponent('vxe-grid')

      const $xeTableSelect = this
      const props = $xeTableSelect
      const permissionInfo = $xeTableSelect.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeTableSelect)
      }
      const slots = $xeTableSelect.$scopedSlots
      const reactData = $xeTableSelect.reactData

      const { className, loading, filterable, remote } = props
      const { initialized, isActivated, isAniVisible, visiblePanel, tableColumns, searchValue, tableData, searchLoading } = reactData
      const vSize = $xeTableSelect.computeSize
      const isDisabled = $xeTableSelect.computeIsDisabled
      const selectLabel = $xeTableSelect.computeSelectLabel
      const btnTransfer = $xeTableSelect.computeBtnTransfer
      const formReadonly = $xeTableSelect.computeFormReadonly
      const popupOpts = $xeTableSelect.computePopupOpts
      const selectGridOpts = $xeTableSelect.computeSelectGridOpts
      const rowOpts = $xeTableSelect.computeRowOpts
      const filterOpts = $xeTableSelect.computeFilterOpts
      const popupWrapperStyle = $xeTableSelect.computePopupWrapperStyle
      const headerSlot = slots.header
      const footerSlot = slots.footer
      const prefixSlot = slots.prefix
      const ppClassName = popupOpts.className

      if (formReadonly) {
        return h(
          'div',
          {
            ref: 'refElem',
            class: ['vxe-table-select--readonly', className]
          },
          [
            h(
              'span',
              {
                class: 'vxe-table-select-label'
              },
              selectLabel
            )
          ]
        )
      }
      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-table-select',
            className ? (XEUtils.isFunction(className) ? className({ $tableSelect: $xeTableSelect }) : className) : '',
            {
              [`size--${vSize}`]: vSize,
              'is--filterable': filterable,
              'is--visible': visiblePanel,
              'is--disabled': isDisabled,
              'is--loading': loading,
              'is--active': isActivated
            }
          ]
        },
        [
          h(VxeInputComponent, {
            ref: 'refInput',
            props: {
              clearable: props.clearable,
              placeholder: props.placeholder,
              editable: false,
              disabled: isDisabled,
              type: 'text',
              prefixIcon: props.prefixIcon,
              suffixIcon: loading ? getIcon().TABLE_SELECT_LOADED : visiblePanel ? getIcon().TABLE_SELECT_OPEN : getIcon().TABLE_SELECT_CLOSE,
              value: loading ? getI18n('vxe.select.loadingText') : selectLabel
            },
            on: {
              clear: $xeTableSelect.clearEvent,
              click: $xeTableSelect.clickEvent,
              focus: $xeTableSelect.focusEvent,
              blur: $xeTableSelect.blurEvent,
              'suffix-click': $xeTableSelect.togglePanelEvent
            },
            scopedSlots: prefixSlot
              ? {
                  prefix: () => prefixSlot({})
                }
              : {}
          }),
          h(
            'div',
            {
              ref: 'refOptionPanel',
              class: [
                'vxe-table--ignore-clear vxe-table-select--panel',
                ppClassName ? (XEUtils.isFunction(ppClassName) ? ppClassName({ $tableSelect: $xeTableSelect }) : ppClassName) : '',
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
            initialized
              ? [
                  h(
                    'div',
                    {
                      class: 'vxe-table-select--panel-wrapper'
                    },
                    [
                      filterable
                        ? h(
                          'div',
                          {
                            class: 'vxe-table-select--panel-search'
                          },
                          [
                            h(VxeInputComponent, {
                              ref: 'refInpSearch',
                              class: 'vxe-table-select-search--input',
                              props: {
                                value: searchValue,
                                clearable: true,
                                disabled: false,
                                readonly: false,
                                placeholder: getI18n('vxe.treeSelect.search'),
                                prefixIcon: getIcon().INPUT_SEARCH
                              },
                              on: {
                                'model-value': $xeTableSelect.modelSearchEvent,
                                focus: $xeTableSelect.focusSearchEvent,
                                change: $xeTableSelect.triggerSearchEvent,
                                search: $xeTableSelect.triggerSearchEvent
                              }
                            })
                          ]
                        )
                        : renderEmptyElement($xeTableSelect),
                      headerSlot
                        ? h(
                          'div',
                          {
                            class: 'vxe-table-select--panel-header'
                          },
                          headerSlot({})
                        )
                        : renderEmptyElement($xeTableSelect),
                      h(
                        'div',
                        {
                          class: 'vxe-table-select--panel-body'
                        },
                        [
                          h(
                            'div',
                            {
                              ref: 'refGridWrapper',
                              class: 'vxe-table-select-grid--wrapper',
                              style: popupWrapperStyle
                            },
                            [
                              VxeTableGridComponent
                                ? h(VxeTableGridComponent, {
                                  ref: 'refGrid',
                                  class: 'vxe-table-select--grid',
                                  props: {
                                    ...selectGridOpts,
                                    rowConfig: rowOpts,
                                    emptyText: $xeTableSelect.emptyText || getI18n('vxe.select.emptyText'),
                                    // 如果使用自定义 loading，则组件不再控制，完全由自定义决定
                                    loading: getDefaultConfig(selectGridOpts.loading, remote && searchLoading),
                                    data: tableData,
                                    columns: tableColumns.length ? tableColumns : selectGridOpts.columns,
                                    height: '100%',
                                    autoResize: true
                                  },
                                  on: {
                                    ...$xeTableSelect.gridEvents,
                                    'radio-change': $xeTableSelect.radioChangeEvent,
                                    'checkbox-change': $xeTableSelect.checkboxChangeEvent,
                                    'checkbox-all': $xeTableSelect.checkboxAllEvent
                                  },
                                  scopedSlots: Object.assign({}, slots, {
                                    header: undefined,
                                    footer: undefined,
                                    prefixSlot: undefined
                                  })
                                })
                                : renderEmptyElement($xeTableSelect)
                            ]
                          )
                        ]
                      ),
                      footerSlot || (filterable && searchValue && !remote && filterOpts.showResultCount)
                        ? h(
                          'div',
                          {
                            class: 'vxe-table-select--panel-footer'
                          },
                          footerSlot
                            ? footerSlot({})
                            : [
                                h(
                                  'div',
                                  {
                                    class: 'vxe-table-select--search-count'
                                  },
                                  searchLoading ? '' : getI18n('vxe.tableSelect.filterCount', [tableData.length])
                                )
                              ]
                        )
                        : renderEmptyElement($xeTableSelect)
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
    options(val) {
      const $xeTableSelect = this

      $xeTableSelect.loadData(val || [])
    },
    columns(val) {
      const $xeTableSelect = this

      $xeTableSelect.loadColumn(val)
    },
    value(val) {
      const $xeTableSelect = this

      $xeTableSelect.updateModel(val)
    }
  },
  created() {
    const $xeTableSelect = this
    const props = $xeTableSelect

    $xeTableSelect.internalData = createInternalData()

    const gridEventKeys: ValueOf<VxeTableSelectEmits>[] = ['form-submit', 'form-reset', 'form-collapse', 'page-change']
    const { gridEvents } = $xeTableSelect
    gridEventKeys.forEach((name) => {
      gridEvents[getOnName(name)] = (params: any) => {
        $xeTableSelect.dispatchEvent(name, params, params.$event)
      }
    })

    $xeTableSelect.loadColumn(props.columns)
    $xeTableSelect.loadData(props.options || [])
  },
  mounted() {
    const $xeTableSelect = this
    const props = $xeTableSelect
    const reactData = $xeTableSelect.reactData

    const VxeTableGridComponent = VxeUI.getComponent('vxe-grid')
    $xeTableSelect.$nextTick(() => {
      if (!VxeTableGridComponent) {
        errLog('vxe.error.reqComp', ['vxe-grid'])
      }
    })

    const { gridConfig } = props
    if (gridConfig && gridConfig.proxyConfig) {
      if (gridConfig.proxyConfig.autoLoad !== false) {
        reactData.initialized = true
      }
    }
    globalEvents.on($xeTableSelect, 'mousedown', $xeTableSelect.handleGlobalMousedownEvent)
    globalEvents.on($xeTableSelect, 'keydown', $xeTableSelect.handleGlobalKeydownEvent)
    globalEvents.on($xeTableSelect, 'blur', $xeTableSelect.handleGlobalBlurEvent)
    globalEvents.on($xeTableSelect, 'resize', $xeTableSelect.handleGlobalResizeEvent)
    globalEvents.on($xeTableSelect, 'scroll', $xeTableSelect.handleGlobalScrollEvent)
  },
  beforeDestroy() {
    const $xeTableSelect = this
    const reactData = $xeTableSelect.reactData
    const internalData = $xeTableSelect.internalData

    const panelElem = $xeTableSelect.$refs.refOptionPanel as HTMLElement | undefined
    if (panelElem && panelElem.parentNode) {
      panelElem.parentNode.removeChild(panelElem)
    }
    globalEvents.off($xeTableSelect, 'mousedown')
    globalEvents.off($xeTableSelect, 'keydown')
    globalEvents.off($xeTableSelect, 'blur')
    globalEvents.off($xeTableSelect, 'resize')
    globalEvents.off($xeTableSelect, 'scroll')
    XEUtils.assign(reactData, createReactData())
    XEUtils.assign(internalData, createInternalData())
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
