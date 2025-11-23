// src/components/MatchList.jsx
import React from "react";
import MatchCard from "./MatchCard.jsx";

export default function MatchList({ matches = [] }) {
    return (
        <section className="match-list">
            {matches.map((match, index) => (
                <MatchCard key={match.id} match={match} />
            ))}
        </section>
    );
}
