import CardGrid from "../components/CardGrid";

export default async function Home() {
  const response = await fetch("https://hp-api.onrender.com/api/characters");

  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.status}`);
  }

  const characters = await response.json();

  return <CardGrid characters={characters.slice(0, 30)} />;
}
