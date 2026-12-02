const rabbitName = /\b(Narvan|Termeh|Reyhan|Khalak|Tara|Fandogh|Rabbert|Delphi|Dalton|Philadelphia)\b/gi;

export default function StoryText({ children }) {
  return children.split(rabbitName).map((part, index) =>
    index % 2 ? <b className="rabbit-name" key={index}>{part}</b> : part
  );
}

