import { useState } from "react";

function AddSessionModal({ isOpen, onClose, onSave }) {
    const [duration, setDuration] = useState("");
    const [category, setCategory] = useState("DSA");
    const [date, setDate] = useState("");
    const [notes, setNotes] = useState("");
    if (!isOpen) return null;


    const handleSave = () => {
        const newSession = {
            id: Date.now(),
            duration: Number(duration),
            category,
            date,
            notes,
        };
        if (!duration || !date) {
    alert("Please fill duration and date");
    return;
}

        console.log("New Session:", newSession);

        onSave(newSession);
        setDuration("");
        setCategory("DSA");
        setDate("");
        setNotes("");
        onClose();
    }






    return (
        <div className="animate-fadeIn fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">

            <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl w-full max-w-md mx-4 shadow-xl transition-all duration-300">                <h2 className="text-xl font-semibold mb-4">
                Add Coding Session
            </h2>

                <div className="mb-4">
                    <label className="block text-sm mb-1">Duration (minutes)</label>
                    <input
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full p-2 rounded-md bg-white dark:bg-zinc-700 border border-gray-300 dark:border-zinc-600 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div className=" mb-4">
                    <label className="block text-sm mb-1">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className=" w-full p-2 rounded-md bg-white dark:bg-zinc-700 border border-gray-300 dark:border-zinc-600 focus:ring-2 focus:ring-blue-500 outline-none">
                        <option>DSA</option>
                        <option>Development</option>
                        <option>Revision</option>
                    </select>
                </div>

                <div className="mb-4">
                    <label className="block text-sm mb-1">Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full p-2 rounded-md bg-white dark:bg-zinc-700 border border-gray-300 dark:border-zinc-600 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm mb-1">Notes</label>
                    <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className=" w-full p-2 rounded-md bg-white dark:bg-zinc-700 border border-gray-300 dark:border-zinc-600 focus:ring-2 focus:ring-blue-500 outline-none"
                        rows="3"
                    />
                </div>
                <div className="flex justify-end gap-3 mt-4">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-white dark:bg-zinc-700 border border-gray-300 dark:border-zinc-600 focus:ring-2 focus:ring-blue-500 rounded-lg hover:bg-zinc-500 transition"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition"
                    >
                        Save
                    </button>
                </div>

            </div>


        </div>

    )
}

export default AddSessionModal;