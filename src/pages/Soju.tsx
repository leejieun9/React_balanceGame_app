import { useMemo, useState } from "react";

type SojuProps = {
  goTheme: () => void;
  goRanking: () => void;
};

type SojuOption = {
  id: string;
  text: string;
  resultType: "chaos" | "survival" | "greedy" | "fun";
  emergency: {
    emoji: string;
    title: string;
    text: string;
  };
};

type SojuQuestion = {
  id: number;
  optionA: SojuOption;
  optionB: SojuOption;
};

type SojuRankingItem = {
  id: string;
  text: string;
  emoji: string;
  count: number;
};

const sojuQuestions: SojuQuestion[] = [
  {
    id: 1,
    optionA: {
      id: "loud-fart",
      text: "방귀 소리 크게 나기..☆",
      resultType: "chaos",
      emergency: {
        emoji: "💨",
        title: "돌발 조건!!!",
        text: "근데 조용한 술자리에서..\n타이밍 맞춰 크게 울려 퍼진다.",
      },
    },
    optionB: {
      id: "smelly-fart",
      text: "방귀 냄새 심하게 나기..☆",
      resultType: "survival",
      emergency: {
        emoji: "🫢",
        title: "돌발 조건!!!",
        text: "근데 아무도 말은 안 하는데..\n모두가 동시에 창문을 찾는다.",
      },
    },
  },
  {
    id: 2,
    optionA: {
      id: "no-shampoo",
      text: "평생 샴푸 없이 살기..☆",
      resultType: "survival",
      emergency: {
        emoji: "🧴",
        title: "돌발 조건!!!",
        text: "근데 머리는 매일 감아야 함.\n물로만 버텨야 한다.",
      },
    },
    optionB: {
      id: "no-toothpaste",
      text: "평생 치약 없이 살기..☆",
      resultType: "survival",
      emergency: {
        emoji: "🪥",
        title: "돌발 조건!!!",
        text: "근데 양치는 매일 해야 함.\n칫솔만으로 승부 봐야 한다.",
      },
    },
  },
  {
    id: 3,
    optionA: {
      id: "no-eyebrows",
      text: "눈썹 없는 삶..☆",
      resultType: "fun",
      emergency: {
        emoji: "😶",
        title: "돌발 조건!!!",
        text: "근데 매일 아침..\n눈썹 그릴 시간이 3분밖에 없는데 완전 처음부터 그려야한다.",
      },
    },
    optionB: {
      id: "no-hair",
      text: "머리 없는 삶..☆",
      resultType: "survival",
      emergency: {
        emoji: "🧑‍🦲",
        title: "돌발 조건!!!",
        text: "근데 모자는 쓸 수 있는데..\n바람 불면 바로 날아간다.",
      },
    },
  },
  {
    id: 4,
    optionA: {
      id: "dance-walk",
      text: "평생 춤추면서 걷기..☆",
      resultType: "chaos",
      emergency: {
        emoji: "💃",
        title: "돌발 조건!!!",
        text: "근데 횡단보도 건널 때도..\n리듬을 타야 한다.",
      },
    },
    optionB: {
      id: "sing-talk",
      text: "평생 노래하면서 말하기..☆",
      resultType: "chaos",
      emergency: {
        emoji: "🎤",
        title: "돌발 조건!!!",
        text: "근데 발표할 때도..\n뮤지컬처럼 말해야 한다.",
      },
    },
  },
  {
    id: 5,
    optionA: {
      id: "sneeze-all-day",
      text: "하루 종일 재채기..☆",
      resultType: "survival",
      emergency: {
        emoji: "🤧",
        title: "돌발 조건!!!",
        text: "근데 중요한 말 하려는 순간마다..\n재채기가 나온다.",
      },
    },
    optionB: {
      id: "hiccup-all-day",
      text: "하루 종일 딸꾹질..☆",
      resultType: "fun",
      emergency: {
        emoji: "🫨",
        title: "돌발 조건!!!",
        text: "근데 조용한 강의실에서..\n딸꾹질 소리가 박자 맞춰 나온다.",
      },
    },
  },
  {
    id: 6,
    optionA: {
      id: "only-spicy",
      text: "매운 음식만 먹기..☆",
      resultType: "survival",
      emergency: {
        emoji: "🌶️",
        title: "돌발 조건!!!",
        text: "근데 물 마시면..\n매운맛이 더 강해진다.",
      },
    },
    optionB: {
      id: "only-sweet",
      text: "단 음식만 먹기..☆",
      resultType: "fun",
      emergency: {
        emoji: "🍰",
        title: "돌발 조건!!!",
        text: "근데 김치찌개도..\n케이크맛난다.",
      },
    },
  },
  {
    id: 7,
    optionA: {
      id: "wet-socks",
      text: "평생 양말 젖은 상태..☆",
      resultType: "survival",
      emergency: {
        emoji: "🧦",
        title: "돌발 조건!!!",
        text: "근데 신발 벗는 순간마다..\n축축한 소리가 난다.",
      },
    },
    optionB: {
      id: "no-pillow",
      text: "베개 없는 삶..☆",
      resultType: "survival",
      emergency: {
        emoji: "🛏️",
        title: "돌발 조건!!!",
        text: "근데 쿠션도 안 됨.\n팔베개도 10분 제한이다.",
      },
    },
  },
  {
    id: 8,
    optionA: {
      id: "one-hundred-million-now",
      text: "갑자기 1억 받기..☆",
      resultType: "greedy",
      emergency: {
        emoji: "💸",
        title: "돌발 조건!!!",
        text: "근데 받자마자..\n사채업자들이 따라다닌다.",
      },
    },
    optionB: {
      id: "one-billion-later",
      text: "10년 뒤 10억 받기..☆",
      resultType: "greedy",
      emergency: {
        emoji: "🏦",
        title: "돌발 조건!!!",
        text: "근데 10년 동안..\n이 선택한 것을 잃어버린다.",
      },
    },
  },
  {
    id: 9,
    optionA: {
      id: "invisible-day",
      text: "하루 동안 투명인간..☆",
      resultType: "fun",
      emergency: {
        emoji: "👻",
        title: "돌발 조건!!!",
        text: "근데 옷은 안 투명함.\n그래서 그냥 옷만 둥둥 떠다닌다.",
      },
    },
    optionB: {
      id: "fly-day",
      text: "하루 동안 하늘 날기..☆",
      resultType: "fun",
      emergency: {
        emoji: "🪽",
        title: "돌발 조건!!!",
        text: "근데 착지는 못 함.\n누군가 받아줘야 내려올 수 있다.",
      },
    },
  },
  {
    id: 10,
    optionA: {
      id: "no-wifi",
      text: "평생 와이파이 없음..☆",
      resultType: "survival",
      emergency: {
        emoji: "📶",
        title: "돌발 조건!!!",
        text: "근데 데이터도 매달 1GB뿐이다.\n영상 보면 바로 끝난다.",
      },
    },
    optionB: {
      id: "no-delivery-app",
      text: "평생 배달앱 없음..☆",
      resultType: "survival",
      emergency: {
        emoji: "🍗",
        title: "돌발 조건!!!",
        text: "근데 전화 주문도 안 됨.\n직접 가서 포장해야 한다.",
      },
    },
  },
];

function shuffleArray<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function getSojuResult(selectedOptions: SojuOption[]) {
  const score = {
    chaos: 0,
    survival: 0,
    greedy: 0,
    fun: 0,
  };

  selectedOptions.forEach((option) => {
    score[option.resultType] += 1;
  });

  const topType = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

  if (topType === "chaos") {
    return {
      emoji: "🎤",
      title: "술자리 혼돈 유발자형..☆",
      description:
        "조용한 선택보다는 웃기고 이상한 선택을 고르는 타입이에요. 술자리 분위기를 한 번에 뒤집는 사람입니다.",
    };
  }

  if (topType === "greedy") {
    return {
      emoji: "💸",
      title: "이득 계산 빠른 현실형..☆",
      description:
        "웃긴 상황이어도 결국 이득을 따지는 타입이에요. 장난처럼 골라도 머릿속 계산은 이미 끝났어요.",
    };
  }

  if (topType === "fun") {
    return {
      emoji: "👻",
      title: "쓸데없지만 재밌으면 됨형..☆",
      description:
        "실용성보다 재미를 중요하게 보는 타입이에요. 이상한 능력이나 상황도 일단 웃기면 선택합니다.",
    };
  }

  return {
    emoji: "🫠",
    title: "극한 상황 생존형..☆",
    description:
      "둘 다 싫은 선택지 속에서도 그나마 버틸 수 있는 쪽을 고르는 타입이에요. 현실적인 고통 회피 능력이 뛰어나요.",
  };
}

function saveSojuRankingVotes(options: SojuOption[]) {
  const savedRanking = localStorage.getItem("sojuRanking");

  const rankingMap: Record<string, SojuRankingItem> = savedRanking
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

  localStorage.setItem("sojuRanking", JSON.stringify(rankingMap));
}

function Soju({ goTheme, goRanking }: SojuProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<SojuOption | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<SojuOption[]>([]);
  const [isResultPage, setIsResultPage] = useState(false);

  const randomQuestions = useMemo(() => {
    return shuffleArray(sojuQuestions);
  }, []);

  const currentQuestion = randomQuestions[currentIndex];
  const result = getSojuResult(selectedOptions);

  const handleOptionClick = (option: SojuOption) => {
    setSelectedOption(option);
  };

  const goNextQuestion = () => {
    if (!selectedOption) return;

    const nextSelectedOptions = [...selectedOptions, selectedOption];

    setSelectedOptions(nextSelectedOptions);
    setSelectedOption(null);

    if (currentIndex < randomQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      saveSojuRankingVotes(nextSelectedOptions);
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
          술자리
          <br />
          결과..☆
        </div>

        <div className="result-box">
          <div className="result-emoji">{result.emoji}</div>

          <h1>당신의 술자리 밸런스 유형은..</h1>

          <div className="result-main-row">
            <div className="result-card">
              <h2>{result.title}</h2>
              <p>{result.description}</p>
            </div>

            <div className="selected-list">
              <h3>내가 고른 선택</h3>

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
        술자리
        <br />
        테스트..☆
      </div>

      <div className="quiz-box">
        <div className="quiz-count">
          {currentIndex + 1} / {randomQuestions.length}
        </div>

        <h1>
          술자리에서 고르는
          <br />
          극한 밸런스게임..☆
        </h1>

        <div className="quiz-answer-box">
          <button
            className={`quiz-answer-btn ${
              selectedOption?.id === currentQuestion.optionA.id ? "selected" : ""
            }`}
            onClick={() => handleOptionClick(currentQuestion.optionA)}
          >
            {currentQuestion.optionA.text}
          </button>

          <span className="vs-text">VS</span>

          <button
            className={`quiz-answer-btn ${
              selectedOption?.id === currentQuestion.optionB.id ? "selected" : ""
            }`}
            onClick={() => handleOptionClick(currentQuestion.optionB)}
          >
            {currentQuestion.optionB.text}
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

export default Soju;