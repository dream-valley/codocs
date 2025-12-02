/**
 * ============================================================================
 * 微信小程序事件对象类型定义
 * ============================================================================
 * 本文件包含微信小程序事件系统的完整类型定义
 * 当组件触发事件时，逻辑层绑定该事件的处理函数会收到一个事件对象
 * @see https://developers.weixin.qq.com/miniprogram/dev/framework/view/wxml/event.html
 */

/**
 * ============================================================================
 * 使用示例
 * ============================================================================
 */

/**
 * 示例 1: 基础事件处理
 * @example
 * ```typescript
 * Page({
 *   handleTap(event: BaseEvent) {
 *     console.log('事件类型:', event.type)
 *     console.log('时间戳:', event.timeStamp)
 *     console.log('目标元素:', event.target)
 *     console.log('当前元素:', event.currentTarget)
 *   }
 * })
 * ```
 */

/**
 * 示例 2: 触摸事件处理
 * @example
 * ```typescript
 * Page({
 *   handleTouchMove(event: TouchEvent) {
 *     console.log('触摸点数量:', event.touches.length)
 *     console.log('变化的触摸点:', event.changedTouches)
 *     if (event.touches.length > 0) {
 *       const touch = event.touches[0]
 *       console.log('触摸位置:', touch.pageX, touch.pageY)
 *     }
 *   }
 * })
 * ```
 */

/**
 * 示例 3: 自定义事件处理
 * @example
 * ```typescript
 * Page({
 *   handleCustomEvent(event: CustomEvent) {
 *     console.log('自定义数据:', event.detail)
 *   }
 * })
 * ```
 */

/**
 * ============================================================================
 * 核心类型定义
 * ============================================================================
 */

/**
 * 触摸点信息
 * 表示一个触摸点的详细信息
 * @see 表3-13 touch和changedTouches对象属性
 */
interface Touch {
  /** 触摸点的标识符 */
  identifier: number
  /** 距离文档左上角的距离，文档的左上角为原点，横向为X轴，纵向为Y轴 */
  pageX: number
  /** 距离文档左上角的距离，文档的左上角为原点，横向为X轴，纵向为Y轴 */
  pageY: number
  /** 距离页面可显示区域（屏幕除去导航条）左上角距离，横向为X轴，纵向为Y轴 */
  clientX: number
  /** 距离页面可显示区域（屏幕除去导航条）左上角距离，横向为X轴，纵向为Y轴 */
  clientY: number
}

/**
 * Canvas 触摸点信息
 * Canvas 触摸事件特殊属性
 */
interface CanvasTouch extends Touch {
  /** 距离 Canvas 左上角的距离，Canvas 的左上角为原点，横向为X轴，纵向为Y轴 */
  x: number
  /** 距离 Canvas 左上角的距离，Canvas 的左上角为原点，横向为X轴，纵向为Y轴 */
  y: number
}

/**
 * 事件目标对象
 * 触发事件的源组件
 * @see 表3-12 target和currentTarget事件对象属性
 */
interface Target {
  /** 当前组件的id */
  id: string
  /** 当前组件的类型 */
  tagName: string
  /** 当前组件上由data-开头的自定义属性组成的集合 */
  dataset: Record<string, any>
}

/**
 * 事件当前目标对象
 * 事件绑定的当前组件
 * @see 表3-12 target和currentTarget事件对象属性
 */
interface CurrentTarget {
  /** 当前组件的id */
  id: string
  /** 当前组件的类型 */
  tagName: string
  /** 当前组件上由data-开头的自定义属性组成的集合 */
  dataset: Record<string, any>
}

/**
 * 基础事件对象
 * 所有事件对象的基础接口
 * @see 表3-11 事件对象属性
 */
interface BaseEvent {
  /** 事件类型 */
  type: string
  /** 页面打开到触发事件所经过的毫秒数 */
  timeStamp: number
  /** 触发事件的组件的一些属性值集合 */
  target: Target
  /** 当前组件的一些属性值集合 */
  currentTarget: CurrentTarget
  /** 额外的信息 */
  detail: Record<string, any>
  /** 事件标记数据（基础库 2.7.1 开始支持） */
  mark?: Record<string, any>
}

/**
 * 自定义事件对象
 * 用于组件自定义事件
 */
interface CustomEvent extends BaseEvent {
  /** 额外的信息 */
  detail: Record<string, any>
}

/**
 * 触摸事件对象
 * 包含触摸点信息的事件对象
 */
interface TouchEvent extends BaseEvent {
  /** 触摸事件，当前停留在屏幕中的触摸点信息的数组 */
  touches: Touch[]
  /** 触摸事件，当前变化的触摸点信息的数组 */
  changedTouches: Touch[]
}

/**
 * Canvas 触摸事件对象
 * Canvas 专用的触摸事件对象
 */
interface CanvasTouchEvent extends BaseEvent {
  /** 触摸事件，当前停留在屏幕中的触摸点信息的数组 */
  touches: CanvasTouch[]
  /** 触摸事件，当前变化的触摸点信息的数组 */
  changedTouches: CanvasTouch[]
}

/**
 * ============================================================================
 * 常见事件类型定义
 * ============================================================================
 * @see 表3-10 常见的事件类型
 */

/**
 * 触摸开始事件
 * 手指触摸动作开始
 */
interface TouchStartEvent extends TouchEvent {
  type: 'touchstart'
}

/**
 * 触摸移动事件
 * 手指触摸后移动
 */
interface TouchMoveEvent extends TouchEvent {
  type: 'touchmove'
}

/**
 * 触摸取消事件
 * 手指触摸动作被打断，如来电提醒，弹窗
 */
interface TouchCancelEvent extends TouchEvent {
  type: 'touchcancel'
}

/**
 * 触摸结束事件
 * 手指触摸动作结束
 */
interface TouchEndEvent extends TouchEvent {
  type: 'touchend'
}

/**
 * 点击事件
 * 手指触摸后马上离开
 */
interface TapEvent extends TouchEvent {
  type: 'tap'
}

/**
 * 长按事件
 * 手指触摸后，超过350ms再离开，如果指定了事件回调函数并触发了这个事件，tap事件将不被触发
 */
interface LongPressEvent extends TouchEvent {
  type: 'longpress'
}

/**
 * 长按事件（已废弃）
 * 手指触摸后，超过350ms再离开（推荐使用longpress事件代替）
 */
interface LongTapEvent extends TouchEvent {
  type: 'longtap'
}

/**
 * 过渡结束事件
 * 会在 WXSS transition 或 wx.createAnimation 动画结束后触发
 */
interface TransitionEndEvent extends BaseEvent {
  type: 'transitionend'
}

/**
 * 动画开始事件
 * 会在一个 WXSS animation 动画开始时触发
 */
interface AnimationStartEvent extends BaseEvent {
  type: 'animationstart'
}

/**
 * 动画迭代事件
 * 会在一个 WXSS animation 一次迭代结束时触发
 */
interface AnimationIterationEvent extends BaseEvent {
  type: 'animationiteration'
}

/**
 * 动画结束事件
 * 会在一个 WXSS animation 动画完成时触发
 */
interface AnimationEndEvent extends BaseEvent {
  type: 'animationend'
}

/**
 * 表单提交事件
 * form 组件的 submit 事件
 */
interface FormSubmitEvent extends BaseEvent {
  type: 'submit'
  /** 额外的信息 */
  detail: {
    /** 表单中的数据 */
    value: Record<string, any>
    /** 表单验证错误信息（基础库 2.10.3+） */
    errors?: Array<{
      name: string
      message: string
    }>
  }
}

/**
 * 表单重置事件
 * form 组件的 reset 事件
 */
interface FormResetEvent extends BaseEvent {
  type: 'reset'
}

/**
 * 输入事件
 * input 组件的 input 事件
 */
interface InputEvent extends BaseEvent {
  type: 'input'
  /** 额外的信息 */
  detail: {
    /** 输入值 */
    value: string
    /** 光标位置 */
    cursor?: number
    /** 键值（基础库 2.1.0+） */
    keyCode?: number
  }
}

/**
 * 获得焦点事件
 * input 组件的 focus 事件
 */
interface FocusEvent extends BaseEvent {
  type: 'focus'
  /** 额外的信息 */
  detail: {
    /** 输入值 */
    value: string
    /** 键盘高度 */
    height: number
  }
}

/**
 * 失去焦点事件
 * input 组件的 blur 事件
 */
interface BlurEvent extends BaseEvent {
  type: 'blur'
  /** 额外的信息 */
  detail: {
    /** 输入值 */
    value: string
    /** 光标位置 */
    cursor?: number
  }
}

/**
 * 确认事件
 * input 组件的 confirm 事件
 */
interface ConfirmEvent extends BaseEvent {
  type: 'confirm'
  /** 额外的信息 */
  detail: {
    /** 输入值 */
    value: string
  }
}

/**
 * 滚动事件
 * scroll-view 组件的 scroll 事件
 */
interface ScrollEvent extends BaseEvent {
  type: 'scroll'
  /** 额外的信息 */
  detail: {
    /** 横向滚动条位置 */
    scrollLeft: number
    /** 竖向滚动条位置 */
    scrollTop: number
    /** 滚动条高度 */
    scrollHeight: number
    /** 滚动条宽度 */
    scrollWidth: number
    /** 距顶部距离 */
    deltaX?: number
    /** 距左边距离 */
    deltaY?: number
  }
}

/**
 * ============================================================================
 * 导出类型
 * ============================================================================
 */

export {
  // 基础类型
  Touch,
  CanvasTouch,
  Target,
  CurrentTarget,
  BaseEvent,
  CustomEvent,
  TouchEvent,
  CanvasTouchEvent,

  // 触摸事件类型
  TouchStartEvent,
  TouchMoveEvent,
  TouchCancelEvent,
  TouchEndEvent,
  TapEvent,
  LongPressEvent,
  LongTapEvent,

  // 动画事件类型
  TransitionEndEvent,
  AnimationStartEvent,
  AnimationIterationEvent,
  AnimationEndEvent,

  // 表单事件类型
  FormSubmitEvent,
  FormResetEvent,
  InputEvent,
  FocusEvent,
  BlurEvent,
  ConfirmEvent,

  // 其他事件类型
  ScrollEvent,
}
