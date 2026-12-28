import { ref, h, reactive, PropType } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getSlotVNs } from '../../ui/src/vn'

import type { VxeTipPropTypes, TipReactData, VxeTipEmits, TipMethods, TipPrivateMethods, TipPrivateRef, VxeTipPrivateComputed, VxeTipConstructor, VxeTipPrivateMethods, ValueOf } from '../../../types'

const { getConfig, getIcon, useFns, createEvent, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeTip',
  props: {
    title: {
      type: [String, Number] as PropType<VxeTipPropTypes.Title>,
      default: () => getConfig().tip.title
    },
    content: [String, Number] as PropType<VxeTipPropTypes.Content>,
    status: String as PropType<VxeTipPropTypes.Status>,
    showIcon: {
      type: Boolean as PropType<VxeTipPropTypes.ShowIcon>,
      default: () => getConfig().tip.showIcon
    },
    showClose: {
      type: Boolean as PropType<VxeTipPropTypes.ShowClose>,
      default: () => getConfig().tip.showClose
    },
    icon: {
      type: String as PropType<VxeTipPropTypes.Icon>,
      default: () => getConfig().tip.icon
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeTipPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeTipPropTypes.PermissionMethod>,
    size: {
      type: String as PropType<VxeTipPropTypes.Size>,
      default: () => getConfig().tip.size || getConfig().size
    }
  },
  emits: ['close'] as VxeTipEmits,
  setup(props, context) {
    const { slots, emit } = context

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)

    const { computePermissionInfo } = useFns.usePermission(props)

    const refElem = ref<HTMLDivElement>()

    const reactData = reactive<TipReactData>({})

    const refMaps: TipPrivateRef = {
      refElem
    }

    const computeMaps: VxeTipPrivateComputed = {}

    const $xeTip = {
      xID,
      props,
      context,
      reactData,

      getRefMaps: () => refMaps,
      getComputeMaps: () => computeMaps
    } as unknown as VxeTipConstructor & VxeTipPrivateMethods

    const dispatchEvent = (type: ValueOf<VxeTipEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $tip: $xeTip }, params))
    }

    const tipMethods: TipMethods = {
      dispatchEvent
    }

    const tipPrivateMethods: TipPrivateMethods = {}

    Object.assign($xeTip, tipMethods, tipPrivateMethods)

    const closeEvent = (evnt: MouseEvent) => {
      if (!computePermissionInfo.value.disabled) {
        tipMethods.dispatchEvent('close', {}, evnt)
      }
    }

    const renderVN = () => {
      const { status, content, icon, title, showIcon, showClose } = props
      const defaultSlot = slots.default
      const titleSlot = slots.title
      const iconSlot = slots.icon
      const permissionInfo = computePermissionInfo.value
      const vSize = computeSize.value

      if (!permissionInfo.visible) {
        return renderEmptyElement($xeTip)
      }
      return h(
        'div',
        {
          ref: refElem,
          class: [
            'vxe-tip',
            {
              [`size--${vSize}`]: vSize,
              [`theme--${status}`]: status,
              'has--title': !!(titleSlot || title)
            }
          ]
        },
        [
          showIcon && (iconSlot || status || icon)
            ? h(
              'div',
              {
                class: 'vxe-tip--icon'
              },
              iconSlot
                ? getSlotVNs(iconSlot({}))
                : [
                    h('i', {
                      class: icon || getIcon()[`ALERT_${status?.toUpperCase()}` as 'ALERT_INFO'] || getIcon().ALERT_INFO
                    })
                  ]
            )
            : renderEmptyElement($xeTip),
          h(
            'div',
            {
              class: 'vxe-tip--body'
            },
            [
              titleSlot || title
                ? h(
                  'div',
                  {
                    class: 'vxe-tip--title'
                  },
                  titleSlot ? getSlotVNs(titleSlot({})) : XEUtils.toValueString(title)
                )
                : renderEmptyElement($xeTip),
              h(
                'div',
                {
                  class: 'vxe-tip--content'
                },
                defaultSlot ? getSlotVNs(defaultSlot({})) : XEUtils.toValueString(content)
              )
            ]
          ),
          showClose
            ? h(
              'div',
              {
                class: 'vxe-tip--close-btn',
                onClick: closeEvent
              },
              [
                h('i', {
                  class: getIcon().ALERT_CLOSE
                })
              ]
            )
            : renderEmptyElement($xeTip)
        ]
      )
    }

    $xeTip.renderVN = renderVN

    return $xeTip
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
