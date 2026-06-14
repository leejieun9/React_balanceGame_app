type IntroPageProps = {
  goTheme: () => void;
};

function IntroPage({ goTheme }: IntroPageProps) {
  return (
    <div className="intro-box">
      <h1>근데 있잖아..</h1>
      <p>나한테 할 말이 있는ㄷㅔ...☆ 들어볼ㄹh..?</p>

      <button className="start-btn" onClick={goTheme}>
        START..ㅣ
      </button>
    </div>
  );
}

export default IntroPage;