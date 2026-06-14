import { useMemo, useState } from "react";

type LovePageProps = {
  goTheme: () => void;
  goRanking: () => void;
};

type LoveOption = {
  id: string;
  text: string;
  resultType: "sweet" | "cool" | "clingy" | "funny";
  emergency: {
    emoji: string;
    title: string;
    text: string;
  };
};

type LoveQuestion = {
  id: number;
  optionA: LoveOption;
  optionB: LoveOption;
};

type LoveRankingItem = {
  id: string;
  text: string;
  emoji: string;
  count: number;
};

const loveQuestions: LoveQuestion[] = [
  {
    id: 1,
    optionA: {
      id: "same-menu",
      text: "매일 같은 메뉴만 먹자는 연인..♡",
      resultType: "clingy",
      emergency: {
        emoji: "🍚",
        title: "돌발 조건!!!",
        text: "근데 그 메뉴가..\n평생 제육볶음이다.",
      },
    },
    optionB: {
      id: "different-menu",
      text: "매일 다른 메뉴를 먹자는 연인..♡",
      resultType: "funny",
      emergency: {
        emoji: "🍽️",
        title: "돌발 조건!!!",
        text: "근데 매일 메뉴 고르느라..\n식사 시간이 5시간씩 밀려 하루에 한끼 만 먹어야함.",
      },
    },
  },
  {
    id: 2,
    optionA: {
      id: "reply-one-sec",
      text: "문자 답장이 1초 만에 오는 연인..♡",
      resultType: "clingy",
      emergency: {
        emoji: "📱",
        title: "돌발 조건!!!",
        text: "근데 그 연락이 집착 질문임.\n어디야? 뭐해? 누구랑 있어? 왜 연락안받아? 너 다른 애인 생겼어?",
      },
    },
    optionB: {
      id: "reply-three-hour",
      text: "문자 답장이 3시간 후에 오는 연인..♡",
      resultType: "cool",
      emergency: {
        emoji: "⏰",
        title: "돌발 조건!!!",
        text: "근데 사소한 질문도..\n무조건 3시간 뒤에 답장 온다.",
      },
    },
  },
  {
    id: 3,
    optionA: {
      id: "morning-lover",
      text: "아침형 인간 연인..♡",
      resultType: "sweet",
      emergency: {
        emoji: "🌞",
        title: "돌발 조건!!!",
        text: "근데 새벽 4시에 일어나서..\n산책 가자고 깨운다. (밥도해줘야함)",
      },
    },
    optionB: {
      id: "night-lover",
      text: "올빼미형 인간 연인..♡",
      resultType: "cool",
      emergency: {
        emoji: "🌙",
        title: "돌발 조건!!!",
        text: "근데 새벽 3시에 갑자기..\n진지한 대화를 시작한다.\n(당신은 아침에 출근해야함)",
      },
    },
  },
  {
    id: 4,
    optionA: {
      id: "only-funny",
      text: "재밌기만 한 사람..♡",
      resultType: "funny",
      emergency: {
        emoji: "🤣",
        title: "돌발 조건!!!",
        text: "근데 본인만 재미있는 이야기를..\n8 시간 내내 혼자 한다.",
      },
    },
    optionB: {
      id: "only-kind",
      text: "다정하기만 한 사람..♡",
      resultType: "sweet",
      emergency: {
        emoji: "💗",
        title: "돌발 조건!!!",
        text: "근데 마춤뻡을 다 틀림.\n안댔다 만나면 초쵀한거아니야? 이런 식이다.",
      },
    },
  },
  {
    id: 5,
    optionA: {
      id: "open-love",
      text: "오픈된 연애..♡",
      resultType: "sweet",
      emergency: {
        emoji: "📢",
        title: "돌발 조건!!!",
        text: "과 cc까지 다 공개하는 연애인데..\n맨날 다른 사람들한테 자랑한다. 심지어 모르는 사람한테도 자랑한다.",
      },
    },
    optionB: {
      id: "secret-love",
      text: "비밀 연애..♡",
      resultType: "cool",
      emergency: {
        emoji: "🤫",
        title: "돌발 조건!!!",
        text: "근데 너무 비밀이라..\n나도 가끔 사귀는지 헷갈린다.",
      },
    },
  },
  {
    id: 6,
    optionA: {
      id: "photo-check",
      text: "자꾸 사진 찍어 보내라 하는 연인..♡",
      resultType: "clingy",
      emergency: {
        emoji: "📸",
        title: "돌발 조건!!!",
        text: "근데 배경까지 확대해서..\n어디인지 추리한다.",
      },
    },
    optionB: {
      id: "short-reply",
      text: "답장은 오는데 단답인 연인..♡",
      resultType: "cool",
      emergency: {
        emoji: "💬",
        title: "돌발 조건!!!",
        text: "근데 대답이 항상..\nㅇㅇ, ㄴㄴ, ㅋㅋ뿐이다.",
      },
    },
  },
  {
    id: 7,
    optionA: {
      id: "jealous-everyone",
      text: "질투가 많은 연인..♡",
      resultType: "clingy",
      emergency: {
        emoji: "👀",
        title: "돌발 조건!!!",
        text: "근데 이성한테도,동성한테도.\n그냥 모두에게 질투한다.",
      },
    },
    optionB: {
      id: "initial-reply",
      text: "초성으로만 답장하는 연인..♡",
      resultType: "cool",
      emergency: {
        emoji: "⌨️",
        title: "돌발 조건!!!",
        text: "근데 진지한 말에도..\nㅇㅋ, ㄱㅊ, ㅁㄹ로 답한다.",
      },
    },
  },
  {
    id: 8,
    optionA: {
      id: "my-story-boring",
      text: "맨날 내 얘기 재미없다고 하는 연인..♡",
      resultType: "funny",
      emergency: {
        emoji: "😑",
        title: "돌발 조건!!!",
        text: "근데 본인 얘기는..\n진짜 더 재미없다.",
      },
    },
    optionB: {
      id: "kind-to-me-only",
      text: "나한테만 다정한 연인..♡",
      resultType: "sweet",
      emergency: {
        emoji: "🌹",
        title: "돌발 조건!!!",
        text: "근데 다른 사람들한테는 욕함.\n심지어 서로 아는 지인이다.",
      },
    },
  },
  {
    id: 9,
    optionA: {
      id: "everyday-call",
      text: "매일 전화해야 하는 연인..♡",
      resultType: "clingy",
      emergency: {
        emoji: "📞",
        title: "돌발 조건!!!",
        text: "근데 전화해놓고..\n할 말 없어서 숨소리만 들린다.",
      },
    },
    optionB: {
      id: "rare-call",
      text: "전화는 거의 안 하는 연인..♡",
      resultType: "cool",
      emergency: {
        emoji: "📵",
        title: "돌발 조건!!!",
        text: "근데 중요한 얘기도..\n카톡 이모티콘으로 끝낸다.",
      },
    },
  },
  {
    id: 10,
    optionA: {
      id: "couple-item",
      text: "커플템 꼭 맞추자는 연인..♡",
      resultType: "sweet",
      emergency: {
        emoji: "💍",
        title: "돌발 조건!!!",
        text: "근데 폰케이스, 신발, 잠옷까지..\n전부 맞추자고 한다.\n(나갈때마다 옷 맞춰입어야함)",
      },
    },
    optionB: {
      id: "no-couple-item",
      text: "커플템 절대 싫다는 연인..♡",
      resultType: "funny",
      emergency: {
        emoji: "🕶️",
        title: "돌발 조건!!!",
        text: "근데 남들이랑 맞춘 우정반지,패션반지,목걸이 다 끼고 다닌다.",
      },
    },
  },
];

function shuffleArray<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function getLoveResult(selectedOptions: LoveOption[]) {
  const score = {
    sweet: 0,
    cool: 0,
    clingy: 0,
    funny: 0,
  };

  selectedOptions.forEach((option) => {
    score[option.resultType] += 1;
  });

  const topType = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

  if (topType === "sweet") {
    return {
      emoji: "💗",
      title: "다정함 과다 충전형..♡",
      description:
        "사소한 행동까지 챙겨주는 연애를 좋아하는 타입이에요. 다정함에 약하고 표현을 중요하게 생각해요.",
    };
  }

  if (topType === "cool") {
    return {
      emoji: "🧊",
      title: "쿨한 척하는 안정형..♡",
      description:
        "연애해도 각자의 시간을 중요하게 생각하는 타입이에요. 너무 집착하는 관계보다는 편안한 관계를 선호해요.",
    };
  }

  if (topType === "clingy") {
    return {
      emoji: "🫶",
      title: "좋아하면 티 나는 밀착형..♡",
      description:
        "좋아하는 마음을 숨기기 어려운 타입이에요. 연락, 관심, 표현이 많은 관계에 끌려요.",
    };
  }

  return {
    emoji: "🤣",
    title: "웃겨야 사랑도 산다형..♡",
    description:
      "설레는 것도 좋지만 같이 웃을 수 있는 연애를 좋아하는 타입이에요. 재미와 티키타카를 중요하게 생각해요.",
  };
}

function saveLoveRankingVotes(options: LoveOption[]) {
  const savedRanking = localStorage.getItem("loveRanking");

  const rankingMap: Record<string, LoveRankingItem> = savedRanking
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

  localStorage.setItem("loveRanking", JSON.stringify(rankingMap));
}

function LovePage({ goTheme, goRanking }: LovePageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<LoveOption | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<LoveOption[]>([]);
  const [isResultPage, setIsResultPage] = useState(false);

  const randomQuestions = useMemo(() => {
    return shuffleArray(loveQuestions);
  }, []);

  const currentQuestion = randomQuestions[currentIndex];
  const result = getLoveResult(selectedOptions);

  const handleOptionClick = (option: LoveOption) => {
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
      saveLoveRankingVotes(nextSelectedOptions);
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
          더-Love
          <br />
          결과..♡
        </div>

        <div className="result-box">
          <div className="result-emoji">{result.emoji}</div>

          <h1>당신의 사랑 유형은..</h1>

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
              다시 테스트하기..♡
            </button>

            <button className="next-btn" onClick={goRanking}>
              인기 랭킹 보기..♡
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
        더-Love
        <br />
        테스트..♡
      </div>

      <div className="quiz-box">
        <div className="quiz-count">
          {currentIndex + 1} / {randomQuestions.length}
        </div>

        <h1>
          어떤
          <br />
          애인이 좋아?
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
              다음 질문으로..♡
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default LovePage;