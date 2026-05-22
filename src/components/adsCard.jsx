import React from "react";
import imgHero1 from "../assets/images/image 7.png"
const RADAR_SIZES = [150, 300, 450, 600, 750, 900];

export default function AdsCard() {
  return (
    <div className="flex w-full gap-4">
      <div className="w-1/2 hero">
        <div className="radar">
          {RADAR_SIZES.map((s) => (
            <div
              key={s}
              className="radar-ring"
              style={{ width: s, height: s }}
            />
          ))}
        </div>
        <div className="relative z-2 w-full">
          <div className="flex flex-col gap-[20px] ">
            <h1>The Best Platform<br />for Car Rental</h1>
            <p>Ease of doing a car rental safely and <br /> reliably. Of course at a low price.</p>
            <button className="hero-btn">Rental Car</button>
          </div>
          <img src={imgHero1} alt="" className="block mx-auto" />
        </div>
      </div>
      <div className="w-1/2 hero-2">
        <div className="relative z-[2] w-full">
          <div className="flex flex-col gap-[20px]">
            <h1>The Best Platform<br />for Car Rental</h1>
            <p>Ease of doing a car rental safely and <br /> reliably. Of course at a low price.</p>
            <button className="hero-btn">Rental Car</button>
          </div>
          <img src={imgHero1} alt="" className="block mx-auto" />
        </div>
      </div>
    </div>
  );
}
