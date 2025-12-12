"use client";

import dynamic from "next/dynamic";
import { OfficeMapWrapperProps } from "./interfaces";

const OfficeMap = dynamic(() => import("./OfficeMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[350px] rounded-3xl bg-gray-100 flex items-center justify-center">
      <div className="text-gray-500">Loading map...</div>
    </div>
  ),
});

export default function OfficeMapWrapper({ lat, lng }: OfficeMapWrapperProps) {
  return <OfficeMap lat={lat} lng={lng} />;
}

