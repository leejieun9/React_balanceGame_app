import { useState } from "react";
import "./App.css";

import IntroPage from "./pages/IntroPage";
import ThemePage from "./pages/ThemePage";
import PowerQuizPage from "./pages/PowerQuizPage";
import DailyQuizPage from "./pages/dailyQuizPage";
import RankingPage from "./pages/RankingPage";
import Soju from "./pages/Soju";
import RomanceFantasyPage from "./pages/RomanceFantasyPage";
import LovePage from "./pages/LovePage";

export type Page =
  | "intro"
  | "theme"
  | "powerQuiz"
  | "dailyQuiz"
  | "soju"
  | "romanceFantasy"
  | "love"
  | "powerRanking"
  | "dailyRanking"
  | "sojuRanking"
  | "romanceRanking"
  | "loveRanking";

export type RankingType = "power" | "daily" | "soju" | "romance" | "love";

function App() {
  const [page, setPage] = useState<Page>("intro");

  return (
    <div className="app">
      {page === "intro" && <IntroPage goTheme={() => setPage("theme")} />}

      {page === "theme" && (
        <ThemePage
          goPowerQuiz={() => setPage("powerQuiz")}
          goDailyQuiz={() => setPage("dailyQuiz")}
          goSoju={() => setPage("soju")}
          goRomanceFantasy={() => setPage("romanceFantasy")}
          goLove={() => setPage("love")}
        />
      )}

      {page === "powerQuiz" && (
        <PowerQuizPage
          goTheme={() => setPage("theme")}
          goRanking={() => setPage("powerRanking")}
        />
      )}

      {page === "dailyQuiz" && (
        <DailyQuizPage
          goTheme={() => setPage("theme")}
          goRanking={() => setPage("dailyRanking")}
        />
      )}

      {page === "soju" && (
        <Soju
          goTheme={() => setPage("theme")}
          goRanking={() => setPage("sojuRanking")}
        />
      )}

      {page === "romanceFantasy" && (
        <RomanceFantasyPage
          goTheme={() => setPage("theme")}
          goRanking={() => setPage("romanceRanking")}
        />
      )}

      {page === "love" && (
        <LovePage
          goTheme={() => setPage("theme")}
          goRanking={() => setPage("loveRanking")}
        />
      )}

      {page === "powerRanking" && (
        <RankingPage
          rankingType="power"
          goTheme={() => setPage("theme")}
          goRetry={() => setPage("powerQuiz")}
        />
      )}

      {page === "dailyRanking" && (
        <RankingPage
          rankingType="daily"
          goTheme={() => setPage("theme")}
          goRetry={() => setPage("dailyQuiz")}
        />
      )}

      {page === "sojuRanking" && (
        <RankingPage
          rankingType="soju"
          goTheme={() => setPage("theme")}
          goRetry={() => setPage("soju")}
        />
      )}

      {page === "romanceRanking" && (
        <RankingPage
          rankingType="romance"
          goTheme={() => setPage("theme")}
          goRetry={() => setPage("romanceFantasy")}
        />
      )}

      {page === "loveRanking" && (
        <RankingPage
          rankingType="love"
          goTheme={() => setPage("theme")}
          goRetry={() => setPage("love")}
        />
      )}
    </div>
  );
}

export default App;