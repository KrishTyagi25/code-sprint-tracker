import { useState, useEffect } from "react";

function Analytics() {
    const [sessions, setSessions] = useState([]);

    useEffect(() => {
        const stored = localStorage.getItem("sessions");
        if (stored) {
            setSessions(JSON.parse(stored));;
        }
    }, []);


    const lastSevenDays = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const dateStr = date.toISOString().split("T")[0];

        const dayMinutes = sessions.filter((s) => s.date === dateStr)
            .reduce((acc, curr) => acc + curr.duration, 0);

        lastSevenDays.push({
            date: dateStr,
            minutes: dayMinutes
        });
    }

    const categoryData = sessions.reduce((acc, session) => {
        const { category, duration } = session;

        if (!acc[category]) {
            acc[category] = 0;
        }

        acc[category] += duration;
        return acc;

    }, {})

    const today2 = new Date();
    today2.setHours(0, 0, 0, 0);

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(today2.getDate() - 6);
    oneWeekAgo.setHours(0, 0, 0, 0);

    const weeklySessions = sessions.filter((session) => {
        const sessionDate = new Date(session.date);
        sessionDate.setHours(0, 0, 0, 0);

        return sessionDate >= oneWeekAgo && sessionDate <= today2;
    });

    const weeklyMinutes = weeklySessions.reduce(
        (acc, session) => acc + session.duration,
        0
    );

    const weeklyHours = (weeklyMinutes / 60).toFixed(1);


    const maxMinutes = Math.max(...Object.values(categoryData), 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const last7Days = new Date();
    last7Days.setDate(today.getDate() - 6);

    const weeklyData = sessions
        .filter((session) => {
            const sessionDate = new Date(session.date);
            sessionDate.setHours(0, 0, 0, 0);
            return sessionDate >= last7Days;
        })
        .reduce((acc, session) => {
            const date = session.date;

            if (!acc[date]) {
                acc[date] = 0
            }
            acc[date] += session.duration;
            return acc;
        }, {});

    return (
<div className="min-h-screen w-full px-4 sm:px-6 lg:px-10 py-6 bg-gray-100 dark:bg-zinc-900 text-black dark:text-white transition-all duration-300">            <h1 className="text-black dark:text-white text-3xl font-semibold mb-8">Analytics</h1>
            <div className="bg-white dark:bg-zinc-800 shadow-md p-6 rounded-xl mb-8 shadow-md">
                <h2 className="text-black dark:text-white text-lg font-semibold mb-4">
                    Weekly Summary 📅
                </h2>

<div className="flex flex-col sm:flex-row justify-between gap-6">                    <div>
                        <p className="text-black dark:text-white text-zinc-400 text-sm">Total Sessions</p>
                        <p className="text-black dark:text-white text-2xl font-bold">{weeklySessions.length}</p>
                    </div>

                    <div>
                        <p className="text-black dark:text-white text-zinc-400 text-sm">Total Hours</p>
                        <p className="text-black dark:text-white text-2xl font-bold">{weeklyHours} hrs</p>
                    </div>
                </div>
            </div>

            {sessions.length === 0 ? (
                <div className="bg-white dark:bg-zinc-800 shadow-md p-10 rounded-xl text-center">
                    No Data Available📊
                </div>
            ) : (
                <div className="space-y-4">
                    {Object.entries(categoryData).map(([category, minutes]) => {
                        const percentage = (minutes / maxMinutes) * 100;
                        return (
                            <div
                                key={category}
                                className="bg-white dark:bg-zinc-800 shadow-md p-4 rounded-lg"
                            >
                                <div className="flex justify-between text-black dark:text-white">
                                    <span>{category}</span>
                                    <span>{(minutes / 60).toFixed(1)} hrs</span>
                                </div>
                                <div className="w-full bg-zinc-700 h-3 rounded-full">
                                    <div
                                        className="bg-blue-500 h-3 rounded-full transition-all"
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        );
                    })}


                    <div className="mt-10">
                        <h2 className="text-black dark:text-white text-xl font-semibold mb-4">
                            Last 7 Days Activity 📈
                        </h2>

                        <div className="space-y-3">
                            {lastSevenDays.map((day)=>(
                                <div key={day.date}>
                                    <div className="flex justify-between text-black dark:text-white text-sm mb-1">
                                        <span>{day.date}</span>
                                        <span>{(day.minutes/60).toFixed(1)} hrs</span>
                                    </div>
                                    <div className="w-full bg-zinc-700 h-3 rounded">
                                        <div
                                        className="bg-blue-500 h-3 rounded"
                                        style={{
                                            width: `${Math.min(day.minutes,300)}px`
                                        }}
                                        ></div>
                                    </div>
                                </div>
                            ))
                            }
                        </div>
                    </div>


                    <h2 className="text-xl text-black dark:text-white font-semibold mt-10 mb-4">
                        Weekly Breakdown
                    </h2>

                    <div className="space-y-3">
                        {Object.entries(weeklyData).map(([date, minutes]) => (
                            <div
                                key={date}
                                className="bg-white dark:bg-zinc-800 shadow-md text-black dark:text-white p-4 rounded-lg flex justify-between"
                            >
                                <span>{date}</span>
                                <span>{(minutes / 60).toFixed(1)} hrs</span>
                            </div>
                        ))}
                    </div>

                </div>


            )}

        </div>
    );
}

export default Analytics;