"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

const rooms = [
  {
    id: 1,
    name: "Private Room",
    image: "/images/rooms/private_room.webp",
    description:
      "— Private room untuk keluarga, teman, atau sekedar me time dengan privasi yang lebih baik.",
  },
  {
    id: 2,
    name: "Corner Cozy",
    image: "/images/rooms/corner_cozy.webp",
    description:
      "— Kenyamanan sudut ruangan yang akan membawamu ke duniamu sendiri.",
  },
  {
    id: 3,
    name: "Cozy Space",
    image: "/images/rooms/cozy_space.webp",
    description:
      "— Private room dengan ruangan yang lebih luas untuk keluarga, teman, atau sekedar me time.",
  },
  {
    id: 4,
    name: "Fun Corner",
    image: "/images/rooms/fun_corner.webp",
    description:
      "— Ruangan terbuka untuk bergembira bersama teman dan keluarga. Kamu bisa bermain, berbagi cerita, dan sejenak menghentikan dirimu dari cepatnya waktu.",
  },
  {
    id: 5,
    name: "Pet Friendly",
    image: "/images/rooms/pet_friendly.webp",
    description:
      "— Ruangan terbuka dengan suasana yang nyaman khusus untuk bersantai bersama hewan peliharaanmu. Kamu bisa bermain bersama hewan peliharaanmu, S&K berlaku.",
  },
];

const CozyAnimation = dynamic(() => import("../../_animations/CozyAnimation"));

const CardCozy = () => {
  return (
    <>
      <section className="cards_cozy_wrapper space-y-5 py-40">
        {rooms.map((room) => (
          <section
            key={room.id}
            className="card_cozy_item flex h-dvh flex-col items-center justify-center gap-5 bg-white px-5 py-10 sm:h-auto sm:flex-row sm:justify-between sm:gap-0"
          >
            <div className="cozy_room_name z-[-1] self-end sm:flex-1 sm:self-start">
              <h2 className="font-vcNudgeNormal text-right text-4xl font-black sm:text-2xl">
                {room.name}
              </h2>
            </div>

            <div className="relative mx-5 aspect-[16/9] h-[400px] w-full sm:w-1/2">
              <Image
                src={room.image}
                alt={room.image}
                fill
                sizes="(min-width: 768px) 100vw, 50vw"
                // style={{ height: "400px" }}
                className="cozy_room_image z-[5] h-auto w-auto bg-cover object-cover object-bottom"
              />
            </div>

            <div className="cozy_room_description sm:flex-1">
              <p>{room.description}</p>
            </div>
          </section>
        ))}
      </section>

      <CozyAnimation rooms={rooms} />
    </>
  );
};

export default CardCozy;
