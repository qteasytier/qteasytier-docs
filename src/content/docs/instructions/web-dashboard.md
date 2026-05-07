---
title: 使用Web管理器
---

自 QtEasyTier 1.2.0 版本开始，允许用户部署与使用 EasyTier 官方的 Web 管理器来管理节点，以下是具体操作步骤。

:::tip
Web管理器默认占用以下端口，你也可以前往`设置`页面修改：
- 55667: API端口，用于网页启动以及连接Web管理器后端。
- 55668: 配置下发端口，用来连接easytier-core与Web管理器。
请保证这两个端口空闲！
:::

### 启动 Web 管理器
#### 设置界面选项解释
1. 配置下发端口：Core需要连接到此端口用于配置的下发（组网配置中要连接的端口），其他设备的easytier-core如果需要使用本机的 Web 管理器，需要连接到此端口。
2. 配置下发协议：顾名思义，配置下发端口使用的协议，默认为UDP，可选TCP、UDP和WebSocket。
3. 控制台前端端口：Web管理器前端使用的端口，默认为55667，在浏览器中登录控制台连接到此端口。
4. 控制台 API 地址：进入登录界面时默认显示的 API Host 地址，可选使用本地地址，也可以登录到外部控制台，协议为http或https。（此选项受限于浏览器缓存，不一定能及时生效，您可以在登录页面自行修改 API Host 地址）

![Web管理器设置](/images/instructions/web-dashboard/dashboard-settings.png)

#### 启动 Web 管理器

在首页找到“启动 Web 管理器”按钮，点击即可启动Web管理器。<br>
然后程序会自动使用浏览器打开Web管理界面。<br>
当然您也可以输入`http://127.0.0.1:55667`手动打开。

![启动按钮](/images/instructions/web-dashboard/start-button.png)

打开Web管理界面后，会要求您进行登录，输入对应的用户名和密码即可登录。

![登录页面](/images/instructions/web-dashboard/login-page.png)![登录成功](/images/instructions/web-dashboard/login-success.png)


### 配置网络连接到 Web 管理器

:::caution[特别提醒]
在一台设备中，只能有一个网络配置连接到同一个 Web 管理器，否则可能会导致一些奇怪的问题。
:::

#### 使用方法
- 在 QtEasyTier中，新建一个网络配置，在其他设置页面勾选“启用Web控制台管理”。
- 如果勾选连接到本地地址，将连接到本地控制台的`admin`用户，该用户默认密码为`admin`。
- 如需连接到其他用户或者外部地址请按示例格式填写`连接地址与用户名`一栏

![网络配置连接Web管理器](/images/instructions/web-dashboard/network-config-web.png)

:::tip
使用Web管理时，该网络配置的设置页面以及运行状态无效，请在Web管理器中进行配置与查看。
:::

更多有关Web管理器的使用操作，请参考[EasyTier 官网文档](https://easytier.cn/guide/network/web-console.html)。