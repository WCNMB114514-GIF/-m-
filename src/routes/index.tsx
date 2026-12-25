import { createFileRoute } from "@tanstack/react-router";
import { GameApp } from "@/components/vn/game-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <GameApp />;
}
