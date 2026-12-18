import type { StorybookConfig } from "@storybook/nextjs";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-essentials"],
  framework: {
    name: "@storybook/nextjs",
    options: {},
  },
  staticDirs: ["../public"],
  webpackFinal: async (webpackConfig) => {
    // Harness artifacts and Next build output must not trigger Storybook rebuilds.
    webpackConfig.watchOptions = {
      ...webpackConfig.watchOptions,
      ignored: /[\\/](node_modules|\.git|\.next|storybook-static|harness)[\\/]/,
    };
    return webpackConfig;
  },
};

export default config;
