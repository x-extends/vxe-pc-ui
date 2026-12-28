import { ref, h, reactive, PropType, resolveComponent } from 'vue'
import { defineVxeComponent } from '../../ui/src/comp'
import XEUtils from 'xe-utils'
import { VxeUI } from '@vxe-ui/core'
import { getSlotVNs } from '../../ui/src/vn'

import type { VxeLinkPropTypes, LinkReactData, LinkPrivateRef, LinkMethods, LinkPrivateMethods, VxeLinkEmits, VxeLinkPrivateComputed, VxeLinkConstructor, VxeLinkPrivateMethods, ValueOf } from '../../../types'

const { getConfig, useFns, createEvent, renderEmptyElement } = VxeUI

export default /* define-vxe-component start */ defineVxeComponent({
  name: 'VxeLink',
  props: {
    href: String as PropType<VxeLinkPropTypes.Href>,
    target: String as PropType<VxeLinkPropTypes.Target>,
    status: String as PropType<VxeLinkPropTypes.Status>,
    title: [String, Number] as PropType<VxeLinkPropTypes.Title>,
    disabled: Boolean as PropType<VxeLinkPropTypes.Disabled>,
    icon: String as PropType<VxeLinkPropTypes.Icon>,
    routerLink: Object as PropType<VxeLinkPropTypes.RouterLink>,
    underline: {
      type: Boolean as PropType<VxeLinkPropTypes.Underline>,
      default: () => getConfig().link.underline
    },
    /**
     * 权限码
     */
    permissionCode: [String, Number] as PropType<VxeLinkPropTypes.PermissionCode>,
    /**
     * 自定义权限判断方法
     */
    permissionMethod: Function as PropType<VxeLinkPropTypes.PermissionMethod>,
    content: [String, Number] as PropType<VxeLinkPropTypes.Content>,
    size: {
      type: String as PropType<VxeLinkPropTypes.Size>,
      default: () => getConfig().link.size || getConfig().size
    }
  },
  emits: ['click'] as VxeLinkEmits,
  setup(props, context) {
    const { slots, emit } = context

    const xID = XEUtils.uniqueId()

    const { computeSize } = useFns.useSize(props)

    const { computePermissionInfo } = useFns.usePermission(props)

    const refElem = ref<HTMLDivElement>()

    const reactData = reactive<LinkReactData>({})

    const refMaps: LinkPrivateRef = {
      refElem
    }

    const computeMaps: VxeLinkPrivateComputed = {}

    const $xeLink = {
      xID,
      props,
      context,
      reactData,

      getRefMaps: () => refMaps,
      getComputeMaps: () => computeMaps
    } as unknown as VxeLinkConstructor & VxeLinkPrivateMethods

    const dispatchEvent = (type: ValueOf<VxeLinkEmits>, params: Record<string, any>, evnt: Event | null) => {
      emit(type, createEvent(evnt, { $link: $xeLink }, params))
    }

    const linkMethods: LinkMethods = {
      dispatchEvent
    }

    const linkPrivateMethods: LinkPrivateMethods = {}

    const clickEvent = (evnt: MouseEvent) => {
      const { disabled } = props
      const permissionInfo = computePermissionInfo.value
      if (!disabled && !permissionInfo.disabled) {
        dispatchEvent('click', {}, evnt)
      }
    }

    Object.assign($xeLink, linkMethods, linkPrivateMethods)

    const renderContent = () => {
      const { icon, content } = props
      const defaultSlot = slots.default
      const iconSlot = slots.icon
      const textContent = XEUtils.toValueString(content)
      return [
        iconSlot || icon
          ? h(
            'span',
            {
              class: 'vxe-link--icon'
            },
            iconSlot
              ? getSlotVNs(iconSlot({}))
              : [
                  h('i', {
                    class: icon
                  })
                ]
          )
          : renderEmptyElement($xeLink),
        defaultSlot || textContent
          ? h(
            'span',
            {
              class: 'vxe-link--content'
            },
            defaultSlot ? defaultSlot({}) : textContent
          )
          : renderEmptyElement($xeLink)
      ]
    }

    const renderVN = () => {
      const { status, target, href, title, underline, disabled, routerLink } = props
      const permissionInfo = computePermissionInfo.value
      const isDisabled = disabled || permissionInfo.disabled
      const vSize = computeSize.value

      if (!permissionInfo.visible) {
        return renderEmptyElement($xeLink)
      }

      if (routerLink && !isDisabled) {
        return h(
          resolveComponent('router-link'),
          {
            class: [
              'vxe-link',
              {
                [`size--${vSize}`]: vSize,
                [`theme--${status}`]: status,
                'is--disabled': isDisabled,
                'is--underline': underline
              }
            ],
            title,
            target,
            to: isDisabled ? null : routerLink,
            onClick: clickEvent
          },
          {
            default() {
              return renderContent()
            }
          }
        )
      }
      return h(
        'a',
        {
          ref: refElem,
          class: [
            'vxe-link',
            {
              [`size--${vSize}`]: vSize,
              [`theme--${status}`]: status,
              'is--disabled': isDisabled,
              'is--underline': underline
            }
          ],
          href: isDisabled ? null : href,
          target,
          title,
          onClick: clickEvent
        },
        renderContent()
      )
    }

    $xeLink.renderVN = renderVN

    return $xeLink
  },
  render() {
    return this.renderVN()
  }
}) /* define-vxe-component end */
