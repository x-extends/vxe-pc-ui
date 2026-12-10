import { VxeUI } from '@vxe-ui/core'
import XEUtils from 'xe-utils'

import type { VxeContextMenuDefines } from '../../../types'

const { permission } = VxeUI

/**
 * 如果使用自定义的 visible 则优先级最高，否则检查权限码
 */
export function isMenuVisible (item: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption) {
  const { visible, permissionCode } = item
  if (XEUtils.isBoolean(visible)) {
    return visible
  }
  if (permissionCode) {
    return permission.checkVisible(permissionCode)
  }
  return true
}

/**
 * 如果使用自定义的 disabled 则优先级最高，否则检查权限码
 */
export function isMenuDisabled (item: VxeContextMenuDefines.MenuFirstOption | VxeContextMenuDefines.MenuChildOption) {
  const { disabled, permissionCode } = item
  if (XEUtils.isBoolean(disabled)) {
    return disabled
  }
  if (permissionCode) {
    return permission.checkDisable(permissionCode)
  }
  return false
}
