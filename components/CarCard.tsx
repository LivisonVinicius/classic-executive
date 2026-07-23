import Image from "next/image";
import { FleetCar } from "@/types/fleet";

export default function CarCard({
  name,
  image,
  passengers,
  luggage,
}: FleetCar) {
  return (
    <div
      className="
      bg-neutral-900
      rounded-xl
      overflow-hidden
      shadow-lg
      shadow-black/40
      transition
      duration-300
      hover:-translate-y-2
      hover:shadow-xl
      "
    >
      <div className="relative">
        <Image
          src={image}
          alt={name}
          width={500}
          height={300}
          className="w-full h-56 object-cover"
        />

        <div
          className="
          absolute
          top-4
          right-4
          bg-[#dec383]
          text-black
          text-sm
          font-semibold
          px-3
          py-1
          rounded-full
          "
        >
          👥 {passengers}
        </div>
      </div>

      <div className="p-6 text-left">
        <h3 className="text-xl font-semibold text-[#dec383]">{name}</h3>

        <p className="text-sm text-gray-400 mt-1">
          {passengers} passageiros • {luggage} bagagens
        </p>

        <div className="border-t border-neutral-800 my-4"></div>

        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex gap-2">
            <span className="text-green-400">✓</span>
            Ar-condicionado
          </li>

          <li className="flex gap-2">
            <span className="text-green-400">✓</span>
            Pontualidade garantida
          </li>

          <li className="flex gap-2">
            <span className="text-green-400">✓</span>
            Atendimento personalizado
          </li>
        </ul>
      </div>
    </div>
  );
}
