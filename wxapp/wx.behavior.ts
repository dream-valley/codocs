/**
 * ============================================================================
 * 微信小程序 Behavior API 类型定义
 * ============================================================================
 * 本文件包含微信小程序 Behavior() 构造器和相关接口的完整类型定义
 * Behavior 是一种代码复用机制，类似于 mixins 和 traits
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Behavior.html
 * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/behaviors.html
 * 基础库 2.2.3 开始支持
 */

/**
 * ============================================================================
 * 使用示例
 * ============================================================================
 */

/**
 * 示例 1: Behavior() 注册 behavior - 基础用法
 * @example
 * ```typescript
 * // my-behavior.js
 * module.exports = Behavior({
 *   behaviors: [],
 *   properties: {
 *     myBehaviorProperty: {
 *       type: String
 *     }
 *   },
 *   data: {
 *     myBehaviorData: {}
 *   },
 *   attached: function(){},
 *   methods: {
 *     myBehaviorMethod: function(){}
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
 * Behavior 构造器函数
 * 注册一个 behavior，接受一个 Object 类型的参数
 * @param options Behavior 定义对象
 * @returns Behavior 实例
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Behavior.html
 */
declare function Behavior<
    TData extends Record<string, any> = {},
    TProperty extends Record<string, any> = {},
    TMethod extends Record<string, any> = {}
>(
    options: BehaviorOptions<TData, TProperty, TMethod>
): string

/**
 * Behavior 定义对象接口
 */
interface BehaviorOptions<
    TData extends Record<string, any> = {},
    TProperty extends Record<string, any> = {},
    TMethod extends Record<string, any> = {}
> {
    /** 组件的对外属性，是属性名到属性设置的映射表 */
    properties?: PropertyOption<TProperty>

    /** 组件的内部数据，和 properties 一同用于组件的模板渲染 */
    data?: TData

    /** 组件数据字段监听器，用于监听 properties 和 data 的变化
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/observer.html
     * 基础库 2.6.1 开始支持
     */
    observers?: Record<string, (this: BehaviorInstance<TData, TProperty, TMethod>, ...args: any[]) => void>

    /** 组件的方法，包括事件响应函数和任意的自定义方法
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/events.html
     */
    methods?: TMethod & Record<string, (this: BehaviorInstance<TData, TProperty, TMethod>, ...args: any[]) => any>

    /** 类似于 mixins 和 traits 的组件间代码复用机制
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/behaviors.html
     */
    behaviors?: string[]

    /** 组件生命周期函数 - 在组件实例刚刚被创建时执行
     * 注意此时不能调用 setData
     */
    created?(this: BehaviorInstance<TData, TProperty, TMethod>): void

    /** 组件生命周期函数 - 在组件实例进入页面节点树时执行 */
    attached?(this: BehaviorInstance<TData, TProperty, TMethod>): void

    /** 组件生命周期函数 - 在组件布局完成后执行 */
    ready?(this: BehaviorInstance<TData, TProperty, TMethod>): void

    /** 组件生命周期函数 - 在组件实例被移动到节点树另一个位置时执行 */
    moved?(this: BehaviorInstance<TData, TProperty, TMethod>): void

    /** 组件生命周期函数 - 在组件实例被从页面节点树移除时执行 */
    detached?(this: BehaviorInstance<TData, TProperty, TMethod>): void

    /** 组件间关系定义
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/relations.html
     */
    relations?: Record<string, RelationOption>

    /** 组件生命周期声明对象
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/lifetimes.html
     * 基础库 2.2.3 开始支持
     */
    lifetimes?: {
        /** 在组件实例刚刚被创建时执行 */
        created?(this: BehaviorInstance<TData, TProperty, TMethod>): void
        /** 在组件实例进入页面节点树时执行 */
        attached?(this: BehaviorInstance<TData, TProperty, TMethod>): void
        /** 在组件布局完成后执行 */
        ready?(this: BehaviorInstance<TData, TProperty, TMethod>): void
        /** 在组件实例被移动到节点树另一个位置时执行 */
        moved?(this: BehaviorInstance<TData, TProperty, TMethod>): void
        /** 在组件实例被从页面节点树移除时执行 */
        detached?(this: BehaviorInstance<TData, TProperty, TMethod>): void
        /** 每当组件方法抛出错误时执行 */
        error?(this: BehaviorInstance<TData, TProperty, TMethod>, error: Error): void
    }

    /** 组件所在页面的生命周期声明对象
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/lifetimes.html
     * 基础库 2.2.3 开始支持
     */
    pageLifetimes?: {
        /** 页面被展示 */
        show?(this: BehaviorInstance<TData, TProperty, TMethod>): void
        /** 页面被隐藏 */
        hide?(this: BehaviorInstance<TData, TProperty, TMethod>): void
        /** 页面尺寸变化 */
        resize?(this: BehaviorInstance<TData, TProperty, TMethod>, size: { windowWidth: number; windowHeight: number }): void
    }

    /** 定义段过滤器，用于自定义组件扩展
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/extend.html
     * 基础库 2.2.3 开始支持
     */
    definitionFilter?(defFields: Record<string, any>): void
}

/**
 * Behavior 实例接口
 * 在 behavior 的方法中通过 this 访问
 */
type BehaviorInstance<
    TData extends Record<string, any> = {},
    TProperty extends Record<string, any> = {},
    TMethod extends Record<string, any> = {}
> = {
    /** 组件的内部数据 */
    data: TData & TProperty

    /** 组件的对外属性值 */
    properties: TProperty

    /** 将数据从逻辑层发送到视图层，同时改变对应的 this.data 的值
     * @param data 要改变的数据
     * @param callback setData 引起的界面更新渲染完毕后的回调函数
     */
    setData(data: Partial<TData & TProperty> & Record<string, any>, callback?: () => void): void

    /** 检查组件是否具有 behavior （检查时会递归检查被直接或间接引入的所有 behavior）
     * @param behavior behavior 引用
     */
    hasBehavior(behavior: any): boolean

    /** 触发事件，参见 组件事件
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/events.html
     */
    triggerEvent(name: string, detail?: any, options?: {
        /** 事件是否冒泡，默认 false */
        bubbles?: boolean
        /** 事件是否可以穿越组件边界，为 false 时，事件将只能在引用组件的节点树上触发，不进入其他任何组件内部，默认 false */
        composed?: boolean
        /** 事件是否拥有捕获阶段，默认 false */
        capturePhase?: boolean
    }): void

    /** 创建一个 SelectorQuery 对象，选择器选取范围为这个组件实例内 */
    createSelectorQuery(): any

    /** 创建一个 IntersectionObserver 对象
     * @see https://developers.weixin.qq.com/miniprogram/dev/api/wxml/IntersectionObserver.html
     */
    createIntersectionObserver(options?: {
        /** 一个数值数组，包含所有阈值 */
        thresholds?: number[]
        /** 初始的相交比例，如果调用时检测到的相交比例与这个值不相等且达到阈值，则会触发一次监听器的回调函数 */
        initialRatio?: number
        /** 是否同时观测多个目标节点（而非一个），如果设为 true，observe 的 targetSelector 将选中多个节点（注意：同时选中过多节点将影响渲染性能） */
        observeAll?: boolean
    }): any

    /** 创建一个 MediaQueryObserver 对象
     * @see https://developers.weixin.qq.com/miniprogram/dev/api/wxml/wx.createMediaQueryObserver.html
     * 基础库 2.9.0 开始支持
     */
    createMediaQueryObserver(): any

    /** 使用选择器选择组件实例节点，返回匹配到的第一个组件实例对象（会被 wx://component-export 影响） */
    selectComponent(selector: string): any

    /** 使用选择器选择组件实例节点，返回匹配到的全部组件实例对象组成的数组 */
    selectAllComponents(selector: string): any[]

    /** 获取这个关系所对应的所有关联节点，参见 组件间关系
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/relations.html
     */
    getRelationNodes(relationKey: string): any[]

    /** 立刻执行 callback，其中的多个 setData 之间不会触发界面绘制（只有某些特殊场景中需要，如用于在不同组件同时 setData 时进行界面绘制同步）
     * 基础库 2.4.0 开始支持
     */
    groupSetData(callback: () => void): void

    /** 执行关键帧动画
     * @see https://developers.weixin.qq.com/miniprogram/dev/api/ui/animation/wx.animate.html
     * 基础库 2.9.0 开始支持
     */
    animate(selector: string, keyframes: any[], duration: number, callback?: () => void): void

    /** 清除关键帧动画
     * @see https://developers.weixin.qq.com/miniprogram/dev/api/ui/animation/wx.clearAnimation.html
     * 基础库 2.9.0 开始支持
     */
    clearAnimation(selector: string, options?: { clearStyle?: boolean }, callback?: () => void): void
} & TMethod

/**
 * 属性选项类型
 */
type PropertyOption<T> = {
    [K in keyof T]: PropertyDefinition | null
}

/**
 * 属性定义
 */
interface PropertyDefinition {
    /** 属性类型 */
    type: StringConstructor | NumberConstructor | BooleanConstructor | ArrayConstructor | ObjectConstructor | null
    /** 属性初始值 */
    value?: any
    /** 属性值被更改时的响应函数 */
    observer?: string | ((this: any, newVal: any, oldVal: any, changedPath: string) => void)
    /** 属性的类型（可以指定多个） */
    optionalTypes?: Array<StringConstructor | NumberConstructor | BooleanConstructor | ArrayConstructor | ObjectConstructor | null>
}

/**
 * 组件间关系定义选项
 */
interface RelationOption {
    /** 目标组件的相对关系 */
    type: 'parent' | 'child' | 'ancestor' | 'descendant'
    /** 关系生命周期函数，当关系被建立在页面节点树中时触发，触发时机在组件 attached 生命周期之后 */
    linked?(target: any): void
    /** 关系生命周期函数，当关系在页面节点树中发生改变时触发，触发时机在组件 moved 生命周期之后 */
    linkChanged?(target: any): void
    /** 关系生命周期函数，当关系脱离页面节点树时触发，触发时机在组件 detached 生命周期之后 */
    unlinked?(target: any): void
    /** 如果这一项被设置，则它表示关联的目标节点所应具有的 behavior，所有拥有这一 behavior 的组件节点都会被关联 */
    target?: string
}
