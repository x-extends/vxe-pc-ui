import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getEventTargetNode, isScale, toCssUnit, addClass, removeClass } from '../../ui/src/dom'
import { getLastZIndex, nextZIndex, getSubLastZIndex, nextSubZIndex, getFuncText, handleBooleanDefaultValue, getDefaultConfig } from '../../ui/src/utils'
import { getSlotVNs, handleEmitModelVal } from '../../ui/src/vn'
import { createComponentLog } from '../../ui/src/log'
import { allActiveModals } from './store'
import VxeButtonComponent from '../../button'
import VxeLoadingComponent from '../../loading'
import VxeScrollbarComponent from '../../scrollbar'

import type {
  VxeModalConstructor,
  VxeModalPropTypes,
  ModalReactData,
  ModalInternalData,
  VxeModalMethods,
  ModalEventTypes,
  VxeModalEmits,
  VxeComponentSizeType,
  VxeComponentPermissionInfo,
  ValueOf,
  VxeButtonConstructor,
  VxeDrawerConstructor,
  VxeDrawerMethods,
  VxeFormConstructor,
  VxeFormPrivateMethods,
  VxeComponentIsVScrollbar,
  VxeDBStore
} from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods } from '../../../types/components/table'

const { getConfig, getIcon, getI18n, dbUtils, popperUtils, globalEvents, GLOBAL_EVENT_KEYS, createEvent, globalMixins, renderEmptyElement } = VxeUI

const { warnLog, errLog } = createComponentLog('modal')

function createInternalData(): ModalInternalData {
  return {
    // msgTimeout: undefined,
    isMoveStatus: false
  }
}

function createReactData(): ModalReactData {
  return {
    initialized: false,
    visible: false,
    contentVisible: false,
    modalTop: 0,
    modalZindex: 0,
    prevZoomStatus: '',
    zoomStatus: '',
    revertLocat: null,
    prevLocat: null,
    firstOpen: true,
    resizeFlag: 1
  }
}

const msgQueue: VxeModalConstructor[] = []
const notifyQueue: VxeModalConstructor[] = []

const lockScrollAttrKey = 'data-vxe-lock-scroll'
const lockScrollCssWidthKey = '--vxe-ui-modal-lock-scroll-view-width'

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeModal',
  mixins: [globalMixins.sizeMixin, globalMixins.vScrollbarMixin, globalMixins.permissionMixin],
  props: {
    value: Boolean as PropType<VxeModalPropTypes.ModelValue>,
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeModalPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeModalPropTypes.PermissionMethod>,
    id: String as PropType<VxeModalPropTypes.ID>,
    type: {
      type: String as PropType<VxeModalPropTypes.Type>,
      default: 'modal'
    },
    loading: {
      type: Boolean as PropType<VxeModalPropTypes.Loading>,
      default: null
    },
    status: String as PropType<VxeModalPropTypes.Status>,
    iconStatus: String as PropType<VxeModalPropTypes.IconStatus>,
    className: String as PropType<VxeModalPropTypes.ClassName>,
    top: {
      type: [Number, String] as PropType<VxeModalPropTypes.Top>,
      default: () => getConfig().modal.top
    },
    position: [String, Object] as PropType<VxeModalPropTypes.Position>,
    title: String as PropType<VxeModalPropTypes.Title>,
    duration: {
      type: [Number, String] as PropType<VxeModalPropTypes.Duration>,
      default: () => getConfig().modal.duration
    },
    content: [Number, String] as PropType<VxeModalPropTypes.Content>,
    useHtml: {
      type: Boolean as PropType<VxeModalPropTypes.UseHtml>,
      default: () => getConfig().modal.useHtml
    },
    showCancelButton: {
      type: Boolean as PropType<VxeModalPropTypes.ShowCancelButton>,
      default: null
    },
    cancelButtonText: {
      type: String as PropType<VxeModalPropTypes.CancelButtonText>,
      default: () => getConfig().modal.cancelButtonText
    },
    showConfirmButton: {
      type: Boolean as PropType<VxeModalPropTypes.ShowConfirmButton>,
      default: () => getConfig().modal.showConfirmButton
    },
    confirmButtonText: {
      type: String as PropType<VxeModalPropTypes.ConfirmButtonText>,
      default: () => getConfig().modal.confirmButtonText
    },
    lockView: {
      type: Boolean as PropType<VxeModalPropTypes.LockView>,
      default: () => getConfig().modal.lockView
    },
    lockScroll: Boolean as PropType<VxeModalPropTypes.LockScroll>,
    mask: {
      type: Boolean as PropType<VxeModalPropTypes.Mask>,
      default: () => getConfig().modal.mask
    },
    maskClosable: {
      type: Boolean as PropType<VxeModalPropTypes.MaskClosable>,
      default: () => getConfig().modal.maskClosable
    },
    escClosable: {
      type: Boolean as PropType<VxeModalPropTypes.EscClosable>,
      default: () => getConfig().modal.escClosable
    },
    cancelClosable: {
      type: Boolean as PropType<VxeModalPropTypes.CancelClosable>,
      default: () => getConfig().modal.cancelClosable
    },
    confirmClosable: {
      type: Boolean as PropType<VxeModalPropTypes.ConfirmClosable>,
      default: () => getConfig().modal.confirmClosable
    },
    resize: Boolean as PropType<VxeModalPropTypes.Resize>,
    border: {
      type: Boolean as PropType<VxeModalPropTypes.Border>,
      default: () => getConfig().modal.border
    },
    showTitleBackground: {
      type: Boolean as PropType<VxeModalPropTypes.ShowTitleBackground>,
      default: () => getConfig().modal.showTitleBackground
    },
    showHeader: {
      type: Boolean as PropType<VxeModalPropTypes.ShowHeader>,
      default: () => getConfig().modal.showHeader
    },
    showFooter: {
      type: Boolean as PropType<VxeModalPropTypes.ShowFooter>,
      default: () => getConfig().modal.showFooter
    },
    preload: Boolean as PropType<VxeModalPropTypes.Preload>,
    /**
     * 已废弃，请使用 showMaximize 和 showMinimize
     * @deprecated
     */
    showZoom: Boolean as PropType<VxeModalPropTypes.ShowZoom>,
    zoomConfig: Object as PropType<VxeModalPropTypes.ZoomConfig>,
    showMaximize: {
      type: Boolean as PropType<VxeModalPropTypes.ShowMaximize>,
      default: () => handleBooleanDefaultValue(getConfig().modal.showMaximize)
    },
    showMinimize: {
      type: Boolean as PropType<VxeModalPropTypes.ShowMinimize>,
      default: () => handleBooleanDefaultValue(getConfig().modal.showMinimize)
    },
    showClose: {
      type: Boolean as PropType<VxeModalPropTypes.ShowClose>,
      default: () => getConfig().modal.showClose
    },
    dblclickZoom: {
      type: Boolean as PropType<VxeModalPropTypes.DblclickZoom>,
      default: () => getConfig().modal.dblclickZoom
    },
    width: {
      type: [Number, String] as PropType<VxeModalPropTypes.Width>,
      default: () => getConfig().modal.width
    },
    height: {
      type: [Number, String] as PropType<VxeModalPropTypes.Height>,
      default: () => getConfig().modal.height
    },
    minWidth: {
      type: [Number, String] as PropType<VxeModalPropTypes.MinWidth>,
      default: () => getConfig().modal.minWidth
    },
    minHeight: {
      type: [Number, String] as PropType<VxeModalPropTypes.MinHeight>,
      default: () => getConfig().modal.minHeight
    },
    zIndex: Number as PropType<VxeModalPropTypes.ZIndex>,
    marginSize: {
      type: [Number, String] as PropType<VxeModalPropTypes.MarginSize>,
      default: () => getConfig().modal.marginSize
    },
    fullscreen: {
      type: Boolean as PropType<VxeModalPropTypes.Fullscreen>,
      default: () => getConfig().modal.fullscreen
    },
    draggable: {
      type: Boolean as PropType<VxeModalPropTypes.Draggable>,
      default: () => getConfig().modal.draggable
    },
    remember: {
      type: Boolean,
      default: () => getConfig().modal.remember
    },
    destroyOnClose: {
      type: Boolean as PropType<VxeModalPropTypes.DestroyOnClose>,
      default: () => getConfig().modal.destroyOnClose
    },
    showTitleOverflow: {
      type: Boolean as PropType<VxeModalPropTypes.ShowTitleOverflow>,
      default: () => getConfig().modal.showTitleOverflow
    },
    transfer: {
      type: Boolean as PropType<VxeModalPropTypes.Transfer>,
      default: () => getConfig().modal.transfer
    },
    appendTo: {
      type: [String, Function] as PropType<VxeModalPropTypes.AppendTo>,
      default: () => getConfig().modal.appendTo
    },
    isWithinAppendTo: {
      type: Boolean as PropType<VxeModalPropTypes.IsWithinAppendTo>,
      default: () => getConfig().modal.isWithinAppendTo
    },
    storage: {
      type: Boolean as PropType<VxeModalPropTypes.Storage>,
      default: () => getConfig().modal.storage
    },
    storeDriver: {
      type: String as PropType<VxeModalPropTypes.StoreDriver>,
      default: () => getConfig().modal.storeDriver
    },
    storageKey: {
      type: String as PropType<VxeModalPropTypes.StorageKey>,
      default: () => getConfig().modal.storageKey
    },
    padding: {
      type: Boolean as PropType<VxeModalPropTypes.Padding>,
      default: () => getConfig().modal.padding
    },
    size: {
      type: String as PropType<VxeModalPropTypes.Size>,
      default: () => getConfig().modal.size || getConfig().size
    },
    beforeHideMethod: Function as PropType<VxeModalPropTypes.BeforeHideMethod>,
    slots: Object as PropType<VxeModalPropTypes.Slots>,
    useScrollbar: {
      type: Boolean as PropType<VxeModalPropTypes.UseScrollbar>,
      default: () => getDefaultConfig(getConfig().modal.useScrollbar, getConfig().useScrollbar)
    },
    scrollbarConfig: Object as PropType<VxeModalPropTypes.ScrollbarConfig>,

    /**
     * 已废弃
     * @deprecated
     */
    message: [Number, String] as PropType<VxeModalPropTypes.Message>,
    /**
     * 已废弃
     * @deprecated
     */
    animat: {
      type: Boolean as PropType<VxeModalPropTypes.Animat>,
      default: () => getConfig().modal.animat
    }
  },
  inject: {
    $xeParentModal: {
      from: '$xeModal',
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
    }
  },
  provide() {
    const $xeModal = this
    return {
      $xeModal
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData = createReactData()
    return {
      ...({} as {
        internalData: ModalInternalData
      }),
      xID,
      reactData,

      posStoreDB: null as unknown as VxeDBStore<string>
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      computeIsVScrollbar(): VxeComponentIsVScrollbar
      $xeParentModal(): (VxeModalConstructor & VxeModalMethods) | null
      $xeDrawer(): (VxeDrawerConstructor & VxeDrawerMethods) | null
      $xeTable(): (VxeTableConstructor & VxeTablePrivateMethods) | null
      $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
    }),
    computeBtnTransfer() {
      const $xeSelect = this
      const props = $xeSelect
      const $xeTable = $xeSelect.$xeTable
      const $xeParentModal = $xeSelect.$xeParentModal
      const $xeDrawer = $xeSelect.$xeDrawer
      const $xeForm = $xeSelect.$xeForm

      const { transfer } = props
      if (transfer === null) {
        const globalTransfer = getConfig().select.transfer
        if (XEUtils.isBoolean(globalTransfer)) {
          return globalTransfer
        }
        if ($xeTable || $xeParentModal || $xeDrawer || $xeForm) {
          return true
        }
      }
      return transfer
    },
    computeIsMsg() {
      const $xeModal = this
      const props = $xeModal

      const { type } = props
      return type === 'message' || type === 'notification'
    },
    computeIsModal() {
      const $xeModal = this
      const props = $xeModal

      return props.type === 'modal'
    },
    computeIsMinimizeStatus() {
      const $xeModal = this
      const reactData = $xeModal.reactData as ModalReactData

      return reactData.zoomStatus === 'minimize'
    },
    computeIsMaximizeStatus() {
      const $xeModal = this
      const reactData = $xeModal.reactData as ModalReactData

      return reactData.zoomStatus === 'maximize'
    },
    computeZoomOpts() {
      const $xeModal = this
      const props = $xeModal

      return Object.assign({}, getConfig().modal.zoomConfig, props.zoomConfig)
    },
    computeScrollbarOpts() {
      const $xeModal = this
      const props = $xeModal

      return Object.assign({}, getConfig().modal.scrollbarConfig, props.scrollbarConfig)
    },
    computeScrollbarProps() {
      const $xeModal = this

      const scrollbarOpts = $xeModal.computeScrollbarOpts as VxeModalPropTypes.ScrollbarConfig
      const { viewClassName, viewInnerClassName } = scrollbarOpts
      return {
        width: scrollbarOpts.width,
        height: scrollbarOpts.height,
        autoHide: scrollbarOpts.autoHide,
        visible: scrollbarOpts.visible,
        xConfig: scrollbarOpts.xConfig,
        yConfig: scrollbarOpts.yConfig,
        className: scrollbarOpts.className,
        viewAttrs: scrollbarOpts.viewAttrs,
        viewClassName: 'vxe-modal--scrollbar-content-view' + (viewClassName ? ' ' + viewClassName : ''),
        viewInnerClassName: 'vxe-modal--scrollbar-content-inner' + (viewClassName ? ' ' + viewInnerClassName : '')
      }
    }
  },
  watch: {
    width() {
      const $xeModal = this

      $xeModal.recalculate()
    },
    height() {
      const $xeModal = this

      $xeModal.recalculate()
    },
    value(val) {
      const $xeModal = this

      if (val) {
        $xeModal.openModal()
      } else {
        $xeModal.closeModal('model')
      }
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeModalEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeModal = this
      $xeModal.$emit(type, createEvent(evnt, { $modal: $xeModal }, params))
    },
    emitModel(value: any) {
      const $xeModal = this

      $xeModal.$emit('input', value)
      handleEmitModelVal($xeModal, value)
    },
    callSlot(slotFunc: ((params: any, h: CreateElement) => any) | string | null, params: any, h: CreateElement) {
      const $xeModal = this
      const slots = $xeModal.$scopedSlots

      if (slotFunc) {
        if (XEUtils.isString(slotFunc)) {
          slotFunc = slots[slotFunc] || null
        }
        if (XEUtils.isFunction(slotFunc)) {
          return getSlotVNs(slotFunc.call($xeModal, params, h))
        }
      }
      return []
    },
    open() {
      const $xeModal = this

      return $xeModal.openModal()
    },
    close() {
      const $xeModal = this

      return $xeModal.closeModal('close')
    },
    getBox() {
      const $xeModal = this

      const boxElem = $xeModal.$refs.refModalBox as HTMLDivElement
      return boxElem
    },
    getPosition() {
      const $xeModal = this

      const isMsg = $xeModal.computeIsMsg
      if (!isMsg) {
        const boxElem = $xeModal.getBox()
        if (boxElem) {
          return {
            top: boxElem.offsetTop,
            left: boxElem.offsetLeft
          }
        }
      }
      return null
    },
    setPosition(top?: number, left?: number) {
      const $xeModal = this

      const isMsg = $xeModal.computeIsMsg
      if (!isMsg) {
        const boxElem = $xeModal.getBox()
        if (boxElem) {
          if (XEUtils.isNumber(top)) {
            boxElem.style.top = `${top}px`
          }
          if (XEUtils.isNumber(left)) {
            boxElem.style.left = `${left}px`
          }
        }
      }
      return $xeModal.$nextTick()
    },
    isMinimized() {
      const $xeModal = this
      const reactData = $xeModal.reactData

      return reactData.zoomStatus === 'minimize'
    },
    isMaximized() {
      const $xeModal = this
      const reactData = $xeModal.reactData

      return reactData.zoomStatus === 'maximize'
    },
    zoom() {
      const $xeModal = this

      return $xeModal.handleZoom()
    },
    minimize() {
      const $xeModal = this
      const reactData = $xeModal.reactData

      const { visible } = reactData
      const isModal = $xeModal.computeIsModal
      if (!isModal || !visible) {
        return Promise.resolve({
          status: false
        })
      }
      return $xeModal.handleMinimize()
    },
    maximize() {
      const $xeModal = this
      const reactData = $xeModal.reactData

      const { visible } = reactData
      const isModal = $xeModal.computeIsModal
      if (!isModal || !visible) {
        return Promise.resolve({
          status: false
        })
      }
      return $xeModal.handleMaximize()
    },
    revert() {
      const $xeModal = this
      const reactData = $xeModal.reactData

      const { visible } = reactData
      const isModal = $xeModal.computeIsModal
      if (!isModal || !visible) {
        return Promise.resolve({
          status: false
        })
      }
      return $xeModal.handleRevert()
    },
    recalculate() {
      const $xeModal = this
      const props = $xeModal

      const { width, height, minWidth, minHeight } = props
      const isMsg = $xeModal.computeIsMsg
      const isMinimizeStatus = $xeModal.computeIsMinimizeStatus
      const boxElem = $xeModal.getBox()
      if (boxElem) {
        boxElem.style.width = width ? toCssUnit(width) : ''
        boxElem.style.height = height ? toCssUnit(height) : ''
        boxElem.style.minWidth = !isMsg && !isMinimizeStatus && minWidth ? (isScale(minWidth) ? (minWidth as string) : toCssUnit(minWidth)) : ''
        boxElem.style.minHeight = !isMsg && !isMinimizeStatus && minHeight ? (isScale(minHeight) ? (minHeight as string) : toCssUnit(minHeight)) : ''
      }
      return $xeModal.$nextTick()
    },
    updateZindex() {
      const $xeModal = this
      const props = $xeModal
      const reactData = $xeModal.reactData

      const { zIndex } = props
      const { modalZindex } = reactData
      if (zIndex) {
        reactData.modalZindex = zIndex
      } else {
        const isMsg = $xeModal.computeIsMsg
        if (isMsg) {
          if (modalZindex < getSubLastZIndex()) {
            reactData.modalZindex = nextSubZIndex()
          }
        } else {
          if (modalZindex < getLastZIndex()) {
            reactData.modalZindex = nextZIndex()
          }
        }
      }
    },
    updatePosition() {
      const $xeModal = this
      const props = $xeModal

      return $xeModal.$nextTick().then(() => {
        const { position, isWithinAppendTo } = props
        const el = $xeModal.$refs.refElem as HTMLDivElement
        const boxElem = $xeModal.getBox()
        if (!boxElem) {
          return
        }
        const parentWrapperEl = popperUtils.getWrapperElement(isWithinAppendTo ? el : document.body)
        if (!parentWrapperEl) {
          return
        }
        const clientVisibleWidth = parentWrapperEl.clientWidth
        const clientVisibleHeight = parentWrapperEl.clientHeight
        const marginSize = XEUtils.toNumber(props.marginSize)
        const isPosCenter = position === 'center'
        const { top, left } = XEUtils.isString(position) ? { top: position, left: position } : Object.assign({}, position)
        const topCenter = isPosCenter || top === 'center'
        const leftCenter = isPosCenter || left === 'center'
        let posTop = ''
        let posLeft = ''
        if (left && !leftCenter) {
          posLeft = toCssUnit(left)
        } else {
          posLeft = `${Math.max(marginSize, clientVisibleWidth / 2 - boxElem.offsetWidth / 2)}px`
        }
        if (top && !topCenter) {
          posTop = toCssUnit(top)
        } else {
          posTop = `${Math.max(marginSize, clientVisibleHeight / 2 - boxElem.offsetHeight / 2)}px`
        }
        boxElem.style.top = posTop
        boxElem.style.left = posLeft
      })
    },
    updateStyle() {
      const $xeModal = this
      const props = $xeModal

      $xeModal.$nextTick(() => {
        const { type } = props
        const queueList = type === 'notification' ? notifyQueue : msgQueue
        let offsetTop = 0
        queueList.forEach((comp) => {
          const boxElem = comp.getBox()
          if (boxElem) {
            offsetTop += XEUtils.toNumber(comp.top)
            comp.reactData.modalTop = offsetTop
            offsetTop += boxElem.clientHeight
          }
        })
      })
    },
    removeActiveQueue() {
      const $xeModal = this

      if (allActiveModals.indexOf($xeModal as VxeModalConstructor) > -1) {
        XEUtils.remove(allActiveModals, (item) => item === $xeModal)
      }
    },
    removeMsgQueue() {
      const $xeModal = this
      const props = $xeModal

      const { type } = props
      const queueList = type === 'notification' ? notifyQueue : msgQueue
      if (queueList.indexOf($xeModal as VxeModalConstructor) > -1) {
        XEUtils.remove(queueList, (comp) => comp === $xeModal)
      }
      $xeModal.updateStyle()
    },
    closeModal(type: ModalEventTypes) {
      const $xeModal = this
      const props = $xeModal
      const reactData = $xeModal.reactData

      const { remember } = props
      const { visible } = reactData
      const isMsg = $xeModal.computeIsMsg
      const beforeHideFn = props.beforeHideMethod || getConfig().modal.beforeHideMethod
      const params = { type }
      if (visible) {
        Promise.resolve(beforeHideFn ? beforeHideFn(params) : null)
          .then((rest) => {
            if (!XEUtils.isError(rest)) {
              const el = $xeModal.$refs.refElem as HTMLDivElement
              if (el) {
                el.setAttribute('data-effect', 'y')
              }
              if (isMsg) {
                $xeModal.removeMsgQueue()
              }
              reactData.contentVisible = false
              if (!remember) {
                $xeModal.handleRevert()
              }
              $xeModal.removeActiveQueue()
              $xeModal.dispatchEvent('before-hide', params, null)
              setTimeout(() => {
                reactData.visible = false
                $xeModal.emitModel(false)
                $xeModal.dispatchEvent('hide', params, null)
              }, 200)
              $xeModal.removeBodyLockScroll()
              setTimeout(() => {
                const el = $xeModal.$refs.refElem as HTMLDivElement
                if (el) {
                  el.removeAttribute('data-effect')
                }
              }, 350)
            }
          })
          .catch((e) => e)
      }
      return $xeModal.$nextTick()
    },
    closeEvent(evnt: Event) {
      const $xeModal = this

      const type = 'close'
      $xeModal.dispatchEvent(type, { type }, evnt)
      $xeModal.closeModal(type)
    },
    confirmEvent(evnt: Event) {
      const $xeModal = this
      const props = $xeModal

      const { confirmClosable } = props
      const type = 'confirm'
      $xeModal.dispatchEvent(type, { type }, evnt)
      if (confirmClosable) {
        $xeModal.closeModal(type)
      }
    },
    cancelEvent(evnt: Event) {
      const $xeModal = this
      const props = $xeModal

      const { cancelClosable } = props
      const type = 'cancel'
      $xeModal.dispatchEvent(type, { type }, evnt)
      if (cancelClosable) {
        $xeModal.closeModal(type)
      }
    },
    getStorageMap(key: string, id: string): Promise<string> {
      const $xeModal = this
      const posStoreDB = $xeModal.posStoreDB

      // if (posStoreDB) {
      return posStoreDB.getById(id).then((dbRest) => (dbRest ? dbRest.data : ''))
      // }
      // // 已废弃，兼容旧版本
      // return new Promise<string>(resolve => {
      //   const version = getConfig().version
      //   const rest = XEUtils.toStringJSON(localStorage.getItem(key) || '')
      //   const maps = rest && rest._v === version ? rest : { _v: version }
      //   resolve(maps[id] || '')
      // })
    },
    saveStorageMap(id: string, posStorage: any) {
      const $xeModal = this
      // const props = $xeModal
      const posStoreDB = $xeModal.posStoreDB

      // const { storageKey } = props
      // if (posStoreDB) {
      return posStoreDB.updateById(id, posStorage)
      // }
      // // 已废弃，兼容旧版本
      // const version = getConfig().version
      // const rest = XEUtils.toStringJSON(localStorage.getItem(storageKey) || '')
      // const posStorageMap = rest && rest._v === version ? rest : { _v: version }
      // posStorageMap[id] = posStorage
      // localStorage.setItem(storageKey, XEUtils.toJSONString(posStorageMap))
      // return Promise.resolve()
    },
    restorePosStorage(posStorage: string) {
      const $xeModal = this
      const reactData = $xeModal.reactData

      if (posStorage) {
        const boxElem = $xeModal.getBox()
        const [left, top, width, height, zoomLeft, zoomTop, zoomWidth, zoomHeight] = posStorage.split(',')
        if (boxElem) {
          if (left) {
            boxElem.style.left = `${left}px`
          }
          if (top) {
            boxElem.style.top = `${top}px`
          }
          if (width) {
            boxElem.style.width = `${width}px`
          }
          if (height) {
            boxElem.style.height = `${height}px`
          }
        }
        if (zoomLeft && zoomTop) {
          reactData.revertLocat = {
            left: XEUtils.toNumber(zoomLeft),
            top: XEUtils.toNumber(zoomTop),
            width: XEUtils.toNumber(zoomWidth),
            height: XEUtils.toNumber(zoomHeight)
          }
        }
      }
    },
    addMsgQueue() {
      const $xeModal = this
      const props = $xeModal

      const { type } = props
      const queueList = type === 'notification' ? notifyQueue : msgQueue
      if (queueList.indexOf($xeModal as VxeModalConstructor) === -1) {
        queueList.push($xeModal as VxeModalConstructor)
      }
      $xeModal.updateStyle()
    },
    savePosStorage() {
      const $xeModal = this
      const props = $xeModal
      const reactData = $xeModal.reactData

      const { id, storage } = props
      const { zoomStatus, revertLocat } = reactData
      if (zoomStatus) {
        return
      }
      if (id && storage) {
        const boxElem = $xeModal.getBox()
        if (!boxElem) {
          return
        }
        const posStorage = [boxElem.style.left, boxElem.style.top, boxElem.clientWidth, boxElem.clientHeight, ...(revertLocat ? [revertLocat.left, revertLocat.top, revertLocat.width, revertLocat.height] : [])].map((val) => (val ? XEUtils.toNumber(val) : '')).join(',')
        $xeModal.saveStorageMap(id, posStorage)
      }
    },
    handleMinimize() {
      const $xeModal = this
      const props = $xeModal
      const reactData = $xeModal.reactData

      const { isWithinAppendTo } = props
      const zoomOpts = $xeModal.computeZoomOpts
      const { minimizeLayout, minimizeMaxSize, minimizeHorizontalOffset, minimizeVerticalOffset, minimizeOffsetMethod } = zoomOpts
      const isHorizontalLayout = minimizeLayout === 'horizontal'
      const prevZoomStatus = reactData.zoomStatus
      const hlMList: VxeModalConstructor[] = []
      const vlMList: VxeModalConstructor[] = []
      allActiveModals.forEach((item) => {
        if (item.xID !== $xeModal.xID && item.type === 'modal' && item.reactData.zoomStatus === 'minimize') {
          const itemZoomOpts = item.computeZoomOpts
          if (itemZoomOpts.minimizeLayout === 'horizontal') {
            hlMList.push(item)
          } else {
            vlMList.push(item)
          }
        }
      })
      const mList = isHorizontalLayout ? hlMList : vlMList
      // 如果配置最小化最大数量
      if (minimizeMaxSize && mList.length >= minimizeMaxSize) {
        if (VxeUI.modal) {
          VxeUI.modal.message({
            status: 'error',
            content: getI18n('vxe.modal.miniMaxSize', [minimizeMaxSize])
          })
        }
        return Promise.resolve({
          status: false
        })
      }
      reactData.prevZoomStatus = prevZoomStatus
      reactData.zoomStatus = 'minimize'
      return $xeModal.$nextTick().then(() => {
        const el = $xeModal.$refs.refElem as HTMLDivElement
        const boxElem = $xeModal.getBox()
        if (!boxElem) {
          return {
            status: false
          }
        }
        const headerEl = $xeModal.$refs.refHeaderElem as HTMLDivElement
        if (!headerEl) {
          return {
            status: false
          }
        }
        const parentWrapperEl = popperUtils.getWrapperElement(isWithinAppendTo ? el : document.body)
        if (!parentWrapperEl) {
          return {
            status: false
          }
        }
        const visibleHeight = parentWrapperEl.clientHeight
        // 如果当前处于复原状态
        if (!prevZoomStatus) {
          reactData.revertLocat = {
            top: boxElem.offsetTop,
            left: boxElem.offsetLeft,
            width: boxElem.offsetWidth + (boxElem.style.width ? 0 : 1),
            height: boxElem.offsetHeight + (boxElem.style.height ? 0 : 1)
          }
        }
        const targetModal = XEUtils[isHorizontalLayout ? 'max' : 'min'](mList, ($modal) => {
          const boxElem = $modal.getBox()
          return boxElem ? XEUtils.toNumber(boxElem.style[isHorizontalLayout ? 'left' : 'top']) : 0
        })
        let targetTop = visibleHeight - headerEl.offsetHeight - 16
        let targetLeft = 16
        if (targetModal) {
          const minBoxElem = targetModal.getBox()
          if (minBoxElem) {
            const boxLeft = XEUtils.toNumber(minBoxElem.style.left)
            const boxTop = XEUtils.toNumber(minBoxElem.style.top)
            let offsetObj: {
              top?: number
              left?: number
            } = {}
            if (isHorizontalLayout) {
              offsetObj = Object.assign({}, minimizeHorizontalOffset)
            } else {
              offsetObj = Object.assign({}, minimizeVerticalOffset)
            }
            targetLeft = boxLeft + XEUtils.toNumber(offsetObj.left)
            targetTop = boxTop + XEUtils.toNumber(offsetObj.top)
            if (minimizeOffsetMethod) {
              offsetObj = minimizeOffsetMethod({
                $modal: $xeModal as VxeModalConstructor,
                left: targetLeft,
                top: targetTop
              })
              targetLeft = XEUtils.toNumber(offsetObj.left)
              targetTop = XEUtils.toNumber(offsetObj.top)
            }
          }
        }
        Object.assign(boxElem.style, {
          top: `${targetTop}px`,
          left: `${targetLeft}px`,
          width: '200px',
          height: `${headerEl.offsetHeight}px`,
          minHeight: '',
          minWidth: ''
        })
        $xeModal.savePosStorage()
        return {
          status: true
        }
      })
    },
    handleMaximize() {
      const $xeModal = this
      const props = $xeModal
      const reactData = $xeModal.reactData

      const { isWithinAppendTo } = props
      const prevZoomStatus = reactData.zoomStatus
      reactData.prevZoomStatus = prevZoomStatus
      reactData.zoomStatus = 'maximize'
      return $xeModal.$nextTick().then(() => {
        const boxElem = $xeModal.getBox()
        if (boxElem) {
          // 如果当前处于复原状态
          if (!prevZoomStatus) {
            const el = $xeModal.$refs.refElem as HTMLDivElement
            const parentWrapperEl = popperUtils.getWrapperElement(isWithinAppendTo ? el : document.body)
            if (!parentWrapperEl) {
              return {
                status: false
              }
            }
            const clientVisibleWidth = parentWrapperEl.clientWidth
            const clientVisibleHeight = parentWrapperEl.clientHeight
            const marginSize = XEUtils.toNumber(props.marginSize)
            reactData.revertLocat = {
              top: Math.max(marginSize, clientVisibleHeight / 2 - boxElem.offsetHeight / 2),
              left: Math.max(marginSize, clientVisibleWidth / 2 - boxElem.offsetWidth / 2),
              width: boxElem.offsetWidth + (boxElem.style.width ? 0 : 1),
              height: boxElem.offsetHeight + (boxElem.style.height ? 0 : 1)
            }
          }
          Object.assign(boxElem.style, {
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            minHeight: '',
            minWidth: ''
          })
        }
        $xeModal.savePosStorage()
      })
    },
    handleMsgAutoClose() {
      const $xeModal = this
      const props = $xeModal
      const internalData = $xeModal.internalData

      const { duration } = props
      if (duration !== -1) {
        internalData.msgTimeout = setTimeout(() => $xeModal.closeModal('close'), XEUtils.toNumber(duration))
      }
    },
    removeBodyLockScroll() {
      const $xeModal = this
      const xID = $xeModal.xID

      const htmlElem = document.documentElement
      const lockData = htmlElem.getAttribute(lockScrollAttrKey)
      if (lockData) {
        const lockList = lockData.split(',').filter((key) => key !== xID)
        if (lockList.length) {
          htmlElem.setAttribute(lockScrollAttrKey, lockList.join(','))
        } else {
          htmlElem.removeAttribute(lockScrollAttrKey)
          htmlElem.style.removeProperty(lockScrollCssWidthKey)
        }
      }
    },
    addBodyLockScroll() {
      const $xeModal = this
      const props = $xeModal
      const xID = $xeModal.xID

      const { lockScroll } = props
      const isMsg = $xeModal.computeIsMsg
      if (lockScroll && !isMsg) {
        const htmlElem = document.documentElement
        const clientWidth = document.body.clientWidth
        const lockData = htmlElem.getAttribute(lockScrollAttrKey)
        const lockList = lockData ? lockData.split(',') : []
        if (!lockList.includes(xID)) {
          lockList.push(xID)
          htmlElem.setAttribute(lockScrollAttrKey, lockList.join(','))
        }
        htmlElem.style.setProperty(lockScrollCssWidthKey, `${clientWidth}px`)
      }
    },
    openModal() {
      const $xeModal = this
      const permissionInfo = $xeModal.computePermissionInfo
      if (!permissionInfo.visible || permissionInfo.disabled) {
        return
      }
      const props = $xeModal
      const reactData = $xeModal.reactData
      const internalData = $xeModal.internalData

      const { storageKey, id, remember, showFooter, fullscreen, appendTo } = props
      const { initialized, visible } = reactData
      const isMsg = $xeModal.computeIsMsg
      const isModal = $xeModal.computeIsModal
      const btnTransfer = $xeModal.computeBtnTransfer
      if (!initialized) {
        reactData.initialized = true
        if (btnTransfer) {
          const panelElem = $xeModal.$refs.refElem as HTMLDivElement
          const appendWrapperEl = popperUtils.getAppendElement(appendTo)
          if (appendWrapperEl) {
            appendWrapperEl.appendChild(panelElem)
          }
        }
      }
      if (!visible) {
        $xeModal.addBodyLockScroll()
        internalData.isMoveStatus = false
        reactData.visible = true
        reactData.contentVisible = false
        $xeModal.updateZindex()
        allActiveModals.push($xeModal as VxeModalConstructor)
        setTimeout(() => {
          reactData.contentVisible = true
          $xeModal.$nextTick(() => {
            if (!(isModal && fullscreen)) {
              $xeModal.recalculate()
            }
            if (showFooter) {
              const confirmBtn = $xeModal.$refs.refConfirmBtn as unknown as VxeButtonConstructor
              const cancelBtn = $xeModal.$refs.refCancelBtn as unknown as VxeButtonConstructor
              const operBtn = confirmBtn || cancelBtn
              if (operBtn) {
                operBtn.focus()
              }
            }
            const type = ''
            const params = { type }
            $xeModal.emitModel(true)
            $xeModal.dispatchEvent('show', params, null)
          })
        }, 10)
        if (isMsg) {
          $xeModal.addMsgQueue()
          $xeModal.handleMsgAutoClose()
        } else {
          $xeModal.$nextTick(() => {
            const { firstOpen } = reactData
            const el = $xeModal.$refs.refElem as HTMLDivElement
            if (el) {
              el.setAttribute('data-effect', 'y')
            }
            if (firstOpen) {
              reactData.firstOpen = false
              if (storageKey && id) {
                $xeModal.getStorageMap(storageKey, id).then((posStorage) => {
                  if (posStorage) {
                    $xeModal.restorePosStorage(posStorage)
                  } else {
                    if (isModal && fullscreen) {
                      $xeModal.$nextTick(() => $xeModal.handleMaximize())
                    } else {
                      $xeModal.recalculate()
                      $xeModal.updatePosition().then(() => {
                        setTimeout(() => $xeModal.updatePosition(), 20)
                      })
                    }
                  }
                })
              } else {
                if (isModal && fullscreen) {
                  $xeModal.$nextTick(() => $xeModal.handleMaximize())
                } else {
                  $xeModal.recalculate()
                  $xeModal.updatePosition().then(() => {
                    setTimeout(() => $xeModal.updatePosition(), 20)
                  })
                }
              }
            } else {
              if (!remember) {
                $xeModal.recalculate()
                $xeModal.updatePosition().then(() => {
                  setTimeout(() => $xeModal.updatePosition(), 20)
                })
              }
            }
          })
          setTimeout(() => {
            const el = $xeModal.$refs.refElem as HTMLDivElement
            if (el) {
              el.removeAttribute('data-effect')
            }
          }, 350)
        }
      }
      return $xeModal.$nextTick()
    },
    selfClickEvent(evnt: Event) {
      const $xeModal = this
      const props = $xeModal

      const el = $xeModal.$refs.refElem as HTMLDivElement
      if (props.maskClosable && evnt.target === el) {
        const type = 'mask'
        $xeModal.closeModal(type)
      }
    },
    selfMouseoverEvent() {
      const $xeModal = this
      const internalData = $xeModal.internalData

      const { msgTimeout } = internalData
      if (!msgTimeout) {
        return
      }
      const isMsg = $xeModal.computeIsMsg
      if (isMsg) {
        clearTimeout(msgTimeout)
        internalData.msgTimeout = undefined
      }
    },
    selfMouseoutEvent() {
      const $xeModal = this
      const internalData = $xeModal.internalData

      const { msgTimeout } = internalData
      if (!msgTimeout) {
        const isMsg = $xeModal.computeIsMsg
        if (isMsg) {
          $xeModal.handleMsgAutoClose()
        }
      }
    },
    handleGlobalKeydownEvent(evnt: KeyboardEvent) {
      const $xeModal = this

      const isEsc = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ESCAPE)
      if (isEsc) {
        const lastModal = XEUtils.max(
          allActiveModals.filter((item) => item.reactData.zoomStatus !== 'minimize'),
          (item) => item.reactData.modalZindex
        )
        // 多个时，只关掉最上层的窗口
        if (lastModal) {
          setTimeout(() => {
            if (lastModal === $xeModal && lastModal.escClosable) {
              const type = 'exit'
              $xeModal.dispatchEvent('close', { type }, evnt)
              $xeModal.closeModal(type)
            }
          }, 10)
        }
      }
    },
    handleGlobalResizeEvent() {
      const $xeModal = this
      const internalData = $xeModal.internalData

      if (!internalData.isMoveStatus) {
        $xeModal.updatePosition()
      }
    },
    handleRevert() {
      const $xeModal = this
      const reactData = $xeModal.reactData

      reactData.prevZoomStatus = reactData.zoomStatus
      reactData.zoomStatus = ''
      return $xeModal.$nextTick().then(() => {
        const { revertLocat } = reactData
        if (revertLocat) {
          const boxElem = $xeModal.getBox()
          reactData.revertLocat = null
          if (boxElem) {
            Object.assign(boxElem.style, {
              top: `${revertLocat.top}px`,
              left: `${revertLocat.left}px`,
              width: `${revertLocat.width}px`,
              height: `${revertLocat.height}px`
            })
          }
          $xeModal.savePosStorage()
          return $xeModal.$nextTick().then(() => {
            return {
              status: true
            }
          })
        }
        return {
          status: false
        }
      })
    },
    handleZoom(type?: 'minimize' | 'revert' | 'maximize') {
      const $xeModal = this
      const reactData = $xeModal.reactData

      const { zoomStatus } = reactData
      return new Promise((resolve) => {
        if (type) {
          if (type === 'maximize') {
            resolve($xeModal.handleMaximize())
            return
          }
          if (type === 'minimize') {
            resolve($xeModal.handleMinimize())
            return
          }
          resolve($xeModal.handleRevert())
          return
        }
        resolve(zoomStatus ? $xeModal.handleRevert() : $xeModal.handleMaximize())
      }).then(() => {
        return reactData.zoomStatus || 'revert'
      })
    },
    toggleZoomMinEvent(evnt: Event) {
      const $xeModal = this
      const reactData = $xeModal.reactData

      const { zoomStatus, prevZoomStatus } = reactData
      return $xeModal.handleZoom(zoomStatus === 'minimize' ? prevZoomStatus || 'revert' : 'minimize').then((type) => {
        const params = { type }
        $xeModal.dispatchEvent('zoom', params, evnt)
      })
    },
    toggleZoomMaxEvent(evnt: Event) {
      const $xeModal = this

      return $xeModal.handleZoom().then((type) => {
        const params = { type }
        $xeModal.dispatchEvent('zoom', params, evnt)
      })
    },
    boxMousedownEvent() {
      const $xeModal = this
      const reactData = $xeModal.reactData

      const { modalZindex } = reactData
      if (allActiveModals.some((comp) => comp.reactData.visible && comp.reactData.modalZindex > modalZindex)) {
        $xeModal.updateZindex()
      }
    },
    mousedownEvent(evnt: MouseEvent) {
      const $xeModal = this
      const props = $xeModal
      const reactData = $xeModal.reactData
      const internalData = $xeModal.internalData

      const { storage, isWithinAppendTo } = props
      const { zoomStatus } = reactData
      const marginSize = XEUtils.toNumber(props.marginSize)
      const boxElem = $xeModal.getBox()
      if (!boxElem) {
        return
      }
      if (zoomStatus !== 'maximize' && evnt.button === 0 && !getEventTargetNode(evnt, boxElem, 'trigger--btn').flag) {
        evnt.preventDefault()
        const el = $xeModal.$refs.refElem as HTMLDivElement
        const parentWrapperEl = popperUtils.getWrapperElement(isWithinAppendTo ? el : document.body)
        if (!parentWrapperEl) {
          return
        }
        const visibleWidth = parentWrapperEl.clientWidth
        const visibleHeight = parentWrapperEl.clientHeight
        const disX = evnt.clientX - boxElem.offsetLeft
        const disY = evnt.clientY - boxElem.offsetTop
        document.onmousemove = (evnt) => {
          evnt.preventDefault()
          const offsetWidth = boxElem.offsetWidth
          const offsetHeight = boxElem.offsetHeight
          const minX = marginSize
          const maxX = visibleWidth - offsetWidth - marginSize - 1
          const minY = marginSize
          const maxY = visibleHeight - offsetHeight - marginSize - 1
          let left = evnt.clientX - disX
          let top = evnt.clientY - disY
          if (left > maxX) {
            left = maxX
          }
          if (left < minX) {
            left = minX
          }
          if (top > maxY) {
            top = maxY
          }
          if (top < minY) {
            top = minY
          }
          boxElem.style.left = `${left}px`
          boxElem.style.top = `${top}px`
          addClass(boxElem, 'is--drag')
          $xeModal.$emit('move', createEvent(evnt, { type: 'move' }))
          internalData.isMoveStatus = true
          reactData.resizeFlag++
        }
        document.onmouseup = () => {
          document.onmousemove = null
          document.onmouseup = null
          if (storage) {
            $xeModal.$nextTick(() => {
              $xeModal.savePosStorage()
            })
          }
          reactData.resizeFlag++
          setTimeout(() => {
            removeClass(boxElem, 'is--drag')
          }, 50)
        }
      }
    },
    dragEvent(evnt: MouseEvent) {
      const $xeModal = this
      const props = $xeModal
      const reactData = $xeModal.reactData

      evnt.preventDefault()
      const { minWidth, minHeight, storage, isWithinAppendTo } = props
      const el = $xeModal.$refs.refElem as HTMLDivElement
      const parentWrapperEl = popperUtils.getWrapperElement(isWithinAppendTo ? el : document.body)
      if (!parentWrapperEl) {
        return
      }
      const visibleWidth = parentWrapperEl.clientWidth
      const visibleHeight = parentWrapperEl.clientHeight
      const marginSize = XEUtils.toNumber(props.marginSize)
      const targetElem = evnt.target as HTMLSpanElement
      const type = targetElem.getAttribute('data-type')
      const dragMinWidth = isScale(minWidth) ? (XEUtils.toNumber(minWidth) * visibleWidth) / 100 : XEUtils.toNumber(minWidth)
      const dragMinHeight = isScale(minHeight) ? (XEUtils.toNumber(minHeight) * visibleHeight) / 100 : XEUtils.toNumber(minHeight)
      const maxWidth = visibleWidth
      const maxHeight = visibleHeight
      const boxElem = $xeModal.getBox()
      const clientWidth = boxElem.clientWidth
      const clientHeight = boxElem.clientHeight
      const disX = evnt.clientX
      const disY = evnt.clientY
      const offsetTop = boxElem.offsetTop
      const offsetLeft = boxElem.offsetLeft
      const params = { type: 'resize' }
      document.onmousemove = (evnt) => {
        evnt.preventDefault()
        let dragLeft
        let dragTop
        let width
        let height
        switch (type) {
          case 'wl':
            dragLeft = disX - evnt.clientX
            width = dragLeft + clientWidth
            if (offsetLeft - dragLeft > marginSize) {
              if (width > dragMinWidth) {
                boxElem.style.width = `${width < maxWidth ? width : maxWidth}px`
                boxElem.style.left = `${offsetLeft - dragLeft}px`
              }
            }
            break
          case 'swst':
            dragLeft = disX - evnt.clientX
            dragTop = disY - evnt.clientY
            width = dragLeft + clientWidth
            height = dragTop + clientHeight
            if (offsetLeft - dragLeft > marginSize) {
              if (width > dragMinWidth) {
                boxElem.style.width = `${width < maxWidth ? width : maxWidth}px`
                boxElem.style.left = `${offsetLeft - dragLeft}px`
              }
            }
            if (offsetTop - dragTop > marginSize) {
              if (height > dragMinHeight) {
                boxElem.style.height = `${height < maxHeight ? height : maxHeight}px`
                boxElem.style.top = `${offsetTop - dragTop}px`
              }
            }
            break
          case 'swlb':
            dragLeft = disX - evnt.clientX
            dragTop = evnt.clientY - disY
            width = dragLeft + clientWidth
            height = dragTop + clientHeight
            if (offsetLeft - dragLeft > marginSize) {
              if (width > dragMinWidth) {
                boxElem.style.width = `${width < maxWidth ? width : maxWidth}px`
                boxElem.style.left = `${offsetLeft - dragLeft}px`
              }
            }
            if (offsetTop + height + marginSize < visibleHeight) {
              if (height > dragMinHeight) {
                boxElem.style.height = `${height < maxHeight ? height : maxHeight}px`
              }
            }
            break
          case 'st':
            dragTop = disY - evnt.clientY
            height = clientHeight + dragTop
            if (offsetTop - dragTop > marginSize) {
              if (height > dragMinHeight) {
                boxElem.style.height = `${height < maxHeight ? height : maxHeight}px`
                boxElem.style.top = `${offsetTop - dragTop}px`
              }
            }
            break
          case 'wr':
            dragLeft = evnt.clientX - disX
            width = dragLeft + clientWidth
            if (offsetLeft + width + marginSize < visibleWidth) {
              if (width > dragMinWidth) {
                boxElem.style.width = `${width < maxWidth ? width : maxWidth}px`
              }
            }
            break
          case 'sest':
            dragLeft = evnt.clientX - disX
            dragTop = disY - evnt.clientY
            width = dragLeft + clientWidth
            height = dragTop + clientHeight
            if (offsetLeft + width + marginSize < visibleWidth) {
              if (width > dragMinWidth) {
                boxElem.style.width = `${width < maxWidth ? width : maxWidth}px`
              }
            }
            if (offsetTop - dragTop > marginSize) {
              if (height > dragMinHeight) {
                boxElem.style.height = `${height < maxHeight ? height : maxHeight}px`
                boxElem.style.top = `${offsetTop - dragTop}px`
              }
            }
            break
          case 'selb':
            dragLeft = evnt.clientX - disX
            dragTop = evnt.clientY - disY
            width = dragLeft + clientWidth
            height = dragTop + clientHeight
            if (offsetLeft + width + marginSize < visibleWidth) {
              if (width > dragMinWidth) {
                boxElem.style.width = `${width < maxWidth ? width : maxWidth}px`
              }
            }
            if (offsetTop + height + marginSize < visibleHeight) {
              if (height > dragMinHeight) {
                boxElem.style.height = `${height < maxHeight ? height : maxHeight}px`
              }
            }
            break
          case 'sb':
            dragTop = evnt.clientY - disY
            height = dragTop + clientHeight
            if (offsetTop + height + marginSize < visibleHeight) {
              if (height > dragMinHeight) {
                boxElem.style.height = `${height < maxHeight ? height : maxHeight}px`
              }
            }
            break
        }
        addClass(boxElem, 'is--drag')
        if (storage) {
          $xeModal.savePosStorage()
        }
        $xeModal.dispatchEvent('resize', params, evnt)
      }
      document.onmouseup = () => {
        reactData.revertLocat = null
        document.onmousemove = null
        document.onmouseup = null
        setTimeout(() => {
          removeClass(boxElem, 'is--drag')
        }, 50)
      }
    },

    //
    // Render
    //
    renderTitles(h: CreateElement) {
      const $xeModal = this
      const props = $xeModal
      const slots = $xeModal.$scopedSlots
      const reactData = $xeModal.reactData

      const { slots: propSlots = {}, showClose, showZoom, showMaximize, showMinimize, title } = props
      const { zoomStatus } = reactData
      const titleSlot = slots.title || propSlots.title
      const cornerSlot = slots.corner || propSlots.corner
      const isMinimizeStatus = $xeModal.computeIsMinimizeStatus
      const isMaximizeStatus = $xeModal.computeIsMaximizeStatus
      return [
        h(
          'div',
          {
            class: 'vxe-modal--header-title'
          },
          titleSlot
            ? $xeModal.callSlot(
              titleSlot,
              {
                $modal: $xeModal,
                minimized: isMinimizeStatus,
                maximized: isMaximizeStatus
              },
              h
            )
            : title
              ? getFuncText(title)
              : getI18n('vxe.alert.title')
        ),
        h(
          'div',
          {
            class: 'vxe-modal--header-right'
          },
          [
            cornerSlot && !isMinimizeStatus
              ? h(
                'div',
                {
                  class: 'vxe-modal--corner-wrapper'
                },
                $xeModal.callSlot(cornerSlot, { $modal: $xeModal }, h)
              )
              : renderEmptyElement($xeModal),
            (XEUtils.isBoolean(showMinimize) ? showMinimize : showZoom)
              ? h(
                'div',
                {
                  class: ['vxe-modal--zoom-btn', 'trigger--btn'],
                  attrs: {
                    title: getI18n(`vxe.modal.zoom${zoomStatus === 'minimize' ? 'Out' : 'Min'}`)
                  },
                  on: {
                    click: $xeModal.toggleZoomMinEvent
                  }
                },
                [
                  h('i', {
                    class: zoomStatus === 'minimize' ? getIcon().MODAL_ZOOM_REVERT : getIcon().MODAL_ZOOM_MIN
                  })
                ]
              )
              : renderEmptyElement($xeModal),
            (XEUtils.isBoolean(showMaximize) ? showMaximize : showZoom) && zoomStatus !== 'minimize'
              ? h(
                'div',
                {
                  class: ['vxe-modal--zoom-btn', 'trigger--btn'],
                  attrs: {
                    title: getI18n(`vxe.modal.zoom${zoomStatus === 'maximize' ? 'Out' : 'In'}`)
                  },
                  on: {
                    click: $xeModal.toggleZoomMaxEvent
                  }
                },
                [
                  h('i', {
                    class: zoomStatus === 'maximize' ? getIcon().MODAL_ZOOM_OUT : getIcon().MODAL_ZOOM_IN
                  })
                ]
              )
              : renderEmptyElement($xeModal),
            showClose
              ? h(
                'div',
                {
                  class: ['vxe-modal--close-btn', 'trigger--btn'],
                  attrs: {
                    title: getI18n('vxe.modal.close')
                  },
                  on: {
                    click: $xeModal.closeEvent
                  }
                },
                [
                  h('i', {
                    class: getIcon().MODAL_CLOSE
                  })
                ]
              )
              : renderEmptyElement($xeModal)
          ]
        )
      ]
    },
    renderHeader(h: CreateElement) {
      const $xeModal = this
      const props = $xeModal
      const slots = $xeModal.$scopedSlots

      const { slots: propSlots = {}, showZoom, showMaximize, draggable } = props
      const headerSlot = slots.header || propSlots.header
      if (props.showHeader) {
        const headerOns: Record<string, any> = {}
        if (draggable) {
          headerOns.mousedown = $xeModal.mousedownEvent
        }
        if ((XEUtils.isBoolean(showMaximize) ? showMaximize : showZoom) && props.dblclickZoom && props.type === 'modal') {
          headerOns.dblclick = $xeModal.toggleZoomMaxEvent
        }
        return h(
          'div',
          {
            ref: 'refHeaderElem',
            class: [
              'vxe-modal--header',
              {
                'is--ellipsis': props.showTitleOverflow
              }
            ],
            on: headerOns
          },
          headerSlot ? $xeModal.callSlot(headerSlot, { $modal: $xeModal }, h) : $xeModal.renderTitles(h)
        )
      }
      return renderEmptyElement($xeModal)
    },
    renderBody(h: CreateElement) {
      const $xeModal = this
      const props = $xeModal
      const slots = $xeModal.$scopedSlots

      const { slots: propSlots = {}, status, message, iconStatus, useScrollbar, useHtml } = props
      const content = props.content || message
      const isMsg = $xeModal.computeIsMsg
      const scrollbarProps = $xeModal.computeScrollbarProps
      const defaultSlot = slots.default || propSlots.default
      const leftSlot = slots.left || propSlots.left
      const rightSlot = slots.right || propSlots.right
      const contVNs: VNode[] = []
      if (!isMsg && (status || iconStatus)) {
        contVNs.push(
          h(
            'div',
            {
              class: 'vxe-modal--status-wrapper'
            },
            [
              h('i', {
                class: ['vxe-modal--status-icon', iconStatus || getIcon()[`MODAL_${status}`.toLocaleUpperCase() as 'MODAL_SUCCESS' | 'MODAL_ERROR']]
              })
            ]
          )
        )
      }

      if (useHtml && !defaultSlot) {
        contVNs.push(
          useScrollbar
            ? h(VxeScrollbarComponent, {
              key: 'shc',
              class: 'vxe-modal--scrollbar-content',
              props: scrollbarProps,
              scopedSlots: {
                default() {
                  return [
                    h('div', {
                      class: 'vxe-modal--scrollbar-content-html',
                      domProps: {
                        innerHTML: getFuncText(content)
                      }
                    })
                  ]
                }
              }
            })
            : h('div', {
              key: 'hc',
              class: 'vxe-modal--content',
              domProps: {
                innerHTML: getFuncText(content)
              }
            })
        )
      } else {
        contVNs.push(
          useScrollbar
            ? h(VxeScrollbarComponent, {
              key: 'sdc',
              class: 'vxe-modal--scrollbar-content',
              props: scrollbarProps,
              scopedSlots: {
                default: () => (defaultSlot ? $xeModal.callSlot(defaultSlot, { $modal: $xeModal }, h) : getFuncText(content))
              }
            })
            : h(
              'div',
              {
                key: 'dc',
                class: 'vxe-modal--content'
              },
              defaultSlot ? $xeModal.callSlot(defaultSlot, { $modal: $xeModal }, h) : getFuncText(content)
            )
        )
      }

      return h(
        'div',
        {
          class: 'vxe-modal--body'
        },
        [
          leftSlot
            ? h(
              'div',
              {
                class: 'vxe-modal--body-left'
              },
              $xeModal.callSlot(leftSlot, { $modal: $xeModal }, h)
            )
            : renderEmptyElement($xeModal),
          h(
            'div',
            {
              class: 'vxe-modal--body-default'
            },
            contVNs
          ),
          rightSlot
            ? h(
              'div',
              {
                class: 'vxe-modal--body-right'
              },
              $xeModal.callSlot(rightSlot, { $modal: $xeModal }, h)
            )
            : renderEmptyElement($xeModal),
          isMsg
            ? renderEmptyElement($xeModal)
            : h(VxeLoadingComponent, {
              class: 'vxe-modal--loading',
              props: {
                value: props.loading
              }
            })
        ]
      )
    },
    renderDefaultFooter(h: CreateElement) {
      const $xeModal = this
      const props = $xeModal
      const slots = $xeModal.$scopedSlots

      const { slots: propSlots = {}, showCancelButton, showConfirmButton, type, loading } = props
      const lfSlot = slots.leftfoot || propSlots.leftfoot
      const rfSlot = slots.rightfoot || propSlots.rightfoot
      const btnVNs = []
      if (XEUtils.isBoolean(showCancelButton) ? showCancelButton : type === 'confirm') {
        btnVNs.push(
          h(VxeButtonComponent, {
            key: 1,
            ref: 'refCancelBtn',
            props: {
              content: props.cancelButtonText || getI18n('vxe.button.cancel')
            },
            on: {
              click: $xeModal.cancelEvent
            }
          })
        )
      }
      if (XEUtils.isBoolean(showConfirmButton) ? showConfirmButton : type === 'confirm' || type === 'alert') {
        btnVNs.push(
          h(VxeButtonComponent, {
            key: 2,
            ref: 'refConfirmBtn',
            props: {
              status: 'primary',
              loading: loading,
              content: props.confirmButtonText || getI18n('vxe.button.confirm')
            },
            on: {
              click: $xeModal.confirmEvent
            }
          })
        )
      }
      return h(
        'div',
        {
          class: 'vxe-modal--footer-wrapper'
        },
        [
          h(
            'div',
            {
              class: 'vxe-modal--footer-left'
            },
            lfSlot ? $xeModal.callSlot(lfSlot, { $modal: $xeModal }, h) : []
          ),
          h(
            'div',
            {
              class: 'vxe-modal--footer-right'
            },
            rfSlot ? $xeModal.callSlot(rfSlot, { $modal: $xeModal }, h) : btnVNs
          )
        ]
      )
    },
    renderFooter(h: CreateElement) {
      const $xeModal = this
      const props = $xeModal
      const slots = $xeModal.$scopedSlots

      const { slots: propSlots = {} } = props
      const footerSlot = slots.footer || propSlots.footer
      if (props.showFooter) {
        return h(
          'div',
          {
            class: 'vxe-modal--footer'
          },
          footerSlot ? $xeModal.callSlot(footerSlot, { $modal: $xeModal }, h) : [$xeModal.renderDefaultFooter(h)]
        )
      }
      return renderEmptyElement($xeModal)
    },
    renderVN(h: CreateElement): VNode {
      const $xeModal = this
      const permissionInfo = $xeModal.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeModal)
      }
      const props = $xeModal
      const slots = $xeModal.$scopedSlots
      const reactData = $xeModal.reactData

      const { border, showTitleBackground, slots: propSlots = {}, className, type, animat, draggable, iconStatus, position, loading, destroyOnClose, status, lockScroll, padding, lockView, mask, resize, isWithinAppendTo } = props
      const { initialized, modalTop, contentVisible, visible, zoomStatus } = reactData
      const asideSlot = slots.aside || propSlots.aside
      const vSize = $xeModal.computeSize
      const isMsg = $xeModal.computeIsMsg
      const isMinimizeStatus = $xeModal.computeIsMinimizeStatus
      const ons: Record<string, any> = {}
      if (isMsg) {
        ons.mouseover = $xeModal.selfMouseoverEvent
        ons.mouseout = $xeModal.selfMouseoutEvent
      }
      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-modal--wrapper',
            `type--${type}`,
            `zoom--${zoomStatus || 'revert'}`,
            position ? `pos--${position}` : '',
            isWithinAppendTo ? 'ctx--within' : 'ctx--free',
            className || '',
            {
              [`size--${vSize}`]: vSize,
              [`status--${status}`]: status,
              'is--padding': padding,
              'is--border': border,
              'is--title-bg': showTitleBackground,
              'is--animat': animat,
              'lock--scroll': lockScroll,
              'lock--view': lockView,
              'is--draggable': draggable,
              'is--resize': resize,
              'is--mask': mask,
              'is--visible': contentVisible,
              'is--active': visible,
              'is--loading': loading
            }
          ],
          style: {
            zIndex: reactData.modalZindex,
            top: modalTop ? `${modalTop}px` : null
          },
          on: {
            ...ons,
            click: $xeModal.selfClickEvent
          }
        },
        initialized
          ? [
              h(
                'div',
                {
                  ref: 'refModalBox',
                  class: 'vxe-modal--box',
                  on: {
                    mousedown: $xeModal.boxMousedownEvent
                  }
                },
                [
                  (isMsg || asideSlot) && !isMinimizeStatus
                    ? h(
                      'div',
                      {
                        class: 'vxe-modal--aside'
                      },
                      asideSlot
                        ? $xeModal.callSlot(asideSlot, { $modal: $xeModal }, h)
                        : [
                            status || iconStatus
                              ? h(
                                'div',
                                {
                                  class: 'vxe-modal--status-wrapper'
                                },
                                [
                                  h('i', {
                                    class: ['vxe-modal--status-icon', iconStatus || getIcon()[`MODAL_${status}`.toLocaleUpperCase() as 'MODAL_SUCCESS' | 'MODAL_ERROR']]
                                  })
                                ]
                              )
                              : renderEmptyElement($xeModal)
                          ]
                    )
                    : renderEmptyElement($xeModal),
                  h(
                    'div',
                    {
                      class: 'vxe-modal--container'
                    },
                    !reactData.initialized || (destroyOnClose && !reactData.visible)
                      ? []
                      : [
                          $xeModal.renderHeader(h),
                          $xeModal.renderBody(h),
                          $xeModal.renderFooter(h),
                          !isMsg && resize
                            ? h(
                              'span',
                              {
                                class: 'vxe-modal--resize'
                              },
                              ['wl', 'wr', 'swst', 'sest', 'st', 'swlb', 'selb', 'sb'].map((type) => {
                                return h('span', {
                                  class: `${type}-resize`,
                                  attrs: {
                                    'data-type': type
                                  },
                                  on: {
                                    mousedown: $xeModal.dragEvent
                                  }
                                })
                              })
                            )
                            : renderEmptyElement($xeModal)
                        ]
                  )
                ]
              )
            ]
          : []
      )
    }
  },
  created() {
    const $xeModal = this
    const props = $xeModal

    $xeModal.internalData = createInternalData()

    $xeModal.posStoreDB = dbUtils.createStore<string>(props.storageKey, {
      driver: props.storeDriver
    })
  },
  mounted() {
    const $xeModal = this
    const slots = $xeModal.$scopedSlots
    const props = $xeModal
    const reactData = $xeModal.reactData

    if (props.type === 'modal' && props.showFooter && !(props.showConfirmButton || props.showCancelButton || slots.footer)) {
      warnLog('vxe.modal.footPropErr')
    }
    reactData.initialized = !!props.preload
    $xeModal.$nextTick(() => {
      if (props.storage && !props.id) {
        errLog('vxe.error.reqProp', ['id'])
      }
      if (props.value) {
        $xeModal.openModal()
      }
      $xeModal.recalculate()
    })
    if (props.escClosable) {
      globalEvents.on($xeModal, 'keydown', $xeModal.handleGlobalKeydownEvent)
    }
    globalEvents.on($xeModal, 'resize', $xeModal.handleGlobalResizeEvent)
  },
  beforeDestroy() {
    const $xeModal = this
    const reactData = $xeModal.reactData
    const internalData = $xeModal.internalData

    const panelElem = $xeModal.$refs.refElem as HTMLDivElement
    if (panelElem && panelElem.parentNode) {
      panelElem.parentNode.removeChild(panelElem)
    }
    globalEvents.off($xeModal, 'keydown')
    globalEvents.off($xeModal, 'resize')
    $xeModal.removeMsgQueue()
    $xeModal.removeActiveQueue()
    $xeModal.removeBodyLockScroll()
    XEUtils.assign(reactData, createReactData())
    XEUtils.assign(internalData, createInternalData())
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
