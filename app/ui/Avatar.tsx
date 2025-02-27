'use client';
import React, { useState, useEffect, Suspense, lazy } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

export default function Avatar() {
    const [loading, setLoading] = useState(true);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1280;

    useEffect(() => {
        const timeout = setTimeout(() => setLoading(false), 7000); 
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="xl:flex w-full h-96 relative">
            {!isMobile && (
                <>
                    {loading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-blackIM z-10">
                            <span className="animate-spin rounded-full h-14 w-14 border-4 border-orangeIM border-t-blue-500"/>
                        </div>
                    )}
                    <Suspense fallback={null}>
                        <Spline
                            scene="https://prod.spline.design/AmsQOLOvIygDZMsH/scene.splinecode"
                            onLoad={() => {
                                setTimeout(() => setLoading(false), 500);
                            }} 
                        />
                    </Suspense>
                </>
            )}
        </div>
    );
}
