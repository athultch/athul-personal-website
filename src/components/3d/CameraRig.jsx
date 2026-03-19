import React, { useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CameraRig() {
  const { camera } = useThree();

  useLayoutEffect(() => {
    // Initial camera position matches the start of the journey
    camera.position.set(0, 0, 11);
    camera.rotation.set(0, 0, 0);

    // Using gsap.context for React cleanup
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1, // Smooth scrubbing
        }
      });

      // We segment the animation passing through the phases.
      // 0. Intro (z: 11) -> 1. Sales (z: 5)
      tl.to(camera.position, { z: 5, x: 2, ease: "power1.inOut" }, 0);
      tl.to(camera.rotation, { y: -0.1, ease: "power1.inOut" }, 0);

      // 1. Sales -> 2. Marketing (z: 0)
      tl.to(camera.position, { z: 0, x: -1, y: -1, ease: "power1.inOut" }, 1);
      tl.to(camera.rotation, { y: 0.1, x: 0.05, ease: "power1.inOut" }, 1);

      // 2. Marketing -> 3. AI (z: -5)
      tl.to(camera.position, { z: -4, x: 0, y: -3.5, ease: "power1.inOut" }, 2);
      tl.to(camera.rotation, { y: 0, x: 0.1, ease: "power1.inOut" }, 2);

      // 3. AI -> 4. Developer (z: -10)
      tl.to(camera.position, { z: -9, x: 2, y: -5.5, ease: "power1.inOut" }, 3);
      tl.to(camera.rotation, { y: -0.15, x: 0, z: 0.05, ease: "power1.inOut" }, 3);

      // 4. Developer -> 5. Identity (z: -15)
      tl.to(camera.position, { z: -14, x: 0, y: -8, ease: "power1.inOut" }, 4);
      tl.to(camera.rotation, { y: 0, x: 0.05, z: 0, ease: "power1.inOut" }, 4);

    });

    return () => ctx.revert();
  }, [camera]);

  return null;
}
