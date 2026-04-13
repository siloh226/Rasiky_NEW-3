"use client";

import React from "react";
import { motion } from "framer-motion";

const PRODUCTS = [
  "Rasiky_RapidBit_HSS_60x140mm_Steel_Twist_Drill_Bit_3-Pack.jpg",
  "Rasiky_RapidBit_SDS_60x260mm_Masonry_Drill_Bit_3-Pack.jpg",
  "Rasiky_RapidBit_Screwdriver_Bit_POZI_No2_14-25mm_30-Pack.jpg",
  "Rasiky_RapidBit_Screwdriver_Bit_TORX25_14-25mm_30-Pack.jpg",
  "Rasiky_RapidBit_Screwdriver_Bit_TORX30_14-25mm_30-Pack.jpg",
  "Rasiky_RapidCleaner_PU_Foam_Cleaner_Gun_Type_600ml_6-Pack.jpeg",
  "Rasiky_RapidFoam_Fire_Retardant_PU_Foam_Gun_Type_750ml_Single.jpeg",
  "Rasiky_RapidFoam_Multipurpose_PU_Foam_Gun_Type_750ml__Starter_Kit_Large.jpg",
  "Rasiky_RapidFoam_WaterProof_PU_Foam_Gun_Type_750ml_Single.jpeg",
  "Rasiky_RapidGun_Professional_PU_Foam_Applicator.jpg",
  "Rasiky_RapidGun_Contractor_PU_Foam_Appplicator.jpg",
  "Rasiky_RapidScrew_75x132mm_Concrete_Screw_100-Pack.jpg",
  "Rasiky_RapidBit_HSS_60x140mm_Steel_Twist_Drill_Bit_5-Pack.jpg",
  "Rasiky_RapidBit_SDS_65x260mm_Masonry_Drill_Bit_5-Pack.jpg",
  "Rasiky_RapidCleaner_PU_Foam_Cleaner_Gun_Type_600ml_12_Pack.jpeg",
  "Rasiky_RapidFoam_Fire_Retardant_PU_Foam_Gun_Type_750ml_12-Pack.jpeg",
  "Rasiky_RapidFoam_Multipurpose_PU_Foam_Gun_Type_750ml_12-Pack.jpeg",
  "Rasiky_RapidGun_DIY_PU_Foam_Applicator.jpeg",
];

export default function ProductHorizon() {
  // Triple the list for smooth infinite scrolling
  const tripledProducts = [...PRODUCTS, ...PRODUCTS, ...PRODUCTS];

  return (
    <div className="w-full bg-background py-32 overflow-hidden border-y border-border/5">
      <div className="container mx-auto px-6 mb-16 flex justify-between items-end">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-4 block underline underline-offset-8">Equipment Division</span>
          <h2 className="text-4xl md:text-6xl font-heading font-medium tracking-tight">Technical Precision.</h2>
        </div>
        <p className="text-muted-foreground font-medium text-sm hidden md:block max-w-xs text-right italic-not">
          The same industrial-grade tools used by our installation teams, now available for your workshop.
        </p>
      </div>

      <div className="relative flex">
        <motion.div
          className="flex gap-8 px-4"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {tripledProducts.map((img, i) => (
            <a 
              key={i} 
              href={`/products#${img.split('.')[0]}`}
              className="w-64 h-80 shrink-0 bg-secondary/10 rounded-[2rem] border border-border/10 overflow-hidden group relative p-6 transition-all hover:bg-secondary/20 block cursor-alias"
            >
              <div className="absolute inset-0 bg-white" />
              <img 
                src={`/products/product_images/${img}`} 
                alt="Product"
                className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover:scale-110 p-12"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 duration-500">
                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-primary">Rapid-Range</span>
                 <p className="text-[10px] font-bold text-foreground mt-2 truncate">View in Tool Store</p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

