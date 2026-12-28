import { CreateElement, VNode, PropType } from 'vue'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { defineVxeComponent } from '../../ui/src/comp'
import { getEventTargetNode } from '../../ui/src/dom'
import { getFuncText, getLastZIndex, nextZIndex } from '../../ui/src/utils'
import { getSlotVNs, getEventCaseName } from '../../ui/src/vn'
import { createComponentLog } from '../../ui/src/log'
import VxeTooltipComponent from '../../tooltip'

import type {
  VxeButtonPropTypes,
  VxeButtonEmits,
  ButtonReactData,
  VxeButtonGroupConstructor,
  ButtonInternalData,
  VxeButtonDefines,
  VxeButtonGroupPrivateMethods,
  VxeFormConstructor,
  VxeDrawerConstructor,
  VxeDrawerMethods,
  VxeFormPrivateMethods,
  VxeModalConstructor,
  VxeModalMethods,
  VxeComponentPermissionInfo,
  VxeComponentSizeType,
  ValueOf,
  VxeTreeConstructor,
  VxeTreePrivateMethods
} from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods } from '../../../types/components/table'
import type { VxeGridConstructor, VxeGridPrivateMethods } from '../../../types/components/grid'

const { getConfig, globalEvents, getIcon, popperUtils, createEvent, renderer, globalMixins, permission, renderEmptyElement } = VxeUI

const { warnLog } = createComponentLog('button')

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeButton',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  props: {
    /**
     * 按钮类型
     */
    type: String as PropType<VxeButtonPropTypes.Type>,
    mode: String as PropType<VxeButtonPropTypes.Mode>,
    className: [String, Function] as PropType<VxeButtonPropTypes.ClassName>,
    popupClassName: [String, Function] as PropType<VxeButtonPropTypes.PopupClassName>,
    /**
     * 按钮尺寸
     */
    size: {
      type: String as PropType<VxeButtonPropTypes.Size>,
      default: () => getConfig().button.size || getConfig().size
    },
    zIndex: Number as PropType<VxeButtonPropTypes.ZIndex>,
    /**
     * 用来标识这一项
     */
    name: [String, Number] as PropType<VxeButtonPropTypes.Name>,
    routerLink: Object as PropType<VxeButtonPropTypes.RouterLink>,
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeButtonPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeButtonPropTypes.PermissionMethod>,
    /**
     * 按钮内容
     */
    content: String as PropType<VxeButtonPropTypes.Content>,
    /**
     * 固定显示下拉面板的方向
     */
    placement: String as PropType<VxeButtonPropTypes.Placement>,
    /**
     * 按钮状态
     */
    status: String as PropType<VxeButtonPropTypes.Status>,
    /**
     * 标题
     */
    title: String as PropType<VxeButtonPropTypes.Title>,
    shadow: Boolean as PropType<VxeButtonPropTypes.Shadow>,
    /**
     * 按钮的前缀图标，属于 prefix-icon 的简写
     */
    icon: String as PropType<VxeButtonPropTypes.Icon>,
    iconRender: Object as PropType<VxeButtonPropTypes.IconRender>,
    /**
     * 按钮的前缀图标
     */
    prefixIcon: String as PropType<VxeButtonPropTypes.PrefixIcon>,
    prefixRender: Object as PropType<VxeButtonPropTypes.PrefixRender>,
    /**
     * 按钮的后缀图标
     */
    suffixIcon: String as PropType<VxeButtonPropTypes.SuffixIcon>,
    suffixRender: Object as PropType<VxeButtonPropTypes.SuffixRender>,
    /**
     * 圆角边框
     */
    round: Boolean as PropType<VxeButtonPropTypes.Round>,
    /**
     * 圆角按钮
     */
    circle: Boolean as PropType<VxeButtonPropTypes.Circle>,
    /**
     * 是否禁用
     */
    disabled: Boolean as PropType<VxeButtonPropTypes.Disabled>,
    /**
     * 是否加载中
     */
    loading: Boolean as PropType<VxeButtonPropTypes.Loading>,
    trigger: {
      type: String as PropType<VxeButtonPropTypes.Trigger>,
      default: () => getConfig().button.trigger
    },
    align: String as PropType<VxeButtonPropTypes.Align>,
    prefixTooltip: Object as PropType<VxeButtonPropTypes.PrefixTooltip>,
    suffixTooltip: Object as PropType<VxeButtonPropTypes.SuffixTooltip>,
    options: Array as PropType<VxeButtonPropTypes.Options>,
    showDropdownIcon: {
      type: Boolean as PropType<VxeButtonPropTypes.ShowDropdownIcon>,
      default: () => getConfig().button.showDropdownIcon
    },
    dropdownCloseIcon: {
      type: String as PropType<VxeButtonPropTypes.DropdownCloseIcon>,
      default: () => getConfig().button.dropdownCloseIcon
    },
    dropdownOpenIcon: {
      type: String as PropType<VxeButtonPropTypes.DropdownOpenIcon>,
      default: () => getConfig().button.dropdownOpenIcon
    },
    /**
     * 在下拉面板关闭时销毁内容
     */
    destroyOnClose: {
      type: Boolean as PropType<VxeButtonPropTypes.DestroyOnClose>,
      default: () => getConfig().button.destroyOnClose
    },
    popupConfig: Object as PropType<VxeButtonPropTypes.PopupConfig>,
    /**
     * 是否将弹框容器插入于 body 内
     */
    transfer: {
      type: Boolean as PropType<VxeButtonPropTypes.Transfer>,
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
    $xeTree: {
      default: null
    },
    $xeForm: {
      default: null
    },
    $xeButtonGroup: {
      default: null
    }
  },
  data() {
    const reactData: ButtonReactData = {
      initialized: false,
      visiblePanel: false,
      isAniVisible: false,
      isActivated: false,
      panelIndex: 0,
      panelStyle: {},
      panelPlacement: ''
    }
    const internalData: ButtonInternalData = {
      showTime: undefined
    }
    return {
      xID: XEUtils.uniqueId(),
      reactData,
      internalData
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      $xeModal(): (VxeModalConstructor & VxeModalMethods) | null
      $xeDrawer(): (VxeDrawerConstructor & VxeDrawerMethods) | null
      $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
      $xeGrid(): (VxeGridConstructor & VxeGridPrivateMethods) | null
      $xeTable(): (VxeTableConstructor & VxeTablePrivateMethods) | null
      $xeTree(): (VxeTreeConstructor & VxeTreePrivateMethods) | null
      $xeButtonGroup(): (VxeButtonGroupConstructor & VxeButtonGroupPrivateMethods) | null
    }),
    computeBtnTransfer() {
      const $xeButton = this
      const props = $xeButton
      const $xeGrid = $xeButton.$xeGrid
      const $xeTable = $xeButton.$xeTable
      const $xeTree = $xeButton.$xeTree
      const $xeModal = $xeButton.$xeModal
      const $xeDrawer = $xeButton.$xeDrawer
      const $xeForm = $xeButton.$xeForm

      const { transfer } = props
      const popupOpts = $xeButton.computePopupOpts as VxeButtonPropTypes.PopupConfig
      if (XEUtils.isBoolean(popupOpts.transfer)) {
        return popupOpts.transfer
      }
      if (transfer === null) {
        const globalTransfer = getConfig().button.transfer
        if (XEUtils.isBoolean(globalTransfer)) {
          return globalTransfer
        }
        if ($xeGrid || $xeTable || $xeTree || $xeModal || $xeDrawer || $xeForm) {
          return true
        }
      }
      return transfer
    },
    computeBtnDisabled() {
      const $xeButton = this
      const props = $xeButton

      const { disabled } = props
      const permissionInfo = $xeButton.computePermissionInfo
      return disabled || permissionInfo.disabled
    },
    computeIsFormBtn() {
      const $xeButton = this
      const props = $xeButton

      const { type } = props
      if (type) {
        return ['submit', 'reset', 'button'].indexOf(type) > -1
      }
      return false
    },
    computeBtnMode() {
      const $xeButton = this
      const props = $xeButton

      const { type, mode } = props
      const $xeButtonGroup = $xeButton.$xeButtonGroup
      if (mode === 'text' || type === 'text' || ($xeButtonGroup && $xeButtonGroup.mode === 'text')) {
        return 'text'
      }
      return 'button'
    },
    computeBtnStatus() {
      const $xeButton = this
      const props = $xeButton

      const { status } = props
      const $xeButtonGroup = $xeButton.$xeButtonGroup
      if (status) {
        return status
      }
      if ($xeButtonGroup) {
        return $xeButtonGroup.status
      }
      return ''
    },
    computeBtnRound() {
      const $xeButton = this
      const props = $xeButton

      const { round } = props
      const $xeButtonGroup = $xeButton.$xeButtonGroup
      if (round) {
        return round
      }
      if ($xeButtonGroup) {
        return $xeButtonGroup.round
      }
      return false
    },
    computeBtnAlign() {
      const $xeButton = this
      const props = $xeButton

      const { align } = props
      const $xeButtonGroup = $xeButton.$xeButtonGroup
      if (align) {
        return align
      }
      if ($xeButtonGroup) {
        return $xeButtonGroup.align
      }
      return false
    },
    computeBtnCircle() {
      const $xeButton = this
      const props = $xeButton

      const { circle } = props
      const $xeButtonGroup = $xeButton.$xeButtonGroup
      if (circle) {
        return circle
      }
      if ($xeButtonGroup) {
        return $xeButtonGroup.circle
      }
      return false
    },
    computeDownBtnList() {
      const $xeButton = this
      const props = $xeButton

      const { options } = props
      if (options) {
        return options.filter((item) => {
          const { permissionCode } = item
          return !permissionCode || permission.checkVisible(permissionCode)
        })
      }
      return []
    },
    computePopupOpts() {
      const $xeButton = this
      const props = $xeButton

      return Object.assign({}, getConfig().button.popupConfig, props.popupConfig)
    },
    computePrefixTipOpts() {
      const $xeButton = this
      const props = $xeButton

      return Object.assign({}, getConfig().button.prefixTooltip, props.prefixTooltip)
    },
    computeSuffixTipOpts() {
      const $xeButton = this
      const props = $xeButton

      return Object.assign({}, getConfig().button.suffixTooltip, props.suffixTooltip)
    }
  },
  methods: {
    //
    // methods
    //
    dispatchEvent(type: ValueOf<VxeButtonEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeButton = this
      $xeButton.$emit(getEventCaseName($xeButton, type), createEvent(evnt, { $button: $xeButton }, params))
    },
    openPanel() {
      const $xeButton = this
      const props = $xeButton
      const reactData = $xeButton.reactData
      const internalData = $xeButton.internalData

      const { trigger } = props
      const btnTransfer = $xeButton.computeBtnTransfer
      const popupOpts = $xeButton.computePopupOpts
      const panelElem = $xeButton.$refs.refBtnPanel as HTMLElement | undefined
      if (panelElem) {
        panelElem.dataset.active = 'Y'
        if (!reactData.initialized) {
          reactData.initialized = true
          if (btnTransfer) {
            const { appendTo } = popupOpts
            const appendWrapperEl = popperUtils.getAppendElement(appendTo)
            if (appendWrapperEl) {
              appendWrapperEl.appendChild(panelElem)
            }
          }
        }
        internalData.showTime = setTimeout(
          () => {
            if (panelElem.dataset.active === 'Y') {
              $xeButton.mouseenterDropdownEvent()
            } else {
              reactData.isAniVisible = false
            }
          },
          trigger === 'click' ? 50 : 250
        )
      }
      return $xeButton.$nextTick()
    },
    closePanel() {
      const $xeButton = this

      return $xeButton.hidePanel()
    },
    hidePanel() {
      const $xeButton = this
      const reactData = $xeButton.reactData
      const internalData = $xeButton.internalData

      const panelElem = $xeButton.$refs.refBtnPanel as HTMLElement | undefined
      clearTimeout(internalData.showTime)
      if (panelElem) {
        panelElem.dataset.active = 'N'
        setTimeout(() => {
          if (panelElem.dataset.active !== 'Y') {
            reactData.visiblePanel = false
            setTimeout(() => {
              if (panelElem.dataset.active !== 'Y') {
                reactData.isAniVisible = false
              }
            }, 350)
          }
        }, 100)
      } else {
        reactData.isAniVisible = false
        reactData.visiblePanel = false
      }
      return $xeButton.$nextTick()
    },
    focus() {
      const $xeButton = this

      const btnElem = $xeButton.$refs.refButton as HTMLElement | undefined
      if (btnElem) {
        btnElem.focus()
      }
      return $xeButton.$nextTick()
    },
    blur() {
      const $xeButton = this

      const btnElem = $xeButton.$refs.refButton as HTMLElement | undefined
      if (btnElem) {
        btnElem.blur()
      }
      return $xeButton.$nextTick()
    },

    //
    // privateMethods
    //
    updateZindex() {
      const $xeButton = this
      const props = $xeButton
      const reactData = $xeButton.reactData

      const popupOpts = $xeButton.computePopupOpts
      const customZIndex = popupOpts.zIndex || props.zIndex
      if (customZIndex) {
        reactData.panelIndex = XEUtils.toNumber(customZIndex)
      } else if (reactData.panelIndex < getLastZIndex()) {
        reactData.panelIndex = nextZIndex()
      }
    },
    handlePlacement() {
      const $xeButton = this
      const props = $xeButton
      const reactData = $xeButton.reactData

      const { placement } = props
      const { panelIndex } = reactData
      const targetElem = $xeButton.$refs.refButton as HTMLElement | undefined
      const panelElem = $xeButton.$refs.refBtnPanel as HTMLElement | undefined
      const btnTransfer = $xeButton.computeBtnTransfer
      const popupOpts = $xeButton.computePopupOpts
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
      return $xeButton.$nextTick().then(handleStyle)
    },
    clickEvent(evnt: Event) {
      const $xeButton = this
      const props = $xeButton
      const $xeButtonGroup = $xeButton.$xeButtonGroup

      if ($xeButtonGroup) {
        $xeButtonGroup.handleClick({ name: props.name }, evnt)
      }
      $xeButton.dispatchEvent('click', { $event: evnt }, evnt)
    },
    downBtnClickEvent(params: VxeButtonDefines.ClickEventParams, option: VxeButtonDefines.DownButtonOption) {
      const $xeButton = this

      const { $event } = params
      $xeButton.hidePanel()
      $xeButton.dispatchEvent('dropdown-click', { name: option.name, option }, $event)
    },
    mousedownDropdownEvent(evnt: MouseEvent) {
      const isLeftBtn = evnt.button === 0
      if (isLeftBtn) {
        evnt.stopPropagation()
      }
    },
    clickDropdownEvent(evnt: Event) {
      const $xeButton = this
      const reactData = $xeButton.reactData

      const dropdownElem = evnt.currentTarget
      const panelElem = $xeButton.$refs.refBtnPanel as HTMLElement | undefined
      const { flag, targetElem } = getEventTargetNode(evnt, dropdownElem, 'vxe-button')
      if (flag) {
        if (panelElem) {
          panelElem.dataset.active = 'N'
        }
        reactData.visiblePanel = false
        setTimeout(() => {
          if (!panelElem || panelElem.dataset.active !== 'Y') {
            reactData.isAniVisible = false
          }
        }, 350)
        $xeButton.dispatchEvent('dropdown-click', { name: targetElem.getAttribute('name'), option: null, $event: evnt }, evnt)
      }
    },
    mouseenterDropdownEvent() {
      const $xeButton = this
      const reactData = $xeButton.reactData

      const panelElem = $xeButton.$refs.refBtnPanel as HTMLElement | undefined
      if (panelElem) {
        panelElem.dataset.active = 'Y'
        reactData.isAniVisible = true
        setTimeout(() => {
          if (panelElem.dataset.active === 'Y') {
            reactData.visiblePanel = true
            $xeButton.updateZindex()
            $xeButton.handlePlacement()
            setTimeout(() => {
              if (reactData.visiblePanel) {
                $xeButton.handlePlacement()
              }
            }, 50)
          }
        }, 20)
      }
    },
    mouseenterTargetEvent(evnt: MouseEvent) {
      const $xeButton = this
      const props = $xeButton

      const { loading } = props
      const btnDisabled = $xeButton.computeBtnDisabled
      if (!(btnDisabled || loading)) {
        $xeButton.openPanel()
        $xeButton.mouseenterEvent(evnt)
      }
    },
    mouseleaveTargetEvent(evnt: MouseEvent) {
      const $xeButton = this

      $xeButton.hidePanel()
      $xeButton.mouseleaveEvent(evnt)
    },
    mouseenterEvent(evnt: MouseEvent) {
      const $xeButton = this

      $xeButton.dispatchEvent('mouseenter', {}, evnt)
    },
    mouseleaveEvent(evnt: MouseEvent) {
      const $xeButton = this

      $xeButton.dispatchEvent('mouseleave', {}, evnt)
    },
    contextmenuEvent(evnt: MouseEvent) {
      const $xeButton = this

      $xeButton.dispatchEvent('contextmenu', {}, evnt)
    },
    clickTargetEvent(evnt: MouseEvent) {
      const $xeButton = this
      const props = $xeButton
      const reactData = $xeButton.reactData

      const { loading } = props
      const btnDisabled = $xeButton.computeBtnDisabled
      if (!(btnDisabled || loading)) {
        const { trigger } = props
        if (trigger === 'click') {
          if (reactData.visiblePanel) {
            $xeButton.hidePanel()
          } else {
            $xeButton.openPanel()
          }
        }
        $xeButton.clickEvent(evnt)
      }
    },
    mouseleaveDropdownEvent() {
      const $xeButton = this

      $xeButton.hidePanel()
    },
    handleGlobalMousedownEvent(evnt: MouseEvent) {
      const $xeButton = this
      const reactData = $xeButton.reactData

      const btnDisabled = $xeButton.computeBtnDisabled
      const { visiblePanel } = reactData
      if (!btnDisabled) {
        const el = $xeButton.$refs.refElem
        const panelElem = $xeButton.$refs.refBtnPanel as HTMLElement | undefined
        reactData.isActivated = getEventTargetNode(evnt, el).flag || getEventTargetNode(evnt, panelElem).flag
        if (visiblePanel && !reactData.isActivated) {
          $xeButton.hidePanel()
        }
      }
    },
    handleGlobalResizeEvent() {
      const $xeButton = this
      const reactData = $xeButton.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xeButton.handlePlacement()
      }
    },
    handleGlobalScrollEvent() {
      const $xeButton = this
      const reactData = $xeButton.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xeButton.handlePlacement()
      }
    },

    //
    // Render
    //
    renderTooltipIcon(h: CreateElement, tipOpts: VxeButtonPropTypes.PrefixTooltip | VxeButtonPropTypes.SuffixTooltip, type: 'prefix' | 'suffix') {
      return h(VxeTooltipComponent, {
        props: {
          useHtml: XEUtils.isBoolean(tipOpts.useHtml) ? tipOpts.useHtml : tipOpts.useHTML,
          content: tipOpts.content,
          enterable: tipOpts.enterable,
          theme: tipOpts.theme
        },
        scopedSlots: {
          default: () => {
            return h(
              'span',
              {
                class: `vxe-button--item vxe-button--tooltip-${type}-icon`
              },
              [
                h('i', {
                  class: tipOpts.icon || getIcon().BUTTON_TOOLTIP_ICON
                })
              ]
            )
          }
        }
      })
    },
    renderContent(h: CreateElement) {
      const $xeButton = this
      const props = $xeButton
      const slots = $xeButton.$scopedSlots

      const { content, suffixIcon, loading, prefixTooltip, suffixTooltip, suffixRender } = props
      const prefixIcon = props.prefixIcon || props.icon
      const prefixRender = props.prefixRender || props.iconRender
      const prefixTipOpts = $xeButton.computePrefixTipOpts
      const suffixTipOpts = $xeButton.computeSuffixTipOpts
      const prefixIconSlot = slots.prefix || slots.icon
      const suffixIconSlot = slots.suffix
      const defaultSlot = slots.default
      const contVNs: VNode[] = []
      if (prefixTooltip) {
        contVNs.push($xeButton.renderTooltipIcon(h, prefixTipOpts, 'prefix'))
      }
      if (loading) {
        contVNs.push(
          h('i', {
            class: ['vxe-button--item vxe-button--loading-icon', getIcon().BUTTON_LOADING]
          })
        )
      } else if (prefixIconSlot) {
        contVNs.push(
          h(
            'span',
            {
              class: 'vxe-button--item vxe-button--custom-prefix-icon'
            },
            prefixIconSlot.call($xeButton, {})
          )
        )
      } else if (prefixRender) {
        const compConf = renderer.get(prefixRender.name)
        const pIconMethod = compConf ? compConf.renderButtonPrefix : null
        contVNs.push(
          h(
            'span',
            {
              class: ['vxe-button--item vxe-button--custom-prefix-icon']
            },
            pIconMethod ? getSlotVNs(pIconMethod.call($xeButton, h, prefixRender, { $button: $xeButton })) : []
          )
        )
      } else if (prefixIcon) {
        contVNs.push(
          h('i', {
            class: ['vxe-button--item vxe-button--prefix-icon', prefixIcon]
          })
        )
      }

      if (defaultSlot) {
        contVNs.push(
          h(
            'span',
            {
              class: 'vxe-button--item vxe-button--content'
            },
            defaultSlot.call($xeButton, {})
          )
        )
      } else if (content) {
        contVNs.push(
          h(
            'span',
            {
              class: 'vxe-button--item vxe-button--content'
            },
            getFuncText(content)
          )
        )
      }

      if (suffixIconSlot) {
        contVNs.push(
          h(
            'span',
            {
              class: 'vxe-button--item vxe-button--custom-suffix-icon'
            },
            suffixIconSlot.call($xeButton, {})
          )
        )
      } else if (suffixRender) {
        const compConf = renderer.get(suffixRender.name)
        const sIconMethod = compConf ? compConf.renderButtonSuffix : null
        contVNs.push(
          h(
            'span',
            {
              class: ['vxe-button--item vxe-button--custom-suffix-icon']
            },
            sIconMethod ? getSlotVNs(sIconMethod.call($xeButton, h, suffixRender, { $button: $xeButton })) : []
          )
        )
      } else if (suffixIcon) {
        contVNs.push(
          h('i', {
            class: ['vxe-button--item vxe-button--suffix-icon', suffixIcon]
          })
        )
      }
      if (suffixTooltip) {
        contVNs.push($xeButton.renderTooltipIcon(h, suffixTipOpts, 'suffix'))
      }
      return contVNs
    },
    renderVN(h: CreateElement): VNode {
      const $xeButton = this
      const props = $xeButton
      const slots = $xeButton.$scopedSlots
      const reactData = $xeButton.reactData

      const { className, trigger, title, routerLink, type, destroyOnClose, name, loading, shadow, dropdownOpenIcon, dropdownCloseIcon, showDropdownIcon } = props
      const { initialized, isAniVisible, visiblePanel } = reactData
      const isFormBtn = $xeButton.computeIsFormBtn
      const btnMode = $xeButton.computeBtnMode
      const btnStatus = $xeButton.computeBtnStatus
      const btnRound = $xeButton.computeBtnRound
      const btnCircle = $xeButton.computeBtnCircle
      const btnTransfer = $xeButton.computeBtnTransfer
      const btnAlign = $xeButton.computeBtnAlign
      const btnDisabled = $xeButton.computeBtnDisabled
      const permissionInfo = $xeButton.computePermissionInfo
      const downBtnList = $xeButton.computeDownBtnList
      const popupOpts = $xeButton.computePopupOpts
      const vSize = $xeButton.computeSize
      const dropdownsSlot = slots.dropdowns
      const ppClassName = popupOpts.className || props.popupClassName

      if (!permissionInfo.visible) {
        return renderEmptyElement($xeButton)
      }
      if (dropdownsSlot || downBtnList.length) {
        const btnOns: Record<string, any> = {
          contextmenu: $xeButton.contextmenuEvent
        }
        const panelOns: Record<string, any> = {}
        if (trigger === 'hover') {
          // hover 触发
          btnOns.mouseenter = $xeButton.mouseenterTargetEvent
          btnOns.mouseleave = $xeButton.mouseleaveTargetEvent

          panelOns.mouseenter = $xeButton.mouseenterDropdownEvent
          panelOns.mouseleave = $xeButton.mouseleaveDropdownEvent
        }
        return h(
          'div',
          {
            ref: 'refElem',
            class: [
              'vxe-button--dropdown',
              className ? (XEUtils.isFunction(className) ? className({ $button: $xeButton }) : className) : '',
              {
                [`size--${vSize}`]: vSize,
                'is--active': visiblePanel
              }
            ]
          },
          [
            routerLink
              ? h(
                'router-link',
                {
                  ref: 'refButton',
                  class: [
                    'vxe-button',
                    'vxe-button--link',
                      `type--${btnMode}`,
                      btnAlign ? `align--${btnAlign}` : '',
                      className ? (XEUtils.isFunction(className) ? className({ $button: $xeButton }) : className) : '',
                      {
                        [`size--${vSize}`]: vSize,
                        [`theme--${btnStatus}`]: btnStatus,
                        'is--round': btnRound,
                        'is--circle': btnCircle,
                        'is--shadow': shadow,
                        'is--disabled': btnDisabled || loading,
                        'is--loading': loading
                      }
                  ],
                  attrs: {
                    title,
                    name,
                    type: isFormBtn ? type : 'button',
                    disabled: btnDisabled || loading,
                    custom: true,
                    to: routerLink
                  },
                  on: {
                    click: $xeButton.clickTargetEvent,
                    ...btnOns
                  }
                },
                $xeButton.renderContent(h).concat(
                  showDropdownIcon
                    ? [
                        h('i', {
                          class: `vxe-button--dropdown-icon ${visiblePanel ? dropdownOpenIcon || getIcon().BUTTON_DROPDOWN_OPEN : dropdownCloseIcon || getIcon().BUTTON_DROPDOWN_CLOSE}`
                        })
                      ]
                    : []
                )
              )
              : h(
                'button',
                {
                  ref: 'refButton',
                  class: [
                    'vxe-button',
                      `type--${btnMode}`,
                      btnAlign ? `align--${btnAlign}` : '',
                      className ? (XEUtils.isFunction(className) ? className({ $button: $xeButton }) : className) : '',
                      {
                        [`size--${vSize}`]: vSize,
                        [`theme--${btnStatus}`]: btnStatus,
                        'is--round': btnRound,
                        'is--circle': btnCircle,
                        'is--shadow': shadow,
                        'is--disabled': btnDisabled || loading,
                        'is--loading': loading
                      }
                  ],
                  attrs: {
                    title,
                    name,
                    type: isFormBtn ? type : 'button',
                    disabled: btnDisabled || loading
                  },
                  on: {
                    click: $xeButton.clickTargetEvent,
                    ...btnOns
                  }
                },
                $xeButton.renderContent(h).concat(
                  showDropdownIcon
                    ? [
                        h('i', {
                          class: `vxe-button--dropdown-icon ${visiblePanel ? dropdownOpenIcon || getIcon().BUTTON_DROPDOWN_OPEN : dropdownCloseIcon || getIcon().BUTTON_DROPDOWN_CLOSE}`
                        })
                      ]
                    : []
                )
              ),
            h(
              'div',
              {
                ref: 'refBtnPanel',
                class: [
                  'vxe-button--dropdown-panel',
                  ppClassName ? (XEUtils.isFunction(ppClassName) ? ppClassName({ $button: $xeButton }) : ppClassName) : '',
                  {
                    [`size--${vSize}`]: vSize,
                    'is--transfer': btnTransfer,
                    'ani--leave': isAniVisible,
                    'ani--enter': visiblePanel
                  }
                ],
                attrs: {
                  placement: reactData.panelPlacement
                },
                style: reactData.panelStyle,
                on: panelOns
              },
              initialized && (visiblePanel || isAniVisible)
                ? [
                    dropdownsSlot
                      ? h(
                        'div',
                        {
                          class: 'vxe-button--dropdown-wrapper',
                          on: {
                            mousedown: $xeButton.mousedownDropdownEvent,
                            click: $xeButton.clickDropdownEvent
                          }
                        },
                        initialized && (destroyOnClose ? visiblePanel || isAniVisible : true) ? dropdownsSlot.call($xeButton, {}) : []
                      )
                      : h(
                        'div',
                        {
                          class: 'vxe-button--dropdown-wrapper'
                        },
                        initialized && (destroyOnClose ? visiblePanel || isAniVisible : true)
                          ? downBtnList.map((option, i) => {
                            return h('vxe-button', {
                              key: i,
                              props: {
                                type: option.type,
                                mode: option.mode || btnMode,
                                className: option.className,
                                name: option.name,
                                routerLink: option.routerLink,
                                permissionCode: option.permissionCode,
                                title: option.title,
                                content: option.content,
                                status: option.status,
                                icon: option.icon,
                                round: XEUtils.isBoolean(option.round) ? option.round : btnMode === 'text' ? false : btnRound,
                                circle: XEUtils.isBoolean(option.circle) ? option.circle : btnMode === 'text' ? false : btnCircle,
                                disabled: option.disabled,
                                loading: option.loading,
                                align: option.align
                              },
                              on: {
                                click(params: VxeButtonDefines.ClickEventParams) {
                                  $xeButton.downBtnClickEvent(params, option)
                                }
                              }
                            })
                          })
                          : []
                      )
                  ]
                : []
            )
          ]
        )
      }
      if (routerLink) {
        return h(
          'router-link',
          {
            ref: 'refButton',
            class: [
              'vxe-button',
              'vxe-button--link',
              `type--${btnMode}`,
              btnAlign ? `align--${btnAlign}` : '',
              className ? (XEUtils.isFunction(className) ? className({ $button: $xeButton }) : className) : '',
              {
                [`size--${vSize}`]: vSize,
                [`theme--${btnStatus}`]: btnStatus,
                'is--round': btnRound,
                'is--circle': btnCircle,
                'is--shadow': shadow,
                'is--disabled': btnDisabled || loading,
                'is--loading': loading
              }
            ],
            props: {
              title,
              name,
              type: isFormBtn ? type : 'button',
              disabled: btnDisabled || loading,
              custom: true,
              to: routerLink
            },
            nativeOn: {
              click: $xeButton.clickEvent,
              mouseenter: $xeButton.mouseenterEvent,
              mouseleave: $xeButton.mouseleaveEvent,
              contextmenu: $xeButton.contextmenuEvent
            }
          },
          $xeButton.renderContent(h)
        )
      }
      return h(
        'button',
        {
          ref: 'refButton',
          class: [
            'vxe-button',
            `type--${btnMode}`,
            btnAlign ? `align--${btnAlign}` : '',
            className ? (XEUtils.isFunction(className) ? className({ $button: $xeButton }) : className) : '',
            {
              [`size--${vSize}`]: vSize,
              [`theme--${btnStatus}`]: btnStatus,
              'is--round': btnRound,
              'is--circle': btnCircle,
              'is--shadow': shadow,
              'is--disabled': btnDisabled || loading,
              'is--loading': loading
            }
          ],
          attrs: {
            title,
            name,
            type: isFormBtn ? type : 'button',
            disabled: btnDisabled || loading
          },
          on: {
            click: $xeButton.clickEvent,
            mouseenter: $xeButton.mouseenterEvent,
            mouseleave: $xeButton.mouseleaveEvent,
            contextmenu: $xeButton.contextmenuEvent
          }
        },
        $xeButton.renderContent(h)
      )
    }
  },
  mounted() {
    const $xeButton = this
    const props = $xeButton

    if (props.type === 'text') {
      warnLog('vxe.error.delProp', ['type=text', 'mode=text'])
    }

    globalEvents.on($xeButton, 'mousedown', $xeButton.handleGlobalMousedownEvent)
    globalEvents.on($xeButton, 'resize', $xeButton.handleGlobalResizeEvent)
    globalEvents.on($xeButton, 'scroll', $xeButton.handleGlobalScrollEvent)
  },
  beforeDestroy() {
    const $xeButton = this

    const panelElem = $xeButton.$refs.refBtnPanel as HTMLElement | undefined
    if (panelElem && panelElem.parentNode) {
      panelElem.parentNode.removeChild(panelElem)
    }
  },
  destroyed() {
    const $xeButton = this

    globalEvents.off($xeButton, 'mousewheel')
    globalEvents.off($xeButton, 'mousedown')
    globalEvents.off($xeButton, 'resize')
    globalEvents.off($xeButton, 'scroll')
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
