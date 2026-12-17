import "./ButtonClick.css";

function ButtonClick() {
  const quotes = [
    { quote: "Belive in your self", author: "unknown" },
    {
      quote: "code is like humor. when you have to explain it, it's bad.",
      author: "Cory House",
    },
    { quote: "simplicity is the soul of efficiency", author: "Austin Freeman" },
    { quote: "Talk is Cheap. show me the code.", author: "Linus Torvalds" },
  ];

  const showQuote = (e) => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    e.target.innerText = `__${quotes[randomIndex].quote}`;
    e.target.style.backgroundColor = "purple";
  };
  

  const showAuthor = (e) => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    e.target.innerText = `__${quotes[randomIndex].author}`;
    e.target.style.backgroundColor = "yellow";
  };

  return (
    <div className="quoteContainer">
      <button onClick={showQuote} className="quoteBtn">
        one click for quote
      </button>

      <button onDoubleClick={showAuthor} className="authorBtn">
        Double click for Author
      </button>
    </div>
  );
}

export default ButtonClick;
