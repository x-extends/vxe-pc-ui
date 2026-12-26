import { CreateElement, VNode, PropType } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { toCssUnit } from '../../ui/src/dom'

import type { VxeProgressPropTypes, ProgressReactData, VxeProgressEmits, VxeComponentSizeType, ValueOf, VxeComponentStyleType } from '../../../types'

const { getConfig, createEvent, globalMixins } = VxeUI

function createReactData(): ProgressReactData {
  return {}
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeProgress',
  mixins: [globalMixins.sizeMixin],
  model: {
    prop: 'value',
    event: 'modelValue'
  },
  props: {
    value: {
      type: [Number, String] as PropType<VxeProgressPropTypes.ModelValue>,
      default: 0
    },
    type: {
      type: String as PropType<VxeProgressPropTypes.Type>,
      default: () => getConfig().progress.type || 'line'
    },
    size: {
      type: String as PropType<VxeProgressPropTypes.Size>,
      default: () => getConfig().progress.size || getConfig().size
    },
    status: String as PropType<VxeProgressPropTypes.Status>,
    showText: {
      type: Boolean as PropType<VxeProgressPropTypes.ShowText>,
      default: () => getConfig().progress.showText
    },
    textInside: {
      type: Boolean as PropType<VxeProgressPropTypes.TextInside>,
      default: () => getConfig().progress.textInside
    },
    formatMethod: Function as PropType<VxeProgressPropTypes.FormatMethod>,
    vertical: {
      type: Boolean as PropType<VxeProgressPropTypes.Vertical>,
      default: () => getConfig().progress.vertical
    },
    strokeWidth: {
      type: [Number, String] as PropType<VxeProgressPropTypes.StrokeWidth>,
      default: () => getConfig().progress.strokeWidth
    },
    width: {
      type: [Number, String] as PropType<VxeProgressPropTypes.Width>,
      default: () => getConfig().progress.width
    },
    height: {
      type: [Number, String] as PropType<VxeProgressPropTypes.Height>,
      default: () => getConfig().progress.height
    },
    color: String as PropType<VxeProgressPropTypes.Color>,
    railColor: String as PropType<VxeProgressPropTypes.RailColor>,
    striped: {
      type: Boolean as PropType<VxeProgressPropTypes.Striped>,
      default: () => getConfig().progress.striped
    },
    animated: {
      type: Boolean as PropType<VxeProgressPropTypes.Animated>,
      default: () => getConfig().progress.animated
    },
    indeterminate: {
      type: Boolean as PropType<VxeProgressPropTypes.Indeterminate>,
      default: () => getConfig().progress.indeterminate
    }
  },
  data() {
    const xID = XEUtils.uniqueId()
    const reactData = createReactData()
    return {
      xID,
      reactData
    }
  },
  computed: {
    ...({} as {
      computeSize(): VxeComponentSizeType
    }),
    computeType(): VxeProgressPropTypes.Type {
      const $xeProgress = this
      const { type } = $xeProgress
      if (type === 'circle' || type === 'dashboard') {
        return type
      }
      return 'line'
    },
    computePercentage(): number {
      const $xeProgress = this
      const { value } = $xeProgress
      const num = XEUtils.toNumber(value)
      if (Number.isNaN(num)) {
        return 0
      }
      return Math.min(100, Math.max(0, num))
    },
    computeWrapperStyle(): VxeComponentStyleType {
      const $xeProgress = this
      const { vertical, width, height, strokeWidth, railColor, color } = $xeProgress
      const type = $xeProgress.computeType
      const stys: VxeComponentStyleType = {}
      const w = toCssUnit(width)
      const h = toCssUnit(height)
      if (w) {
        if (type === 'line') {
          if (vertical) {
            stys['--vxe-ui-progress-current-height'] = w
          } else {
            stys['--vxe-ui-progress-current-width'] = w
          }
        } else {
          stys['--vxe-ui-progress-current-circle-width'] = w
        }
      }
      if (h && type !== 'line') {
        stys['--vxe-ui-progress-current-circle-height'] = h
      }
      const sw = toCssUnit(strokeWidth)
      if (sw) {
        stys['--vxe-ui-progress-current-stroke-width'] = sw
      }
      if (railColor) {
        stys['--vxe-ui-progress-rail-color'] = railColor
      }
      if (color) {
        stys['--vxe-ui-progress-color'] = color
      }
      return stys
    },
    computeBarStyle(): VxeComponentStyleType {
      const $xeProgress = this
      const { vertical, indeterminate } = $xeProgress
      const type = $xeProgress.computeType
      const stys: VxeComponentStyleType = {}
      if (!indeterminate && type === 'line') {
        const percentage = $xeProgress.computePercentage
        if (vertical) {
          stys.height = `${percentage}%`
        } else {
          stys.width = `${percentage}%`
        }
      }
      return stys
    }
  },
  methods: {
    // Method
    dispatchEvent(type: ValueOf<VxeProgressEmits>, params: Record<string, any>, evnt: Event | null): void {
      const $xeProgress = this
      $xeProgress.$emit(type, createEvent(evnt, { $progress: $xeProgress }, params))
    },
    handleClick(evnt: MouseEvent): void {
      const $xeProgress = this
      $xeProgress.dispatchEvent('click', { percentage: $xeProgress.computePercentage }, evnt)
    },

    // Render
    getTextContents(): VNode[] | string | undefined {
      const $xeProgress = this
      const { formatMethod, status } = $xeProgress
      const percentage = $xeProgress.computePercentage
      const defaultSlot = $xeProgress.$scopedSlots.default
      if (defaultSlot) {
        return defaultSlot({ percentage, status })
      }
      if (formatMethod) {
        const text = formatMethod({ $progress: $xeProgress, percentage, status })
        return XEUtils.eqNull(text) ? `${percentage}%` : `${text}`
      }
      return `${percentage}%`
    },
    renderSvgProgress(h: CreateElement, type: 'circle' | 'dashboard', percentage: number): VNode {
      const $xeProgress = this
      const { indeterminate } = $xeProgress
      const isDashboard = type === 'dashboard'
      const rotation = isDashboard ? 135 : -90

      const railAttrs: Record<string, any> = {
        cx: 50,
        cy: 50,
        r: 46,
        fill: 'none',
        pathLength: 100,
        transform: `rotate(${rotation} 50 50)`
      }
      if (isDashboard) {
        railAttrs['stroke-dasharray'] = '75 100'
      }

      const barAttrs: Record<string, any> = {
        cx: 50,
        cy: 50,
        r: 46,
        fill: 'none',
        pathLength: 100,
        transform: `rotate(${rotation} 50 50)`
      }
      if (isDashboard) {
        barAttrs['stroke-dasharray'] = indeterminate ? '18.75 100' : `${percentage * 0.75} 100`
      } else {
        barAttrs['stroke-dasharray'] = indeterminate ? '25 100' : '100'
        if (!indeterminate) {
          barAttrs['stroke-dashoffset'] = 100 - percentage
        }
      }

      const railData: Record<string, any> = {
        class: 'vxe-progress--rail',
        attrs: railAttrs
      }
      const barData: Record<string, any> = {
        class: 'vxe-progress--bar',
        attrs: barAttrs
      }

      return h(
        'svg',
        {
          class: 'vxe-progress--svg',
          attrs: {
            viewBox: '-5 -5 110 110'
          }
        },
        [
          h('circle', railData),
          h('circle', barData)
        ]
      )
    },
    renderLineProgress(h: CreateElement): VNode {
      const $xeProgress = this
      const { showText, textInside, vertical } = $xeProgress
      const textVNs = showText ? $xeProgress.getTextContents() : undefined
      return h(
        'div',
        {
          class: [
            'vxe-progress--wrapper',
            'is--line',
            {
              'is--vertical': vertical
            }
          ]
        },
        [
          h(
            'div',
            {
              class: 'vxe-progress--track'
            },
            [
              h('div', {
                class: 'vxe-progress--bar',
                style: $xeProgress.computeBarStyle
              }),
              textInside && showText
                ? h(
                  'div',
                  {
                    class: 'vxe-progress--text is--inside'
                  },
                  textVNs
                )
                : null
            ]
          ),
          !textInside && showText
            ? h(
              'div',
              {
                class: 'vxe-progress--text'
              },
              textVNs
            )
            : null
        ]
      )
    },
    renderCircleProgress(h: CreateElement, type: 'circle' | 'dashboard', percentage: number): VNode {
      const $xeProgress = this
      const { showText } = $xeProgress
      return h(
        'div',
        {
          class: [
            'vxe-progress--wrapper',
            `is--${type}`
          ]
        },
        [
          h(
            'div',
            {
              class: 'vxe-progress--circle'
            },
            [
              $xeProgress.renderSvgProgress(h, type, percentage),
              showText
                ? h(
                  'div',
                  {
                    class: 'vxe-progress--text'
                  },
                  $xeProgress.getTextContents()
                )
                : null
            ]
          )
        ]
      )
    },
    renderVN(h: CreateElement): VNode {
      const $xeProgress = this
      const { status, vertical, textInside, striped, animated, indeterminate } = $xeProgress
      const type = $xeProgress.computeType
      const percentage = $xeProgress.computePercentage
      const vSize = $xeProgress.computeSize

      return h(
        'div',
        {
          class: [
            'vxe-progress',
            `type--${type}`,
            {
              [`size--${vSize}`]: vSize,
              [`theme--${status}`]: status,
              'is--vertical': vertical,
              'is--text-inside': textInside,
              'is--striped': striped,
              'is--animated': animated,
              'is--indeterminate': indeterminate
            }
          ],
          style: $xeProgress.computeWrapperStyle,
          on: {
            click: $xeProgress.handleClick
          }
        },
        [
          type === 'line'
            ? $xeProgress.renderLineProgress(h)
            : $xeProgress.renderCircleProgress(h, type, percentage)
        ]
      )
    }
  },
  render(this: any, h: CreateElement) {
    return this.renderVN(h)
  }
}) /* define-vxe-component end */
