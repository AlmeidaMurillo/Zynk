import AppRoute from "@/app/_components/AppRoute";
import CompetitionMode from "@/features/competition";

export default function RankingPage() {
  return (
    <AppRoute>
      <CompetitionMode mode="ranking" />
    </AppRoute>
  );
}
