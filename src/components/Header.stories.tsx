import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";

import Header from "./Header";

const meta: Meta<typeof Header> = {
  title: "Components/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    searchTerm: "",
    onSearch: fn(),
    onSearchTermChange: fn(),
    onLogoClick: fn(),
    isSearching: false,
  },
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {};

export const WithSearchTerm: Story = {
  args: {
    searchTerm: "espresso",
  },
};

export const Searching: Story = {
  args: {
    isSearching: true,
  },
};
