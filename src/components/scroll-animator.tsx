'use client';

import { useEffect } from 'react';

export function ScrollAnimator() {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        // To make it run only once
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2, // Trigger when 20% of the element is visible
            }
        );

        const targets = document.querySelectorAll('.scroll-trigger');
        targets.forEach((target) => observer.observe(target));

        return () => {
            targets.forEach((target) => {
                observer.unobserve(target);
            });
        };
    }, []);

    return null; // This component doesn't render anything
}
