import React from 'react';
import { members } from '../data';
import MemberCard from '../components/MemberCard';
import logo from '../assets/telkom-logo-black.png';
import '../App.css';

const Home = () => {
    return (
        <div className="page-container">
            <header className="hero">
                <img src={logo} alt="Telkom University Logo" className="telkom-logo" />
                <h1 className="title">English Assignment</h1>
                <p className="subtitle">Telkom University Surabaya</p>
                <p className="description">
                    Welcome to our group portfolio. Connect with us to see our work.
                </p>
            </header>

            <section className="members-section">
                <div className="members-grid">
                    {members.map((member) => (
                        <MemberCard key={member.id} member={member} />
                    ))}
                </div>
            </section>

            <footer className="footer">
                <p>© 2024 English Group Assignment. Telkom University Surabaya.</p>
            </footer>
        </div>
    );
};

export default Home;
