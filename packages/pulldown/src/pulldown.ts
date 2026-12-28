import { h, Teleport, ref, Ref, onUnmounted, reactive, inject, computed, nextTick, PropType, watch } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getEventTargetNode } from '../../ui/src/dom'
import { getLastZIndex, nextZIndex } from '../../ui/src/utils'

import type {
  VxePulldownConstructor,
  VxePulldownPropTypes,
  PulldownInternalData,
  VxePulldownEmits,
  PulldownReactData,
  ValueOf,
  PulldownMethods,
  PulldownPrivateRef,
  VxePulldownMethods,
  VxeDrawerConstructor,
  VxeDrawerMethods,
  VxeFormConstructor,
  VxeFormPrivateMethods,
  VxeModalConstructor,
  VxeModalMethods
} from '../../../types'
import type { VxeTableConstructor, VxeTablePrivateMethods } from '../../../types/components/table'

const { getConfig, globalEvents, popperUtils, createEvent, useFns, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxePulldown',
  props: {
    modelValue: Boolean as PropType<VxePulldownPropTypes.ModelValue>,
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
  emits: ['update:modelValue', 'click', 'option-click', 'show-panel', 'hide-panel', 'visible-change'] as VxePulldownEmits,
  setup(props, context) {
    const { slots, emit } = context

    const $xeModal = inject<(VxeModalConstructor & VxeModalMethods) | null>('$xeModal', null)
    const $xeDrawer = inject<(VxeDrawerConstructor & VxeDrawerMethods) | null>('$xeDrawer', null)
    const $xeTable = inject<(VxeTableConstructor & VxeTablePrivateMethods) | null>('$xeTable', null)
    const $xeForm = inject<(VxeFormConstructor & VxeFormPrivateMethods) | null>('$xeForm', null)

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)
    const { computePermissionInfo } = useFns.usePermission(props)

    const reactData = reactive<PulldownReactData>({
      initialized: false,
      panelIndex: 0,
      panelStyle: {},
      panelPlacement: null,
      visiblePanel: false,
      isAniVisible: false,
      isActivated: false
    })

    const internalData: PulldownInternalData = {
      hpTimeout: undefined
    }

    const refElem = ref() as Ref<HTMLDivElement>
    const refPulldownContent = ref() as Ref<HTMLDivElement>
    const refPulldownPanel = ref() as Ref<HTMLDivElement>

    const computeBtnTransfer = computed(() => {
      const { transfer } = props
      const popupOpts = computePopupOpts.value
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
    })

    const computePopupOpts = computed(() => {
      return Object.assign({}, getConfig().pulldown.popupConfig, props.popupConfig)
    })

    const refMaps: PulldownPrivateRef = {
      refElem
    }

    const $xePulldown = {
      xID,
      props,
      context,
      reactData,
      internalData,
      getRefMaps: () => refMaps
    } as unknown as VxePulldownConstructor & VxePulldownMethods

    let pulldownMethods = {} as PulldownMethods

    const updateZindex = () => {
      const popupOpts = computePopupOpts.value
      const customZIndex = popupOpts.zIndex || props.zIndex
      if (customZIndex) {
        reactData.panelIndex = XEUtils.toNumber(customZIndex)
      } else if (reactData.panelIndex < getLastZIndex()) {
        reactData.panelIndex = nextZIndex()
      }
    }

    const isPanelVisible = () => {
      return reactData.visiblePanel
    }

    /**
     * 手动更新位置
     */
    const handlePlacement = () => {
      const { placement } = props
      const { panelIndex } = reactData
      const targetElem = refPulldownContent.value
      const panelElem = refPulldownPanel.value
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

    /**
     * 显示下拉面板
     */
    const showPanel = () => {
      if (!reactData.initialized) {
        reactData.initialized = true
      }
      return new Promise<void>((resolve) => {
        if (!props.disabled && !computePermissionInfo.value.disabled) {
          if (internalData.hpTimeout) {
            clearTimeout(internalData.hpTimeout)
          }
          reactData.isActivated = true
          reactData.isAniVisible = true
          setTimeout(() => {
            reactData.visiblePanel = true
            emit('update:modelValue', true)
            handlePlacement()
            setTimeout(() => {
              resolve(handlePlacement())
            }, 40)
          }, 10)
          updateZindex()
          dispatchEvent('visible-change', { visible: true }, null)
        } else {
          nextTick(() => {
            resolve()
          })
        }
      })
    }

    /**
     * 隐藏下拉面板
     */
    const hideOptionPanel = () => {
      reactData.visiblePanel = false
      dispatchEvent('visible-change', { visible: false }, null)
      emit('update:modelValue', false)
      return new Promise<void>((resolve) => {
        if (reactData.isAniVisible) {
          internalData.hpTimeout = setTimeout(() => {
            reactData.isAniVisible = false
            nextTick(() => {
              resolve()
            })
          }, 350)
        } else {
          nextTick(() => {
            resolve()
          })
        }
      })
    }

    /**
     * 切换下拉面板
     */
    const togglePanel = () => {
      if (reactData.visiblePanel) {
        return hideOptionPanel()
      }
      return showPanel()
    }

    const handleOptionEvent = (evnt: Event, option: VxePulldownPropTypes.Option) => {
      if (!option.disabled) {
        if (reactData.visiblePanel) {
          hideOptionPanel()
          dispatchEvent('hide-panel', {}, evnt)
        }
        dispatchEvent('option-click', { option }, evnt)
      }
    }

    const clickTargetEvent = (evnt: MouseEvent) => {
      const { trigger } = props
      const popupOpts = computePopupOpts.value
      const currTrigger = trigger || popupOpts.trigger
      if (currTrigger === 'click') {
        if (reactData.visiblePanel) {
          hideOptionPanel()
          dispatchEvent('hide-panel', {}, evnt)
        } else {
          showPanel()
          dispatchEvent('show-panel', {}, evnt)
        }
      }
      dispatchEvent('click', { $pulldown: $xePulldown }, evnt)
    }

    const handleGlobalMousedownEvent = (evnt: Event) => {
      const { trigger, disabled } = props
      const { visiblePanel } = reactData
      const popupOpts = computePopupOpts.value
      const currTrigger = trigger || popupOpts.trigger
      const el = refElem.value
      const panelElem = refPulldownPanel.value
      if (!disabled && !computePermissionInfo.value.disabled) {
        reactData.isActivated = getEventTargetNode(evnt, el).flag || getEventTargetNode(evnt, panelElem).flag
        if (visiblePanel && !reactData.isActivated) {
          if (currTrigger !== 'manual') {
            hideOptionPanel()
            dispatchEvent('hide-panel', {}, evnt)
          }
        }
      }
    }

    const handleGlobalBlurEvent = (evnt: Event) => {
      const { trigger } = props
      const { visiblePanel, isActivated } = reactData
      const popupOpts = computePopupOpts.value
      const currTrigger = trigger || popupOpts.trigger
      if (visiblePanel) {
        if (currTrigger !== 'manual') {
          hideOptionPanel()
          dispatchEvent('hide-panel', {}, evnt)
        }
      }
      if (isActivated) {
        reactData.isActivated = false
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

    const dispatchEvent = (type: ValueOf<VxePulldownEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $pulldown: $xePulldown }, params))
    }

    pulldownMethods = {
      dispatchEvent,
      isPanelVisible,
      togglePanel,
      showPanel,
      hidePanel: hideOptionPanel
    }

    Object.assign($xePulldown, pulldownMethods)

    const renderDefaultPanel = (options?: VxePulldownPropTypes.Options) => {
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
                onClick(evnt: Event) {
                  handleOptionEvent(evnt, item)
                }
              },
              optionSlot ? optionSlot({ $pulldown: $xePulldown, option: item }) : `${item.label || ''}`
            )
          })
          : []
      )
    }

    const renderVN = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible) {
        return renderEmptyElement($xePulldown)
      }

      const { className, options, showPopupShadow, destroyOnClose, disabled } = props
      const { initialized, isActivated, isAniVisible, visiblePanel, panelStyle, panelPlacement } = reactData
      const btnTransfer = computeBtnTransfer.value
      const vSize = computeSize.value
      const popupOpts = computePopupOpts.value
      const defaultSlot = slots.default
      const headerSlot = slots.header
      const footerSlot = slots.footer
      const dropdownSlot = slots.dropdown
      const ppClassName = popupOpts.className || props.popupClassName

      return h(
        'div',
        {
          ref: refElem,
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
              ref: refPulldownContent,
              class: 'vxe-pulldown--content',
              onClick: clickTargetEvent
            },
            defaultSlot ? defaultSlot({ options, $pulldown: $xePulldown }) : []
          ),
          h(
            Teleport,
            {
              to: 'body',
              disabled: btnTransfer ? !initialized : true
            },
            [
              h(
                'div',
                {
                  ref: refPulldownPanel,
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
                  placement: panelPlacement,
                  style: panelStyle
                },
                [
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
                            dropdownSlot ? dropdownSlot({ options, $pulldown: $xePulldown }) : [renderDefaultPanel(options)]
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
              )
            ]
          )
        ]
      )
    }

    watch(
      () => props.modelValue,
      (value) => {
        reactData.isActivated = !!value
        if (value) {
          showPanel()
        } else {
          hideOptionPanel()
        }
      }
    )

    nextTick(() => {
      if (props.modelValue) {
        showPanel()
      }
      globalEvents.on($xePulldown, 'mousedown', handleGlobalMousedownEvent)
      globalEvents.on($xePulldown, 'blur', handleGlobalBlurEvent)
      globalEvents.on($xePulldown, 'resize', handleGlobalResizeEvent)
      globalEvents.on($xePulldown, 'scroll', handleGlobalScrollEvent)
    })

    onUnmounted(() => {
      globalEvents.off($xePulldown, 'mousedown')
      globalEvents.off($xePulldown, 'blur')
      globalEvents.off($xePulldown, 'resize')
      globalEvents.off($xePulldown, 'scroll')
    })

    $xePulldown.renderVN = renderVN

    return $xePulldown
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
