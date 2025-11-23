import MatchList from "./components/MatchList.jsx";
import {matches} from "./data/index.js";
import './style/index.css';

export default function FlashScoreApplication() {
    return (
        <main className="app">
            <MatchList matches={matches} />
        </main>
    );
}