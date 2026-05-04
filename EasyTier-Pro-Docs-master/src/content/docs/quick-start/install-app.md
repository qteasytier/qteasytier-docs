---
title: 安装应用程序
---
对于 Windwos/Linux 系统用户，您需要下载 EasyTier Connector 应用程序并安装。
:::tip
其它系统用户请前往[**客户端安装与使用**](../client/desktop/macos/)查看使用说明。
:::

**EasyTier Connector**：EasyTier Connector 是一款开源的 EasyTier Web 控制台连接器，运行在系统托盘，极简高效，支持 OAuth 认证登录 EasyTier Pro 控制台。

![EasyTier Connector](assets/etconnector.png)

### Windows 安装
> 版本要求：Windows 10/11 64 位

1. 前往[EasyTier Connector 下载页面](https://gitee.com/myqfeng/et-connector/releases)下载最新版 EasyTier Connector 应用程序exe安装包。
2. 双击下载的安装包，按照提示安装 EasyTier Connector 应用程序即可。

### Linux 安装

#### Ubuntu/Debian 安装
> 版本要求：Ubuntu 22.04/Debian 12 及以上版本

1. 前往[EasyTier Connector 下载页面](https://gitee.com/myqfeng/et-connector/releases)下载最新版 EasyTier Connector 应用程序deb包。
2. 打开终端，执行以下命令安装deb包：
```bash
cd /path/to/your/download/directory
sudo dpkg -i EasyTierConnector_v0.x.x_linux_amd64.deb

# 如果安装过程中出现依赖缺失问题，执行以下命令修复依赖
sudo apt-get install -f
```
3. 安装完成后即可通过双击EasyTier Connector图标启动应用程序。

#### Arch/Manjaro 安装

Arch/Manjaro 需要使用 AUR 安装 EasyTier Connector 应用程序。
```bash
# 安装yay
sudo pacman -Syu yay
# 安装EasyTier Connector
yay -S easytier-connector
```

**安装完成后，请点击下一页查看如何使用**