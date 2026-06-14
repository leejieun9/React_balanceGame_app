import { useState } from "react";

type ThemePageProps = {
  goPowerQuiz: () => void;
  goDailyQuiz: () => void;
  goSoju: () => void;
  goRomanceFantasy: () => void;
  goLove: () => void;
};

type ThemeItem = {
  id: string;
  title: string;
  keywords: string[];
  small?: boolean;
  onClick?: () => void;
};

function ThemePage({
  goPowerQuiz,
  goDailyQuiz,
  goSoju,
  goRomanceFantasy,
  goLove,
}: ThemePageProps) {
  const [searchText, setSearchText] = useState("");

  const themes: ThemeItem[] = [
    {
      id: "romanceFantasy",
      title: "로만-스,판ㅌr지",
      keywords: ["로맨스", "판타지", "로만스", "사랑", "마법"],
      onClick: goRomanceFantasy,
    },
    {
      id: "love",
      title: "더-Love..♡",
      keywords: ["love", "러브", "사랑", "연애", "더러브"],
      onClick: goLove,
    },
    {
      id: "daily",
      title: "터벅,나애일상",
      keywords: ["일상", "나애일상", "터벅", "데일리", "생활"],
      onClick: goDailyQuiz,
    },
    {
      id: "power",
      title: "초오오능력",
      keywords: ["초능력", "능력", "파워", "power", "super"],
      onClick: goPowerQuiz,
    },
    {
      id: "soju",
      title: "넌무슨테스트하자는말을술먹을때하니?",
      keywords: ["술", "술자리", "소주", "테스트", "질문", "취중"],
      small: true,
      onClick: goSoju,
    },
  ];

  const filteredThemes = themes.filter((theme) => {
    const searchTarget = [theme.title, ...theme.keywords]
      .join(" ")
      .toLowerCase();

    return searchTarget.includes(searchText.toLowerCase());
  });

  return (
    <div className="theme-screen">
      <div className="theme-bg-star star-1">✦</div>
      <div className="theme-bg-star star-2">✧</div>
      <div className="theme-bg-star star-3">✦</div>
      <div className="theme-moon">☾</div>

      <h1 className="theme-title">THEME..☆</h1>

      <div className="theme-panel">
        <div className="panel-top-deco">✦</div>

        <input
          className="theme-search"
          type="text"
          placeholder="주제 검색하기..☆"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        {filteredThemes.length > 0 ? (
          filteredThemes.map((theme) => (
            <button
              key={theme.id}
              className={`theme-btn ${theme.small ? "small" : ""}`}
              onClick={theme.onClick}
            >
              <span className="btn-sparkle">✧</span>
              <span>{theme.title}</span>
              <span className="btn-sparkle">✧</span>
            </button>
          ))
        ) : (
          <p className="no-theme-text">검색된 주제가 없어요..☆</p>
        )}
      </div>

      <div className="theme-castle">♜</div>
    </div>
  );
}

export default ThemePage;