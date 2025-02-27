'use client';
import React from 'react';
import Spline from '@splinetool/react-spline/next';

export default function Avatar() {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1280;

    return (
        <div className="xl:flex w-full h-96">
            {!isMobile && (
                <Spline scene="https://prod.spline.design/AmsQOLOvIygDZMsH/scene.splinecode" />
            )}
        </div>
    );
}