import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch("/api/v1/users/current-user", {
                    credentials: "include",
                });
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.data);
                } else {
                    console.error("Failed to fetch user profile");
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchProfile();
    }, []);

    if (!user)
        return <p className="text-center mt-10 text-red-600">No user found.</p>;

    return (
        <div className="max-w-xl mx-auto mt-25 bg-white shadow-lg rounded-xl p-6 text-center">
            <h2 className="text-2xl font-semibold">Welcome {user.fullName}</h2>
            <p className="text-gray-700 mt-2">Username: {user.username}</p>
            <p className="text-gray-700">Email: {user.email}</p>
            <p className="text-sm text-gray-500 mt-2">
                Member since: {new Date(user.createdAt).toLocaleDateString()}
            </p>

            <div className="mt-6 flex gap-4 justify-center">
                <button
                    onClick={() => navigate("/update-account")}
                    className="px-4 py-2 text-white rounded-md bg-gradient-to-br from-[#232526] to-[#414345] hover:from-[#313435] hover:to-[#54575a] transition cursor-pointer"
                >
                    Update Account Details
                </button>
                <button
                    onClick={() => navigate("/change-password")}
                    className="px-4 py-2 text-white rounded-md bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition cursor-pointer"
                >
                    Change Current Password
                </button>
            </div>
        </div>
    );
}
