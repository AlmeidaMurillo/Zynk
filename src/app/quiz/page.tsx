import AppRoute from "@/app/_components/AppRoute";
import CompetitionMode from "@/features/competition";

export default function QuizPage() {
  return (
    <AppRoute>
      <CompetitionMode mode="quiz" />
    </AppRoute>
  );
}
