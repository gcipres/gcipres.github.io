import React from 'react';
import { Reveal as RevealOnScroll } from 'react-awesome-reveal';

export function Fade({ children, direction = 'bottom', ...props }) {
    return <RevealOnScroll from={direction} {...props}>{children}</RevealOnScroll>;
}

export function Slide({ children, direction = 'bottom', ...props }) {
    return <RevealOnScroll from={direction} {...props}>{children}</RevealOnScroll>;
}

export function Zoom({ children, ...props }) {
    return <RevealOnScroll from={{ opacity: 0, scale: 0.9 }} {...props}>{children}</RevealOnScroll>;
}

export function Flip({ children, direction = 'top', ...props }) {
    const rotation = direction === 'bottom' ? '90deg' : '-90deg';
    return <RevealOnScroll from={{ opacity: 0, rotate: rotation }} {...props}>{children}</RevealOnScroll>;
}
