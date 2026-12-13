import { useEffect, useState } from "react";

interface TypingEffectProps {
  roles: string[];
  typingSpeed?: number;
  erasingSpeed?: number;
  delayBetween?: number;
}

export default function TypingEffect({
  roles,
  typingSpeed = 100,
  erasingSpeed = 60,
  delayBetween = 2000,
}: TypingEffectProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = roles[currentRoleIndex];

    if (isDeleting) {
      // Erasing characters
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, erasingSpeed);
    } else {
      // Typing characters
      timer = setTimeout(() => {
        setCurrentText((prev) => fullText.slice(0, prev.length + 1));
      }, typingSpeed);
    }

    // Switch state from typing to deleting when word is fully typed
    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, delayBetween);
    }

    // Switch state from deleting to next word when word is fully erased
    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, roles, typingSpeed, erasingSpeed, delayBetween]);

  return (
    <span className="inline-block" id="role-typing-wrapper">
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 font-semibold">
        {currentText || "\u00A0"}
      </span>
      <span
        className="ml-1 inline-block w-1.5 h-6 bg-purple-500 animate-[pulse_0.8s_infinite]"
        id="typing-cursor"
      />
    </span>
  );
}
