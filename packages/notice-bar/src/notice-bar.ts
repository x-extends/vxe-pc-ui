import { CreateElement, PropType, VNode } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { toCssUnit } from '../../ui/src/dom'

import type { VxeComponentPermissionInfo, NoticeBarReactData, VxeNoticeBarEmits, ValueOf, VxeNoticeBarPropTypes, VxeComponentSizeType, VxeTabsConstructor, VxeTabsPrivateMethods } from '../../../types'

const { getConfig, getIcon, createEvent, globalEvents, renderEmptyElement, globalMixins } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeNoticeBar',
  mixins: [globalMixins.sizeMixin, globalMixins.permissionMixin],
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
  inject: {
    $xeTabs: {
      from: '$xeTabs',
      default: null
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData: NoticeBarReactData = {
      animationStatus: false,
      animationDuration: 0,
      closed: false
    }
    return {
      xID,
      reactData
    }
  },
  computed: {
    ...({} as {
      computePermissionInfo(): VxeComponentPermissionInfo
      computeSize(): VxeComponentSizeType
      $xeTabs(): (VxeTabsConstructor & VxeTabsPrivateMethods) | null
    }),
    computeNoticeText() {
      const $xeNoticeBar = this
      const props = $xeNoticeBar

      const { content } = props
      return `${content || ''}`
    },
    computeTabsResizeFlag() {
      const $xeNoticeBar = this
      const $xeTabs = $xeNoticeBar.$xeTabs

      return $xeTabs ? $xeTabs.reactData.resizeFlag : null
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeNoticeBarEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeNoticeBar = this
      $xeNoticeBar.$emit(type, createEvent(evnt, { $noticeBar: $xeNoticeBar }, params))
    },
    updateAnimationStyle() {
      const $xeNoticeBar = this
      const props = $xeNoticeBar
      const reactData = $xeNoticeBar.reactData

      const { speed, vertical } = props
      const contEl = this.$refs.refContentElem as HTMLDivElement
      const wrapperEl = this.$refs.refWrapperElem as HTMLDivElement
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
    },
    animationStartEvent(evnt: AnimationEvent) {
      const $xeNoticeBar = this
      const reactData = $xeNoticeBar.reactData

      reactData.animationStatus = true
      $xeNoticeBar.dispatchEvent('start', { status: true }, evnt)
    },
    animationEndEvent(evnt: AnimationEvent) {
      const $xeNoticeBar = this
      const reactData = $xeNoticeBar.reactData

      reactData.animationStatus = false
      $xeNoticeBar.dispatchEvent('end', { status: false }, evnt)
    },
    closeEvent(evnt: MouseEvent) {
      const $xeNoticeBar = this
      const reactData = $xeNoticeBar.reactData

      reactData.closed = true
      $xeNoticeBar.dispatchEvent('close', {}, evnt)
    },

    //
    // Render
    //
    renderVN(h: CreateElement): VNode {
      const $xeNoticeBar = this
      const permissionInfo = $xeNoticeBar.computePermissionInfo
      const reactData = $xeNoticeBar.reactData
      if (!permissionInfo.visible || reactData.closed) {
        return renderEmptyElement($xeNoticeBar)
      }
      const props = $xeNoticeBar
      const slots = $xeNoticeBar.$scopedSlots

      const { vertical, duration, direction, loop, status, showClose, closable } = props
      const dir = vertical
        ? (direction === 'bottom' ? 'bottom' : 'top')
        : (direction === 'right' ? 'right' : 'left')
      const { animationDuration, animationStatus } = reactData
      const vSize = $xeNoticeBar.computeSize
      const noticeText = $xeNoticeBar.computeNoticeText
      const defaultSlot = slots.default
      const prefixSlot = slots.prefix
      const suffixSlot = slots.suffix
      return h(
        'div',
        {
          ref: 'refElem',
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
                  ref: 'refContentElem',
                  class: 'vxe-notice-bar--inner'
                },
                [
                  h(
                    'div',
                    {
                      ref: 'refWrapperElem',
                      class: ['vxe-notice-bar--wrapper', `is--${animationStatus ? 'progress' : 'end'}`],
                      style: {
                        animationDuration: duration ? toCssUnit(duration, 's') : `${animationDuration}s`
                      }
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
                on: {
                  click: $xeNoticeBar.closeEvent
                }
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
  },
  watch: {
    computeTabsResizeFlag() {
      const $xeNoticeBar = this

      $xeNoticeBar.updateAnimationStyle()
    },
    vertical() {
      const $xeNoticeBar = this

      $xeNoticeBar.$nextTick($xeNoticeBar.updateAnimationStyle)
    },
    speed() {
      const $xeNoticeBar = this

      $xeNoticeBar.$nextTick($xeNoticeBar.updateAnimationStyle)
    },
    computeNoticeText() {
      const $xeNoticeBar = this

      $xeNoticeBar.$nextTick($xeNoticeBar.updateAnimationStyle)
    }
  },
  mounted() {
    const $xeNoticeBar = this

    globalEvents.on($xeNoticeBar, 'resize', $xeNoticeBar.updateAnimationStyle)
    $xeNoticeBar.updateAnimationStyle()
  },
  beforeDestroy() {
    const $xeNoticeBar = this

    globalEvents.off($xeNoticeBar, 'resize')
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
