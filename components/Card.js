import Image from "next/image";

const houseStyles = {
  Gryffindor: "bg-[#7F0909] text-white",
  Slytherin: "bg-[#1A472A] text-white",
  Ravenclaw: "bg-[#0E1A40] text-white",
  Hufflepuff: "bg-[#ECB939] text-black",
};

function getWand(wand) {
  const wood = wand?.wood?.trim();
  const core = wand?.core?.trim();
  const parts = [wood, core].filter(Boolean);

  return parts.length > 0 ? parts.join(", ") : "Not Available";
}

function splitName(name) {
  const value = name?.trim();

  if (!value) {
    return "Not Available";
  }

  const lastSpace = value.lastIndexOf(" ");

  if (lastSpace === -1) {
    return value;
  }

  return (
    <>
      {value.slice(0, lastSpace)}
      <br />
      {value.slice(lastSpace + 1)}
    </>
  );
}

export default function Card({ character }) {
  const house = character.house?.trim() || "Not Available";
  const ancestry = character.ancestry?.trim() || "Not Available";
  const patronus = character.patronus?.trim() || "Not Available";
  const wand = getWand(character.wand);
  const houseStyle =
    houseStyles[house] || "bg-[#4B5563] text-white";

  return (
    <article className="grid h-[130px] w-full max-w-[310px] grid-cols-[40%_60%] overflow-hidden border border-gray-300 bg-white text-black shadow-lg shadow-black/30">
      <div className="relative h-full w-full overflow-hidden bg-gray-200">
        {character.image ? (
          <Image
            src={character.image}
            alt={character.name || "Harry Potter character"}
            fill
            sizes="(max-width: 640px) 40vw, (max-width: 1024px) 20vw, 12vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center text-sm font-semibold text-gray-600">
            Image Not Available
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col">
        <h2 className="flex h-[36px] shrink-0 items-center px-2 text-[16px] font-bold leading-[1.05]">
          {splitName(character.name)}
        </h2>

        <div
          className={`flex h-[24px] shrink-0 items-center justify-center text-center text-sm font-bold ${houseStyle}`}
        >
          {house}
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-start overflow-hidden px-2 py-1 text-[11px] leading-[1.2]">
          <p>{ancestry}</p>
          <p>
            <span className="font-bold">wand:</span> {wand}
          </p>
          <p>
            <span className="font-bold">patronus:</span> {patronus}
          </p>
        </div>
      </div>
    </article>
  );
}
