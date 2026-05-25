import { createFileRoute } from "@tanstack/react-router";
import { CharacterDetail } from "../../components/CharacterDetail";

export const Route = createFileRoute("/(characters)/$characterId")({
  component: CharacterDetail,
});
