"use client";

import { useRef, useState } from "react";
import { hx } from "@/data/site";
import { SHAPE_1 } from "@/data/home";

const POSTER = hx("673dc20fc8821824f6c31261_video-image-poster-00001.jpg");

/**
 * Replacement for Webflow's `w-background-video` atom: same class contract and
 * child order, with the play/pause control driven by React instead of
 * Webflow's runtime. The reference toggles the two state spans with the
 * `hidden` attribute, so we do the same.
 */
export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="background-video w-background-video w-background-video-atom">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster={POSTER}
        style={{ backgroundImage: `url("${POSTER}")` }}
        data-object-fit="cover"
      >
        <source src={hx("673dc20fc8821824f6c31261_video-image-transcode.mp4")} />
        <source src={hx("673dc20fc8821824f6c31261_video-image-transcode.webm")} />
      </video>

      <img src={hx(SHAPE_1)} alt="" className="video-shape-one" />

      <div aria-live="polite">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause video" : "Play video"}
          className="w-backgroundvideo-backgroundvideoplaypausebutton video-button w-background-video--control"
        >
          <span className="play-state" hidden={!playing}>
            <img
              src={hx("673dbff87bcf7e636c06bc61_play.svg")}
              alt=""
              className="video-icon"
            />
          </span>
          <span className="pause-state" hidden={playing}>
            <img
              src={hx("673dbff84da464030978c464_puase.svg")}
              alt=""
              className="video-icon"
            />
          </span>
        </button>
      </div>

      <img src={hx(SHAPE_1)} alt="" className="video-shape-two" />
    </div>
  );
}
