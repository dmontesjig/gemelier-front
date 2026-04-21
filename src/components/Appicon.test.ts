import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";

import AppIcon from "./AppIcon.vue";
import DashboardIcon from "../icons/DashboardIcon.vue";
import HomeIcon from "../icons/HomeIcon.vue";
import type { IconName } from "../icons";

describe("AppIcon", () => {
  it("mounts successfully", () => {
    const wrapper = mount(AppIcon, {
      props: {
        name: "dashboard",
      },
    });

    expect(wrapper.exists()).toBe(true);
  });

  it("updates the rendered icon when the name prop changes", async () => {
    const wrapper = mount(AppIcon, {
      props: {
        name: "dashboard",
      },
    });

    expect(wrapper.findComponent(DashboardIcon).exists()).toBe(true);
    expect(wrapper.findComponent(HomeIcon).exists()).toBe(false);

    await wrapper.setProps({
      name: "home",
    });

    expect(wrapper.findComponent(DashboardIcon).exists()).toBe(false);
    expect(wrapper.findComponent(HomeIcon).exists()).toBe(true);
  });

  it("renders the requested icon component", () => {
    const wrapper = mount(AppIcon, {
      props: {
        name: "dashboard",
      },
    });

    expect(wrapper.findComponent(DashboardIcon).exists()).toBe(true);
  });

  it("renders the correct icon initially", () => {
    const wrapper = mount(AppIcon, {
      props: {
        name: "dashboard",
      },
    });

    expect(wrapper.findComponent(DashboardIcon).exists()).toBe(true);
    expect(wrapper.findComponent(HomeIcon).exists()).toBe(false);
  });

  it("fails renderin unexisting icon component", () => {
    const wrapper = mount(AppIcon, {
      props: {
        name: "dashboardasd" as unknown as IconName,
      },
    });

    expect(wrapper.findComponent(DashboardIcon).exists()).toBe(false);
  });
});
