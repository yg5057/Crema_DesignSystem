import type { Preview } from "@storybook/react";
import "../src/style/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "background/default",
      values: [
        { name: "background/default", value: "#FFFFFF" },
        { name: "fill/footer-gray", value: "#F7F7F7" },
        { name: "gray/900", value: "#1C1C1C" },
      ],
    },
  },
};

export default preview;
