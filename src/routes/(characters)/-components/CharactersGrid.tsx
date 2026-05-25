import { useState } from "react";
import { Spinner } from "@lib/components/Spinner";
import { CharacterCard } from "./CharacterCard";
import { useCharacters } from "../-hooks/useCharacters";
import { useFavoritesStore } from "../../../lib/hooks/useFavoritesStore";

type FilterT = "all" | "students" | "staff" | "favorite";

export const CharactersGrid = () => {
  const { characters, isLoading, isError } = useCharacters();
  const [filter, setFilter] = useState<FilterT>("all");
  const favorites = useFavoritesStore((s) => s.favorites);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <p className="text-lg text-amber-200/60">Something went wrong while fetching characters.</p>
        <p className="text-sm text-amber-200/30">Please try again later.</p>
      </div>
    );
  }

  let filtered = characters;
  if (filter === "students") {
    filtered = characters.filter((c) => c.hogwartsStudent);
  } else if (filter === "staff") {
    filtered = characters.filter((c) => c.hogwartsStaff);
  } else if (filter === "favorite") {
    filtered = characters.filter((c) => favorites.indexOf(c.id) > -1);
  }

  const btnStyle = (active: boolean) => ({
    padding: "6px 14px",
    borderRadius: 8,
    background: active ? "#3b82f6" : "#374151",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginRight: 8
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
        <button style={btnStyle(filter === "all")} onClick={() => setFilter("all")}>All Characters</button>
        <button style={btnStyle(filter === "students")} onClick={() => setFilter("students")}>Students</button>
        <button style={btnStyle(filter === "staff")} onClick={() => setFilter("staff")}>Staff</button>
        <button style={btnStyle(filter === "favorite")} onClick={() => setFilter("favorite")}>Favorite</button>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-20 text-center">
          <p className="text-lg text-amber-200/60">No characters found.</p>
          <p className="text-sm text-amber-200/30">Try adjusting your filters or search query.</p>
        </div>
      ) : (
        <div className="container mx-auto grid w-min grid-cols-[repeat(auto-fill,minmax(200px,max-content))] gap-4">
          {filtered.map((character) => (
            <a key={character.id} href={`/${character.id}`} style={{ textDecoration: "none", color: "inherit" }}>
              <CharacterCard
                character={character}
                className="transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
