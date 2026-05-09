import AppRoute from "@/app/_components/AppRoute";
import CompetitionMode from "@/features/competition";

export default function GroupPage() {
  return (
    <AppRoute>
      <CompetitionMode mode="group" />
    </AppRoute>
  );
}
