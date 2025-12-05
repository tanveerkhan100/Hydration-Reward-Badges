import React, { useState } from "react";
import "./App.css";

export default function HydrationRewardBadges() {
  const [inputs, setInputs] = useState({
    dailyIntake: "",
    goal: 2000,
    streak: 0,
    morningHydration: false,
    avoidedDehydrators: false,
  });

  const [badges, setBadges] = useState([]);

  const inputBase =
    "w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm";

  const handle = (field, value) =>
    setInputs((prev) => ({ ...prev, [field]: value }));

  const badgeList = {
    starter: {
      name: "💧 Hydration Beginner",
      description: "You logged your hydration — the journey begins!",
    },
    goalCrusher: {
      name: "🏆 Goal Crusher",
      description: "You met or exceeded your daily water goal!",
    },
    consistency: {
      name: "🔥 Consistency Master",
      description: "You’ve built a hydration streak — keep going!",
    },
    morningHero: {
      name: "🌅 Morning Hydrator",
      description: "You rehydrated early to kickstart your day.",
    },
    cleanHydrator: {
      name: "🍋 Clean Hydrator",
      description: "You avoided sugary dehydrating drinks today!",
    },
    elite: {
      name: "💠 Hydration Elite",
      description: "Perfect hydration behaviors across multiple categories!",
    },
  };

  const calculateBadges = () => {
    const earned = [];
    const { dailyIntake, goal, streak, morningHydration, avoidedDehydrators } =
      inputs;

    // Always award the starter badge
    earned.push(badgeList.starter);

    if (Number(dailyIntake) >= Number(goal)) {
      earned.push(badgeList.goalCrusher);
    }

    if (streak >= 3 && streak < 7) {
      earned.push(badgeList.consistency);
    }

    if (streak >= 7) {
      earned.push({
        name: "🌊 7-Day Hydration Beast",
        description: "One full week of excellence!",
      });
    }

    if (morningHydration) {
      earned.push(badgeList.morningHero);
    }

    if (avoidedDehydrators) {
      earned.push(badgeList.cleanHydrator);
    }

    // Elite badge for completing 4+ behaviors
    if (earned.length >= 4) {
      earned.push(badgeList.elite);
    }

    setBadges(earned);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold text-center mb-2">
          Hydration Reward Badges
        </h2>
        <p className="text-gray-500 text-xs text-center mb-5">
          Earn badges based on your hydration habits.
        </p>

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Today's Water Intake (ml)</label>
            <input
              type="number"
              placeholder="e.g. 1800"
              className={inputBase}
              value={inputs.dailyIntake}
              onChange={(e) => handle("dailyIntake", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Your Daily Hydration Goal (ml)</label>
            <input
              type="number"
              placeholder="e.g. 2000"
              className={inputBase}
              value={inputs.goal}
              onChange={(e) => handle("goal", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Hydration Streak (days)</label>
            <input
              type="number"
              placeholder="e.g. 3"
              className={inputBase}
              value={inputs.streak}
              onChange={(e) => handle("streak", e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={inputs.morningHydration}
              onChange={(e) => handle("morningHydration", e.target.checked)}
            />
            <label className="text-sm">Drank water within 30 min of waking</label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={inputs.avoidedDehydrators}
              onChange={(e) => handle("avoidedDehydrators", e.target.checked)}
            />
            <label className="text-sm">Avoided soda / sugary drinks today</label>
          </div>

          <button
            onClick={calculateBadges}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm"
          >
            Show My Badges
          </button>
        </div>

        {/* Result */}
        {badges.length > 0 && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <h3 className="text-lg font-medium mb-2 text-center">
              🎉 Your Earned Badges
            </h3>

            <div className="space-y-3">
              {badges.map((badge, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 border border-gray-200 p-3 rounded-md bg-white shadow-sm"
                >
                  <span className="text-2xl">{badge.name.split(" ")[0]}</span>
                  <div>
                    <p className="font-semibold text-sm">{badge.name}</p>
                    <p className="text-xs text-gray-600">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-gray-400 mt-3 text-center">
              Come back daily to earn streaks and unlock rare badges!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
