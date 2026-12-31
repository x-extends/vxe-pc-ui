import { ref, h, computed, reactive, PropType } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'

import type { BadgeReactData, VxeBadgeEmits, VxeBadgePropTypes, BadgeMethods, BadgePrivateMethods, ValueOf, BadgePrivateRef, VxeBadgePrivateComputed, VxeBadgeConstructor, VxeBadgePrivateMethods } from '../../../types'

const { getConfig, createEvent, useFns, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeBadge',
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
  emits: [] as VxeBadgeEmits,
  setup(props, context) {
    const { emit, slots } = context

    const xID = XEUtils.uniqueId()

    const refElem = ref<HTMLDivElement>()

    const { computeSize } = useFns.useSize(props)

    const reactData = reactive<BadgeReactData>({})

    const refMaps: BadgePrivateRef = {
      refElem
    }

    const computeCountNum = computed(() => {
      const { count } = props
      return count ? XEUtils.toNumber(count) : 0
    })

    const computeLabel = computed(() => {
      const { text, max, showZero, count } = props
      if (text) {
        return `${text}`
      }
      const countNum = computeCountNum.value
      const hasCount = count !== undefined && count !== null && count !== ''
      if (hasCount && (countNum || showZero)) {
        const maxNum = max ? XEUtils.toNumber(max) : 99
        return countNum > maxNum ? `${maxNum}+` : `${countNum}`
      }
      return ''
    })

    const toOffsetUnit = (val: any) => {
      if (XEUtils.eqNull(val) || val === '') {
        return '0px'
      }
      return XEUtils.isNumber(val) ? `${val}px` : `${val}`
    }

    const computeOffsetStyle = computed(() => {
      const { offset } = props
      if (offset) {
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
    })

    const computeMaps: VxeBadgePrivateComputed = {}

    const $xeBadge = {
      xID,
      props,
      context,
      reactData,

      getRefMaps: () => refMaps,
      getComputeMaps: () => computeMaps
    } as unknown as VxeBadgeConstructor & VxeBadgePrivateMethods

    const dispatchEvent = (type: ValueOf<VxeBadgeEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $badge: $xeBadge }, params))
    }

    const badgeMethods: BadgeMethods = {
      dispatchEvent
    }

    const badgePrivateMethods: BadgePrivateMethods = {}

    Object.assign($xeBadge, badgeMethods, badgePrivateMethods)

    const renderVN = () => {
      const { dot, content, icon, status, placement } = props
      const vSize = computeSize.value
      const label = computeLabel.value
      const offsetStyle = computeOffsetStyle.value
      const defaultSlot = slots.default
      const showLabel = !!(label || icon)
      return h(
        'div',
        {
          ref: refElem,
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

    $xeBadge.renderVN = renderVN

    return $xeBadge
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
