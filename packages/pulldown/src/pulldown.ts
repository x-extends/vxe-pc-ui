import { PropType, CreateElement, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getEventTargetNode } from '../../ui/src/dom'
import { getLastZIndex, nextZIndex } from '../../ui/src/utils'
import { handleEmitModelVal } from '../../ui/src/vn'

import type { VxeComponentPermissionInfo, PulldownInternalData, VxePulldownPropTypes, VxePulldownEmits, VxeComponentSizeType, PulldownReactData, VxeFormConstructor, VxeFormPrivateMethods, VxeModalConstructor, VxeDrawerConstructor, VxeDrawerMethods, VxeModalMethods, ValueOf } from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods } from '../../../types/components/table'

const { getConfig, globalEvents, popperUtils, createEvent, globalMixins, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxePulldown',
  model: {
    prop: 'value',
    event: 'modelValue'
  },
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
  props: {
    value: Boolean as PropType<VxePulldownPropTypes.ModelValue>,
    disabled: Boolean as PropType<VxePulldownPropTypes.Disabled>,
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxePulldownPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxePulldownPropTypes.PermissionMethod>,
    placement: String as PropType<VxePulldownPropTypes.Placement>,
    /**
     * 已废弃，请使用 popup-config.trigger
     * @deprecated
     */
    trigger: {
      type: String as PropType<VxePulldownPropTypes.Trigger>,
      default: () => getConfig().pulldown.trigger
    },
    /**
     * 已废弃，请使用 popupConfig.zIndex
     * @deprecated
     */
    zIndex: Number as PropType<VxePulldownPropTypes.ZIndex>,
    size: {
      type: String as PropType<VxePulldownPropTypes.Size>,
      default: () => getConfig().pulldown.size || getConfig().size
    },
    options: Array as PropType<VxePulldownPropTypes.Options>,
    className: {
      type: [String, Function] as PropType<VxePulldownPropTypes.ClassName>,
      default: () => getConfig().pulldown.className
    },
    /**
     * 已废弃，请使用 popupConfig.className
     * @deprecated
     */
    popupClassName: [String, Function] as PropType<VxePulldownPropTypes.PopupClassName>,
    showPopupShadow: Boolean as PropType<VxePulldownPropTypes.ShowPopupShadow>,
    popupConfig: Object as PropType<VxePulldownPropTypes.PopupConfig>,
    destroyOnClose: {
      type: Boolean as PropType<VxePulldownPropTypes.DestroyOnClose>,
      default: () => getConfig().pulldown.destroyOnClose
    },
    transfer: {
      type: Boolean as PropType<VxePulldownPropTypes.Transfer>,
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
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData: PulldownReactData = {
      initialized: false,
      panelIndex: 0,
      panelStyle: {},
      panelPlacement: null,
      visiblePanel: false,
      isAniVisible: false,
      isActivated: false
    }
    const internalData: PulldownInternalData = {
      hpTimeout: undefined
    }
    return {
      xID,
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
      $xeTable(): (VxeTableConstructor & VxeTablePrivateMethods) | null
      $xeForm(): (VxeFormConstructor & VxeFormPrivateMethods) | null
    }),
    computeBtnTransfer() {
      const $xePulldown = this
      const props = $xePulldown
      const $xeModal = $xePulldown.$xeModal
      const $xeDrawer = $xePulldown.$xeDrawer
      const $xeTable = $xePulldown.$xeTable
      const $xeForm = $xePulldown.$xeForm

      const { transfer } = props
      const popupOpts = $xePulldown.computePopupOpts as VxePulldownPropTypes.PopupConfig
      if (XEUtils.isBoolean(popupOpts.transfer)) {
        return popupOpts.transfer
      }
      if (transfer === null) {
        const globalTransfer = getConfig().pulldown.transfer
        if (XEUtils.isBoolean(globalTransfer)) {
          return globalTransfer
        }
        if ($xeTable || $xeModal || $xeDrawer || $xeForm) {
          return true
        }
      }
      return transfer
    },
    computePopupOpts() {
      const $xePulldown = this
      const props = $xePulldown

      return Object.assign({}, getConfig().pulldown.popupConfig, props.popupConfig)
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxePulldownEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xePulldown = this
      $xePulldown.$emit(type, createEvent(evnt, { $pulldown: $xePulldown }, params))
    },
    emitModel(value: any) {
      const $xePulldown = this

      handleEmitModelVal($xePulldown, value)
    },
    updateZindex() {
      const $xePulldown = this
      const props = $xePulldown
      const reactData = $xePulldown.reactData

      const popupOpts = $xePulldown.computePopupOpts
      const customZIndex = popupOpts.zIndex || props.zIndex
      if (customZIndex) {
        reactData.panelIndex = XEUtils.toNumber(customZIndex)
      } else if (reactData.panelIndex < getLastZIndex()) {
        reactData.panelIndex = nextZIndex()
      }
    },
    isPanelVisible() {
      const $xePulldown = this
      const reactData = $xePulldown.reactData

      return reactData.visiblePanel
    },
    /**
     * 手动更新位置
     */
    handlePlacement() {
      const $xePulldown = this
      const props = $xePulldown
      const reactData = $xePulldown.reactData

      const { placement } = props
      const { panelIndex } = reactData
      const targetElem = $xePulldown.$refs.refPulldownContent as HTMLElement
      const panelElem = $xePulldown.$refs.refPulldownPanel as HTMLDivElement
      const btnTransfer = $xePulldown.computeBtnTransfer
      const popupOpts = $xePulldown.computePopupOpts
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
      return $xePulldown.$nextTick().then(handleStyle)
    },
    /**
     * 显示下拉面板
     */
    showPanel() {
      const $xePulldown = this
      const props = $xePulldown
      const reactData = $xePulldown.reactData
      const internalData = $xePulldown.internalData

      const btnTransfer = $xePulldown.computeBtnTransfer
      const panelElem = $xePulldown.$refs.refPulldownPanel as HTMLElement
      if (!reactData.initialized) {
        reactData.initialized = true
        if (btnTransfer) {
          if (panelElem) {
            document.body.appendChild(panelElem)
          }
        }
      }
      return new Promise<void>((resolve) => {
        if (!props.disabled && !$xePulldown.computePermissionInfo.disabled) {
          if (internalData.hpTimeout) {
            clearTimeout(internalData.hpTimeout)
          }
          reactData.isActivated = true
          reactData.isAniVisible = true
          setTimeout(() => {
            reactData.visiblePanel = true
            $xePulldown.emitModel(true)
            $xePulldown.handlePlacement()
            setTimeout(() => {
              resolve($xePulldown.handlePlacement())
            }, 40)
          }, 10)
          $xePulldown.updateZindex()
          $xePulldown.dispatchEvent('visible-change', { visible: true }, null)
        } else {
          $xePulldown.$nextTick(() => {
            resolve()
          })
        }
      })
    },
    /**
     * 隐藏下拉面板
     */
    hidePanel() {
      const $xePulldown = this

      return $xePulldown.hideOptionPanel()
    },
    hideOptionPanel() {
      const $xePulldown = this
      const reactData = $xePulldown.reactData
      const internalData = $xePulldown.internalData

      reactData.visiblePanel = false
      $xePulldown.dispatchEvent('visible-change', { visible: false }, null)
      $xePulldown.emitModel(false)
      return new Promise<void>((resolve) => {
        if (reactData.isAniVisible) {
          internalData.hpTimeout = setTimeout(() => {
            reactData.isAniVisible = false
            $xePulldown.$nextTick(() => {
              resolve()
            })
          }, 350)
        } else {
          $xePulldown.$nextTick(() => {
            resolve()
          })
        }
      })
    },
    /**
     * 切换下拉面板
     */
    togglePanel() {
      const $xePulldown = this
      const reactData = $xePulldown.reactData

      if (reactData.visiblePanel) {
        return $xePulldown.hideOptionPanel()
      }
      return $xePulldown.showPanel()
    },
    handleOptionEvent(evnt: Event, option: VxePulldownPropTypes.Option) {
      const $xePulldown = this
      const reactData = $xePulldown.reactData

      if (!option.disabled) {
        if (reactData.visiblePanel) {
          $xePulldown.hideOptionPanel()
          $xePulldown.dispatchEvent('hide-panel', {}, evnt)
        }
        $xePulldown.dispatchEvent('option-click', { option }, evnt)
      }
    },
    clickTargetEvent(evnt: MouseEvent) {
      const $xePulldown = this
      const props = $xePulldown
      const reactData = $xePulldown.reactData

      const { trigger } = props
      const popupOpts = $xePulldown.computePopupOpts
      const currTrigger = trigger || popupOpts.trigger
      if (currTrigger === 'click') {
        if (reactData.visiblePanel) {
          $xePulldown.hideOptionPanel()
          $xePulldown.dispatchEvent('hide-panel', {}, evnt)
        } else {
          $xePulldown.showPanel()
          $xePulldown.dispatchEvent('show-panel', {}, evnt)
        }
      }
      $xePulldown.dispatchEvent('click', { $pulldown: $xePulldown }, evnt)
    },
    handleGlobalMousedownEvent(evnt: Event) {
      const $xePulldown = this
      const props = $xePulldown
      const reactData = $xePulldown.reactData

      const { trigger, disabled } = props
      const { visiblePanel } = reactData
      const popupOpts = $xePulldown.computePopupOpts
      const currTrigger = trigger || popupOpts.trigger
      const el = $xePulldown.$refs.refElem as HTMLElement
      const panelElem = $xePulldown.$refs.refPulldownPanel as HTMLElement
      if (!disabled && !$xePulldown.computePermissionInfo.disabled) {
        reactData.isActivated = getEventTargetNode(evnt, el).flag || getEventTargetNode(evnt, panelElem).flag
        if (visiblePanel && !reactData.isActivated) {
          if (currTrigger !== 'manual') {
            $xePulldown.hideOptionPanel()
            $xePulldown.dispatchEvent('hide-panel', {}, evnt)
          }
        }
      }
    },
    handleGlobalBlurEvent(evnt: Event) {
      const $xePulldown = this
      const props = $xePulldown
      const reactData = $xePulldown.reactData

      const { trigger } = props
      const { visiblePanel, isActivated } = reactData
      const popupOpts = $xePulldown.computePopupOpts
      const currTrigger = trigger || popupOpts.trigger
      if (visiblePanel) {
        if (currTrigger !== 'manual') {
          $xePulldown.hideOptionPanel()
          $xePulldown.dispatchEvent('hide-panel', {}, evnt)
        }
      }
      if (isActivated) {
        reactData.isActivated = false
      }
    },
    handleGlobalResizeEvent() {
      const $xePulldown = this
      const reactData = $xePulldown.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xePulldown.handlePlacement()
      }
    },
    handleGlobalScrollEvent() {
      const $xePulldown = this
      const reactData = $xePulldown.reactData

      const { visiblePanel } = reactData
      if (visiblePanel) {
        $xePulldown.handlePlacement()
      }
    },

    //
    // Render
    //
    renderDefaultPanel(h: CreateElement, options?: VxePulldownPropTypes.Options) {
      const $xePulldown = this
      const slots = $xePulldown.$scopedSlots

      const optionSlot = slots.option
      return h(
        'div',
        {
          class: 'vxe-pulldown--panel-list'
        },
        options
          ? options.map((item) => {
            return h(
              'div',
              {
                class: 'vxe-pulldown--panel-item',
                on: {
                  click(evnt: Event) {
                    $xePulldown.handleOptionEvent(evnt, item)
                  }
                }
              },
              optionSlot ? optionSlot({ $pulldown: $xePulldown, option: item }) : `${item.label || ''}`
            )
          })
          : []
      )
    },
    renderVN(h: CreateElement): VNode {
      const $xePulldown = this
      const permissionInfo = $xePulldown.computePermissionInfo
      if (!permissionInfo.visible) {
        return renderEmptyElement($xePulldown)
      }
      const props = $xePulldown
      const slots = $xePulldown.$scopedSlots
      const reactData = $xePulldown.reactData

      const { className, options, showPopupShadow, destroyOnClose, disabled } = props
      const { initialized, isActivated, isAniVisible, visiblePanel, panelStyle, panelPlacement } = reactData
      const btnTransfer = $xePulldown.computeBtnTransfer
      const popupOpts = $xePulldown.computePopupOpts
      const vSize = $xePulldown.computeSize
      const defaultSlot = slots.default
      const headerSlot = slots.header
      const footerSlot = slots.footer
      const dropdownSlot = slots.dropdown
      const ppClassName = popupOpts.className || props.popupClassName

      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-pulldown',
            className ? (XEUtils.isFunction(className) ? className({ $pulldown: $xePulldown }) : className) : '',
            {
              [`size--${vSize}`]: vSize,
              'is--visible': visiblePanel,
              'is--disabled': disabled || permissionInfo.disabled,
              'is--active': isActivated
            }
          ]
        },
        [
          h(
            'div',
            {
              ref: 'refPulldownContent',
              class: 'vxe-pulldown--content',
              on: {
                click: $xePulldown.clickTargetEvent
              }
            },
            defaultSlot ? defaultSlot({ options, $pulldown: $xePulldown }) : []
          ),
          h(
            'div',
            {
              ref: 'refPulldownPanel',
              class: [
                'vxe-table--ignore-clear vxe-pulldown--panel',
                ppClassName ? (XEUtils.isFunction(ppClassName) ? ppClassName({ $pulldown: $xePulldown }) : ppClassName) : '',
                {
                  [`size--${vSize}`]: vSize,
                  'is--transfer': btnTransfer,
                  'ani--leave': isAniVisible,
                  'ani--enter': visiblePanel
                }
              ],
              attrs: {
                placement: panelPlacement
              },
              style: panelStyle
            },
            initialized
              ? [
                  h(
                    'div',
                    {
                      class: [
                        'vxe-pulldown--panel-wrapper',
                        {
                          'is--shadow': showPopupShadow
                        }
                      ]
                    },
                    initialized && (destroyOnClose ? visiblePanel || isAniVisible : true)
                      ? [
                          headerSlot
                            ? h(
                              'div',
                              {
                                class: 'vxe-pulldown--panel-header'
                              },
                              headerSlot({ options, $pulldown: $xePulldown })
                            )
                            : renderEmptyElement($xePulldown),
                          h(
                            'div',
                            {
                              class: 'vxe-pulldown--panel-body'
                            },
                            dropdownSlot ? dropdownSlot({ options, $pulldown: $xePulldown }) : [$xePulldown.renderDefaultPanel(h, options)]
                          ),
                          footerSlot
                            ? h(
                              'div',
                              {
                                class: 'vxe-pulldown--panel-footer'
                              },
                              footerSlot({ options, $pulldown: $xePulldown })
                            )
                            : renderEmptyElement($xePulldown)
                        ]
                      : []
                  )
                ]
              : []
          )
        ]
      )
    }
  },
  watch: {
    value(val) {
      const $xePulldown = this
      const reactData = $xePulldown.reactData

      reactData.isActivated = !!val
      if (val) {
        $xePulldown.showPanel()
      } else {
        $xePulldown.hideOptionPanel()
      }
    }
  },
  created() {
    const $xePulldown = this
    const props = $xePulldown

    if (props.value) {
      $xePulldown.showPanel()
    }
    globalEvents.on($xePulldown, 'mousedown', $xePulldown.handleGlobalMousedownEvent)
    globalEvents.on($xePulldown, 'blur', $xePulldown.handleGlobalBlurEvent)
    globalEvents.on($xePulldown, 'resize', $xePulldown.handleGlobalResizeEvent)
    globalEvents.on($xePulldown, 'scroll', $xePulldown.handleGlobalScrollEvent)
  },
  beforeDestroy() {
    const $xePulldown = this

    const panelElem = $xePulldown.$refs.refPulldownPanel as HTMLElement | undefined
    if (panelElem && panelElem.parentNode) {
      panelElem.parentNode.removeChild(panelElem)
    }
    globalEvents.off($xePulldown, 'mousedown')
    globalEvents.off($xePulldown, 'blur')
    globalEvents.off($xePulldown, 'resize')
    globalEvents.off($xePulldown, 'scroll')
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
