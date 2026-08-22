import { createFileRoute } from "@tanstack/react-router";
import { DeckApp } from "@/components/deck-app";

export const Route = createFileRoute("/")({
  ssr: false,
  component: Home,
});

function Home() {
  return <DeckApp />;
}
