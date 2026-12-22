"use client";

import type { ComponentProps } from "react";
import dynamic from "next/dynamic";

const ModelPreloader = dynamic(() => import("@/components/ModelPreloader"), { ssr: false });
const PhoenixScroller = dynamic(() => import("@/components/PhoenixScroller"), {
  ssr: false,
  loading: () => null,
});
const ResponsiveClouds = dynamic(() => import("@/components/ResponsiveClouds"), {
  ssr: false,
  loading: () => null,
});

export const ModelPreloaderClient = () => <ModelPreloader />;
export const PhoenixScrollerClient = () => <PhoenixScroller />;
export const ResponsiveCloudsClient = (props: ComponentProps<typeof ResponsiveClouds>) => (
  <ResponsiveClouds {...props} />
);
