import { useMemo, useState } from "react";

type RomanceFantasyPageProps = {
  goTheme: () => void;
  goRanking: () => void;
};

type RomanceOption = {
  id: string;
  text: string;
  resultType: "royal" | "magic" | "fate" | "villain";
  emergency: {
    emoji: string;
    title: string;
    text: string;
  };
};

type RomanceQuestion = {
  id: number;
  optionA: RomanceOption;
  optionB: RomanceOption;
};

type RomanceRankingItem = {
  id: string;
  text: string;
  emoji: string;
  count: number;
};

const romanceQuestions: RomanceQuestion[] = [
  {
    id: 1,
    optionA: {
      id: "poor-princess",
      text: "눈 떠보니 망한 왕국의 공주/왕자다..☆",
      resultType: "royal",
      emergency: {
        emoji: "👑",
        title: "돌발 조건!!!",
        text: "근데 왕국 빚이 999억임.\n왕관도 이미 전당포에 맡겨졌다.",
      },
    },
    optionB: {
      id: "magic-student",
      text: "마법학교에 입학한 천재 마법사다..☆",
      resultType: "magic",
      emergency: {
        emoji: "🪄",
        title: "돌발 조건!!!",
        text: "근데 쓸 수 있는 마법이..\n물건 3cm 옮기기뿐이다.",
      },
    },
  },
  {
    id: 2,
    optionA: {
      id: "cold-duke",
      text: "북부대공과 계약결혼하기..☆",
      resultType: "royal",
      emergency: {
        emoji: "❄️",
        title: "돌발 조건!!!",
        text: "근데 북부가 진짜 너무 추움.\n집 안에서도 입김이 나온다.",
      },
    },
    optionB: {
      id: "villain-contract",
      text: "악역 황태자와 동맹 맺기..☆",
      resultType: "villain",
      emergency: {
        emoji: "🖤",
        title: "돌발 조건!!!",
        text: "근데 동맹 조건이..\n매일 악역 표정 연습 2시간이다.",
      },
    },
  },
  {
    id: 3,
    optionA: {
      id: "reincarnated-extra",
      text: "소설 속 엑스트라로 빙의하기..☆",
      resultType: "fate",
      emergency: {
        emoji: "📖",
        title: "돌발 조건!!!",
        text: "근데 이름도 없음.\n등장할 때마다 '지나가던 사람'으로 불린다.",
      },
    },
    optionB: {
      id: "villainess-life",
      text: "악녀로 빙의해서 운명 바꾸기..☆",
      resultType: "villain",
      emergency: {
        emoji: "🕯️",
        title: "돌발 조건!!!",
        text: "근데 이미 첫 장면이 처형식임.\n변명할 시간 30초 남았다.",
      },
    },
  },
  {
    id: 4,
    optionA: {
      id: "dragon-lover",
      text: "드래곤이 나를 운명의 반려라고 한다..☆",
      resultType: "magic",
      emergency: {
        emoji: "🐉",
        title: "돌발 조건!!!",
        text: "근데 드래곤이 수명이 얼마 남지않아 기다리기만 해야함",
      },
    },
    optionB: {
      id: "enemy-lover",
      text: "원수 가문 후계자와 사랑에 빠진다..☆",
      resultType: "fate",
      emergency: {
        emoji: "⚔️",
        title: "돌발 조건!!!",
        text: "근데 우리 집안끼리 싸운 이유가..\n300년 전 빵 하나 때문이었다.",
      },
    },
  },
  {
    id: 5,
    optionA: {
      id: "palace-banquet",
      text: "황궁 무도회에서 주인공처럼 등장하기..☆",
      resultType: "royal",
      emergency: {
        emoji: "🏰",
        title: "돌발 조건!!!",
        text: "근데 드레스가 너무 커서..\n문에 끼고 입장 멈춤.",
      },
    },
    optionB: {
      id: "magic-banquet",
      text: "마법으로 완벽하게 변신하고 무도회 가기..☆",
      resultType: "magic",
      emergency: {
        emoji: "✨",
        title: "돌발 조건!!!",
        text: "근데 12시 되면 원래 모습이 아니라..\n감자로 변한다.",
      },
    },
  },
  {
    id: 6,
    optionA: {
      id: "prophecy-main",
      text: "예언서에 내 이름이 적혀 있다..☆",
      resultType: "fate",
      emergency: {
        emoji: "🔮",
        title: "돌발 조건!!!",
        text: "근데 이름 옆에 적힌 역할이..\n'대충 세계를 구할 사람'이다.",
      },
    },
    optionB: {
      id: "villain-save",
      text: "악역을 살려서 엔딩을 바꾸기..☆",
      resultType: "villain",
      emergency: {
        emoji: "🗡️",
        title: "돌발 조건!!!",
        text: "근데 살려줬더니..\n내 일정표를 멋대로 관리하기 시작한다.",
      },
    },
  },
  {
    id: 7,
    optionA: {
      id: "cursed-prince",
      text: "저주받은 왕자를 구해주기..☆",
      resultType: "royal",
      emergency: {
        emoji: "🐸",
        title: "돌발 조건!!!",
        text: "근데 왕자가 개구리인데..\n사람으로 돌아올 생각이 없다.",
      },
    },
    optionB: {
      id: "cursed-magic",
      text: "금지된 마법으로 저주 풀기..☆",
      resultType: "magic",
      emergency: {
        emoji: "📜",
        title: "돌발 조건!!!",
        text: "근데 주문이 너무 길어서..\n주문 외우다가 저주가 더 강해진다.",
      },
    },
  },
  {
    id: 8,
    optionA: {
      id: "fake-lover",
      text: "가짜 연인 행세하다가 진짜 감정 생기기..☆",
      resultType: "fate",
      emergency: {
        emoji: "💍",
        title: "돌발 조건!!!",
        text: "근데 계약서에..\n감정 생기면 위약금 500억이라고 적혀 있다.",
      },
    },
    optionB: {
      id: "villain-jealous",
      text: "악역이 나한테만 질투하기..☆",
      resultType: "villain",
      emergency: {
        emoji: "😈",
        title: "돌발 조건!!!",
        text: "근데 질투 대상이 사람도 아님.\n내가 키우는 화분한테도 질투한다.",
      },
    },
  },
  {
    id: 9,
    optionA: {
      id: "magic-pet",
      text: "말하는 마법 동물이 따라다니기..☆",
      resultType: "magic",
      emergency: {
        emoji: "🐈‍⬛",
        title: "돌발 조건!!!",
        text: "근데 얘가 내 비밀을..\n사람 많은 곳에서 계속 말한다.",
      },
    },
    optionB: {
      id: "royal-bodyguard",
      text: "충성심 강한 기사에게 보호받기..☆",
      resultType: "royal",
      emergency: {
        emoji: "🛡️",
        title: "돌발 조건!!!",
        text: "근데 너무 충성스러워서..\n편의점 가는 것도 호위한다.",
      },
    },
  },
  {
    id: 10,
    optionA: {
      id: "final-page",
      text: "소설 마지막 장을 보고 미래를 알기..☆",
      resultType: "fate",
      emergency: {
        emoji: "📚",
        title: "돌발 조건!!!",
        text: "근데 마지막 문장이..\n'그리고 모든 것은 망했다'로 끝난다.",
      },
    },
    optionB: {
      id: "become-final-boss",
      text: "최종 흑막이 되어 살아남기..☆",
      resultType: "villain",
      emergency: {
        emoji: "🌑",
        title: "돌발 조건!!!",
        text: "근데 흑막인데..\n계획서 쓰는 능력이 없다.",
      },
    },
  },
];

function shuffleArray<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function getRomanceResult(selectedOptions: RomanceOption[]) {
  const score = {
    royal: 0,
    magic: 0,
    fate: 0,
    villain: 0,
  };

  selectedOptions.forEach((option) => {
    score[option.resultType] += 1;
  });

  const topType = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

  if (topType === "royal") {
    return {
      emoji: "👑",
      title: "망해도 품격은 지키는 왕궁 생존형..☆",
      description:
        "빚더미 왕국, 북부 추위, 과한 무도회까지 버티는 타입이에요. 고생은 하지만 등장만큼은 화려합니다.",
    };
  }

  if (topType === "magic") {
    return {
      emoji: "🪄",
      title: "마법은 약한데 과몰입은 강한 마법형..☆",
      description:
        "쓸 수 있는 마법이 애매해도 일단 마법 세계를 선택하는 타입이에요. 이상한 저주도 웃기면 받아들입니다.",
    };
  }

  if (topType === "villain") {
    return {
      emoji: "🖤",
      title: "악역 서사에 목숨 거는 흑막 취향형..☆",
      description:
        "선한 주인공보다 사연 많은 악역에게 끌리는 타입이에요. 위험해 보여도 묘하게 재밌는 선택을 합니다.",
    };
  }

  return {
    emoji: "💫",
    title: "운명인 줄 알았는데 극한상황형..☆",
    description:
      "운명, 예언, 가짜 연애 같은 서사에 끌리지만 막상 들어가면 위약금과 저주가 기다리는 타입이에요.",
  };
}

function saveRomanceRankingVotes(options: RomanceOption[]) {
  const savedRanking = localStorage.getItem("romanceRanking");

  const rankingMap: Record<string, RomanceRankingItem> = savedRanking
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

  localStorage.setItem("romanceRanking", JSON.stringify(rankingMap));
}

function RomanceFantasyPage({
  goTheme,
  goRanking,
}: RomanceFantasyPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<RomanceOption | null>(
    null
  );
  const [selectedOptions, setSelectedOptions] = useState<RomanceOption[]>([]);
  const [isResultPage, setIsResultPage] = useState(false);

  const randomQuestions = useMemo(() => {
    return shuffleArray(romanceQuestions);
  }, []);

  const currentQuestion = randomQuestions[currentIndex];
  const result = getRomanceResult(selectedOptions);

  const handleOptionClick = (option: RomanceOption) => {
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
      saveRomanceRankingVotes(nextSelectedOptions);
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
          로만-스,판ㅌr지
          <br />
          결과..☆
        </div>

        <div className="result-box">
          <div className="result-emoji">{result.emoji}</div>

          <h1>당신의 로판 극한 취향은..</h1>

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
        로만-스,판ㅌr지
        <br />
        테스트..☆
      </div>

      <div className="quiz-box">
        <div className="quiz-count">
          {currentIndex + 1} / {randomQuestions.length}
        </div>

        <h1>
          로판 세계에 떨어진다면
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

export default RomanceFantasyPage;