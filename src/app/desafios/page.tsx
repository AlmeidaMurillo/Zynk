import AppRoute from "@/app/_components/AppRoute";
import CompetitionMode from "@/features/competition";

export default function ChallengesPage() {
  return (
    <AppRoute>
      <CompetitionMode mode="challenges" />
    </AppRoute>
  );
}
