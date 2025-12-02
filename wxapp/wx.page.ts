/**
 * ============================================================================
 * 微信小程序 Page API 类型定义
 * ============================================================================
 * 本文件包含微信小程序 Page() 构造器和相关接口的完整类型定义
 * 主要类型：
 * - Page: 页面构造器函数
 * - PageInstance: 页面实例接口（通过 getCurrentPages() 获取或在页面方法中通过 this 访问）
 * - getCurrentPages: 获取页面栈的函数
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html
 */

/**
 * ============================================================================
 * 使用示例
 * ============================================================================
 */

/**
 * 示例 1: Page() 注册页面 - 基础用法
 */
Page({
    data: {
        text: "This is page data.",
        scrollTop: 0,
        userInfo: null as any,
        list: [] as any[],
        showBackTop: false,
        windowWidth: 0,
        windowHeight: 0
    },
    onLoad: function(options: Record<string, string | undefined>) {
        // 页面加载时触发，可以获取页面参数
        console.log('页面加载，参数:', options)
        // 例如：从上一页传来的 id 参数
        const id = options.id
        if (id) {
            // 根据 id 加载数据
            console.log('加载数据，id:', id)
        }
    },
    onShow: function() {
        // 页面显示时触发，可以刷新数据
        console.log('页面显示')
        // 每次显示时检查登录状态
        const app = getApp()
        if (app.globalData.userInfo) {
            this.setData({
                userInfo: app.globalData.userInfo
            })
        }
    },
    onReady: function() {
        // 页面初次渲染完成，可以进行 DOM 操作
        console.log('页面渲染完成')
        // 可以设置导航栏标题
        // wx.setNavigationBarTitle({ title: '页面标题' })
    },
    onHide: function() {
        // 页面隐藏时触发，可以暂停一些操作
        console.log('页面隐藏')
        // 例如：暂停视频播放
        // const videoContext = wx.createVideoContext('myVideo')
        // videoContext.pause()
    },
    onUnload: function() {
        // 页面卸载时触发，可以清理资源
        console.log('页面卸载')
        // 清理定时器等资源
    },
    onPullDownRefresh: function() {
        // 用户下拉刷新
        console.log('下拉刷新')
        // 重新加载数据
        setTimeout(() => {
            this.setData({
                list: []
            })
            // 停止下拉刷新动画
            // wx.stopPullDownRefresh()
        }, 1000)
    },
    onReachBottom: function() {
        // 页面上拉触底，加载更多数据
        console.log('触底加载更多')
        const currentList = this.data.list
        // 模拟加载更多数据
        const newData = [{ id: 4 }, { id: 5 }]
        this.setData({
            list: currentList.concat(newData)
        })
    },
    onShareAppMessage: function (res) {
        // 用户点击分享
        if (res.from === 'button') {
            // 来自页面内分享按钮
            console.log('分享按钮:', res.target)
        }
        return {
            title: '分享标题',
            path: '/pages/index/index?id=123',
            imageUrl: '/images/share.png'
        }
    },
    onPageScroll: function(e) {
        // 页面滚动时触发
        this.setData({
            scrollTop: e.scrollTop
        })
        // 滚动超过 200px 时显示返回顶部按钮
        if (e.scrollTop > 200) {
            this.setData({ showBackTop: true })
        } else {
            this.setData({ showBackTop: false })
        }
    },
    onResize: function(res) {
        // 页面尺寸改变时触发（如横竖屏切换）
        console.log('窗口尺寸改变:', res.size.windowWidth, res.size.windowHeight)
        // 根据窗口大小调整布局
        this.setData({
            windowWidth: res.size.windowWidth,
            windowHeight: res.size.windowHeight
        })
    },
    onTabItemTap(item) {
        // 点击 tab 时触发
        console.log('点击 tab:', item.index)
        console.log('tab 页面路径:', item.pagePath)
        console.log('tab 文字:', item.text)
    },
    // Event handler.
    viewTap: function() {
        this.setData({
            text: 'Set some data for updating view.'
        }, function() {
            // setData 回调，界面更新完成后执行
            console.log('界面更新完成')
        })
    },
    customData: {
        hi: 'MINA'
    }
})

/**
 * 示例 2: getCurrentPages() 获取页面栈
 */

// 获取当前页面栈
const pages = getCurrentPages()
console.log('页面栈长度:', pages.length)

// 获取当前页面
const currentPage: PageInstance = pages[pages.length - 1]
console.log('当前页面路径:', currentPage.route)
console.log('当前页面参数:', currentPage.options)
console.log('当前页面数据:', currentPage.data)

// 获取上一个页面
if (pages.length > 1) {
    const prevPage: PageInstance = pages[pages.length - 2]
    console.log('上一个页面:', prevPage.route)
    // 可以调用上一个页面的方法
    prevPage.setData({
        refreshData: true
    })
}


/**
 * ============================================================================
 * 类型定义
 * ============================================================================
 */

/**
 * ========================================================================
 * 通用回调接口
 * ========================================================================
 */

/** 通用的回调选项 */
interface CallbackOptions {
    /** 接口调用成功的回调函数 */
    success?: (res: any) => void
    /** 接口调用失败的回调函数 */
    fail?: (res: any) => void
    /** 接口调用结束的回调函数（调用成功、失败都会执行） */
    complete?: (res: any) => void
}

/** 带 URL 的导航选项 */
interface NavigateOptions extends CallbackOptions {
    /** 需要跳转的应用内非 tabBar 的页面的路径（代码包路径），路径后可以带参数 */
    url: string
}

/**
 * 页面间通信通道（基础库 2.7.3 开始支持）
 * 页面间事件通信通道
 * @see https://developers.weixin.qq.com/miniprogram/dev/api/route/EventChannel.html
 */
interface EventChannel {
    /** 触发一个事件 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/EventChannel.emit.html */
    emit(eventName: string, ...args: any[]): void
    /** 持续监听一个事件 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/EventChannel.on.html */
    on(eventName: string, fn: (...args: any[]) => void): void
    /** 监听一个事件一次，触发后失效 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/EventChannel.once.html */
    once(eventName: string, fn: (...args: any[]) => void): void
    /** 取消监听一个事件。给出第二个参数时，只取消给出的监听函数，否则取消所有监听函数 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/EventChannel.off.html */
    off(eventName: string, fn?: (...args: any[]) => void): void
}

/**
 * 页面路由器对象（基础库 2.16.1 开始支持）
 * 可以通过 `this.pageRouter` 或 `this.router` 获得当前页面或自定义组件的路由器对象。
 * - `this.pageRouter` 和 `this.router` 在页面中将获得同样的页面路由器对象
 * - 在自定义组件中，`this.pageRouter` 相对于组件所在的页面进行路由跳转
 * - 在自定义组件中，`this.router` 相对于组件自身的路径进行路由跳转
 * 路由方法的相对路径永远相对于 this 指代的页面或自定义组件
 */
interface Router {
    /** 跳转到 tabBar 页面，并关闭其他所有非 tabBar 页面 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/wx.switchTab.html */
    switchTab(options: NavigateOptions): void

    /** 关闭所有页面，打开到应用内的某个页面 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/wx.reLaunch.html */
    reLaunch(options: NavigateOptions): void

    /** 关闭当前页面，跳转到应用内的某个页面。但是不允许跳转到 tabbar 页面 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/wx.redirectTo.html */
    redirectTo(options: NavigateOptions): void

    /** 保留当前页面，跳转到应用内的某个页面。但是不能跳到 tabbar 页面。使用 wx.navigateBack 可以返回到原页面。小程序中页面栈最多十层 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/wx.navigateTo.html */
    navigateTo(options: Omit<NavigateOptions, 'success'> & {
        /** 页面间通信接口，用于监听被打开页面发送到当前页面的数据（基础库 2.7.3+） */
        events?: Record<string, (...args: any[]) => void>
        /** 自定义路由类型（基础库 2.29.2+） */
        routeType?: string
        /** 自定义路由配置（基础库 3.4.0+） */
        routeConfig?: Record<string, any>
        /** 自定义路由参数（基础库 3.4.0+） */
        routeOptions?: Record<string, any>
        /** 接口调用成功的回调函数 */
        success?: (res: { eventChannel: EventChannel }) => void
    }): void

    /** 关闭当前页面，返回上一页面或多级页面。可通过 getCurrentPages 获取当前的页面栈，决定需要返回几层 @see https://developers.weixin.qq.com/miniprogram/dev/api/route/wx.navigateBack.html */
    navigateBack(options?: CallbackOptions & {
        /** 返回的页面数，如果 delta 大于现有页面数，则返回到首页 */
        delta?: number
    }): void
}

/**
 * ========================================================================
 * 页面实例接口
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html
 * ========================================================================
 */
interface PageInstance {

    /** 页面的初始数据
    * `data` 是页面第一次渲染使用的**初始数据**。
    * 页面加载时，`data` 将会以`JSON`字符串的形式由逻辑层传至渲染层，因此`data`中的数据必须是可以转成`JSON`的类型：字符串，数字，布尔值，对象，数组。
    * 渲染层可以通过 `WXML` 对数据进行绑定。
    */
    data: Record<string, any>

    /** 到当前页面的路径，类型为 String
     * 基础库 1.2.0 开始支持，低版本需做兼容处理。
     */
    route: string

    /** 页面路由器对象，相对于当前页面的路径进行路由跳转
     * 基础库 2.16.1 开始支持，低版本需做兼容处理。
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Router.html
     */
    pageRouter: Router

    /** 路由器对象，在页面中与 pageRouter 相同，在自定义组件中相对于组件自身的路径
     * 基础库 2.16.1 开始支持，低版本需做兼容处理。
     * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Router.html
     */
    router: Router

    /** 打开当前页面路径中的参数 */
    options: Record<string, string | undefined>

    /** 类似于 mixins 和 traits 的组件间代码复用机制
     * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/behaviors.html
     * 基础库 2.9.2 开始支持，低版本需做兼容处理。
     */
    behaviors: string[]

    // ========================================================================
    // 页面实例方法
    // ========================================================================

    /**
     * 设置页面数据
     * setData 函数用于将数据从逻辑层发送到视图层（异步），同时改变对应的 this.data 的值（同步）。
     * **参数说明：**
     * Object 以 key: value 的形式表示，将 this.data 中的 key 对应的值改变成 value。
     * 其中 key 可以以数据路径的形式给出，支持改变数组中的某一项或对象的某个属性，如 array[2].message，a.b.c.d，并且不需要在 this.data 中预先定义。
     * **注意：**
     * - 直接修改 this.data 而不调用 this.setData 是无法改变页面的状态的，还会造成数据不一致
     * - 仅支持设置可 JSON 化的数据
     * - 单次设置的数据不能超过1024kB，请尽量避免一次设置过多的数据
     * - 请不要把 data 中任何一项的 value 设为 undefined，否则这一项将不被设置并可能遗留一些潜在问题
     * @param data 这次要改变的数据
     * @param callback setData引起的界面更新渲染完毕后的回调函数（基础库 1.5.0 开始支持）
     */
    setData(data: Record<string, any>, callback?: () => void): void

    // ========================================================================
    // 生命周期回调函数
    // ========================================================================

    /** 生命周期回调—监听页面加载
    * 页面加载时触发。一个页面只会调用一次，可以在 onLoad 的参数中获取打开当前页面路径中的参数。
    */
    onLoad?(query: Record<string, string | undefined>): void
    /** 生命周期回调—监听页面显示
    * 页面显示/切入前台时触发。
    */
    onShow?(): void
    /** 生命周期回调—监听页面初次渲染完成
    * 页面初次渲染完成时触发。一个页面只会调用一次，代表页面已经准备妥当，可以和视图层进行交互。
    * 注意：对界面内容进行设置的 API 如`wx.setNavigationBarTitle`，请在`onReady`之后进行。
    */
    onReady?(): void
    /** 生命周期回调—监听页面隐藏
    * 页面隐藏/切入后台时触发。 如 `navigateTo` 或底部 `tab` 切换到其他页面，小程序切入后台等。
    */
    onHide?(): void
    /** 生命周期回调—监听页面卸载
    * 页面卸载时触发。如`redirectTo`或`navigateBack`到其他页面时。
    */
    onUnload?(): void
    /** 生命周期回调—监听路由动画完成
    * 路由动画完成时触发。如 wx.navigateTo 页面完全推入后 或 wx.navigateBack 页面完全恢复时。
    */
    onRouteDone?(): void
    /** 监听用户下拉动作
    * 监听用户下拉刷新事件。
    * - 需要在`app.json`的`window`选项中或页面配置中开启`enablePullDownRefresh`。
    * - 可以通过`wx.startPullDownRefresh`触发下拉刷新，调用后触发下拉刷新动画，效果与用户手动下拉刷新一致。
    * - 当处理完数据刷新后，`wx.stopPullDownRefresh`可以停止当前页面的下拉刷新。
    */
    onPullDownRefresh?(): void
    /** 页面上拉触底事件的处理函数
    * 监听用户上拉触底事件。
    * - 可以在`app.json`的`window`选项中或页面配置中设置触发距离`onReachBottomDistance`。
    * - 在触发距离内滑动期间，本事件只会被触发一次。
    */
    onReachBottom?(): void
    /** 页面滚动触发事件的处理函数
    *
    * 监听用户滑动页面事件。
    *
    * **注意：**
    * - 请只在需要的时候才在 page 中定义此方法，不要定义空方法。以减少不必要的事件派发对渲染层-逻辑层通信的影响。
    * - 请避免在 onPageScroll 中过于频繁的执行 setData 等引起逻辑层-渲染层通信的操作。尤其是每次传输大量数据，会影响通信耗时。
    */
    onPageScroll?(options: {
        /** 页面在垂直方向已滚动的距离（单位px） */
        scrollTop: number
    }): void

    /** 用户点击右上角收藏
    * 监听用户点击右上角菜单“收藏”按钮的行为，并自定义收藏内容。
    * 此事件处理函数需要 return 一个 Object，用于自定义收藏内容
    * 本接口为 Beta 版本，安卓 7.0.15 版本起支持，暂只在安卓平台支持
    * 基础库 2.10.3 开始支持
    * @example
    * ```typescript
    * Page({
    *   onAddToFavorites(res) {
    *     // webview 页面返回 webViewUrl
    *     console.log('webViewUrl: ', res.webViewUrl)
    *     return {
    *       title: '自定义标题',
    *       imageUrl: 'http://demo.png',
    *       query: 'name=xxx&age=xxx',
    *     }
    *   }
    * })
    * ```
    */
    onAddToFavorites?(options: {
        /** 页面中包含web-view组件时，返回当前web-view的url */
        webviewUrl?: string
    }): {
        /** 自定义标题，默认值：页面标题或账号名称 */
        title?: string
        /** 自定义图片，显示图片长宽比为 1：1，默认值：页面截图 */
        imageUrl?: string
        /** 自定义query字段，默认值：当前页面的query */
        query?: string
    }

    /** 用户点击右上角转发
    *
    * 监听用户点击页面内转发按钮（`<button>` 组件 `open-type="share"`）或右上角菜单“转发”按钮的行为，并自定义转发内容。
    *
    * **注意：只有定义了此事件处理函数，右上角菜单才会显示“转发”按钮**
    *
    * 此事件需要 return 一个 Object，用于自定义转发内容
    * @example
    * ```typescript
    * Page({
    *   onShareAppMessage() {
    *     const promise = new Promise(resolve => {
    *       setTimeout(() => {
    *         resolve({
    *           title: '自定义转发标题'
    *         })
    *       }, 2000)
    *     })
    *     return {
    *       title: '自定义转发标题',
    *       path: '/page/user?id=123',
    *       promise
    *     }
    *   }
    * })
    * ```
    */
    onShareAppMessage?(options: {
        /** 转发事件来源。button：页面内转发按钮；menu：右上角转发菜单（最低基础库 1.2.4） */
        from: 'button' | 'menu'
        /** 如果 from 值是 button，则 target 是触发这次转发事件的 button，否则为 undefined（最低基础库 1.2.4） */
        target: any
        /** 页面中包含 web-view 组件时，返回当前 web-view 的url（最低基础库 1.6.4） */
        webViewUrl?: string
    }): {
        /** 转发标题。默认值：当前小程序名称 */
        title?: string
        /** 转发路径，必须是以 / 开头的完整路径。默认值：当前页面 path */
        path?: string
        /** 自定义图片路径，可以是本地文件路径、代码包文件路径或者网络图片路径。支持PNG及JPG。显示图片长宽比是 5:4。基础库 1.5.0 开始支持，基础库 2.8.1 起分享图支持云图片。默认值：使用默认截图 */
        imageUrl?: string
        /** 如果该参数存在，则以 resolve 结果为准，如果三秒内不 resolve，分享会使用上面传入的默认参数（基础库 2.12.0 开始支持） */
        promise?: Promise<{
            title?: string
            path?: string
            imageUrl?: string
        }>
    } | void
    /** 用户点击右上角转发到朋友圈
    *
    * 监听右上角菜单“分享到朋友圈”按钮的行为，并自定义分享内容。
    *
    * **注意：只有定义了此事件处理函数，右上角菜单才会显示"分享到朋友圈"按钮**
    *
    * 此事件需要 return 一个 Object，用于自定义分享内容，不支持自定义页面路径
    *
    * 基础库 2.11.3 开始支持，低版本需做兼容处理。
    * @example
    * ```typescript
    * Page({
    *   onShareTimeline() {
    *     const promise = new Promise(resolve => {
    *       setTimeout(() => {
    *         resolve({
    *           title: '自定义转发标题'
    *         })
    *       }, 2000)
    *     })
    *     return {
    *       title: '自定义转发标题',
    *       query: 'id=123',
    *       imageUrl: '/images/share.png',
    *       promise
    *     }
    *   }
    * })
    * ```
    */
    onShareTimeline?(): {
        /** 自定义标题，即朋友圈列表页上显示的标题。默认值：当前小程序名称 */
        title?: string
        /** 自定义页面路径中携带的参数，如 path?a=1&b=2 的 "?" 后面部分。默认值：当前页面路径携带的参数 */
        query?: string
        /** 自定义图片路径，可以是本地文件路径、代码包文件路径或者网络图片路径。支持 PNG 及 JPG。显示图片长宽比是 1:1。默认值：默认使用小程序 Logo */
        imageUrl?: string
        /** 如果该参数存在，则以 resolve 结果为准，如果三秒内不 resolve，分享会使用上面传入的默认参数（基础库 3.12.0 开始支持） */
        promise?: Promise<{
            title?: string
            query?: string
            imageUrl?: string
        }>
    } | void


    /** 当前是 tab 页时，点击 tab 时触发
    *
    * 基础库 1.9.0 开始支持，低版本需做兼容处理。
    */
    onTabItemTap?(options: {
        /** 被点击tabItem的序号，从0开始（最低基础库 1.9.0） */
        index: string
        /** 被点击tabItem的页面路径（最低基础库 1.9.0） */
        pagePath: string
        /** 被点击tabItem的按钮文字（最低基础库 1.9.0） */
        text: string
    }): void

    /** 页面尺寸改变时触发
    *
    * 详见 [响应显示区域变化](https://developers.weixin.qq.com/miniprogram/dev/framework/view/resizable.html)
    *
    * 基础库 2.4.0 开始支持，低版本需做兼容处理。
    */
    onResize?(options: {
        size: {
            /** 变化后的窗口宽度，单位 px */
            windowWidth: number
            /** 变化后的窗口高度，单位 px */
            windowHeight: number
        }
    }): void



    /** 页面销毁前保留状态回调
    *
    * 每当小程序可能被销毁之前，页面回调函数 onSaveExitState 会被调用，可以进行退出状态的保存。
    *
    * 基础库 2.7.4 开始支持，低版本需做兼容处理。
    */
    onSaveExitState?(): {
        /** 需要保存的数据（只能是 JSON 兼容的数据） */
        data: any
        /** 超时时刻，在这个时刻后，保存的数据保证一定被丢弃，默认为 (当前时刻 + 1 天) */
        expireTimeStamp?: number
    }

    // ========================================================================
    // 自定义属性和方法
    // ========================================================================

    /** 开发者可以添加任意的函数或数据，在页面的函数中用 this 可以访问 */
    [key: string]: any
}




/**
 * ============================================================================
 * 全局声明
 * ============================================================================
 */

/**
 * Page 构造器
 * 注册小程序中的一个页面。接受一个 `Object` 类型参数，其指定页面的初始数据、生命周期回调、事件处理函数等。
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Page.html
 */
declare function Page(
    options: Partial<Omit<PageInstance, 'route' | 'router' | 'pageRouter' | 'options' | 'behaviors'>> & {
        /** 页面的初始数据 */
        data?: Record<string, any>
        /** 页面的组件选项，同 Component 构造器中的 options
         * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/Component.html
         * 基础库 2.10.1 开始支持
         */
        options?: {
            /** 组件样式隔离选项 */
            styleIsolation?: 'isolated' | 'apply-shared' | 'shared'
            /** 是否启用多个插槽 */
            multipleSlots?: boolean
            /** 是否启用虚拟化组件节点 */
            virtualHost?: boolean
        }
        /** 类似于 mixins 和 traits 的组件间代码复用机制
         * @see https://developers.weixin.qq.com/miniprogram/dev/framework/custom-component/behaviors.html
         * 基础库 2.9.2 开始支持
         */
        behaviors?: string[]
    } & ThisType<PageInstance>
): void

/**
 * getCurrentPages 方法
 * 获取当前页面栈。数组中第一个元素为首页，最后一个元素为当前页面。
 * @see https://developers.weixin.qq.com/miniprogram/dev/reference/api/getCurrentPages.html
 *
 * **注意：**
 * - **不要尝试修改页面栈，会导致路由以及页面状态错误。**
 * - 不要在 `App.onLaunch` 的时候调用 `getCurrentPages()`，此时 `page` 还没有生成。
 *
 * @example
 * ```typescript
 * const pages = getCurrentPages()
 * const currentPage = pages[pages.length - 1]
 * console.log(currentPage.route)
 * ```
 */
declare function getCurrentPages(): PageInstance[]