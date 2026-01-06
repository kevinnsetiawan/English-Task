import React from 'react';
import { Link } from 'react-router-dom';

const MemberCard = ({ member }) => {
    return (
        <Link to={`/member/${member.id}`} className="member-card-link">
            <div className="member-card">
                <div className="img-container">
                    <img src={member.photo} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
            </div>
        </Link>
    );
};

export default MemberCard;
