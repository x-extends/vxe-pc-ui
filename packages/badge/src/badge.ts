import { CreateElement, VNode, PropType } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'

import type { BadgeReactData, VxeBadgeEmits, VxeBadgePropTypes, ValueOf, VxeComponentSizeType } from '../../../types'

const { getConfig, createEvent, globalMixins, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeBadge',
  mixins: [globalMixins.sizeMixin],
  props: {
    count: [String, Number] as PropType<VxeBadgePropTypes.Count>,
    text: [String, Number] as PropType<VxeBadgePropTypes.Text>,
    dot: Boolean as PropType<VxeBadgePropTypes.Dot>,
    content: [String, Number] as PropType<VxeBadgePropTypes.Content>,
    max: {
      type: [String, Number] as PropType<VxeBadgePropTypes.Content>,
      default: () => getConfig().badge.max
    },
    icon: String as PropType<VxeBadgePropTypes.Icon>,
    showZero: Boolean as PropType<VxeBadgePropTypes.ShowZero>,
    status: String as PropType<VxeBadgePropTypes.Status>,
    placement: {
      type: String as PropType<VxeBadgePropTypes.Placement>,
      default: () => getConfig().badge.placement
    },
    offset: [Array, Object] as PropType<VxeBadgePropTypes.Offset>,
    size: {
      type: String as PropType<VxeBadgePropTypes.Size>,
      default: () => getConfig().badge.size || getConfig().size
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData: BadgeReactData = {}
    return {
      xID,
      reactData
    }
  },
  computed: {
    ...({} as {
      computeSize(): VxeComponentSizeType
    }),
    computeCountNum() {
      const $xeAvatar = this
      const props = $xeAvatar

      const { count } = props
      return count ? XEUtils.toNumber(count) : 0
    },
    computeLabel() {
      const $xeAvatar = this
      const props = $xeAvatar

      const { text, max, showZero, count } = props
      if (text) {
        return `${text}`
      }
      const countNum = $xeAvatar.computeCountNum as number
      const hasCount = count !== undefined && count !== null && count !== ''
      if (hasCount && (countNum || showZero)) {
        const maxNum = max ? XEUtils.toNumber(max) : 99
        return countNum > maxNum ? `${maxNum}+` : `${countNum}`
      }
      return ''
    },
    computeOffsetStyle() {
      const $xeBadge = this
      const props = $xeBadge

      const { offset } = props
      if (offset) {
        const toOffsetUnit = (val: any) => {
          if (XEUtils.eqNull(val) || val === '') {
            return '0px'
          }
          return XEUtils.isNumber(val) ? `${val}px` : `${val}`
        }
        const offsetConf = XEUtils.isArray(offset)
          ? { x: offset[0], y: offset[1] }
          : XEUtils.isObject(offset)
            ? offset
            : null
        if (offsetConf) {
          return {
            '--vxe-ui-badge-offset-x': toOffsetUnit(offsetConf.x),
            '--vxe-ui-badge-offset-y': toOffsetUnit(offsetConf.y)
          }
        }
      }
      return undefined
    }
  },
  methods: {
    //
    // Method
    //
    dispatchEvent(type: ValueOf<VxeBadgeEmits>, params: Record<string, any>, evnt: Event | null) {
      const $xeBadge = this
      $xeBadge.$emit(type, createEvent(evnt, { $badge: $xeBadge }, params))
    },

    //
    // Render
    //
    renderVN(h: CreateElement): VNode {
      const $xeBadge = this
      const props = $xeBadge
      const slots = $xeBadge.$scopedSlots

      const { dot, content, icon, status, placement } = props
      const vSize = $xeBadge.computeSize
      const label = $xeBadge.computeLabel
      const offsetStyle = $xeBadge.computeOffsetStyle
      const defaultSlot = slots.default
      const showLabel = !!(label || icon)
      return h(
        'div',
        {
          ref: 'refElem',
          class: [
            'vxe-badge',
            {
              [`size--${vSize}`]: vSize,
              [`theme--${status}`]: status,
              [`placement--${placement || 'top-right'}`]: true,
              'is--dot': dot
            }
          ],
          style: offsetStyle
        },
        [
          defaultSlot || content
            ? h(
              'div',
              {
                class: 'vxe-badge--content'
              },
              defaultSlot ? defaultSlot({}) : `${content || ''}`
            )
            : [],
          showLabel
            ? h(
              'span',
              {
                class: 'vxe-badge--label'
              },
              [
                icon
                  ? h('i', {
                    class: ['vxe-badge--icon', icon]
                  })
                  : label
              ]
            )
            : renderEmptyElement($xeBadge)
        ]
      )
    }
  },
  render(this: any, h) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
