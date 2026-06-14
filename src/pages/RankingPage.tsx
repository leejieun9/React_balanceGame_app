import type { RankingType } from "../App";

type RankingPageProps = {
  rankingType: RankingType;
  goTheme: () => void;
  goRetry: () => void;
};

type RankingItem = {
  id: string;
  text: string;
  emoji: string;
  count: number;
};

function getRankingList(storageKey: string) {
  const savedRanking = localStorage.getItem(storageKey);

  if (!savedRanking) {
    return [];
  }

  const rankingMap: Record<string, RankingItem> = JSON.parse(savedRanking);

  return Object.values(rankingMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}

function RankingPage({ rankingType, goTheme, goRetry }: RankingPageProps) {
  const rankingConfig = {
    power: {
      storageKey: "powerRanking",
      rankingTitle: "인기 초능력 랭킹..☆",
      topTitle: (
        <>
          인기 초능력
          <br />
          랭킹..☆
        </>
      ),
      description: "지금까지 선택된 초능력 순위예요.",
      retryButtonText: "초능력 다시하기..☆",
    },
    daily: {
      storageKey: "dailyRanking",
      rankingTitle: "터벅,나애일상 랭킹..☆",
      topTitle: (
        <>
          터벅,나애일상
          <br />
          랭킹..☆
        </>
      ),
      description: "지금까지 선택된 일상 테스트 순위예요.",
      retryButtonText: "일상 테스트 다시하기..☆",
    },
    soju: {
      storageKey: "sojuRanking",
      rankingTitle: "술자리 테스트 랭킹..☆",
      topTitle: (
        <>
          술자리 테스트
          <br />
          랭킹..☆
        </>
      ),
      description: "지금까지 선택된 술자리 테스트 선택 순위예요.",
      retryButtonText: "술자리 다시하기..☆",
    },
    romance: {
      storageKey: "romanceRanking",
      rankingTitle: "로만-스,판ㅌr지 랭킹..☆",
      topTitle: (
        <>
          로만-스,판ㅌr지
          <br />
          랭킹..☆
        </>
      ),
      description: "지금까지 선택된 로맨스 판타지 선택 순위예요.",
      retryButtonText: "로맨스 판타지 다시하기..☆",
    },
    love: {
      storageKey: "loveRanking",
      rankingTitle: "더-Love 랭킹..♡",
      topTitle: (
        <>
          더-Love
          <br />
          랭킹..♡
        </>
      ),
      description: "지금까지 선택된 더-Love 선택 순위예요.",
      retryButtonText: "더-Love 다시하기..♡",
    },
  };

  const currentRanking = rankingConfig[rankingType];
  const rankingList = getRankingList(currentRanking.storageKey);

  return (
    <div className="quiz-screen">
      <button className="top-back-btn" onClick={goTheme}>
        ↜ 테마로
      </button>

      <div className="top-theme-title">{currentRanking.topTitle}</div>

      <div className="ranking-page-box">
        <div className="ranking-page-emoji">🏆</div>

        <h1>{currentRanking.rankingTitle}</h1>

        <p className="ranking-page-subtitle">{currentRanking.description}</p>

        <div className="ranking-page-card">
          {rankingList.length > 0 ? (
            <ol>
              {rankingList.map((item, index) => (
                <li key={item.id}>
                  <span className="ranking-page-rank">{index + 1}위</span>

                  <span className="ranking-page-emoji-small">
                    {item.emoji}
                  </span>

                  <span className="ranking-page-text">{item.text}</span>

                  <span className="ranking-page-count">{item.count}표</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="no-ranking-text">
              아직 랭킹이 없어요..☆
              <br />
              테스트를 먼저 진행해보세요.
            </p>
          )}
        </div>

        <div className="ranking-page-button-box">
          <button className="next-btn" onClick={goRetry}>
            {currentRanking.retryButtonText}
          </button>

          <button className="next-btn" onClick={goTheme}>
            테마로 돌아가기..☆
          </button>
        </div>
      </div>
    </div>
  );
}

export default RankingPage;