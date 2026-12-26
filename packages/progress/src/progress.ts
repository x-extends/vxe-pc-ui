import { h, reactive, computed, PropType } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { toCssUnit } from '../../ui/src/dom'
import { getSlotVNs } from '../../ui/src/vn'

import type { VxeProgressPropTypes, ProgressReactData, VxeProgressEmits, VxeProgressPrivateComputed, ProgressMethods, ProgressPrivateMethods, VxeProgressConstructor, VxeProgressPrivateMethods, ValueOf, VxeComponentStyleType } from '../../../types'

const { getConfig, createEvent, useFns } = VxeUI

function createReactData(): ProgressReactData {
  return {}
}

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeProgress',
  props: {
    modelValue: {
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
  emits: ['click'] as VxeProgressEmits,
  setup(props, context) {
    const { emit, slots } = context

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)

    const reactData = reactive(createReactData())

    const computeMaps: VxeProgressPrivateComputed = {
      computeSize
    }

    const $xeProgress = {
      xID,
      props,
      context,
      reactData,

      getComputeMaps: () => computeMaps
    } as unknown as VxeProgressConstructor & VxeProgressPrivateMethods

    const computeType = computed(() => {
      const { type } = props
      if (type === 'circle' || type === 'dashboard') {
        return type
      }
      return 'line'
    })

    const computePercentage = computed(() => {
      const { modelValue } = props
      const value = XEUtils.toNumber(modelValue)
      if (Number.isNaN(value)) {
        return 0
      }
      return Math.min(100, Math.max(0, value))
    })

    const computeWrapperStyle = computed(() => {
      const { vertical, width, height, strokeWidth, railColor, color } = props
      const type = computeType.value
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
    })

    const computeBarStyle = computed(() => {
      const { vertical, indeterminate } = props
      const type = computeType.value
      const stys: VxeComponentStyleType = {}
      if (!indeterminate && type === 'line') {
        const percentage = computePercentage.value
        if (vertical) {
          stys.height = `${percentage}%`
        } else {
          stys.width = `${percentage}%`
        }
      }
      return stys
    })

    const computeText = computed(() => {
      const { formatMethod, status } = props
      const percentage = computePercentage.value
      if (formatMethod) {
        const text = formatMethod({ $progress: $xeProgress, percentage, status })
        return XEUtils.eqNull(text) ? `${percentage}%` : `${text}`
      }
      return `${percentage}%`
    })

    const dispatchEvent = (type: ValueOf<VxeProgressEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $progress: $xeProgress }, params))
    }

    const progressMethods: ProgressMethods = {
      dispatchEvent
    }

    const progressPrivateMethods: ProgressPrivateMethods = {}

    Object.assign($xeProgress, progressMethods, progressPrivateMethods)

    const handleClick = (evnt: MouseEvent) => {
      dispatchEvent('click', { percentage: computePercentage.value }, evnt)
    }

    const getTextContents = () => {
      const { status } = props
      const defaultSlot = slots.default
      if (defaultSlot) {
        return getSlotVNs(defaultSlot({ percentage: computePercentage.value, status }))
      }
      return computeText.value
    }

    const renderSvgProgress = (type: 'circle' | 'dashboard', percentage: number) => {
      const { indeterminate } = props
      const isDashboard = type === 'dashboard'
      const rotation = isDashboard ? 135 : -90

      const railAttrs: Record<string, any> = {
        class: 'vxe-progress--rail',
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
        class: 'vxe-progress--bar',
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

      return h(
        'svg',
        {
          class: 'vxe-progress--svg',
          viewBox: '-5 -5 110 110'
        },
        [
          h('circle', railAttrs),
          h('circle', barAttrs)
        ]
      )
    }

    const renderLineProgress = () => {
      const { showText, textInside, vertical } = props
      const textVNs = showText ? getTextContents() : undefined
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
                style: computeBarStyle.value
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
    }

    const renderCircleProgress = (type: 'circle' | 'dashboard', percentage: number) => {
      const { showText } = props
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
              renderSvgProgress(type, percentage),
              showText
                ? h(
                  'div',
                  {
                    class: 'vxe-progress--text'
                  },
                  getTextContents()
                )
                : null
            ]
          )
        ]
      )
    }

    const renderVN = () => {
      const { status, vertical, textInside, striped, animated, indeterminate } = props
      const type = computeType.value
      const percentage = computePercentage.value
      const vSize = computeSize.value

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
          style: computeWrapperStyle.value,
          onClick: handleClick
        },
        [
          type === 'line'
            ? renderLineProgress()
            : renderCircleProgress(type, percentage)
        ]
      )
    }

    $xeProgress.renderVN = renderVN

    return $xeProgress
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
