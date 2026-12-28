import { h, Teleport, ref, Ref, inject, computed, reactive, provide, nextTick, watch, PropType, VNode, onMounted, onUnmounted } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { getEventTargetNode, isScale, toCssUnit, addClass, removeClass } from '../../ui/src/dom'
import { getLastZIndex, nextZIndex, getSubLastZIndex, nextSubZIndex, getFuncText, handleBooleanDefaultValue, getDefaultConfig } from '../../ui/src/utils'
import { VxeUI } from '@vxe-ui/core'
import { getSlotVNs } from '../../ui/src/vn'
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
  VxeModalEmits,
  VxeModalPrivateComputed,
  ModalEventTypes,
  VxeButtonInstance,
  ModalMethods,
  ModalPrivateRef,
  VxeModalMethods,
  ValueOf,
  VxeDrawerConstructor,
  VxeDrawerMethods,
  VxeFormConstructor,
  VxeFormPrivateMethods
} from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods } from '../../../types/components/table'

const { getConfig, getIcon, getI18n, dbUtils, popperUtils, globalEvents, GLOBAL_EVENT_KEYS, createEvent, useFns, renderEmptyElement } = VxeUI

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
  props: {
    modelValue: Boolean as PropType<VxeModalPropTypes.ModelValue>,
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
  emits: ['update:modelValue', 'show', 'hide', 'before-hide', 'close', 'confirm', 'cancel', 'zoom', 'resize', 'move'] as VxeModalEmits,
  setup(props, context) {
    const { slots, emit } = context

    const xID = XEUtils.uniqueId()

    const $xeParentModal = inject<(VxeModalConstructor & VxeModalMethods) | null>('$xeModal', null)
    const $xeDrawer = inject<(VxeDrawerConstructor & VxeDrawerMethods) | null>('$xeDrawer', null)
    const $xeTable = inject<(VxeTableConstructor & VxeTablePrivateMethods) | null>('$xeTable', null)
    const $xeForm = inject<(VxeFormConstructor & VxeFormPrivateMethods) | null>('$xeForm', null)

    const { computeSize } = useFns.useSize(props)

    const { computePermissionInfo } = useFns.usePermission(props)
    const { computeIsVScrollbar } = useFns.useVScrollbar(props)

    const reactData = reactive(createReactData())
    const internalData = createInternalData()

    const refElem = ref<HTMLDivElement>()
    const refModalBox = ref() as Ref<HTMLDivElement>
    const refHeaderElem = ref() as Ref<HTMLDivElement>
    const refConfirmBtn = ref<VxeButtonInstance>()
    const refCancelBtn = ref<VxeButtonInstance>()

    const refMaps: ModalPrivateRef = {
      refElem
    }

    const computeBtnTransfer = computed(() => {
      const { transfer } = props
      if (transfer === null) {
        const globalTransfer = getConfig().modal.transfer
        if (XEUtils.isBoolean(globalTransfer)) {
          return globalTransfer
        }
        if ($xeTable || $xeParentModal || $xeDrawer || $xeForm) {
          return true
        }
      }
      return transfer
    })

    const computeIsMsg = computed(() => {
      const { type } = props
      return type === 'message' || type === 'notification'
    })

    const computeIsModal = computed(() => {
      return props.type === 'modal'
    })

    const computeIsMinimizeStatus = computed(() => {
      return reactData.zoomStatus === 'minimize'
    })

    const computeIsMaximizeStatus = computed(() => {
      return reactData.zoomStatus === 'maximize'
    })

    const computeZoomOpts = computed(() => {
      return Object.assign({}, getConfig().modal.zoomConfig, props.zoomConfig)
    })

    const computeScrollbarOpts = computed(() => {
      return Object.assign({}, getConfig().modal.scrollbarConfig, props.scrollbarConfig)
    })

    const computeScrollbarProps = computed(() => {
      const scrollbarOpts = computeScrollbarOpts.value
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
    })

    const computeMaps: VxeModalPrivateComputed = {
      computeSize,
      computeZoomOpts
    }

    const $xeModal = {
      xID,
      props,
      context,
      reactData,
      internalData,
      getRefMaps: () => refMaps,
      getComputeMaps: () => computeMaps
    } as unknown as VxeModalConstructor & VxeModalMethods

    const posStoreDB = dbUtils.createStore<string>(props.storageKey, {
      driver: props.storeDriver
    })

    const getBox = () => {
      const boxElem = refModalBox.value
      return boxElem
    }

    const recalculate = () => {
      const { width, height, minWidth, minHeight } = props
      const isMsg = computeIsMsg.value
      const isMinimizeStatus = computeIsMinimizeStatus.value
      const boxElem = getBox()
      if (boxElem) {
        boxElem.style.width = width ? toCssUnit(width) : ''
        boxElem.style.height = height ? toCssUnit(height) : ''
        boxElem.style.minWidth = !isMsg && !isMinimizeStatus && minWidth ? (isScale(minWidth) ? (minWidth as string) : toCssUnit(minWidth)) : ''
        boxElem.style.minHeight = !isMsg && !isMinimizeStatus && minHeight ? (isScale(minHeight) ? (minHeight as string) : toCssUnit(minHeight)) : ''
      }
      return nextTick()
    }

    const updateZindex = () => {
      const { zIndex } = props
      const { modalZindex } = reactData
      if (zIndex) {
        reactData.modalZindex = zIndex
      } else {
        const isMsg = computeIsMsg.value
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
    }

    const updatePosition = () => {
      return nextTick().then(() => {
        const { position, isWithinAppendTo } = props
        const el = refElem.value
        const boxElem = getBox()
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
    }

    const updateStyle = () => {
      nextTick(() => {
        const { type } = props
        const queueList = type === 'notification' ? notifyQueue : msgQueue
        let offsetTop = 0
        queueList.forEach((comp) => {
          const boxElem = comp.getBox()
          if (boxElem) {
            offsetTop += XEUtils.toNumber(comp.props.top)
            comp.reactData.modalTop = offsetTop
            offsetTop += boxElem.clientHeight
          }
        })
      })
    }

    const removeActiveQueue = () => {
      if (allActiveModals.indexOf($xeModal) > -1) {
        XEUtils.remove(allActiveModals, (item) => item === $xeModal)
      }
    }

    const removeMsgQueue = () => {
      const { type } = props
      const queueList = type === 'notification' ? notifyQueue : msgQueue
      if (queueList.indexOf($xeModal) > -1) {
        XEUtils.remove(queueList, (comp) => comp === $xeModal)
      }
      updateStyle()
    }

    const closeModal = (type: ModalEventTypes) => {
      const { remember } = props
      const { visible } = reactData
      const isMsg = computeIsMsg.value
      const beforeHideFn = props.beforeHideMethod || getConfig().modal.beforeHideMethod
      const params = { type }
      if (visible) {
        Promise.resolve(beforeHideFn ? beforeHideFn(params) : null)
          .then((rest) => {
            if (!XEUtils.isError(rest)) {
              const el = refElem.value
              if (el) {
                el.setAttribute('data-effect', 'y')
              }
              if (isMsg) {
                removeMsgQueue()
              }
              reactData.contentVisible = false
              if (!remember) {
                handleRevert()
              }
              removeActiveQueue()
              dispatchEvent('before-hide', params, null)
              setTimeout(() => {
                reactData.visible = false
                emitModel(false)
                dispatchEvent('hide', params, null)
              }, 200)
              removeBodyLockScroll()
              setTimeout(() => {
                const el = refElem.value
                if (el) {
                  el.removeAttribute('data-effect')
                }
              }, 350)
            }
          })
          .catch((e) => e)
      }
      return nextTick()
    }

    const closeEvent = (evnt: Event) => {
      const type = 'close'
      dispatchEvent(type, { type }, evnt)
      closeModal(type)
    }

    const confirmEvent = (evnt: Event) => {
      const { confirmClosable } = props
      const type = 'confirm'
      dispatchEvent(type, { type }, evnt)
      if (confirmClosable) {
        closeModal(type)
      }
    }

    const cancelEvent = (evnt: Event) => {
      const { cancelClosable } = props
      const type = 'cancel'
      dispatchEvent(type, { type }, evnt)
      if (cancelClosable) {
        closeModal(type)
      }
    }

    const getStorageMap = (key: string, id: string) => {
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
    }

    const saveStorageMap = (id: string, posStorage: string) => {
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
    }

    const restorePosStorage = (posStorage: string) => {
      if (posStorage) {
        const boxElem = getBox()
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
    }

    const addMsgQueue = () => {
      const { type } = props
      const queueList = type === 'notification' ? notifyQueue : msgQueue
      if (queueList.indexOf($xeModal) === -1) {
        queueList.push($xeModal)
      }
      updateStyle()
    }

    const savePosStorage = () => {
      const { id, storage } = props
      const { zoomStatus, revertLocat } = reactData
      if (zoomStatus) {
        return
      }
      if (id && storage) {
        const boxElem = getBox()
        if (!boxElem) {
          return
        }
        const posStorage = [boxElem.style.left, boxElem.style.top, boxElem.clientWidth, boxElem.clientHeight, ...(revertLocat ? [revertLocat.left, revertLocat.top, revertLocat.width, revertLocat.height] : [])].map((val) => (val ? XEUtils.toNumber(val) : '')).join(',')
        saveStorageMap(id, posStorage)
      }
    }

    const handleMinimize = () => {
      const { isWithinAppendTo } = props
      const zoomOpts = computeZoomOpts.value
      const { minimizeLayout, minimizeMaxSize, minimizeHorizontalOffset, minimizeVerticalOffset, minimizeOffsetMethod } = zoomOpts
      const isHorizontalLayout = minimizeLayout === 'horizontal'
      const prevZoomStatus = reactData.zoomStatus
      const hlMList: VxeModalConstructor[] = []
      const vlMList: VxeModalConstructor[] = []
      allActiveModals.forEach((item) => {
        if (item.xID !== $xeModal.xID && item.props.type === 'modal' && item.reactData.zoomStatus === 'minimize') {
          const itemZoomOpts = item.getComputeMaps().computeZoomOpts.value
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
      return nextTick().then(() => {
        const el = refElem.value
        const boxElem = getBox()
        if (!boxElem) {
          return {
            status: false
          }
        }
        const headerEl = refHeaderElem.value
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
                $modal: $xeModal,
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
        savePosStorage()
        return {
          status: true
        }
      })
    }

    const handleMaximize = () => {
      const { isWithinAppendTo } = props
      const prevZoomStatus = reactData.zoomStatus
      reactData.prevZoomStatus = prevZoomStatus
      reactData.zoomStatus = 'maximize'
      return nextTick().then(() => {
        const boxElem = getBox()
        if (boxElem) {
          // 如果当前处于复原状态
          if (!prevZoomStatus) {
            const el = refElem.value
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
        savePosStorage()
        return {
          status: true
        }
      })
    }

    const handleMsgAutoClose = () => {
      const { duration } = props
      if (duration !== -1) {
        internalData.msgTimeout = setTimeout(() => closeModal('close'), XEUtils.toNumber(duration))
      }
    }

    const removeBodyLockScroll = () => {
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
    }

    const addBodyLockScroll = () => {
      const { lockScroll } = props
      const isMsg = computeIsMsg.value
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
    }

    const openModal = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible || permissionInfo.disabled) {
        return nextTick()
      }
      const { storageKey, id, remember, showFooter, fullscreen } = props
      const { initialized, visible } = reactData
      const isMsg = computeIsMsg.value
      const isModal = computeIsModal.value
      if (!initialized) {
        reactData.initialized = true
      }
      if (!visible) {
        addBodyLockScroll()
        internalData.isMoveStatus = false
        reactData.visible = true
        reactData.contentVisible = false
        updateZindex()
        allActiveModals.push($xeModal)
        setTimeout(() => {
          reactData.contentVisible = true
          nextTick(() => {
            if (!(isModal && fullscreen)) {
              recalculate()
            }
            if (showFooter) {
              const confirmBtn = refConfirmBtn.value
              const cancelBtn = refCancelBtn.value
              const operBtn = confirmBtn || cancelBtn
              if (operBtn) {
                operBtn.focus()
              }
            }
            const type = ''
            const params = { type }
            emitModel(true)
            dispatchEvent('show', params, null)
          })
        }, 10)
        if (isMsg) {
          addMsgQueue()
          handleMsgAutoClose()
        } else {
          nextTick(() => {
            const { firstOpen } = reactData
            const el = refElem.value
            if (el) {
              el.setAttribute('data-effect', 'y')
            }
            if (firstOpen) {
              reactData.firstOpen = false
              if (storageKey && id) {
                getStorageMap(storageKey, id).then((posStorage) => {
                  if (posStorage) {
                    restorePosStorage(posStorage)
                  } else {
                    if (isModal && fullscreen) {
                      nextTick(() => handleMaximize())
                    } else {
                      recalculate()
                      updatePosition().then(() => {
                        setTimeout(() => updatePosition(), 20)
                      })
                    }
                  }
                })
              } else {
                if (isModal && fullscreen) {
                  nextTick(() => handleMaximize())
                } else {
                  recalculate()
                  updatePosition().then(() => {
                    setTimeout(() => updatePosition(), 20)
                  })
                }
              }
            } else {
              if (!remember) {
                recalculate()
                updatePosition().then(() => {
                  setTimeout(() => updatePosition(), 20)
                })
              }
            }
          })
          setTimeout(() => {
            const el = refElem.value
            if (el) {
              el.removeAttribute('data-effect')
            }
          }, 350)
        }
      }
      return nextTick()
    }

    const selfClickEvent = (evnt: Event) => {
      const el = refElem.value
      if (props.maskClosable && evnt.target === el) {
        const type = 'mask'
        closeModal(type)
      }
    }

    const selfMouseoverEvent = () => {
      const { msgTimeout } = internalData
      if (!msgTimeout) {
        return
      }
      const isMsg = computeIsMsg.value
      if (isMsg) {
        clearTimeout(msgTimeout)
        internalData.msgTimeout = undefined
      }
    }

    const selfMouseoutEvent = () => {
      const { msgTimeout } = internalData
      if (!msgTimeout) {
        const isMsg = computeIsMsg.value
        if (isMsg) {
          handleMsgAutoClose()
        }
      }
    }

    const handleGlobalKeydownEvent = (evnt: KeyboardEvent) => {
      const isEsc = globalEvents.hasKey(evnt, GLOBAL_EVENT_KEYS.ESCAPE)
      if (isEsc) {
        const lastModal = XEUtils.max(
          allActiveModals.filter((item) => item.reactData.zoomStatus !== 'minimize'),
          (item) => item.reactData.modalZindex
        )
        // 多个时，只关掉最上层的窗口
        if (lastModal) {
          setTimeout(() => {
            if (lastModal === $xeModal && lastModal.props.escClosable) {
              const type = 'exit'
              dispatchEvent('close', { type }, evnt)
              closeModal(type)
            }
          }, 10)
        }
      }
    }

    const handleGlobalResizeEvent = () => {
      if (!internalData.isMoveStatus) {
        updatePosition()
      }
    }

    const isMinimized = () => {
      return reactData.zoomStatus === 'minimize'
    }

    const isMaximized = () => {
      return reactData.zoomStatus === 'maximize'
    }

    const handleRevert = () => {
      reactData.prevZoomStatus = reactData.zoomStatus
      reactData.zoomStatus = ''
      return nextTick().then(() => {
        const { revertLocat } = reactData
        if (revertLocat) {
          const boxElem = getBox()
          reactData.revertLocat = null
          if (boxElem) {
            Object.assign(boxElem.style, {
              top: `${revertLocat.top}px`,
              left: `${revertLocat.left}px`,
              width: `${revertLocat.width}px`,
              height: `${revertLocat.height}px`
            })
          }
          savePosStorage()
          return nextTick().then(() => {
            return {
              status: true
            }
          })
        }
        return {
          status: false
        }
      })
    }

    const handleZoom = (type?: 'minimize' | 'revert' | 'maximize') => {
      const { zoomStatus } = reactData
      return new Promise((resolve) => {
        if (type) {
          if (type === 'maximize') {
            resolve(handleMaximize())
            return
          }
          if (type === 'minimize') {
            resolve(handleMinimize())
            return
          }
          resolve(handleRevert())
          return
        }
        resolve(zoomStatus ? handleRevert() : handleMaximize())
      }).then(() => {
        return reactData.zoomStatus || 'revert'
      })
    }

    const toggleZoomMinEvent = (evnt: Event) => {
      const { zoomStatus, prevZoomStatus } = reactData
      return handleZoom(zoomStatus === 'minimize' ? prevZoomStatus || 'revert' : 'minimize').then((type) => {
        const params = { type }
        dispatchEvent('zoom', params, evnt)
      })
    }

    const toggleZoomMaxEvent = (evnt: Event) => {
      return handleZoom().then((type) => {
        const params = { type }
        dispatchEvent('zoom', params, evnt)
      })
    }

    const getPosition = () => {
      const isMsg = computeIsMsg.value
      if (!isMsg) {
        const boxElem = getBox()
        if (boxElem) {
          return {
            top: boxElem.offsetTop,
            left: boxElem.offsetLeft
          }
        }
      }
      return null
    }

    const setPosition = (top?: number, left?: number) => {
      const isMsg = computeIsMsg.value
      if (!isMsg) {
        const boxElem = getBox()
        if (boxElem) {
          if (XEUtils.isNumber(top)) {
            boxElem.style.top = `${top}px`
          }
          if (XEUtils.isNumber(left)) {
            boxElem.style.left = `${left}px`
          }
        }
      }
      return nextTick()
    }

    const boxMousedownEvent = () => {
      const { modalZindex } = reactData
      if (allActiveModals.some((comp) => comp.reactData.visible && comp.reactData.modalZindex > modalZindex)) {
        updateZindex()
      }
    }

    const mousedownEvent = (evnt: MouseEvent) => {
      const { storage, isWithinAppendTo } = props
      const { zoomStatus } = reactData
      const marginSize = XEUtils.toNumber(props.marginSize)
      const boxElem = getBox()
      if (!boxElem) {
        return
      }
      if (zoomStatus !== 'maximize' && evnt.button === 0 && !getEventTargetNode(evnt, boxElem, 'trigger--btn').flag) {
        evnt.preventDefault()
        const el = refElem.value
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
          dispatchEvent('move', { type: 'move' }, evnt)
          internalData.isMoveStatus = true
          reactData.resizeFlag++
        }
        document.onmouseup = () => {
          document.onmousemove = null
          document.onmouseup = null
          if (storage) {
            nextTick(() => {
              savePosStorage()
            })
          }
          reactData.resizeFlag++
          setTimeout(() => {
            removeClass(boxElem, 'is--drag')
          }, 50)
        }
      }
    }

    const dragEvent = (evnt: MouseEvent) => {
      evnt.preventDefault()
      const { minWidth, minHeight, storage, isWithinAppendTo } = props
      const el = refElem.value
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
      const boxElem = getBox()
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
          savePosStorage()
        }
        dispatchEvent('resize', params, evnt)
      }
      document.onmouseup = () => {
        reactData.revertLocat = null
        document.onmousemove = null
        document.onmouseup = null
        setTimeout(() => {
          removeClass(boxElem, 'is--drag')
        }, 50)
      }
    }

    const dispatchEvent = (type: ValueOf<VxeModalEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $modal: $xeModal }, params))
    }

    const emitModel = (value: any) => {
      emit('update:modelValue', value)
    }

    const modalMethods: ModalMethods = {
      dispatchEvent,
      open: openModal,
      close() {
        return closeModal('close')
      },
      getBox,
      getPosition,
      setPosition,
      isMinimized,
      isMaximized,
      zoom() {
        return handleZoom()
      },
      minimize() {
        const { visible } = reactData
        const isModal = computeIsModal.value
        if (!isModal || !visible) {
          return Promise.resolve({
            status: false
          })
        }
        return handleMinimize()
      },
      maximize() {
        const { visible } = reactData
        const isModal = computeIsModal.value
        if (!isModal || !visible) {
          return Promise.resolve({
            status: false
          })
        }
        return handleMaximize()
      },
      revert() {
        const { visible } = reactData
        const isModal = computeIsModal.value
        if (!isModal || !visible) {
          return Promise.resolve({
            status: false
          })
        }
        return handleRevert()
      }
    }

    Object.assign($xeModal, modalMethods)

    const renderTitles = () => {
      const { slots: propSlots = {}, showClose, showZoom, showMaximize, showMinimize, title } = props
      const { zoomStatus } = reactData
      const titleSlot = slots.title || propSlots.title
      const cornerSlot = slots.corner || propSlots.corner
      const isMinimizeStatus = computeIsMinimizeStatus.value
      const isMaximizeStatus = computeIsMaximizeStatus.value
      return [
        h(
          'div',
          {
            class: 'vxe-modal--header-title'
          },
          titleSlot
            ? getSlotVNs(
              titleSlot({
                $modal: $xeModal,
                minimized: isMinimizeStatus,
                maximized: isMaximizeStatus
              })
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
                getSlotVNs(cornerSlot({ $modal: $xeModal }))
              )
              : renderEmptyElement($xeModal),
            (XEUtils.isBoolean(showMinimize) ? showMinimize : showZoom)
              ? h(
                'div',
                {
                  class: ['vxe-modal--zoom-btn', 'trigger--btn'],
                  title: getI18n(`vxe.modal.zoom${zoomStatus === 'minimize' ? 'Out' : 'Min'}`),
                  onClick: toggleZoomMinEvent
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
                  title: getI18n(`vxe.modal.zoom${zoomStatus === 'maximize' ? 'Out' : 'In'}`),
                  onClick: toggleZoomMaxEvent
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
                  title: getI18n('vxe.modal.close'),
                  onClick: closeEvent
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
    }

    const renderHeader = () => {
      const { slots: propSlots = {}, showZoom, showMaximize, draggable } = props
      const headerSlot = slots.header || propSlots.header
      if (props.showHeader) {
        const headerOns: Record<string, any> = {}
        if (draggable) {
          headerOns.onMousedown = mousedownEvent
        }
        if ((XEUtils.isBoolean(showMaximize) ? showMaximize : showZoom) && props.dblclickZoom && props.type === 'modal') {
          headerOns.onDblclick = toggleZoomMaxEvent
        }
        return h(
          'div',
          {
            ref: refHeaderElem,
            class: [
              'vxe-modal--header',
              {
                'is--ellipsis': props.showTitleOverflow
              }
            ],
            ...headerOns
          },
          headerSlot ? getSlotVNs(headerSlot({ $modal: $xeModal })) : renderTitles()
        )
      }
      return renderEmptyElement($xeModal)
    }

    const renderBody = () => {
      const { slots: propSlots = {}, status, message, iconStatus, useHtml } = props
      const content = props.content || message
      const isVScrollbar = computeIsVScrollbar.value
      const isMsg = computeIsMsg.value
      const scrollbarProps = computeScrollbarProps.value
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
          isVScrollbar
            ? h(
              VxeScrollbarComponent,
              {
                key: 'shc',
                class: 'vxe-modal--scrollbar-content',
                ...scrollbarProps
              },
              {
                default() {
                  return [
                    h('div', {
                      class: 'vxe-modal--scrollbar-content-html',
                      innerHTML: getFuncText(content)
                    })
                  ]
                }
              }
            )
            : h('div', {
              key: 'hc',
              class: 'vxe-modal--content',
              innerHTML: getFuncText(content)
            })
        )
      } else {
        contVNs.push(
          isVScrollbar
            ? h(
              VxeScrollbarComponent,
              {
                key: 'sdc',
                class: 'vxe-modal--scrollbar-content',
                ...scrollbarProps
              },
              {
                default: () => (defaultSlot ? getSlotVNs(defaultSlot({ $modal: $xeModal })) : getFuncText(content))
              }
            )
            : h(
              'div',
              {
                key: 'dc',
                class: 'vxe-modal--content'
              },
              defaultSlot ? getSlotVNs(defaultSlot({ $modal: $xeModal })) : getFuncText(content)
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
              getSlotVNs(leftSlot({ $modal: $xeModal }))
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
              getSlotVNs(rightSlot({ $modal: $xeModal }))
            )
            : renderEmptyElement($xeModal),
          isMsg
            ? renderEmptyElement($xeModal)
            : h(VxeLoadingComponent, {
              class: 'vxe-modal--loading',
              modelValue: props.loading
            })
        ]
      )
    }

    const renderDefaultFooter = () => {
      const { slots: propSlots = {}, showCancelButton, showConfirmButton, type, loading } = props
      const lfSlot = slots.leftfoot || propSlots.leftfoot
      const rfSlot = slots.rightfoot || propSlots.rightfoot
      const btnVNs = []
      if (XEUtils.isBoolean(showCancelButton) ? showCancelButton : type === 'confirm') {
        btnVNs.push(
          h(VxeButtonComponent, {
            key: 1,
            ref: refCancelBtn,
            content: props.cancelButtonText || getI18n('vxe.button.cancel'),
            onClick: cancelEvent
          })
        )
      }
      if (XEUtils.isBoolean(showConfirmButton) ? showConfirmButton : type === 'confirm' || type === 'alert') {
        btnVNs.push(
          h(VxeButtonComponent, {
            key: 2,
            ref: refConfirmBtn,
            loading: loading,
            status: 'primary',
            content: props.confirmButtonText || getI18n('vxe.button.confirm'),
            onClick: confirmEvent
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
            lfSlot ? getSlotVNs(lfSlot({ $modal: $xeModal })) : []
          ),
          h(
            'div',
            {
              class: 'vxe-modal--footer-right'
            },
            rfSlot ? getSlotVNs(rfSlot({ $modal: $xeModal })) : btnVNs
          )
        ]
      )
    }

    const renderFooter = () => {
      const { slots: propSlots = {} } = props
      const footerSlot = slots.footer || propSlots.footer
      if (props.showFooter) {
        return h(
          'div',
          {
            class: 'vxe-modal--footer'
          },
          footerSlot ? getSlotVNs(footerSlot({ $modal: $xeModal })) : [renderDefaultFooter()]
        )
      }
      return renderEmptyElement($xeModal)
    }

    const renderVN = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible) {
        return renderEmptyElement($xeModal)
      }
      const { border, showTitleBackground, slots: propSlots = {}, className, type, animat, draggable, iconStatus, position, loading, destroyOnClose, status, lockScroll, padding, lockView, mask, resize, appendTo, isWithinAppendTo } = props
      const { initialized, modalTop, contentVisible, visible, zoomStatus } = reactData
      const asideSlot = slots.aside || propSlots.aside
      const vSize = computeSize.value
      const isMsg = computeIsMsg.value
      const isMinimizeStatus = computeIsMinimizeStatus.value
      const btnTransfer = computeBtnTransfer.value
      const ons: Record<string, any> = {}
      if (isMsg) {
        ons.onMouseover = selfMouseoverEvent
        ons.onMouseout = selfMouseoutEvent
      }
      return h(
        Teleport,
        {
          to: popperUtils.getAppendSelector(appendTo),
          disabled: btnTransfer ? !initialized : true
        },
        [
          h(
            'div',
            {
              ref: refElem,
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
              onClick: selfClickEvent,
              ...ons
            },
            [
              h(
                'div',
                {
                  ref: refModalBox,
                  class: 'vxe-modal--box',
                  onMousedown: boxMousedownEvent
                },
                [
                  (isMsg || asideSlot) && !isMinimizeStatus
                    ? h(
                      'div',
                      {
                        class: 'vxe-modal--aside'
                      },
                      asideSlot
                        ? getSlotVNs(asideSlot({ $modal: $xeModal }))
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
                          renderHeader(),
                          renderBody(),
                          renderFooter(),
                          !isMsg && resize
                            ? h(
                              'span',
                              {
                                class: 'vxe-modal--resize'
                              },
                              ['wl', 'wr', 'swst', 'sest', 'st', 'swlb', 'selb', 'sb'].map((type) => {
                                return h('span', {
                                  class: `${type}-resize`,
                                  'data-type': type,
                                  onMousedown: dragEvent
                                })
                              })
                            )
                            : renderEmptyElement($xeModal)
                        ]
                  )
                ]
              )
            ]
          )
        ]
      )
    }

    $xeModal.renderVN = renderVN

    watch(() => props.width, recalculate)
    watch(() => props.height, recalculate)

    watch(
      () => props.modelValue,
      (value) => {
        if (value) {
          openModal()
        } else {
          closeModal('model')
        }
      }
    )

    onMounted(() => {
      if (props.type === 'modal' && props.showFooter && !(props.showConfirmButton || props.showCancelButton || slots.footer)) {
        warnLog('vxe.modal.footPropErr')
      }
      reactData.initialized = !!props.preload
      nextTick(() => {
        if (props.storage && !props.id) {
          errLog('vxe.error.reqProp', ['id'])
        }
        if (props.modelValue) {
          openModal()
        }
        recalculate()
      })
      if (props.escClosable) {
        globalEvents.on($xeModal, 'keydown', handleGlobalKeydownEvent)
      }
      globalEvents.on($xeModal, 'resize', handleGlobalResizeEvent)
    })

    onUnmounted(() => {
      globalEvents.off($xeModal, 'keydown')
      globalEvents.off($xeModal, 'resize')
      removeMsgQueue()
      removeActiveQueue()
      removeBodyLockScroll()
      XEUtils.assign(reactData, createReactData())
      XEUtils.assign(internalData, createInternalData())
    })

    provide('$xeModal', $xeModal)

    return $xeModal
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
