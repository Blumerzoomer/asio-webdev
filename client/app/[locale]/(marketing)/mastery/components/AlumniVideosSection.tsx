"use client";

import { GradientHeading } from "@/components/ui/gradientheading";
import { VideoThumbnail } from "@/components/ui/videothumbnail";
import styles from "../styles/MasteryPage.module.css";

type Props = {
  title: string;
  titleHighlight: string;
};

const alumniVideos = [
  { src: "/api/stream/ADRIANA-HELEN.mp4", label: "Play alumni video 1" },
  { src: "/api/stream/RODRIGO-GABRIELA.mp4", label: "Play alumni video 2" },
];

export default function AlumniVideosSection({ title, titleHighlight }: Props) {
  return (
    <section className="hidden sm:block w-full mt-12 lg:mt-16 py-8 lg:py-12 px-4">
      <div className="flex flex-col items-center mb-8 lg:mb-12">
        <GradientHeading title={title} titleHighlight={titleHighlight} as="h2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto justify-items-center">
        {Array.from({ length: 8 }).map((_, index) => {
          const video = alumniVideos[index];
          return (
            <VideoThumbnail
              key={index}
              href={video?.src}
              ariaLabel={video?.label}
            />
          );
        })}
      </div>
    </section>
  );
}

