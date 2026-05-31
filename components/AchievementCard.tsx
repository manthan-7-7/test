export default function AchievementCard() {
  return (
    <div className="bg-white rounded-3xl p-6 border shadow-sm">
      <h2 className="font-bold text-xl mb-4">
        Achievements
      </h2>

      <ul className="space-y-3">
        <li>🏆 Top 5% Student</li>
        <li>🔥 12 Day Streak</li>
        <li>⭐ 4500 VedaXP Earned</li>
      </ul>
    </div>
  );
}