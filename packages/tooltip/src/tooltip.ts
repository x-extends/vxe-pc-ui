import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getLastZIndex, nextZIndex } from '../../ui/src/utils'
import { toCssUnit } from '../../ui/src/dom'
import { getSlotVNs, handleEmitModelVal } from '../../ui/src/vn'
import VxeScrollbarComponent from '../../scrollbar'

import type { VxeComponentPermissionInfo, VxeTooltipPropTypes, VxeTooltipEmits, TooltipReactData, TooltipInternalData, VxeComponentSizeType, VxeComponentIsVScrollbar, ValueOf, VxeScrollbarInstance, VxeComponentStyleType } from '../../../types'

const { baseUtils, globalMixins, getConfig, popperUtils, createEvent, globalEvents } = VxeUI
const { getDefVal } = baseUtils

function createReactData(): TooltipReactData {
  return {
    target: null,
    isUpdate: false,
    visible: false,
    tipPos: null,
    tipContent: '',
    tipActive: false,
    tipTarget: null,
    tipZindex: 0,
    tipStore: {
      style: {},
      placement: '',
      arrowStyle: {}
    }
  }
}

function createInternalData(): TooltipInternalData {
  return {
    // scrollbarViewEl: undefined,
    // showDelayTip: undefined
  }
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeTooltip',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin, globalMixins.vScrollbarMixin],
  props: {
    value: Boolean,
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeTooltipPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeTooltipPropTypes.PermissionMethod>,
    size: {
      type: String as PropType<VxeTooltipPropTypes.Size>,
      default: () => getConfig().tooltip.size || getConfig().size
    },
    selector: [String, Element] as PropType<VxeTooltipPropTypes.Selector>,
    trigger: {
      type: String as PropType<VxeTooltipPropTypes.Trigger>,
      default: () => getConfig().tooltip.trigger || 'hover'
    },
    theme: {
      type: String as PropType<VxeTooltipPropTypes.Theme>,
      default: () => getConfig().tooltip.theme || 'dark'
    },
    content: {
      type: [String, Number] as PropType<VxeTooltipPropTypes.Content>,
      default: null
    },
    useHtml: {
      type: Boolean as PropType<VxeTooltipPropTypes.UseHtml>,
      default: () => (XEUtils.isBoolean(getConfig().tooltip.useHtml) ? getConfig().tooltip.useHtml : null)
    },
    // 已废弃，请使用 useHtml
    useHTML: {
      type: Boolean as PropType<VxeTooltipPropTypes.UseHTML>,
      default: () => getConfig().tooltip.useHTML
    },
    zIndex: [String, Number] as PropType<VxeTooltipPropTypes.ZIndex>,
    popupClassName: [String, Function] as PropType<VxeTooltipPropTypes.PopupClassName>,
    width: {
      type: [String, Number] as PropType<VxeTooltipPropTypes.Width>,
      default: () => getConfig().tooltip.Width
    },
    height: {
      type: [String, Number] as PropType<VxeTooltipPropTypes.Height>,
      default: () => getConfig().tooltip.height
    },
    minWidth: {
      type: [String, Number] as PropType<VxeTooltipPropTypes.MinWidth>,
      default: () => getConfig().tooltip.minWidth
    },
    minHeight: {
      type: [String, Number] as PropType<VxeTooltipPropTypes.MinHeight>,
      default: () => getConfig().tooltip.minHeight
    },
    maxWidth: {
      type: [String, Number] as PropType<VxeTooltipPropTypes.MaxWidth>,
      default: () => getConfig().tooltip.maxWidth
    },
    maxHeight: {
      type: [String, Number] as PropType<VxeTooltipPropTypes.MaxHeight>,
      default: () => getConfig().tooltip.maxHeight
    },
    placement: {
      type: String as PropType<VxeTooltipPropTypes.Placement>,
      default: () => getConfig().tooltip.placement
    },
    defaultPlacement: {
      type: String as PropType<VxeTooltipPropTypes.DefaultPlacement>,
      default: () => getConfig().tooltip.defaultPlacement
    },
    isArrow: {
      type: Boolean as PropType<VxeTooltipPropTypes.IsArrow>,
      default: () => getConfig().tooltip.isArrow
    },
    enterable: {
      type: Boolean as PropType<VxeTooltipPropTypes.Enterable>,
      default: () => getConfig().tooltip.enterable
    },
    enterDelay: {
      type: Number as PropType<VxeTooltipPropTypes.EnterDelay>,
      default: () => getConfig().tooltip.enterDelay
    },
    leaveDelay: {
      type: Number as PropType<VxeTooltipPropTypes.LeaveDelay>,
      default: () => getConfig().tooltip.leaveDelay
    },
    appendTo: {
      type: [String, Function] as PropType<VxeTooltipPropTypes.AppendTo>,
      default: () => getConfig().tooltip.appendTo
    },
    useScrollbar: {
      type: Boolean as PropType<VxeTooltipPropTypes.UseScrollbar>,
      default: () => getDefVal(getConfig().tooltip.useScrollbar, getConfig().useScrollbar)
    },
    scrollbarConfig: Object as PropType<VxeTooltipPropTypes.ScrollbarConfig>
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData = createReactData()
    return {
      ...({} as {
        internalData: TooltipInternalData
      }),
      xID,
      reactData
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      computeIsVScrollbar(): VxeComponentIsVScrollbar
    }),
    computeWrapperStyle() {
      const $xeTooltip = this
      const props = $xeTooltip

      const { width, height, minHeight, minWidth, maxHeight, maxWidth } = props
      const stys: VxeComponentStyleType = {}
      if (width) {
        stys.width = toCssUnit(width)
      }
      if (height) {
        stys.height = toCssUnit(height)
      }
      if (minWidth) {
        stys.minWidth = toCssUnit(minWidth)
      }
      if (minHeight) {
        stys.minHeight = toCssUnit(minHeight)
      }
      if (maxWidth) {
        stys.maxWidth = toCssUnit(maxWidth)
      }
      if (maxHeight) {
        stys.maxHeight = toCssUnit(maxHeight)
      }
      return stys
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeTooltipEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeTooltip = this
      $xeTooltip.$emit(type, createEvent(evnt, { $tooltip: $xeTooltip }, params))
    },
    emitModel(value: any) {
      const $xeTooltip = this

      $xeTooltip.$emit('input', value)
      handleEmitModelVal($xeTooltip, value)
    },
    getSelectorEl() {
      const $xeTooltip = this
      const props = $xeTooltip

      const { selector } = props
      if (selector) {
        if (XEUtils.isElement(selector)) {
          return selector as HTMLElement
        }
        if (XEUtils.isString(selector)) {
          return document.querySelector(selector) as HTMLElement
        }
      }
      return null
    },
    openByEvent(evnt: Event, target?: HTMLElement | null, content?: VxeTooltipPropTypes.Content) {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      return $xeTooltip.handleVisible(target || (reactData.target as HTMLElement) || $xeTooltip.getSelectorEl(), content, evnt as MouseEvent)
    },
    open(target?: HTMLElement | null, content?: VxeTooltipPropTypes.Content) {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      return $xeTooltip.handleVisible(target || (reactData.target as HTMLElement) || $xeTooltip.getSelectorEl(), content)
    },
    close() {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      reactData.tipPos = null
      reactData.tipTarget = null
      reactData.tipActive = false
      Object.assign(reactData.tipStore, {
        style: {},
        placement: '',
        arrowStyle: null
      })
      $xeTooltip.updateValue(false)
      $xeTooltip.dispatchEvent('hide', {}, null)
      return $xeTooltip.$nextTick()
    },
    toVisible(target: HTMLElement, content?: VxeTooltipPropTypes.Content) {
      const $xeTooltip = this

      return $xeTooltip.handleVisible(target, content)
    },
    updateTipStyle() {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      const { placement, defaultPlacement, appendTo, isArrow } = props
      const { tipTarget: targetElem, tipStore, tipPos, tipZindex } = reactData
      const panelElem = $xeTooltip.$refs.refElem as HTMLElement
      if (!targetElem || !panelElem) {
        return $xeTooltip.$nextTick()
      }
      const targetRect = targetElem.getBoundingClientRect()

      const targetWidth = targetElem.offsetWidth
      const targetHeight = targetElem.offsetHeight
      const panelWidth = panelElem.offsetWidth

      const targetLeft = targetRect.left
      const targetTop = targetRect.top

      // 支持特殊定位逻辑
      let left = 0
      let top = 0
      if (tipPos && (tipPos.oLeft || tipPos.oTop)) {
        left = targetLeft
        top = targetTop + targetHeight
        if (isArrow) {
          left = left + Math.max(8, Math.min(targetWidth - 8, tipPos.oLeft)) - panelWidth / 2
        } else {
          left = tipPos.x + 1
          top = tipPos.y + 1
        }
      }

      const ppObj = popperUtils.updatePlacement(targetElem, panelElem, {
        defaultTop: top,
        defaultLeft: left,
        placement: placement,
        defaultPlacement: defaultPlacement,
        appendTo: appendTo,
        isMinWidth: false,
        teleportTo: true
      })
      const panelStyle = Object.assign(ppObj.style, {
        zIndex: tipZindex
      })
      tipStore.placement = ppObj.placement
      tipStore.style = panelStyle
      tipStore.arrowStyle.left = ppObj.arrowLeft ? `${ppObj.arrowLeft}px` : ''
      return $xeTooltip.$nextTick()
    },
    handlePlacement() {
      const $xeTooltip = this

      return $xeTooltip
        .updateTipStyle()
        .then(() => {
          return $xeTooltip.updateTipStyle()
        })
        .then(() => {
          return $xeTooltip.updateTipStyle()
        })
    },
    updatePlacement () {
      const $xeTooltip = this

      return $xeTooltip.handlePlacement()
    },
    isActived() {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      return reactData.tipActive
    },
    setActived(active: boolean) {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      reactData.tipActive = !!active
    },
    updateValue(value: VxeTooltipPropTypes.ModelValue) {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      if (value !== reactData.visible) {
        reactData.visible = value
        reactData.isUpdate = true
        $xeTooltip.emitModel(value)
      }
    },
    updateZIndex() {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      const { zIndex } = props
      if (zIndex) {
        reactData.tipZindex = XEUtils.toNumber(zIndex)
      } else if (reactData.tipZindex < getLastZIndex()) {
        reactData.tipZindex = nextZIndex()
      }
    },
    clickEvent() {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      if (reactData.visible) {
        $xeTooltip.close()
      } else {
        $xeTooltip.handleVisible(reactData.target || $xeTooltip.getSelectorEl(), props.content)
      }
    },
    targetMouseenterEvent() {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      $xeTooltip.handleVisible(reactData.target || $xeTooltip.getSelectorEl(), props.content)
    },
    targetMouseleaveEvent() {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      const { trigger, enterable, leaveDelay } = props
      reactData.tipActive = false
      if (enterable && trigger === 'hover') {
        setTimeout(() => {
          if (!reactData.tipActive) {
            $xeTooltip.close()
          }
        }, leaveDelay)
      } else {
        $xeTooltip.close()
      }
    },
    wrapperMouseenterEvent() {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      reactData.tipActive = true
    },
    wrapperMouseleaveEvent() {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      const { trigger, enterable, leaveDelay } = props
      reactData.tipActive = false
      if (enterable && trigger === 'hover') {
        setTimeout(() => {
          if (!reactData.tipActive) {
            $xeTooltip.close()
          }
        }, leaveDelay)
      }
    },
    showTip() {
      const $xeTooltip = this
      const permissionInfo = $xeTooltip.computePermissionInfo
      if (!permissionInfo.visible || permissionInfo.disabled) {
        return Promise.resolve()
      }
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      const { appendTo } = props
      const { tipStore } = reactData
      const panelElem = $xeTooltip.$refs.refElem as HTMLElement
      if (panelElem) {
        const parentNode = panelElem.parentNode
        if (!parentNode) {
          const appendWrapperEl = popperUtils.getAppendElement(appendTo)
          if (appendWrapperEl) {
            appendWrapperEl.appendChild(panelElem)
          }
        }
      }
      $xeTooltip.updateValue(true)
      $xeTooltip.updateZIndex()
      tipStore.placement = 'top'
      tipStore.style = { width: 'auto', left: 0, top: 0, zIndex: props.zIndex || reactData.tipZindex }
      tipStore.arrowStyle = { left: '50%' }
      return $xeTooltip.handlePlacement().then(() => {
        return $xeTooltip.handlePlacement()
      })
    },
    handleDelayFn() {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData
      const internalData = $xeTooltip.internalData

      internalData.showDelayTip = XEUtils.debounce(
        () => {
          if (reactData.tipActive) {
            $xeTooltip.showTip()
          }
        },
        props.enterDelay,
        { leading: false, trailing: true }
      )
    },
    handleVisible(target: HTMLElement | null, content?: VxeTooltipPropTypes.Content, evnt?: MouseEvent) {
      const $xeTooltip = this
      const props = $xeTooltip
      const slots = $xeTooltip.$scopedSlots
      const reactData = $xeTooltip.reactData
      const internalData = $xeTooltip.internalData

      const contentSlot = slots.content
      if (!contentSlot && (content === '' || XEUtils.eqNull(content))) {
        return $xeTooltip.$nextTick()
      }
      if (target) {
        const { showDelayTip } = internalData
        const { trigger, enterDelay } = props
        if (evnt) {
          reactData.tipPos = {
            x: evnt.clientX,
            y: evnt.clientY,
            oLeft: evnt.offsetX,
            oTop: evnt.offsetY
          }
        } else {
          reactData.tipPos = null
        }
        reactData.tipActive = true
        reactData.tipTarget = target
        reactData.tipContent = content
        if (reactData.visible) {
          return $xeTooltip.handlePlacement()
        }
        if (enterDelay && trigger === 'hover') {
          if (showDelayTip) {
            showDelayTip()
          }
          $xeTooltip.dispatchEvent('show', {}, evnt || null)
        } else {
          const rest = $xeTooltip.showTip()
          $xeTooltip.dispatchEvent('show', {}, evnt || null)
          return rest
        }
      }
      return $xeTooltip.$nextTick()
    },
    wheelEvent(evnt: Event) {
      evnt.stopPropagation()
    },
    handleGlobalScrollEvent() {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      if (reactData.visible) {
        $xeTooltip.handlePlacement()
      }
    },
    handleGlobalBlurEvent() {
      const $xeTooltip = this

      $xeTooltip.close()
    },
    // pooltipPrivateMethods
    handleCloseEvent() {
      const $xeTooltip = this

      $xeTooltip.targetMouseleaveEvent()
    },

    //
    // Render
    //
    renderContent(h: CreateElement) {
      const $xeTooltip = this
      const props = $xeTooltip
      const slots = $xeTooltip.$scopedSlots
      const reactData = $xeTooltip.reactData

      const { useHtml, theme, useHTML } = props
      const { tipContent } = reactData
      const isVScrollbar = $xeTooltip.computeIsVScrollbar
      const wrapperStyle = $xeTooltip.computeWrapperStyle
      const contentSlot = slots.content
      const contVNs: VNode[] = []
      if (contentSlot) {
        contVNs.push(
          h(
            'div',
            {
              key: 'ct'
            },
            getSlotVNs(contentSlot({}))
          )
        )
      } else if (XEUtils.isBoolean(useHtml) ? useHtml : useHTML) {
        contVNs.push(
          h('div', {
            key: 'ch',
            domProps: {
              innerHTML: tipContent
            }
          })
        )
      } else {
        contVNs.push(
          h(
            'span',
            {
              key: 'cd'
            },
            `${tipContent}`
          )
        )
      }
      if (isVScrollbar) {
        return h(VxeScrollbarComponent, {
          key: 5,
          ref: 'contentScrollbar',
          class: 'vxe-tooltip--scrollbar-content',
          props: {
            theme,
            viewClassName: 'vxe-tooltip--scrollbar-content-view',
            viewInnerClassName: 'vxe-tooltip--scrollbar-content-inner',
            viewStyle: wrapperStyle
          },
          scopedSlots: {
            default: () => contVNs
          }
        })
      }
      return h(
        'div',
        {
          key: 3,
          ref: 'contentWrapperElem',
          class: 'vxe-tooltip--content',
          style: wrapperStyle
        },
        contVNs
      )
    },
    renderVN(h: CreateElement): VNode {
      const $xeTooltip = this
      const props = $xeTooltip
      const slots = $xeTooltip.$scopedSlots
      const reactData = $xeTooltip.reactData

      const { popupClassName, theme, isArrow, enterable } = props
      const { tipActive, visible, tipStore } = reactData
      const defaultSlot = slots.default
      const vSize = $xeTooltip.computeSize
      let ons
      if (enterable) {
        ons = {
          mouseenter: $xeTooltip.wrapperMouseenterEvent,
          mouseleave: $xeTooltip.wrapperMouseleaveEvent
        }
      }
      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-tooltip--wrapper',
            `theme--${theme}`,
            popupClassName ? (XEUtils.isFunction(popupClassName) ? popupClassName({ $tooltip: $xeTooltip }) : popupClassName) : '',
            {
              [`size--${vSize}`]: vSize,
              [`placement--${tipStore.placement}`]: tipStore.placement,
              'is--enterable': enterable,
              'is--visible': visible,
              'is--arrow': isArrow,
              'is--active': tipActive
            }
          ],
          style: tipStore.style,
          on: ons
        },
        [
          h(
            'div',
            {
              key: 'tby',
              class: 'vxe-tooltip--body'
            },
            [
              $xeTooltip.renderContent(h),
              h('div', {
                class: 'vxe-tooltip--arrow',
                style: tipStore.arrowStyle
              })
            ]
          ),
          ...(defaultSlot ? getSlotVNs(defaultSlot({})) : [])
        ]
      )
    }
  },
  watch: {
    content(val) {
      const $xeTooltip = this
      const reactData = $xeTooltip.reactData

      reactData.tipContent = val
    },
    value(val) {
      const $xeTooltip = this
      const props = $xeTooltip
      const reactData = $xeTooltip.reactData

      if (!reactData.isUpdate) {
        if (val) {
          $xeTooltip.handleVisible(reactData.target || $xeTooltip.getSelectorEl(), props.content)
        } else {
          $xeTooltip.close()
        }
      }
      reactData.isUpdate = false
    },
    enterDelay() {
      const $xeTooltip = this

      $xeTooltip.handleDelayFn()
    }
  },
  created() {
    const $xeTooltip = this

    $xeTooltip.internalData = createInternalData()

    $xeTooltip.handleDelayFn()
    globalEvents.on($xeTooltip, 'blur', $xeTooltip.handleGlobalBlurEvent)
    globalEvents.on($xeTooltip, 'scroll', $xeTooltip.handleGlobalScrollEvent)
  },
  mounted() {
    const $xeTooltip = this
    const props = $xeTooltip
    const reactData = $xeTooltip.reactData
    const internalData = $xeTooltip.internalData

    const $scrollbar = $xeTooltip.$refs.contentScrollbar as VxeScrollbarInstance
    if ($scrollbar) {
      const viewEl = $scrollbar.getScrollViewElem()
      if (viewEl) {
        viewEl.addEventListener('wheel', $xeTooltip.wheelEvent, { passive: false })
        internalData.scrollbarViewEl = viewEl
      }
    }
    const contentWrapperfEl = $xeTooltip.$refs.contentWrapperElem as HTMLElement
    if (contentWrapperfEl) {
      contentWrapperfEl.addEventListener('wheel', $xeTooltip.wheelEvent, { passive: false })
    }
    $xeTooltip.$nextTick(() => {
      const { trigger, content } = props
      const panelElem = $xeTooltip.$refs.refElem as HTMLElement
      if (panelElem) {
        const parentNode = panelElem.parentNode
        if (parentNode) {
          reactData.tipContent = content
          reactData.tipZindex = nextZIndex()
          XEUtils.arrayEach(panelElem.children, (elem, index) => {
            if (index) {
              parentNode.insertBefore(elem, panelElem)
              if (!reactData.target) {
                reactData.target = elem as HTMLElement
              }
            }
          })
          parentNode.removeChild(panelElem)
          const { target } = reactData
          if (target) {
            if (trigger === 'hover') {
              target.onmouseenter = $xeTooltip.targetMouseenterEvent
              target.onmouseleave = $xeTooltip.targetMouseleaveEvent
            } else if (trigger === 'click') {
              target.onclick = $xeTooltip.clickEvent
            }
          }
          if (props.value) {
            $xeTooltip.handleVisible(target || $xeTooltip.getSelectorEl(), content)
          }
        }
      }
    })
  },
  beforeDestroy() {
    const $xeTooltip = this
    const reactData = $xeTooltip.reactData
    const internalData = $xeTooltip.internalData

    const { target } = reactData
    const { scrollbarViewEl } = internalData
    const panelElem = $xeTooltip.$refs.refElem as HTMLElement
    if (target) {
      target.onmouseenter = null
      target.onmouseleave = null
      target.onclick = null
    }
    const contentWrapperfEl = $xeTooltip.$refs.contentWrapperElem as HTMLElement
    if (contentWrapperfEl) {
      contentWrapperfEl.removeEventListener('wheel', $xeTooltip.wheelEvent)
    }
    if (scrollbarViewEl) {
      scrollbarViewEl.removeEventListener('wheel', $xeTooltip.wheelEvent)
    }
    if (panelElem) {
      const parentNode = panelElem.parentNode
      if (parentNode) {
        parentNode.removeChild(panelElem)
      }
    }

    globalEvents.off($xeTooltip, 'blur')
    globalEvents.off($xeTooltip, 'scroll')
    XEUtils.assign(reactData, createReactData())
    XEUtils.assign(internalData, createInternalData())
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
