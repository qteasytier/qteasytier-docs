import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.easytier.net',
  integrations: [
    starlight({
      title: 'EasyTier Pro 文档',
      logo: {
        src: './src/assets/favicon.svg',
      },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: {
          label: '简体中文',
          lang: 'zh-CN',
        },
      },
      social: {},
      sidebar: [
        {
          label: '快速开始',
          items: [
            { label: '注册 EasyTier Pro', slug: 'quick-start/register' },
            { label: '安装应用程序', slug: 'quick-start/install-app' },
            { label: '连接控制台并加入网络', slug: 'quick-start/connect' },
          ],
        },
        {
          label: '客户端安装与使用',
          items: [
            {
              label: '桌面端',
              items: [
                { label: 'Windows & Linux', slug: 'client/desktop/windows-linux' },
                { label: 'MacOS', slug: 'client/desktop/macos' },
              ],
            },
            {
              label: '移动端',
              items: [
                { label: 'Android', slug: 'client/mobile/android' },
              ],
            },
            {
              label: '网关与容器',
              items: [
                { label: 'OpenWRT', slug: 'client/gateway/openwrt' },
                { label: 'Docker', slug: 'client/gateway/docker' },
              ],
            },
          ],
        },
        {
          label: '使用场景',
          items: [
            { label: '异地访问飞牛 NAS', slug: 'use-cases/nas' },
            { label: '子网代理：轻松访问局域网设备', slug: 'use-cases/subnet-proxy' },
            { label: 'MC 游戏联机', slug: 'use-cases/minecraft' },
          ],
        },
        {
          label: '高级功能',
          items: [
            { label: '访问控制 ACL', slug: 'advanced/acl' },
          ],
        },
      ],
      components: {
        Head: './src/components/Head.astro',
        SocialIcons: './src/components/SocialIcons.astro',
      },
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
