import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://qtet.myqfeng.top",
  image: {
    // 禁用图片优化，保持原图画质
    service: {
      entrypoint: "astro/assets/services/noop",
    },
  },
  integrations: [
    react(),
    starlight({
      title: "QtEasyTier",
      favicon: "/favicon.ico",
      customCss: ["./src/styles/global.css"],
      logo: {
        src: "./src/assets/logo.png",
      },
      head: [
        {
          tag: "meta",
          attrs: {
            name: "baidu-site-verification",
            content: "codeva-MBDPiOF9Zy",
          },
        },
      ],
      //routeMiddleware: "./src/routeData.ts",
      defaultLocale: "root", // 可选
      locales: {
        root: {
          label: "简体中文",
          lang: "zh-CN", // lang 是 root 语言必须的
        },
      },

      // 自定义组件覆盖
      components: {
        Head: "./src/components/override/Head.astro",
        Header: "./src/components/override/Header.astro",
      },

      // 导航栏配置
      sidebar: [
        { slug: "docs-home" },
        {
          label: "使用说明",
          items: [
            "instructions/install",
            "instructions/simple-using",
            "instructions/oneclick",
            "instructions/web-dashboard",
          ],
        },
        {
          label: "服务器指南",
          items: [
            "servers/server-instruction",
            {
              label: "公共服务器列表",
              link: "https://uptime.lctn.site/status/easytier",
            },
            "servers/deploy-personal",
            "servers/deploy-public",
            "servers/nat-traversal",
          ],
        },
        {
          label: "部分使用场景",
          items: ["using/mc"],
        },
        {
          label: "其他",
          items: [
              "other/disclaimer",
              "other/license",
              "other/privacy-policy",
              "other/donate", 
              "other/acknowledgments"
            ],
        },
      ],
    }),
    tailwind({ applyBaseStyles: false }),
  ],
});
