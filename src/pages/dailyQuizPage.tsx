import { useMemo, useState } from "react";

type DailyQuizPageProps = {
  goTheme: () => void;
  goRanking: () => void;
};

type DailyOption = {
  id: string;
  text: string;
  resultType: "home" | "outside" | "lazy" | "busy";
  emergency: {
    emoji: string;
    title: string;
    text: string;
  };
};

type DailyQuestion = {
  id: number;
  optionA: DailyOption;
  optionB: DailyOption;
};

type DailyRankingItem = {
  id: string;
  text: string;
  emoji: string;
  count: number;
};

const dailyQuestions: DailyQuestion[] = [
  {
    id: 1,
    optionA: {
      id: "professor-meal",
      text: "밥약을 교수님이랑 가진다..☆",
      resultType: "busy",
      emergency: {
        emoji: "👨‍🏫",
        title: "돌발 조건!!!",
        text: "근데 교수님이랑 단둘이 먹음.\n심지어 능이백숙 먹으러 가자고 한다.(대학원 집착함)",
      },
    },
    optionB: {
      id: "ex-meal",
      text: "밥약을 전 남친이랑 가진다..☆",
      resultType: "outside",
      emergency: {
        emoji: "🥲",
        title: "돌발 조건!!!",
        text: "근데 과CC였음.\n자꾸 그윽한 눈으로 쳐다본다. (주변이 모두다 알아봐 수근거린다)",
      },
    },
  },
  {
    id: 2,
    optionA: {
      id: "professor-drink",
      text: "교수님이 밥 먹자고 부른다..☆",
      resultType: "busy",
      emergency: {
        emoji: "🍶",
        title: "돌발 조건!!!",
        text: "근데 밥만 먹는 게 아니라..\n술도 마셔야 한다.(교수님이 술에 취하면 대학원얘기하심)",
      },
    },
    optionB: {
      id: "ex-serve",
      text: "전 남친이 밥 먹자고 부른다..☆",
      resultType: "outside",
      emergency: {
        emoji: "🥄",
        title: "돌발 조건!!!",
        text: "근데 자꾸 자기가..\n밥을 떠주려고 한다.(자꾸 아~ 하면서 입벌리기 기다림)",
      },
    },
  },
  {
    id: 3,
    optionA: {
      id: "early-class",
      text: "아침 9시 수업 듣기..☆",
      resultType: "busy",
      emergency: {
        emoji: "⏰",
        title: "돌발 조건!!!",
        text: "근데 항상 전날 새벽4시에 잘수있다",
      },
    },
    optionB: {
      id: "night-class",
      text: "저녁 6시 수업 듣기..☆",
      resultType: "lazy",
      emergency: {
        emoji: "🌙",
        title: "돌발 조건!!!",
        text: "근데 일찍 자서 일찍 일어나는데 할일 아무것도 안한다",
      },
    },
  },
  {
    id: 4,
    optionA: {
      id: "group-leader",
      text: "조별과제 조장하기..☆",
      resultType: "busy",
      emergency: {
        emoji: "📝",
        title: "돌발 조건!!!",
        text: "근데 조원들이..\n다 읽씹한다.",
      },
    },
    optionB: {
      id: "group-member",
      text: "조별과제 조원하기..☆",
      resultType: "lazy",
      emergency: {
        emoji: "🫠",
        title: "돌발 조건!!!",
        text: "근데 조장이 아무것도 안한다 (발표전날까지 아무 답장없음)",
      },
    },
  },
  {
    id: 5,
    optionA: {
      id: "cafeteria",
      text: "학식 먹기..☆",
      resultType: "home",
      emergency: {
        emoji: "🍛",
        title: "돌발 조건!!!",
        text: "근데 메뉴가..\n매일 똑같다.",
      },
    },
    optionB: {
      id: "convenience",
      text: "편의점으로 때우기..☆",
      resultType: "lazy",
      emergency: {
        emoji: "🍙",
        title: "돌발 조건!!!",
        text: "근데 이상한 괴식메뉴들만 남아있다.",
      },
    },
  },
  {
    id: 6,
    optionA: {
      id: "library",
      text: "도서관에서 공부하기..☆",
      resultType: "busy",
      emergency: {
        emoji: "📚",
        title: "돌발 조건!!!",
        text: "근데 옆 사람이..\n키보드를 엄청 세게 친다.",
      },
    },
    optionB: {
      id: "room-study",
      text: "집에서 공부하기..☆",
      resultType: "home",
      emergency: {
        emoji: "🛏️",
        title: "돌발 조건!!!",
        text: "근데 침대가 너무 가까이 있다.",
      },
    },
  },
  {
    id: 7,
    optionA: {
      id: "rain-no-umbrella",
      text: "비 오는데 우산 없이 등교하기..☆",
      resultType: "outside",
      emergency: {
        emoji: "☔",
        title: "돌발 조건!!!",
        text: "근데 강의실까지..\n걸어서 40분이다.",
      },
    },
    optionB: {
      id: "bus-miss",
      text: "버스 눈앞에서 놓치기..☆",
      resultType: "outside",
      emergency: {
        emoji: "🚌",
        title: "돌발 조건!!!",
        text: "근데 다음 버스가..\n23분 뒤에 온다.",
      },
    },
  },
  {
    id: 8,
    optionA: {
      id: "assignment",
      text: "과제 마감 1시간 전 발견하기..☆",
      resultType: "busy",
      emergency: {
        emoji: "💻",
        title: "돌발 조건!!!",
        text: "근데 제출 형식이..\nPDF가 아니라 발표자료다.",
      },
    },
    optionB: {
      id: "quiz",
      text: "쪽지시험 당일 아침에 알기..☆",
      resultType: "lazy",
      emergency: {
        emoji: "🧠",
        title: "돌발 조건!!!",
        text: "근데 범위가..\n교수님이 말로만 알려준 부분이다.",
      },
    },
  },
  {
    id: 9,
    optionA: {
      id: "friend-call",
      text: "친구가 갑자기 나오라고 부른다..☆",
      resultType: "outside",
      emergency: {
        emoji: "📞",
        title: "돌발 조건!!!",
        text: "근데 나간다고 하자마자..\n친구가 2시간 늦는다고 한다.",
      },
    },
    optionB: {
      id: "stay-home",
      text: "그냥 집에 있겠다고 한다..☆",
      resultType: "home",
      emergency: {
        emoji: "🏠",
        title: "돌발 조건!!!",
        text: "근데 집에 있다고 친구가 화 내는거 2시간 들어야한다.",
      },
    },
  },
  {
    id: 10,
    optionA: {
      id: "ex-meaning",
      text: "전 남친이 의미심장한 말을 한다..☆",
      resultType: "outside",
      emergency: {
        emoji: "💬",
        title: "돌발 조건!!!",
        text: "근데 자꾸..\n그때 기억나? 라고 한다.",
      },
    },
    optionB: {
      id: "professor-long-talk",
      text: "교수님이 밥 먹다 진로 상담을 시작한다..☆",
      resultType: "busy",
      emergency: {
        emoji: "🧑‍🏫",
        title: "돌발 조건!!!",
        text: "근데 상담이 끝날 기미가 없다.\n식당 마감 시간이 다가온다.",
      },
    },
  },
];

function shuffleArray<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function getDailyResult(selectedOptions: DailyOption[]) {
  const score = {
    home: 0,
    outside: 0,
    lazy: 0,
    busy: 0,
  };

  selectedOptions.forEach((option) => {
    score[option.resultType] += 1;
  });

  const topType = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

  if (topType === "home") {
    return {
      emoji: "🏠",
      title: "집이 제일 편한 방콕형..☆",
      description:
        "밖에 나가는 것도 좋지만 결국 내 공간에서 쉬는 게 제일 안정적인 타입이에요.",
    };
  }

  if (topType === "outside") {
    return {
      emoji: "🚶",
      title: "일단 나가고 보는 외출형..☆",
      description:
        "곤란한 상황이어도 일단 움직이는 타입이에요. 사람 만나는 일에 은근히 강해요.",
    };
  }

  if (topType === "busy") {
    return {
      emoji: "📝",
      title: "피곤해도 어떻게든 해내는 바쁨형..☆",
      description:
        "교수님, 과제, 진로 상담까지 피할 수 없는 일상 속에서도 결국 해내는 타입이에요.",
    };
  }

  return {
    emoji: "🛌",
    title: "느긋함이 생명인 회피형..☆",
    description:
      "빠르게 움직이기보단 일단 누워서 생각하는 타입이에요. 하지만 결국 할 일은 생겨요.",
  };
}

function saveDailyRankingVotes(options: DailyOption[]) {
  const savedRanking = localStorage.getItem("dailyRanking");

  const rankingMap: Record<string, DailyRankingItem> = savedRanking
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

  localStorage.setItem("dailyRanking", JSON.stringify(rankingMap));
}

function DailyQuizPage({ goTheme, goRanking }: DailyQuizPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<DailyOption | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<DailyOption[]>([]);
  const [isResultPage, setIsResultPage] = useState(false);

  const randomQuestions = useMemo(() => {
    return shuffleArray(dailyQuestions);
  }, []);

  const currentQuestion = randomQuestions[currentIndex];
  const result = getDailyResult(selectedOptions);

  const handleOptionClick = (option: DailyOption) => {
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
      saveDailyRankingVotes(nextSelectedOptions);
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
          터벅,나애일상
          <br />
          결과..☆
        </div>

        <div className="result-box">
          <div className="result-emoji">{result.emoji}</div>

          <h1>당신의 일상 유형은..</h1>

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
        터벅,나애일상
        <br />
        테스트..☆
      </div>

      <div className="quiz-box">
        <div className="quiz-count">
          {currentIndex + 1} / {randomQuestions.length}
        </div>

        <h1>
          오늘의 일상 선택은
          <br />
          어느 쪽이 더 낫니?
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

export default DailyQuizPage;