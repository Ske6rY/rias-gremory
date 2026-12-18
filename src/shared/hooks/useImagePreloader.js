import { useEffect } from 'react';

const imageCache = new Map();

export default function useImagePreloader(images) {
    useEffect(() => {
        images.forEach((src) => {
            if (!src || imageCache.has(src)) return;

            const image = new Image();

            imageCache.set(src, image);

            image.decoding = 'async';

            image.onerror = () => {
                imageCache.delete(src);
            };

            image.src = src;

            if (image.decode) {
                image.decode().catch(() => {});
            }
        });
    }, [images]);
}
