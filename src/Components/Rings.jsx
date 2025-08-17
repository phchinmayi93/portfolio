import React, { useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Center, useTexture } from "@react-three/drei";
import gsap from "gsap";

const Rings = ({ position }) => {
    const refList = useRef([]);
    const getRef = useCallback((mesh) => {
        if (mesh && !refList.current.includes(mesh)) {
            refList.current.push(mesh);
        }
    }, []);

    // ✅ Texture path (make sure rings.png is inside /public/textures/)
    const texture = useTexture("/textures/rings.png");

    useGSAP(
        () => {
            if (refList.current.length === 0) return;

            // ✅ Position all rings together at the given position
            refList.current.forEach((r) => {
                r.position.set(position[0], position[1], position[2]);
            });

            // ✅ Rotation animation
            gsap
                .timeline({ repeat: -1, repeatDelay: 0.5 })
                .to(
                    refList.current.map((r) => r.rotation),
                    {
                        y: `+=${Math.PI * 2}`,
                        x: `-=${Math.PI * 2}`,
                        duration: 2.5,
                        stagger: { each: 0.15 },
                    }
                );
        },
        { dependencies: position }
    );

    return (
        <Center>
            <group scale={1}>
                {Array.from({ length: 4 }, (_, index) => (
                    <mesh key={index} ref={getRef}>
                        {/* ✅ Reduced radius so rings stay closer together */}
                        <torusGeometry args={[(index + 1) * 0.3, 0.08, 64, 64]} />
                        <meshMatcapMaterial matcap={texture} toneMapped={false} />
                    </mesh>
                ))}
            </group>
        </Center>
    );
};

export default Rings;
