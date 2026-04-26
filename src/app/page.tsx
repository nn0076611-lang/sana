import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Delicious Dishes 🍕
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">

        {/* Dish 1 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/food1.jpg"
            alt="Food 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Pizza</h2>
        </div>

        {/* Dish 2 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/food2.jpg"
            alt="Food 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Burger</h2>
        </div>

      </div>

    </div>
  );
}