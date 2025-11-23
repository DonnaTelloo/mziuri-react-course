// src/components/MatchCard.jsx
import React from "react";

const formatDate = (iso) =>
    new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });

export default function MatchCard({
                                      match: {
                                          league,
                                          date,
                                          time,
                                          stadium,
                                          referee,
                                          homeTeam,
                                          awayTeam,
                                          homeLogo,
                                          awayLogo,
                                          homeScore,
                                          awayScore,
                                          played,
                                          attendance,
                                          manOfTheMatch,
                                          stats,
                                      },
                                  }) {
    const isUpcoming = !played;

    const statPairs = stats
        ? [
            { label: "Possession", value: stats.possession },
            { label: "Shots", value: stats.shots },
            { label: "On Target", value: stats.shotsOnTarget },
            { label: "Fouls", value: stats.fouls },
            { label: "Yellow", value: stats.yellowCards },
            { label: "Red", value: stats.redCards },
        ]
        : [];

    return (
        <article className={`match-card ${isUpcoming ? "upcoming" : ""}`}>
            <header className="match-header">
                <span className="league-pill">{league}</span>
                <span className="date-time">
          {formatDate(date)}
                    {time ? ` · ${time}` : ""}
        </span>
            </header>

            <div className="teams">
                <div className="team">
                    {homeLogo ? <img className="team-logo" src={homeLogo} alt={`${homeTeam} logo`} /> : null}
                    <div className="team-name">{homeTeam}</div>
                </div>

                {played ? (
                    <div className="score" aria-label="final score">
                        {homeScore} : {awayScore}
                    </div>
                ) : (
                    <div className="tag">Upcoming</div>
                )}

                <div className="team">
                    {awayLogo ? <img className="team-logo" src={awayLogo} alt={`${awayTeam} logo`} /> : null}
                    <div className="team-name">{awayTeam}</div>
                </div>
            </div>

            <div className="meta">
                <div className="meta-row">
                    <span className="meta-key">Stadium</span>
                    <span className="meta-val">{stadium || "TBD"}</span>
                </div>
                <div className="meta-row">
                    <span className="meta-key">Referee</span>
                    <span className="meta-val">{referee || "TBD"}</span>
                </div>

                {played ? (
                    <>
                        {typeof attendance === "number" ? (
                            <div className="meta-row">
                                <span className="meta-key">Attendance</span>
                                <span className="meta-val">{attendance.toLocaleString()}</span>
                            </div>
                        ) : null}

                        {manOfTheMatch ? (
                            <div className="meta-row">
                                <span className="meta-key">MOTM</span>
                                <span className="meta-val">{manOfTheMatch}</span>
                            </div>
                        ) : null}
                    </>
                ) : null}
            </div>

            {played && statPairs.length ? (
                <ul className="stat-list">
                    {statPairs.map(({ label, value }) => (
                        <li key={label} className="stat">
                            <span className="stat-key">{label}</span>
                            <span className="stat-val">{value}</span>
                        </li>
                    ))}
                </ul>
            ) : null}

            {!played ? (
                <div className="cta">
                    <button className="btn btn-primary">Set Reminder</button>
                    <button className="btn btn-ghost">Add to Calendar</button>
                </div>
            ) : null}
        </article>
    );
}
