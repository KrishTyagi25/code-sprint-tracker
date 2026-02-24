import { useState, useEffect } from "react";
import AddSessionModal from "../components/session/AddSessionModal";

function Dashboard() {
    const [isOpen, setIsOpen] = useState(false);
    const [hoverDay, setHoveredDay] = useState(null);
    const [sessions, setSessions] = useState(() => {
        const stored = localStorage.getItem("sessions");
        return stored ? JSON.parse(stored) : [];
    });

    console.log("Sessions:", sessions);









    const totalMinutes = sessions.reduce(
        (acc, curr) => acc + curr.duration,
        0
    );
    const totalHours = (totalMinutes / 60).toFixed(1);


    const today = new Date().toISOString().split("T")[0];

    const todayMinutes = sessions
        .filter((s) => s.date === today)

        .reduce((acc, curr) => acc + curr.duration, 0);

    const todayHours = (todayMinutes / 60).toFixed(1);



    const getCurrentStreak = () => {
        if (sessions.length === 0) return 0;


        const uniqueDates = [
            ...new Set(sessions.map((s) => s.date))
        ];

        const sortedDates = uniqueDates
            .map(date => new Date(date))
            .sort((a, b) => b - a);

        let streak = 0;
        let currentDate = new Date();

        currentDate.setHours(0, 0, 0, 0)

        for (let i = 0; i < sortedDates.length; i++) {
            const sessionDate = new Date(sortedDates[i]);
            sessionDate.setHours(0, 0, 0, 0);

            const diff =
                (currentDate - sessionDate) / (1000 * 60 * 60 * 24);


            if (diff === 0) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);



            } else if (diff === 1) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);

            } else {
                break;
            }
        }
        return streak;
    };
    const currentStreak = getCurrentStreak();

    useEffect(() => {
        localStorage.setItem("sessions", JSON.stringify(sessions));
    }, [sessions]);



    /*Delete Session*/

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure want to delete this session?"
        );

        if (!confirmDelete) return;
        const updatedSessions = sessions.filter(
            (session) => session.id !== id
        );

        setSessions(updatedSessions);

    }

    const last30Days = [];

    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const dateStr = date.toISOString().split("T")[0];

        const dayMinutes = sessions
            .filter((s) => s.date === dateStr)
            .reduce((acc, curr) => acc + curr.duration, 0);

        last30Days.push({
            date: dateStr,
            minutes: dayMinutes
        })
    }

    return (

        <div className="min-h-screen w-full bg-gray-100 dark:bg-zinc-900 text-black dark:text-white transition-all duration-300">

            <div className="w-full px-4 sm:px-6 lg:px-10 py-6">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-semibold">
                        Dashboard
                    </h1>

                    <button
                        onClick={() => setIsOpen(true)}
                        className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 text-white">
                        <span>+</span>
                        Add Session
                    </button>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Card 1 */}
                    <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
                        <p className="text-sm text-gray-600 dark:text-zinc-400">
                            Total Hours
                        </p>
                        <h2 className="text-3xl font-bold mt-2">
                            {totalHours} hrs
                        </h2>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
                        <p className="text-sm text-gray-600 dark:text-zinc-400">
                            Today Hours
                        </p>
                        <h2 className="text-3xl font-bold mt-2">
                            {todayHours} hrs
                        </h2>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
                        <p className="text-sm text-gray-600 dark:text-zinc-400">
                            Current Streak 🔥
                        </p>
                        <h2 className="text-3xl font-bold mt-2">
                            {currentStreak} days
                        </h2>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
                        <p className="text-sm text-gray-600 dark:text-zinc-400">
                            Total Sessions
                        </p>
                        <h2 className="text-3xl font-bold mt-2">
                            {sessions.length}
                        </h2>
                    </div>
                </div>

                {/* Streak Calendar */}
                <div className="mt-12">
                    <h2 className="text-xl font-semibold mb-4">
                        30 Day Coding Streak 🔥
                    </h2>

                    <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
                        {last30Days.map((day) => {
                            let bgColor = "bg-zinc-300 dark:bg-zinc-700";

                            if (day.minutes > 0 && day.minutes <= 60)
                                bgColor = "bg-green-500";
                            else if (day.minutes > 60 && day.minutes <= 120)
                                bgColor = "bg-green-600";
                            else if (day.minutes > 120)
                                bgColor = "bg-green-700";

                            return (
                                <div
                                    key={day.date}
                                    className="relative"
                                    onMouseEnter={() => setHoveredDay(day)}
                                    onMouseLeave={() => setHoveredDay(null)}
                                >
                                    <div
                                        className={`w-8 h-8 rounded ${bgColor}`}
                                    ></div>

                                    {hoverDay?.date === day.date && (
                                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-400 text-xs px-3 py-1 rounded-md shadow-lg whitespace-nowrap">
                                            {day.date} • {day.minutes} mins
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Sessions List */}
                <div className="mt-10">
                    {sessions.length === 0 ? (
                        <div className="bg-gray-100 dark:bg-zinc-800 p-10 rounded-xl text-center shadow-md">
                            <h2 className="text-xl font-semibold mb-3">
                                No sessions yet 🚀
                            </h2>
                            <p className="text-gray-600 dark:text-zinc-400">
                                Start tracking your coding journey and build your streak!
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {sessions.map((session) => (
                                <div
                                    key={session.id}
className="bg-white dark:bg-zinc-800 p-4 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-3 shadow"                                >
                                    <div>
                                        <p className="font-medium">
                                            {session.category}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-zinc-400">
                                            {session.duration} mins • {session.date}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() =>
                                            setSessions(
                                                sessions.filter((s) => s.id !== session.id)
                                            )
                                        }
                                        className="text-red-500 hover:text-red-400"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <AddSessionModal
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    onSave={(session) =>
                        setSessions((prev) => [...prev, session])
                    }
                />
            </div>
        </div>

    );
}

export default Dashboard;
