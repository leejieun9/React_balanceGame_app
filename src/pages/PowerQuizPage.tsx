import { useMemo, useState } from "react";

type PowerQuizPageProps = {
  goTheme: () => void;
  goRanking: () => void;
};

type PowerOption = {
  id: string;
  text: string;
  emergency: {
    emoji: string;
    title: string;
    text: string;
  };
};

type RankingItem = {
  id: string;
  text: string;
  emoji: string;
  count: number;
};

const powerOptions: PowerOption[] = [
  {
    id: "hair",
    text: "1분간 숨 참으면 빠져야 할 머리카락이 안 빠짐..☆",
    emergency: {
      emoji: "💇",
      title: "돌발 조건!!!",
      text: "단 한 가닥만 안 빠짐",
    },
  },
  {
    id: "mind",
    text: "사람 마음을 읽을 수 있는 능력..☆",
    emergency: {
      emoji: "🧠",
      title: "돌발 조건!!!",
      text: "근데 상대방도..\n내가 마음을 읽었다는 걸 바로 눈치챈다.",
    },
  },
  {
    id: "fly",
    text: "빨리 날아다닐 수 있다..☆",
    emergency: {
      emoji: "🚀",
      title: "돌발 조건!!!",
      text: "근데 날아다니는 속도는 빠르지만..\n교통법규 지켜야 함.",
    },
  },
  {
    id: "stairs",
    text: "계단 1개 오를 때마다 수명이 늘어남..☆",
    emergency: {
      emoji: "🪜",
      title: "돌발 조건!!!",
      text: "근데 계단을 1개 오를 때마다..\n수명이 0.0001초씩 늘어난다.",
    },
  },
  {
    id: "teleport",
    text: "원하는 곳으로 순간이동 가능..☆",
    emergency: {
      emoji: "🌀",
      title: "돌발 조건!!!",
      text: "근데 이동할 때마다..\n신발 한 짝이 랜덤으로 사라진다.",
    },
  },
  {
    id: "invisible",
    text: "하루에 1분 동안 투명인간 가능..☆",
    emergency: {
      emoji: "👻",
      title: "돌발 조건!!!",
      text: "근데 투명해지는 동안..\n옷은 그대로 보인다.",
    },
  },
  {
    id: "cat",
    text: "고양이랑 대화할 수 있음..☆",
    emergency: {
      emoji: "🐱",
      title: "돌발 조건!!!",
      text: "근데 고양이가 하는 말은..\n대부분 주인 욕하는 말이다.",
    },
  },
  {
    id: "weather",
    text: "내 기분에 따라 날씨가 바뀜..☆",
    emergency: {
      emoji: "☔",
      title: "돌발 조건!!!",
      text: "근데 우울하면..\n내 머리 위에만 비가 온다.",
    },
  },
  {
    id: "flower",
    text: "땀냄새를 꽃향기로 바꾸는 능력..☆",
    emergency: {
      emoji: "🌸",
      title: "돌발 조건!!!",
      text: "근데 꽃인 줄 알고 벌들이 꼬인다.",
    },
  },
  {
    id: "shoutTeleport",
    text: "텔레포트!! 라고 크게 외치면 원하는 방향으로 이동함..☆",
    emergency: {
      emoji: "🌀",
      title: "돌발 조건!!!",
      text: "100데시벨이 넘어야 20cm 이동함.",
    },
  },
  {
    id: "mosquito",
    text: "모기 퇴치 능력..☆",
    emergency: {
      emoji: "🦟",
      title: "돌발 조건!!!",
      text: "단, 몸에서 평생 모기향 냄새가 난다.",
    },
  },
  {
    id: "plant",
    text: "식물과 대화할 수 있는 능력..☆",
    emergency: {
      emoji: "🌿",
      title: "돌발 조건!!!",
      text: "근데 식물이 24시간 쉬지 않고 떠듦.",
    },
  },
  {
    id: "time",
    text: "시간을 되돌릴 수 있는 능력..☆",
    emergency: {
      emoji: "⏳",
      title: "돌발 조건!!!",
      text: "근데 무조건 군입대 전으로 돌아감.",
    },
  },
  {
    id: "rice",
    text: "잡곡밥을 먹을 때 잡곡과 밥을 분리할 수 있음..☆",
    emergency: {
      emoji: "🍚",
      title: "돌발 조건!!!",
      text: "단, 잡곡만 먹어야 함.",
    },
  },
  {
    id: "birthday",
    text: "모든 사람이 내 생일을 알고 축하해줌..☆",
    emergency: {
      emoji: "🎂",
      title: "돌발 조건!!!",
      text: "단, 생일 선물은 없고 모든 사람에게 생일빵을 맞음.",
    },
  },
  {
    id: "money",
    text: "모든 사람의 재산을 1%씩 가질 수 있음..☆",
    emergency: {
      emoji: "💸",
      title: "돌발 조건!!!",
      text: "단, 부채도 1%씩 가져가야 함.",
    },
  },
  {
    id: "insect",
    text: "모든 곤충과 대화할 수 있는 능력..☆",
    emergency: {
      emoji: "🐞",
      title: "돌발 조건!!!",
      text: "단, 곤충이 친해지려고 나를 찾아옴.",
    },
  },
  {
    id: "water",
    text: "눈물을 음료수로 바꿀 수 있는 능력..☆",
    emergency: {
      emoji: "💧",
      title: "돌발 조건!!!",
      text: "단, 탄산도 느껴져서 눈이 따가움.",
    },
  },
  {
    id: "book",
    text: "책을 읽으면 그 책의 내용이 머리에 저장됨..☆",
    emergency: {
      emoji: "📚",
      title: "돌발 조건!!!",
      text: "단, 원하는 내용을 읽으려면 첫 목차부터 차례대로 기억해야 함.",
    },
  },
  {
    id: "discount",
    text: "상품을 구매할 때 상품가격의 0 하나 빼서 결제할 수 있다..☆",
    emergency: {
      emoji: "🏷️",
      title: "돌발 조건!!!",
      text: "단, 상품의 무게가 100kg 늘어난다.",
    },
  },
];

function shuffleArray<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function makeRandomPairs(options: PowerOption[]) {
  const shuffled = shuffleArray(options);
  const pairs: PowerOption[][] = [];

  for (let i = 0; i < shuffled.length - 1; i += 2) {
    pairs.push([shuffled[i], shuffled[i + 1]]);
  }

  return pairs;
}

function getResultTitle(selectedOptions: PowerOption[]) {
  const selectedIds = selectedOptions.map((option) => option.id);

  if (
    selectedIds.includes("money") ||
    selectedIds.includes("discount") ||
    selectedIds.includes("mind")
  ) {
    return {
      title: "은근 욕심 많은 타입..☆",
      description:
        "쓸데없는 능력이라도 이득이 보이면 일단 고르는 편이에요.",
      emoji: "💸",
    };
  }

  if (
    selectedIds.includes("cat") ||
    selectedIds.includes("plant") ||
    selectedIds.includes("insect")
  ) {
    return {
      title: "세상과 대화하고 싶은 타입..☆",
      description:
        "사람뿐만 아니라 고양이, 식물, 곤충까지 말을 걸고 싶은 호기심 많은 타입이에요.",
      emoji: "🐱",
    };
  }

  if (
    selectedIds.includes("teleport") ||
    selectedIds.includes("shoutTeleport") ||
    selectedIds.includes("fly")
  ) {
    return {
      title: "어디론가 떠나고 싶은 타입..☆",
      description:
        "가만히 있는 것보다 이동하고 탈출하는 능력에 끌리는 타입이에요.",
      emoji: "🌀",
    };
  }

  return {
    title: "쓸데없지만 귀여운 능력 수집가..☆",
    description:
      "실용성은 애매하지만 묘하게 갖고 싶은 능력들을 고르는 타입이에요.",
    emoji: "🔮",
  };
}

function saveRankingVotes(options: PowerOption[]) {
  const savedRanking = localStorage.getItem("powerRanking");

  const rankingMap: Record<string, RankingItem> = savedRanking
    ? JSON.parse(savedRanking)
    : {};

  options.forEach((option) => {
    if (rankingMap[option.id]) {
      rankingMap[option.id].count += 1;
    } else {
      rankingMap[option.id] = {
        id: option.id,
        text: option.text,
        emoji: option.emergency.emoji,
        count: 1,
      };
    }
  });

  localStorage.setItem("powerRanking", JSON.stringify(rankingMap));
}

function PowerQuizPage({ goTheme, goRanking }: PowerQuizPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<PowerOption | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<PowerOption[]>([]);
  const [isResultPage, setIsResultPage] = useState(false);

  const randomPairs = useMemo(() => {
    return makeRandomPairs(powerOptions);
  }, []);

  const currentPair = randomPairs[currentIndex];
  const result = getResultTitle(selectedOptions);

  const handleOptionClick = (option: PowerOption) => {
    setSelectedOption(option);
  };

  const goNextQuestion = () => {
    if (!selectedOption) return;

    const nextSelectedOptions = [...selectedOptions, selectedOption];

    setSelectedOptions(nextSelectedOptions);
    setSelectedOption(null);

    if (currentIndex < randomPairs.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      saveRankingVotes(nextSelectedOptions);
      setIsResultPage(true);
    }
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setSelectedOptions([]);
    setIsResultPage(false);
  };

  if (isResultPage) {
    return (
      <div className="quiz-screen">
        <button className="top-back-btn" onClick={goTheme}>
          ↜ 테마로
        </button>

        <div className="top-theme-title">
          초오오능력
          <br />
          결과..☆
        </div>

        <div className="result-box">
          <div className="result-emoji">{result.emoji}</div>

          <h1>당신의 초능력 취향은..</h1>

          <div className="result-main-row">
            <div className="result-card">
              <h2>{result.title}</h2>
              <p>{result.description}</p>
            </div>

            <div className="selected-list">
              <h3>내가 고른 초능력</h3>

              <ol>
                {selectedOptions.map((option, index) => (
                  <li key={`${option.id}-${index}`}>
                    <span className="selected-emoji">
                      {option.emergency.emoji}
                    </span>
                    <span>{option.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="result-button-box">
            <button className="next-btn" onClick={restartQuiz}>
              다시 테스트하기..☆
            </button>

            <button className="next-btn" onClick={goRanking}>
              인기 랭킹 보기..☆
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-screen">
      <button className="top-back-btn" onClick={goTheme}>
        ↜ 뒤로가기
      </button>

      <div className="top-theme-title">
        초오오능력
        <br />
        테스트..☆
      </div>

      <div className="quiz-box">
        <div className="quiz-count">
          {currentIndex + 1} / {randomPairs.length}
        </div>

        <h1>둘 중 하나만 고른다면..</h1>

        <div className="quiz-answer-box">
          <button
            className={`quiz-answer-btn ${
              selectedOption?.id === currentPair[0].id ? "selected" : ""
            }`}
            onClick={() => handleOptionClick(currentPair[0])}
          >
            {currentPair[0].text}
          </button>

          <span className="vs-text">VS</span>

          <button
            className={`quiz-answer-btn ${
              selectedOption?.id === currentPair[1].id ? "selected" : ""
            }`}
            onClick={() => handleOptionClick(currentPair[1])}
          >
            {currentPair[1].text}
          </button>
        </div>

        {selectedOption && (
          <>
            <div className="emergency-box">
              <div className="rocket">{selectedOption.emergency.emoji}</div>

              <div className="emergency-content">
                <h2>{selectedOption.emergency.title}</h2>

                <p>
                  {selectedOption.emergency.text
                    .split("\n")
                    .map((line, index) => (
                      <span key={index}>
                        {line}
                        <br />
                      </span>
                    ))}
                </p>
              </div>
            </div>

            <button className="next-btn" onClick={goNextQuestion}>
              다음 질문으로..☆
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PowerQuizPage;