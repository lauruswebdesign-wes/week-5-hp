import Card from "./Card";

export default function CardGrid({ characters = [] }) {
  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {characters.map((character, index) => (
          <Card
            key={character.id || `${character.name}-${index}`}
            character={character}
          />
        ))}
      </div>
    </div>
  );
}
