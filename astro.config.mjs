import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://qtet.cn",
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
      defaultLocale: "root",
      locales: {
        root: {
          label: "简体中文",
          lang: "zh-CN",
        },
        en: {
          label: "English",
          lang: "en",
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
          translations: { en: "Instructions" },
          items: [
            { slug: "instructions/install" },
            { slug: "instructions/simple-using" },
            { slug: "instructions/quickconnect" },
            { slug: "instructions/web-dashboard" },
          ],
        },
        {
          label: "进阶使用",
          translations: { en: "Advanced" },
          items: [
            { slug: "advanced/secure-mode" },
            { slug: "advanced/subnet-proxy" },
          ],
        },
        {
          label: "服务器指南",
          translations: { en: "Server Guide" },
          items: [
            { slug: "servers/server-instruction" },
            { slug: "servers/deploy-personal" },
            { slug: "servers/deploy-public" },
            { slug: "servers/nat-traversal" },
            {
              label: "Uptime监测列表",
              translations: { en: "Public Server List" },
              link: "https://uptime.lctn.site/status/easytier",
            },
          ],
        },
        {
          label: "部分使用场景",
          translations: { en: "Usage Scenarios" },
          items: [{ slug: "using/mc" }],
        },
        {
          label: "其他",
          translations: { en: "Other" },
          items: [
            { slug: "other/disclaimer" },
            { slug: "other/privacy-policy" },
            { slug: "other/donate" },
            { slug: "other/acknowledgments" },
          ],
        },
      ],
    }),
    tailwind({ applyBaseStyles: false }),
  ],
});
