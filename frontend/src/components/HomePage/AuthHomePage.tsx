import axios from "axios";
import { useEffect, useState } from "react";
import MyInformation from "../../MyInformation";
import "./AuthHomePage.css";

export interface IGetUserList {
    _id: string;
    name: string;
    email: string;
    passsord: string;
    role: string;
    __v: number;
}

function AuthHomePage() {
    const [users, setUsers] = useState<IGetUserList[]>([]);

    useEffect(() => {
        const accessToken = localStorage.getItem("accessToken");
        if (accessToken) return;
        async function fetchData(){
            axios
            .get("https://localhost:3000/users/list", {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })
            .then((response) => {
                const userList: IGetUserList[] = response?.data?.users;
                setUsers(userList || []);
            })
            .catch((error) => {
                alert("Error fetching users");
            });
        }
        fetchData();
    }, []);

    return (
        <div className="home-background">

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Welcome to City Central Library</h1>
                    <p>Discover, Learn, and Grow with thousands of books and resources.</p>
                    <div className="hero-buttons">
                        <a href="/register" className="btn register-btn">Register</a>
                        <a href="/login" className="btn login-btn">Login</a>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="feature-card">
                    <h2>📚 Extensive Collection</h2>
                    <p>Thousands of books, journals, and e-resources for all learners.</p>
                </div>
                <div className="feature-card">
                    <h2>🖥️ Digital Access</h2>
                    <p>Access e-books and journals online anytime, anywhere.</p>
                </div>
                <div className="feature-card">
                    <h2>🌟 Comfortable Spaces</h2>
                    <p>Study and reading areas designed for maximum comfort.</p>
                </div>
                <div className="feature-card">
                    <h2>🎯 Community Events</h2>
                    <p>Join workshops, book clubs, and learning sessions.</p>
                </div>
            </section>

            {/* User List Section */}
            <section className="user-list-section">
                <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Our Users</h2>
                <div className="users-container">
                    {users?.map((user, index) => (
                        <MyInformation 
                            key={index}
                            email={user?.email}
                            name={user?.name} 
                            id={0}
                        />
                    ))}
                </div>
            </section>

        </div>
    );
}

export default AuthHomePage;
