import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { members } from '../data';
import TaskList from '../components/TaskList';
import '../App.css';

const MemberDetail = () => {
    const { id } = useParams();
    const member = members.find((m) => m.id === parseInt(id));

    if (!member) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="page-container">
            <div className="nav-header">
                <Link to="/" className="back-link">
                    &larr; Back to Team
                </Link>
            </div>

            <div className="member-profile-header">
                <div className="profile-img-large">
                    <img src={member.photo} alt={member.name} />
                </div>
                <div className="profile-info">
                    <h1>{member.name}</h1>
                    <p className="role">{member.role}</p>
                </div>
            </div>

            <TaskList tasks={member.tasks} memberName={member.name} />

            <footer className="footer">
                <p>© 2024 English Group Assignment. Telkom University Surabaya.</p>
            </footer>
        </div>
    );
};

export default MemberDetail;
