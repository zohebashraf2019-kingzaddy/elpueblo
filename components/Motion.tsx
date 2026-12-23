"use client";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
export const Motion = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;
