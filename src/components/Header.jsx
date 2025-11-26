import image from "../assets/quiz-logo.png";

export default function Header() {
  return (
    <>
      <header className="flex flex-col items-center text-center space-y-4">
        <img
          src={image}
          alt="quiz-logo"
          className="w-16 h-16 drop-shadow-[0_0_4px_rgba(0,0,0,0.6)]"
        />
        <h1 className="text-3xl tracking-[0.6rem] uppercase bg-linear-to-r from-[#e781fb] to-[#8e76fa] bg-clip-text text-transparent font-robotoCondensed font-bold">
          ReactQuiz
        </h1>
      </header>
    </>
  );
}
