"use client";
import dynamic from "next/dynamic";
export const SceneLoader = dynamic(() => import("./Scene"), { ssr: false });
