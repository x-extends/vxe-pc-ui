import { ref, h, reactive, PropType, computed, onMounted, watch, onBeforeUnmount, inject, nextTick } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { toCssUnit } from '../../ui/src/dom'

import type { VxeNoticeBarPropTypes, NoticeBarReactData, NoticeBarPrivateRef, NoticeBarMethods, NoticeBarPrivateMethods, VxeNoticeBarEmits, VxeNoticeBarPrivateComputed, VxeNoticeBarConstructor, VxeNoticeBarPrivateMethods, ValueOf, VxeTabsConstructor, VxeTabsPrivateMethods } from '../../../types'

const { getConfig, getIcon, useFns, createEvent, globalEvents, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeNoticeBar',
  props: {
    duration: [String, Number] as PropType<VxeNoticeBarPropTypes.Duration>,
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeNoticeBarPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeNoticeBarPropTypes.PermissionMethod>,
    direction: {
      type: String as PropType<VxeNoticeBarPropTypes.Direction>,
      default: () => getConfig().noticeBar.direction
    },
    speed: {
      type: String as PropType<VxeNoticeBarPropTypes.Speed>,
      default: () => getConfig().noticeBar.speed
    },
    content: String as PropType<VxeNoticeBarPropTypes.Content>,
    vertical: Boolean as PropType<VxeNoticeBarPropTypes.Vertical>,
    status: String as PropType<VxeNoticeBarPropTypes.Status>,
    showClose: Boolean as PropType<VxeNoticeBarPropTypes.ShowClose>,
    /**
     * 已废弃，请使用 show-close
     * @deprecated
     */
    closable: Boolean as PropType<VxeNoticeBarPropTypes.Closable>,
    loop: {
      type: Boolean as PropType<VxeNoticeBarPropTypes.Loop>
    },
    size: {
      type: String as PropType<VxeNoticeBarPropTypes.Size>,
      default: () => getConfig().noticeBar.size || getConfig().size
    }
  },
  emits: ['start', 'end', 'close'] as VxeNoticeBarEmits,
  setup(props, context) {
    const { slots, emit } = context

    const $xeTabs = inject<(VxeTabsConstructor & VxeTabsPrivateMethods) | null>('$xeTabs', null)

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)
    const { computePermissionInfo } = useFns.usePermission(props)

    const refElem = ref<HTMLDivElement>()
    const refContentElem = ref<HTMLDivElement>()
    const refWrapperElem = ref<HTMLDivElement>()

    const reactData = reactive<NoticeBarReactData>({
      animationStatus: false,
      animationDuration: 0,
      closed: false
    })

    const refMaps: NoticeBarPrivateRef = {
      refElem
    }

    const computeNoticeText = computed(() => {
      const { content } = props
      return `${content || ''}`
    })

    const computeTabsResizeFlag = computed(() => {
      return $xeTabs ? $xeTabs.reactData.resizeFlag : null
    })

    const computeMaps: VxeNoticeBarPrivateComputed = {}

    const $xeNoticeBar = {
      xID,
      props,
      context,
      reactData,

      getRefMaps: () => refMaps,
      getComputeMaps: () => computeMaps
    } as unknown as VxeNoticeBarConstructor & VxeNoticeBarPrivateMethods

    const dispatchEvent = (type: ValueOf<VxeNoticeBarEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $noticeBar: $xeNoticeBar }, params))
    }

    const noticeBarMethods: NoticeBarMethods = {
      dispatchEvent
    }

    const noticeBarPrivateMethods: NoticeBarPrivateMethods = {}

    const updateAnimationStyle = () => {
      const { speed, vertical } = props
      const contEl = refContentElem.value
      const wrapperEl = refWrapperElem.value
      if (contEl && wrapperEl) {
        let sRate = 46
        if (speed === 'fast') {
          sRate = 118
        } else if (speed === 'slow') {
          sRate = 18
        }
        const scrollSize = vertical
          ? contEl.clientHeight + wrapperEl.scrollHeight
          : contEl.scrollWidth
        reactData.animationDuration = Math.ceil(scrollSize / sRate)
      }
    }

    const animationStartEvent = (evnt: AnimationEvent) => {
      reactData.animationStatus = true
      dispatchEvent('start', { status: true }, evnt)
    }

    const animationEndEvent = (evnt: AnimationEvent) => {
      reactData.animationStatus = false
      dispatchEvent('end', { status: false }, evnt)
    }

    const closeEvent = (evnt: MouseEvent) => {
      reactData.closed = true
      dispatchEvent('close', {}, evnt)
    }

    Object.assign($xeNoticeBar, noticeBarMethods, noticeBarPrivateMethods)

    const renderVN = () => {
      const permissionInfo = computePermissionInfo.value
      if (!permissionInfo.visible || reactData.closed) {
        return renderEmptyElement($xeNoticeBar)
      }

      const { vertical, duration, direction, loop, status, showClose, closable } = props
      const dir = vertical
        ? (direction === 'bottom' ? 'bottom' : 'top')
        : (direction === 'right' ? 'right' : 'left')
      const { animationDuration, animationStatus } = reactData
      const vSize = computeSize.value
      const noticeText = computeNoticeText.value
      const defaultSlot = slots.default
      const prefixSlot = slots.prefix
      const suffixSlot = slots.suffix

      return h(
        'div',
        {
          ref: refElem,
          class: [
            'vxe-notice-bar',
            `is--${vertical ? 'vertical' : 'horizontal'}`,
            `dir--${dir}`,
            {
              [`size--${vSize}`]: vSize,
              [`theme--${status}`]: status,
              'is--loop': loop
            }
          ]
        },
        [
          prefixSlot
            ? h(
              'div',
              {
                class: 'vxe-notice-bar--prefix'
              },
              prefixSlot({})
            )
            : renderEmptyElement($xeNoticeBar),
          h(
            'div',
            {
              class: 'vxe-notice-bar--content'
            },
            [
              h(
                'div',
                {
                  ref: refContentElem,
                  class: 'vxe-notice-bar--inner'
                },
                [
                  h(
                    'div',
                    {
                      ref: refWrapperElem,
                      class: ['vxe-notice-bar--wrapper', `is--${animationStatus ? 'progress' : 'end'}`],
                      style: {
                        animationDuration: duration ? toCssUnit(duration, 's') : `${animationDuration}s`
                      },
                      onAnimationstart: animationStartEvent,
                      onAnimationend: animationEndEvent
                    },
                    defaultSlot ? defaultSlot({}) : noticeText
                  )
                ]
              )
            ]
          ),
          suffixSlot
            ? h(
              'div',
              {
                class: 'vxe-notice-bar--suffix'
              },
              suffixSlot({})
            )
            : renderEmptyElement($xeNoticeBar),
          showClose || closable
            ? h(
              'div',
              {
                class: 'vxe-notice-bar--close-btn',
                onClick: closeEvent
              },
              [
                h('i', {
                  class: getIcon().NOTICE_BAR_CLOSE
                })
              ]
            )
            : renderEmptyElement($xeNoticeBar)
        ]
      )
    }

    watch(computeTabsResizeFlag, () => {
      updateAnimationStyle()
    })

    watch([() => props.vertical, () => props.speed, computeNoticeText], () => {
      nextTick(updateAnimationStyle)
    })

    onMounted(() => {
      globalEvents.on($xeNoticeBar, 'resize', updateAnimationStyle)
      updateAnimationStyle()
    })

    onBeforeUnmount(() => {
      globalEvents.off($xeNoticeBar, 'resize')
    })

    $xeNoticeBar.renderVN = renderVN

    return $xeNoticeBar
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
