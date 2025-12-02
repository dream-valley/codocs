/**
 * ============================================================================
 * 微信小程序页面配置类型定义
 * ============================================================================
 * 本文件包含微信小程序页面配置文件 (.json) 的完整类型定义
 * 
 * 页面配置文件用于对单个页面进行配置，可以覆盖 app.json 中的部分配置
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/page.html
 * @example
 * ```json
 * {
 *   "navigationBarBackgroundColor": "#ffffff",
 *   "navigationBarTextStyle": "black",
 *   "navigationBarTitleText": "微信接口功能演示",
 *   "backgroundColor": "#eeeeee",
 *   "backgroundTextStyle": "light",
 *   "enablePullDownRefresh": true,
 *   "onReachBottomDistance": 50,
 *   "usingComponents": {
 *     "custom-component": "/components/custom-component/index"
 *   }
 * }
 * ```
 */

/**
 * 页面配置接口
 * app.json 中的部分配置，也支持对单个页面进行配置，可以在页面对应的 .json 文件来对本页面的表现进行配置。
 * 页面中配置项在当前页面会覆盖 app.json 中相同的配置项（样式相关的配置项属于 app.json 中的 window 属性，但这里不需要额外指定 window 字段）
 * **注意：** 并不是所有 app.json 中的配置都可以在页面覆盖或单独指定，仅限于本文档包含的选项。
 */
export interface PageConfig {
    /**
     * 导航栏背景颜色，如 #000000
     * 默认值：#000000
     */
    navigationBarBackgroundColor?: string

    /**
     * 导航栏标题、状态栏颜色
     * 仅支持 black / white
     * 默认值：white
     */
    navigationBarTextStyle?: 'black' | 'white'

    /** 导航栏标题文字内容 */
    navigationBarTitleText?: string

    /**
     * 导航栏样式
     * 仅支持以下值：
     * - `default` 默认样式
     * - `custom` 自定义导航栏，只保留右上角胶囊按钮
     * 默认值：default
     * **注意：** iOS/Android 客户端 7.0.0 以下版本，navigationStyle 只在 app.json 中生效
     * 最低版本：iOS/Android 微信客户端 7.0.0，Windows/Mac 端基础库 >= v3.6.1
     */
    navigationStyle?: 'default' | 'custom'

    /**
     * 在非首页、非页面栈最底层页面或非tabbar内页面中的导航栏展示home键
     * 默认值：false
     * 最低版本：微信客户端 8.0.24
     */
    homeButton?: boolean

    /**
     * 窗口的背景色
     * 默认值：#ffffff
     */
    backgroundColor?: string

    /**
     * 页面容器背景色
     * 格式：#RRGGBBAA
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/env.html#%E8%AE%BE%E7%BD%AE%E8%83%8C%E6%99%AF%E8%89%B2
     */
    backgroundColorContent?: string

    /**
     * 下拉 loading 的样式
     * 仅支持 dark / light
     * 默认值：dark
     */
    backgroundTextStyle?: 'dark' | 'light'

    /**
     * 顶部窗口的背景色，仅 iOS 支持
     * 默认值：#ffffff
     * 最低版本：微信客户端 6.5.16
     */
    backgroundColorTop?: string

    /**
     * 底部窗口的背景色，仅 iOS 支持
     * 默认值：#ffffff
     * 最低版本：微信客户端 6.5.16
     */
    backgroundColorBottom?: string

    /**
     * 是否开启当前页面下拉刷新
     * 详见 Page.onPullDownRefresh
     * 默认值：false
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html#onPullDownRefresh
     */
    enablePullDownRefresh?: boolean

    /**
     * 页面上拉触底事件触发时距页面底部距离，单位为px
     * 详见 Page.onReachBottom
     * 默认值：50
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html#onReachBottom
     */
    onReachBottomDistance?: number

    /**
     * 屏幕旋转设置
     * 支持：
     * - `auto` 自动
     * - `portrait` 竖屏
     * - `landscape` 横屏
     * 详见 响应显示区域变化
     * 默认值：portrait
     * 最低版本：2.4.0 (auto) / 2.5.0 (landscape)
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/view/resizable.html
     */
    pageOrientation?: 'auto' | 'portrait' | 'landscape'

    /**
     * 设置为 true 则页面整体不能上下滚动
     * 只在页面配置中有效，无法在 app.json 中设置
     * 默认值：false
     */
    disableScroll?: boolean

    /**
     * 页面自定义组件配置
     * 用于声明页面中使用的自定义组件
     * 最低版本：1.6.3
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/
     * @example
     * ```json
     * {
     *   "usingComponents": {
     *     "component-tag-name": "path/to/the/custom/component"
     *   }
     * }
     * ```
     */
    usingComponents?: Record<string, string>

    /**
     * 页面初始渲染缓存配置
     * 支持：
     * - `static` 静态初始渲染缓存
     * - `dynamic` 动态初始渲染缓存
     * - `capture` 捕获初始渲染缓存
     * 最低版本：2.11.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/view/initial-rendering-cache.html
     */
    initialRenderingCache?: 'static' | 'dynamic' | 'capture'

    /**
     * 启用新版的组件样式
     * 默认值：default
     * 最低版本：2.10.2
     */
    style?: string

    /**
     * 单页模式相关配置
     * 最低版本：2.12.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/glass-easel/single-page-mode.html
     */
    singlePage?: {
        /** 导航栏配置 */
        navigationBarFit?: 'float' | 'squeezed'
    }

    /**
     * 重新启动策略配置
     * 支持：
     * - `homePage` 如果从这个页面退出小程序，下次将从首页冷启动
     * - `homePageAndLatestPage` 如果从这个页面退出小程序，下次冷启动后立刻加载这个页面，页面的参数保持不变（不可用于 tab 页）
     * 默认值：homePage
     * 最低版本：2.8.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#restartStrategy
     */
    restartStrategy?: 'homePage' | 'homePageAndLatestPage'

    /**
     * 控制预加载下个页面的时机
     * 支持：
     * - `static` 在 navigateTo 调用时立即开始预加载
     * - `manual` 手动控制预加载时机
     * - `auto` 框架自动预加载
     * 默认值：static
     * 最低版本：2.15.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/performance/tips/runtime_nav.html#_2-1-%E6%8E%A7%E5%88%B6%E9%A2%84%E5%8A%A0%E8%BD%BD
     */
    handleWebviewPreload?: 'static' | 'manual' | 'auto'

    /**
     * 切入系统后台时，隐藏页面内容，保护用户隐私
     * 支持：
     * - `hidden` 隐藏页面内容
     * - `none` 不隐藏
     * 若对页面单独设置则会覆盖全局的配置
     * 最低版本：2.15.0
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#visualEffectInBackground
     */
    visualEffectInBackground?: 'hidden' | 'none'

    /**
     * 事件监听是否为 passive
     * 若对页面单独设置则会覆盖全局的配置
     * 最低版本：2.24.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#enablePassiveEvent
     * @example
     * ```json
     * {
     *   "enablePassiveEvent": {
     *     "touchstart": true,
     *     "touchmove": true
     *   }
     * }
     * ```
     */
    enablePassiveEvent?: Record<string, boolean> | boolean

    /**
     * 渲染后端
     * 最低版本：2.30.4
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/runtime/skyline/introduction.html
     */
    renderer?: 'webview' | 'skyline'

    /**
     * 渲染后端选项
     * 最低版本：2.31.1
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/configuration/app.html#rendererOptions
     */
    rendererOptions?: {
        /** Skyline 渲染引擎的相关配置项 */
        skyline?: {
            /** 开启默认 Block 布局
             * 默认值：false
             */
            defaultDisplayBlock?: boolean
            /** 开启默认 ContentBox 盒模型
             * 默认值：false
             */
            defaultContentBox?: boolean
            /** 开启 tag 选择器全局匹配
             * 可选值：'isolated' | 'legacy'
             * 默认值：'isolated'
             */
            tagNameStyleIsolation?: 'isolated' | 'legacy'
            /** 开启 scroll-view 自动撑开
             * 默认值：false
             */
            enableScrollViewAutoSize?: boolean
            /** 关闭 Skyline AB 实验
             * 默认值：false
             */
            disableABTest?: boolean
        }
    }

    /**
     * 组件框架
     * 最低版本：2.30.4
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/glass-easel/migration.html
     */
    componentFramework?: 'exparser' | 'glass-easel'
}

/** 默认导出页面配置类型 */
export default PageConfig
