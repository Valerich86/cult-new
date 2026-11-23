"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import ImageBlock from "../UI/image-block";
import PopupLink from "../UI/popup-link";
import { photoComposition } from "../../lib/utils";
import { mastersInfo } from "../../lib/text";
import Decor from "../UI/decor";
import AnimatedTitle from "../animation/title";
import { font_accent } from "../../lib/fonts";

type Gallery = {
  tan: string[];
  sonya: string[];
  arthur: string[];
};

interface Props {
  gallery: Gallery;
  cloudPath: string;
}

export default function MastersSection({ gallery, cloudPath }: Props) {
  const PhotoContainer = ({
    images,
    index,
  }: {
    images: string[];
    index: number;
  }) => {
    const [curIndex, setCurIndex] = useState(0);
    const startDelay = 3000;
    const offset = 470;
    const lastIndex = photoComposition.length - 1;

    useEffect(() => {
      const timer = setInterval(
        () => {
          setCurIndex((prev) => (prev !== 4 ? prev + 1 : 0));
        },
        startDelay + index * offset,
      );

      return () => clearInterval(timer);
    }, []);

    return (
      <div className={`relative rounded-full h-full w-full`}>
        {photoComposition.map((pos, i) => {
          const nextCircle =
            curIndex === i - 1 || (curIndex === lastIndex && i === 0);
          return (
            <div
              key={i}
              className={`absolute w-60 h-60 sm:w-80 sm:h-80 xl:w-60 xl:h-60 ${pos} rounded-full 
                ${nextCircle ? "animate-circle z-50 border border-white/20 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2)_20%,rgba(255,255,255,0.1)_60%)] backdrop-blur-sm scale-90" : ""}`}
              // style={{
              //   background: nextCircle
              //     ? "radial-gradient(circle, rgba(255,235,190,0.85) 0%, rgba(255,215,140,0.3) 50%, transparent 72%)"
              //     : "",
              //   boxShadow: nextCircle
              //     ? "0 0 60px 25px rgba(255,220,150,0.35), 0 0 120px 60px rgba(255,200,120,0.15)"
              //     : "",
              // }}
            >
              {/* {nextCircle && <div className="absolute inset-0 bg-noise-overlay z-10" />} */}
              <Image
                src={images[i]}
                alt={`Фото тату "${images[i]}"`}
                width={300}
                height={300}
                loading="lazy"
                style={{ borderRadius: curIndex === i ? "50%" : "" }}
                className={`object-cover h-full w-full object-center grayscale-80 transition-all duration-1000 shadow ${curIndex === i ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col gap-40 mt-40 relative" id={"masters"}>
      <Decor count={15} />
      <div
        className={`flex flex-wrap justify-center xl:justify-start items-center `}
      >
        <AnimatedTitle text="Наши мастера" />
      </div>
      {mastersInfo.map((master, index) => {
        const images =
          (gallery as Record<string, string[]>)[master.folder] ?? [];

        return (
          <section
            key={index}
            className="gap-2 grid grid-cols-1 h-[200vh] xl:h-screen xl:grid-cols-2 grid-rows-4 xl:grid-rows-2 relative"
            id={master.slug}
          >
            <div
              className={`col-span-1 row-span-1 flex items-center justify-center relative`}
            >
              <PhotoContainer
                images={images.slice(0, images.length / 4)}
                index={3}
              />
              <div className="absolute w-full h-full left-0 -top-15">
                <div className="bg-primary w-full px-5 py-1">
                  <h2
                    className={`${font_accent.className} text-3xl sm:text-7xl xl:text-5xl text-secondary animate-tremor flex ${index % 2 !== 0 && "justify-end"}`}
                  >
                    {master.name.split(" ")[0]}
                  </h2>
                </div>
              </div>
            </div>
            <div className="col-span-1 row-span-1">
              <PhotoContainer
                images={images.slice(images.length / 4, images.length / 2)}
                index={0}
              />
            </div>
            <div className="col-span-1 row-span-1">
              <PhotoContainer
                images={images.slice(
                  images.length / 2,
                  (images.length / 4) * 3,
                )}
                index={1}
              />
            </div>
            <div className="col-span-1 row-span-1 border-b-2 border-brown relative overflow-hidden">
              <PhotoContainer
                images={images.slice((images.length / 4) * 3, images.length)}
                index={2}
              />
              <div className="absolute w-full h-full inset-0 z-50">
                <ImageBlock
                  src={`${cloudPath}/tech/masters-${master.folder}.png`}
                  position={
                    master.folder === "tan"
                      ? "10% 60%"
                      : master.folder === "sonya"
                        ? "10% 35%"
                        : "10% 20%"
                  }
                  bgStyle="bg-transparent"
                  priority
                  shadowLess
                />
              </div>
              <PopupLink href={`/masters/${master.slug}`} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
