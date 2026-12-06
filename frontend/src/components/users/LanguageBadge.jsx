import { LANGUAGE_TO_FLAG } from "../../constants";
import { capitialize } from "../../lib/utils";
import { Badge } from "../ui/Badge";

const getLanguageFlag = (language) => {
  if (!language) return null;
  const code = LANGUAGE_TO_FLAG[language.toLowerCase()];
  if (!code) return null;
  return (
    <img
      src={`https://flagcdn.com/24x18/${code}.png`}
      alt=""
      aria-hidden="true"
      className="h-3 w-[18px] rounded-[2px] object-cover"
    />
  );
};

const tones = {
  native: "accent",
  learning: "outline",
};

export const LanguageBadge = ({ language, kind = "native", className }) => {
  if (!language) return null;
  return (
    <Badge variant={tones[kind]} size="sm" className={className}>
      {getLanguageFlag(language)}
      <span>
        <span className="text-content-secondary">
          {kind === "native" ? "Native" : "Learning"}:
        </span>{" "}
        {capitialize(language)}
      </span>
    </Badge>
  );
};

export default LanguageBadge;
