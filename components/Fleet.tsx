import { fleet } from "@/data/fleet";
import CarCard from "./CarCard";

export default function Fleet() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#dec383] mb-16">
          Veículos Confortáveis
        </h2>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {fleet.map((car) => (
            <CarCard key={car.name} {...car} />
          ))}
        </div>
      </div>
    </section>
  );
}
