"use client";

import { type ComponentProps } from "react";
import { TooltipTrigger as TooltipTriggerPrimitive } from "react-aria-components";

/**
 * Takes two children: the element that triggers it, then the `Tooltip`. The
 * trigger must be a React Aria component that can take focus, such as
 * `Button` or `LinkButton`.
 */
const TooltipTrigger = ({
    delay = 300,
    ...props
}: ComponentProps<typeof TooltipTriggerPrimitive>) => (
    <TooltipTriggerPrimitive
        data-slot="tooltip-trigger"
        delay={delay}
        {...props}
    />
);

export { TooltipTrigger };
