import AppRoute from "@/app/_components/AppRoute";
import CompetitionMode from "@/features/competition";

export default function LivePage() {
  return (
    <AppRoute>
      <CompetitionMode mode="live" />
    </AppRoute>
  );
}
