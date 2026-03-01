import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Zap,
  Battery,
  Lightbulb,
  Wind,
  Sun,
  Trophy,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Flame,
  Star,
  Volume2,
  VolumeX,
  Trees,
  Box,
  Ruler,
  Beaker,
  LayoutGrid,
  ChevronLeft,
  Eye,
  Video
} from 'lucide-react';
import { QUIZ_SECTIONS } from './constants';
import { GameState, UserProgress, Question, QuizSection } from './types';

// Sound effect URLs (Public CDN)
const SOUNDS = {
  CORRECT: 'https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3', // Success chime
  WRONG: 'https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3', // Error buzz
  NEXT: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3', // Click/Pop
  START: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3', // Game start
  WIN: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3' // Victory
};

const ENCOURAGEMENTS = [
  "You're a Science Superstar! 🌟",
  "Wow! You're on fire! 🔥",
  "Genius at work! 🧠",
  "Keep it up, Explorer! 🚀",
  "Science is fun with you! 🧪",
  "Unstoppable! ⚡",
  "You've got this! 💪",
  "Amazing discovery! 🔍"
];

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('SELECT_SECTION');
  const [selectedSection, setSelectedSection] = useState<QuizSection | null>(null);
  const [progress, setProgress] = useState<UserProgress>({
    score: 0,
    currentQuestionIndex: 0,
    streak: 0,
    answers: []
  });
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedMultiOptions, setSelectedMultiOptions] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [hasRefreshed, setHasRefreshed] = useState(false);

  const [popupFeedback, setPopupFeedback] = useState<{
    isVisible: boolean;
    isCorrect: boolean;
    title: string;
    explanation: string;
  } | null>({
    isVisible: false,
    isCorrect: false,
    title: "",
    explanation: ""
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [hasReadExplanation, setHasReadExplanation] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
  const [inputValues, setInputValues] = useState<string[]>([]);
  const [spokenWordIndex, setSpokenWordIndex] = useState<number>(-1);
  const [encouragement, setEncouragement] = useState("");

  // --- MATCHING STATE ---
  const [matchedPairs, setMatchedPairs] = useState<Record<string, { id: string; value: string }>>({});
  const [draggedItem, setDraggedItem] = useState<{ id: string; value: string } | null>(null);
  const [matchingOptions, setMatchingOptions] = useState<{ id: string; value: string }[]>([]);

  // --- INLINE DRAG & DROP STATE (for MULTI_SELECT) ---
  const [inlineAnswers, setInlineAnswers] = useState<Record<number, { id: string; value: string }>>({});
  const [showValidationColors, setShowValidationColors] = useState(false);

  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  useEffect(() => {
    // Preload sounds
    Object.entries(SOUNDS).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audioRefs.current[key] = audio;
    });
  }, []);

  // Shuffle options whenever the question index changes
  useEffect(() => {
    if (gameState === 'QUESTION' && gameQuestions.length > 0) {
      const currentQuestion = gameQuestions[progress.currentQuestionIndex];
      setSpokenWordIndex(-1);
      setSelectedMultiOptions([]);
      setPopupFeedback(null);
      if (currentQuestion.type === 'MATCHING') {
        const draggables = currentQuestion.matching_pairs?.map(p => ({
          id: `opt_${p.id}`,
          value: String(p.drop_value)
        })) || [];
        setMatchingOptions(shuffleArray(draggables));
        setMatchedPairs({});
      } else if (currentQuestion.type === 'MULTI_SELECT') {
        const draggables = currentQuestion.options?.map((opt, i) => ({
          id: `ms_${i}`,
          value: opt
        })) || [];
        setMatchingOptions(shuffleArray(draggables));
        setInlineAnswers({});
        setShuffledOptions([]);
        setShowValidationColors(false);
      } else if (currentQuestion.type !== 'INPUT') {
        setShuffledOptions(shuffleArray(currentQuestion.options || []));
      } else {
        setShuffledOptions([]);
      }
      setShowValidationColors(false);

      // Initialize input values for each [___] in the question text
      const blankCount = (currentQuestion.question_text.match(/\[___\]/g) || []).length;
      setInputValues(new Array(blankCount).fill(''));
    }
    setShowHint(false); // Reset hint for new question
  }, [progress.currentQuestionIndex, gameState, gameQuestions]);

  const playSound = useCallback((key: keyof typeof SOUNDS) => {
    if (soundEnabled && audioRefs.current[key]) {
      const sound = audioRefs.current[key];
      sound.currentTime = 0;
      sound.play().catch(e => console.log('Audio play blocked:', e));
    }
  }, [soundEnabled]);

  const currentQuestion = gameQuestions[progress.currentQuestionIndex];

  const speakHint = useCallback((text: string) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Try to find a high-quality female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v =>
      v.name.includes('Google') && (v.name.includes('Female') || v.name.includes('English'))
    ) || voices.find(v =>
      v.name.includes('Samantha') ||
      v.name.includes('Zira') ||
      v.name.includes('Female') ||
      v.name.includes('Victoria') ||
      v.name.includes('Karen') ||
      v.name.includes('Moira')
    );

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    utterance.rate = 0.85; // Slightly slower for clarity
    utterance.pitch = 1.05; // Natural lady-like pitch

    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const charIndex = event.charIndex;
        // Find which word index this charIndex belongs to
        const words = text.split(/\s+/);
        let currentPos = 0;
        let wordIdx = -1;

        for (let i = 0; i < words.length; i++) {
          const word = words[i];
          const startPos = text.indexOf(word, currentPos);
          const endPos = startPos + word.length;

          if (charIndex >= startPos && charIndex < endPos + 1) {
            wordIdx = i;
            break;
          }
          currentPos = endPos;
        }

        if (wordIdx !== -1) {
          setSpokenWordIndex(wordIdx);
        }
      }
    };

    utterance.onend = () => {
      setSpokenWordIndex(-1);
    };

    utterance.onerror = () => {
      setSpokenWordIndex(-1);
    };

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  // Ensure voices are loaded
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
      }
    }
  }, []);

  useEffect(() => {
    if (showHint && currentQuestion?.hint) {
      speakHint(currentQuestion.hint);
    } else {
      window.speechSynthesis?.cancel();
      setSpokenWordIndex(-1);
    }
  }, [showHint, currentQuestion, speakHint]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const handleSelectSection = (section: QuizSection) => {
    playSound('NEXT');
    setSelectedSection(section);
    setGameState('START');
  };

  const handleStart = () => {
    if (!selectedSection) return;
    playSound('START');
    const randomizedQuestions = shuffleArray(selectedSection.questions);
    setGameQuestions(randomizedQuestions);
    setGameState('QUESTION');
    setProgress({
      score: 0,
      currentQuestionIndex: 0,
      streak: 0,
      answers: []
    });
  };

  const handleWatchVideo = () => {
    playSound('NEXT');
    setGameState('VIDEO');
  };

  const handleBackToSections = () => {
    playSound('NEXT');
    setGameState('SELECT_SECTION');
    setSelectedSection(null);
    setGameQuestions([]);
  };

  const handleSelectOption = (option: string) => {
    const correct = option.toLowerCase().trim() === currentQuestion.correct_answer.toLowerCase().trim();
    setSelectedOption(option);
    setIsCorrect(correct);
    if (!correct) {
      setHasReadExplanation(true);
    }

    if (correct) {
      playSound('CORRECT');
      setEncouragement(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FFA500', '#FF4500']
      });
      setPopupFeedback({
        isVisible: true,
        isCorrect: true,
        title: "WoW, that's right!",
        explanation: currentQuestion.explanation_correct
      });
    } else {
      playSound('WRONG');
      setEncouragement("");
      setPopupFeedback({
        isVisible: true,
        isCorrect: false,
        title: "Yew, it was wrong",
        explanation: currentQuestion.explanation_wrong
      });
    }

    setProgress(prev => ({
      ...prev,
      score: correct ? prev.score + 1 : prev.score,
      streak: correct ? prev.streak + 1 : 0,
      answers: [...prev.answers, {
        questionId: currentQuestion.id,
        selectedAnswer: option,
        isCorrect: correct
      }]
    }));
  };

  const handleSelectMultiOption = (option: string) => {
    // If the popup is already showing, ignore clicks
    if (popupFeedback?.isVisible) return;

    const requiredAnswers = currentQuestion.correct_answer.split(',').map(a => a.trim().toLowerCase());

    // We compute what the new selected options *will* be
    const isAlreadySelected = selectedMultiOptions.includes(option);
    const newOptions = isAlreadySelected
      ? selectedMultiOptions.filter(item => item !== option)
      : [...selectedMultiOptions, option];

    // Since we want to limit to the exact number of required options:
    // If they attempt to add an option and they already have the max allowed, ignore it, 
    // unless the length is exactly 2, then we allow it so it evaluates. 
    // It's cleaner to just update the state, and if the absolute length hits the requirement, evaluate.
    if (!isAlreadySelected && selectedMultiOptions.length >= requiredAnswers.length) {
      return; // Do nothing if trying to select more than required answers.
    }

    setSelectedMultiOptions(newOptions);

    // If we have selected the required number of answers, trigger auto-submit!
    if (newOptions.length === requiredAnswers.length) {
      const userAnswers = newOptions.map(a => a.toLowerCase());

      const correctCount = userAnswers.filter(ans => requiredAnswers.includes(ans)).length;
      const incorrectCount = userAnswers.filter(ans => !requiredAnswers.includes(ans)).length;

      const correct = requiredAnswers.length === userAnswers.length &&
        requiredAnswers.every(ans => userAnswers.includes(ans));

      if (correct) {
        setSelectedOption(newOptions.join(' and '));
        setIsCorrect(true);
        setHasReadExplanation(true);

        playSound('CORRECT');
        setEncouragement(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFD700', '#FFA500', '#FF4500']
        });

        setPopupFeedback({
          isVisible: true,
          isCorrect: true,
          title: "WoW, that's right!",
          explanation: currentQuestion.explanation_correct
        });

        setProgress(prev => ({
          ...prev,
          score: prev.score + 1,
          streak: prev.streak + 1,
          answers: [...prev.answers, {
            questionId: currentQuestion.id,
            selectedAnswer: newOptions.join(', '),
            isCorrect: true
          }]
        }));
      } else {
        playSound('WRONG');

        // Formulate feedback based on what they got right/wrong
        let feedback = "Not quite! ";
        if (correctCount > 0 && incorrectCount > 0) {
          feedback = `Almost! You found ${correctCount} correct word${correctCount > 1 ? 's' : ''}, but selected ${incorrectCount} wrong word${incorrectCount > 1 ? 's' : ''}. `;
        } else if (correctCount === 0 && incorrectCount > 0) {
          feedback = `Oops, none of those are correct. `;
        }

        setPopupFeedback({
          isVisible: true,
          isCorrect: false,
          title: "Yew, it was wrong",
          explanation: `${feedback}${currentQuestion.explanation_wrong}`
        });
      }
    }
  };

  const handleDragStart = (e: React.DragEvent, item: { id: string; value: string }) => {
    // If the item is already matched somewhere, remove it from the slots so it can be dragged again
    // (Optional: this could just pick it up)
    setDraggedItem(item);
  };

  const handleItemClick = (item: { id: string; value: string }) => {
    if (draggedItem?.id === item.id) {
      setDraggedItem(null);
    } else {
      setDraggedItem(item);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Must be called to allow dropping
  };

  const handleDrop = (e: React.DragEvent | React.MouseEvent | null, slotId: string) => {
    if (e) e.preventDefault();
    if (!draggedItem || popupFeedback?.isVisible) return;

    // Remove the dragged item from any other slot if it's already placed
    const prevPairs = { ...matchedPairs };
    const existingKey = Object.keys(prevPairs).find(k => prevPairs[k]?.id === draggedItem.id);
    if (existingKey) {
      delete prevPairs[existingKey];
    }

    const newPairs = { ...prevPairs, [slotId]: draggedItem };
    setMatchedPairs(newPairs);
    setDraggedItem(null);
    setShowValidationColors(false); // hide feedback styling when changing answers

    // Auto-evaluate if all slots are filled
    if (currentQuestion.type === 'MATCHING' && currentQuestion.matching_pairs) {
      if (Object.keys(newPairs).length === currentQuestion.matching_pairs.length) {
        setShowValidationColors(true); // show feedback styling on evaluate
        const correct = currentQuestion.matching_pairs.every(p => newPairs[p.id]?.value === String(p.drop_value));
        setIsCorrect(correct);
        if (!correct) {
          setHasReadExplanation(true);
        }

        if (correct) {
          playSound('CORRECT');
          setEncouragement(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FFD700', '#FFA500', '#FF4500']
          });

          setPopupFeedback({
            isVisible: true,
            isCorrect: true,
            title: "WoW, that's right!",
            explanation: currentQuestion.explanation_correct
          });

          setProgress(prev => ({
            ...prev,
            score: prev.score + 1,
            streak: prev.streak + 1,
            answers: [...prev.answers, {
              questionId: currentQuestion.id,
              selectedAnswer: "Matched pairs correctly",
              isCorrect: true
            }]
          }));
        } else {
          playSound('WRONG');
          setPopupFeedback({
            isVisible: true,
            isCorrect: false,
            title: "Yew, it was wrong",
            explanation: currentQuestion.explanation_wrong
          });
        }
      }
    }
  };

  const handleRemoveMatch = (slotId: string) => {
    if (popupFeedback?.isVisible) return;
    const newPairs = { ...matchedPairs };
    delete newPairs[slotId];
    setMatchedPairs(newPairs);
    setShowValidationColors(false);
  };

  const handleInlineDrop = (e: React.DragEvent | React.MouseEvent | null, blankIndex: number) => {
    if (e) e.preventDefault();
    if (!draggedItem || popupFeedback?.isVisible) return;

    // Remove the dragged item from any other inline slot if it's already placed
    const prevAnswers = { ...inlineAnswers };
    const existingKeyStr = Object.keys(prevAnswers).find(k => prevAnswers[Number(k)]?.id === draggedItem.id);
    if (existingKeyStr) {
      delete prevAnswers[Number(existingKeyStr)];
    }

    const newAnswers = { ...prevAnswers, [blankIndex]: draggedItem };
    setInlineAnswers(newAnswers);
    setDraggedItem(null);
    setShowValidationColors(false);

    // Auto-evaluate if all blanks are filled
    const blanksCount = (currentQuestion.question_text.match(/____/g) || []).length;
    if (Object.keys(newAnswers).length === blanksCount) {
      setShowValidationColors(true);
      // Collect the values in order
      const submittedValues = [];
      for (let i = 0; i < blanksCount; i++) {
        submittedValues.push(newAnswers[i]?.value || '');
      }

      const isCorrectAnswer = submittedValues.join(',') === currentQuestion.correct_answer;
      setIsCorrect(isCorrectAnswer);
      if (!isCorrectAnswer) {
        setHasReadExplanation(true);
      }

      if (isCorrectAnswer) {
        playSound('CORRECT');
        setEncouragement(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFD700', '#FFA500', '#FF4500']
        });

        setPopupFeedback({
          isVisible: true,
          isCorrect: true,
          title: "WoW, that's right!",
          explanation: currentQuestion.explanation_correct
        });
      } else {
        playSound('WRONG');

        // Count how many are in the right position
        const correctAnswersArr = currentQuestion.correct_answer.split(',');
        let exactMatches = 0;
        for (let i = 0; i < blanksCount; i++) {
          if (submittedValues[i] === correctAnswersArr[i]) {
            exactMatches++;
          }
        }

        let feedback = '';
        if (exactMatches > 0 && exactMatches < blanksCount) {
          feedback = `Almost! You placed ${exactMatches} word${exactMatches > 1 ? 's' : ''} in the correct blank. `;
        } else {
          feedback = `Oops, none of those are in the right spot! `;
        }

        setPopupFeedback({
          isVisible: true,
          isCorrect: false,
          title: "Yew, it was wrong",
          explanation: `${feedback}${currentQuestion.explanation_wrong}`
        });
      }
    }
  };

  const handleRemoveInlineMatch = (blankIndex: number) => {
    if (popupFeedback?.isVisible) return;
    const newAnswers = { ...inlineAnswers };
    delete newAnswers[blankIndex];
    setInlineAnswers(newAnswers);
    setShowValidationColors(false);
  };

  const handleSubmitInput = () => {
    const answers = currentQuestion.correct_answer.split(',').map(a => a.trim().toLowerCase());
    const userAnswers = inputValues.map(v => v.trim().toLowerCase());

    const correct = answers.every((ans, idx) => ans === userAnswers[idx]);

    setSelectedOption(userAnswers.join(', '));
    setIsCorrect(correct);
    if (!correct) {
      setHasReadExplanation(true);
    }

    if (correct) {
      playSound('CORRECT');
      setEncouragement(ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)]);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#4ade80', '#60a5fa', '#f472b6']
      });
      setPopupFeedback({
        isVisible: true,
        isCorrect: true,
        title: "WoW, that's right!",
        explanation: currentQuestion.explanation_correct
      });
    } else {
      playSound('WRONG');
      setEncouragement("");
      setPopupFeedback({
        isVisible: true,
        isCorrect: false,
        title: "Yew, it was wrong",
        explanation: currentQuestion.explanation_wrong
      });
    }

    setProgress(prev => ({
      ...prev,
      score: correct ? prev.score + 1 : prev.score,
      streak: correct ? prev.streak + 1 : 0,
      answers: [...prev.answers, {
        questionId: currentQuestion.id,
        selectedAnswer: userAnswers.join(', '),
        isCorrect: correct
      }]
    }));
  };

  const handleSkip = () => {
    playSound('NEXT');
    setSelectedOption('Skipped');
    setIsCorrect(false);
    setGameState('FEEDBACK');
    setHasReadExplanation(true);
    setPopupFeedback(null);

    setProgress(prev => ({
      ...prev,
      streak: 0,
      answers: [...prev.answers, {
        questionId: currentQuestion.id,
        selectedAnswer: 'Skipped',
        isCorrect: false
      }]
    }));
  };

  const handlePopupContinue = () => {
    playSound('NEXT');
    if (popupFeedback?.isCorrect) {
      handleNext();
    } else {
      setPopupFeedback(null);
      setSelectedMultiOptions([]);
      setMatchedPairs({});
    }
  };

  const handleNext = () => {
    playSound('NEXT');
    setHasReadExplanation(false);
    setVoiceError(null);
    setInputValues([]);
    setPopupFeedback(null);
    setMatchedPairs({});
    if (progress.currentQuestionIndex < gameQuestions.length - 1) {
      setProgress(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
      setSelectedOption(null);
      setIsCorrect(null);
      setGameState('QUESTION');
    } else {
      setGameState('END');
      confetti({
        particleCount: 300,
        spread: 160,
        origin: { y: 0.5 },
        colors: ['#FFD700', '#4ade80', '#60a5fa', '#f472b6']
      });
    }
  };

  const handleRestart = () => {
    playSound('NEXT');
    setHasReadExplanation(false);
    setVoiceError(null);
    // Restart current section
    handleStart();
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError("Voice recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceError(null);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      const targetText = (isCorrect ? currentQuestion.explanation_correct : currentQuestion.explanation_wrong).toLowerCase();

      // Simple kid-friendly matching: check if at least 40% of words are present
      const targetWords = targetText.split(/\s+/).filter(w => w.length > 3);
      const foundWords = targetWords.filter(word => transcript.includes(word));

      const matchRatio = foundWords.length / targetWords.length;

      if (matchRatio >= 0.4 || transcript.length > targetText.length * 0.5) {
        setHasReadExplanation(true);
        playSound('CORRECT');
      } else {
        setVoiceError("I didn't quite catch that. Try reading it again clearly!");
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      if (event.error === 'not-allowed') {
        setVoiceError("Microphone access denied. Please enable it to continue.");
      } else {
        setVoiceError("Oops! Something went wrong with the microphone. Try again!");
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1A1A] font-sans selection:bg-yellow-200">
      <div className="max-w-2xl mx-auto px-6 py-12 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            {gameState !== 'SELECT_SECTION' && (
              <button
                onClick={handleBackToSections}
                className="p-2 hover:bg-black/5 rounded-xl transition-colors"
                title="Back to Sections"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}
            <div className={`p-3 rounded-2xl ${selectedSection ? selectedSection.color : 'bg-black'} text-white shadow-lg`}>
              {selectedSection ? (
                (() => {
                  const Icon = { Zap, Trees, Box, Ruler, Beaker }[selectedSection.icon as any] || Zap;
                  return <Icon className="w-6 h-6" />;
                })()
              ) : (
                <LayoutGrid className="w-6 h-6" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight">
                {selectedSection ? selectedSection.title : 'Science Final Exam'}
              </h1>
              <p className="text-xs font-bold text-black/40 uppercase tracking-widest">
                {gameState === 'SELECT_SECTION' ? 'Choose a Topic' : 'Learning Quest'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-3 hover:bg-black/5 rounded-2xl transition-all active:scale-95"
            >
              {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </button>

            {gameState !== 'SELECT_SECTION' && gameState !== 'START' && gameState !== 'END' && (
              <>
                <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-black/5 shadow-sm">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-semibold">{progress.score}</span>
                </div>
                {progress.streak > 1 && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-1.5 bg-orange-100 px-3 py-1.5 rounded-full border border-orange-200 text-orange-700"
                  >
                    <Flame className="w-4 h-4 fill-current" />
                    <span className="text-sm font-bold">{progress.streak}</span>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </header>

        <main className="flex-grow flex flex-col justify-center relative">
          {/* Science Guide Character */}
          <AnimatePresence>
            {(gameState === 'QUESTION' || gameState === 'FEEDBACK') && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                className="absolute -right-24 top-0 hidden lg:block"
              >
                <div className="relative">
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      rotate: gameState === 'FEEDBACK' && isCorrect ? [0, 10, -10, 0] : 0
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="text-7xl filter drop-shadow-lg"
                  >
                    {gameState === 'FEEDBACK' ? (isCorrect ? '🧑‍🔬' : '🧐') : '🧑‍🔬'}
                  </motion.div>
                  {gameState === 'FEEDBACK' && isCorrect && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-12 -left-12 bg-white p-3 rounded-2xl shadow-xl border border-black/5 text-sm font-bold w-32"
                    >
                      {encouragement}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {gameState === 'SELECT_SECTION' && (
              <motion.div
                key="select-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-black mb-2">Pick your mission!</h2>
                  <p className="text-lg text-black/60">Which science topic do you want to master today?</p>
                </div>

                <div className="grid gap-4">
                  {QUIZ_SECTIONS.map((section) => {
                    const Icon = { Zap, Trees, Box, Ruler, Beaker }[section.icon as any] || Zap;
                    return (
                      <button
                        key={section.id}
                        onClick={() => handleSelectSection(section)}
                        className="group relative flex items-center gap-6 p-6 bg-white rounded-3xl border-2 border-transparent hover:border-black/5 hover:shadow-xl transition-all active:scale-[0.98] text-left"
                      >
                        <div className={`p-4 rounded-2xl ${section.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                          <Icon className="w-8 h-8" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-black">{section.title}</h3>
                          <p className="text-black/60">{section.description}</p>
                        </div>
                        <ArrowRight className="w-6 h-6 text-black/20 group-hover:text-black group-hover:translate-x-1 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {gameState === 'START' && selectedSection && (
              <motion.div
                key="start"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="text-center space-y-8"
              >
                <div className="relative inline-block">
                  <div className={`absolute inset-0 ${selectedSection.color} blur-3xl opacity-20 animate-pulse`} />
                  <div className={`relative p-8 rounded-[3rem] ${selectedSection.color} text-white shadow-2xl`}>
                    {(() => {
                      const Icon = { Zap, Trees, Box, Ruler, Beaker }[selectedSection.icon as any] || Zap;
                      return <Icon className="w-24 h-24" />;
                    })()}
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-5xl font-black tracking-tight leading-tight">
                    Ready for the <br />
                    <span className="text-yellow-500">{selectedSection.title.split(' ').slice(1).join(' ')}</span>?
                  </h2>
                  <p className="text-xl text-black/60 max-w-md mx-auto">
                    {selectedSection.description} Answer questions, read the secrets, and become a science pro!
                  </p>
                </div>

                <div className="pt-8 flex flex-col items-center gap-4">
                  {selectedSection.video_url && (
                    <button
                      onClick={handleWatchVideo}
                      className="group flex items-center justify-center gap-3 bg-indigo-600 text-white px-12 py-4 rounded-3xl font-bold text-xl hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
                    >
                      <Video className="w-6 h-6" />
                      Watch Explanation
                    </button>
                  )}
                  <button
                    onClick={handleStart}
                    className="group flex items-center justify-center gap-3 bg-black text-white px-12 py-6 rounded-3xl font-bold text-2xl hover:bg-zinc-800 transition-all active:scale-95 shadow-2xl shadow-black/20 w-full max-w-[300px]"
                  >
                    Start Adventure
                    <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {gameState === 'VIDEO' && selectedSection?.video_url && (
              <motion.div
                key="video"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8 flex flex-col items-center"
              >
                <div className="w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-black/5 aspect-video relative">
                  {selectedSection.video_url.includes('youtube.com') || selectedSection.video_url.includes('youtu.be') ? (
                    <iframe
                      className="w-full h-full"
                      src={selectedSection.video_url}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <video
                      controls
                      autoPlay
                      className="w-full h-full object-contain"
                      src={selectedSection.video_url}
                    >
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>

                <div className="pt-4 text-center">
                  <h3 className="text-2xl font-bold mb-4">Ready to test your knowledge?</h3>
                  <button
                    onClick={handleStart}
                    className="group flex items-center justify-center gap-3 bg-emerald-500 text-white px-12 py-4 rounded-3xl font-bold text-xl hover:bg-emerald-600 transition-all active:scale-95 shadow-lg shadow-emerald-500/20 w-full"
                  >
                    Start Quiz
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}

            {gameState === 'QUESTION' && (
              <motion.div
                key="question"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-bold uppercase tracking-widest text-black/40">
                      Question {progress.currentQuestionIndex + 1} of {gameQuestions.length}
                    </span>
                    <span className="text-xs font-bold text-black/40">
                      {Math.round(((progress.currentQuestionIndex) / gameQuestions.length) * 100)}% Complete
                    </span>
                  </div>
                  <div className="h-2 bg-black/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${((progress.currentQuestionIndex) / gameQuestions.length) * 100}%` }}
                      className={`h-full ${selectedSection?.color || 'bg-yellow-400'}`}
                    />
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                  {currentQuestion.type === 'INPUT' ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {currentQuestion.question_text.split(/\[___\]/).map((part, i, arr) => (
                        <React.Fragment key={i}>
                          <span>{part}</span>
                          {i < arr.length - 1 && (
                            <input
                              type="text"
                              value={inputValues[i] || ''}
                              onChange={(e) => {
                                const newValues = [...inputValues];
                                newValues[i] = e.target.value;
                                setInputValues(newValues);
                              }}
                              className="w-24 px-3 py-1 border-b-4 border-black/10 focus:border-yellow-400 outline-none text-center font-black text-yellow-600 bg-transparent transition-colors"
                              placeholder="???"
                            />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  ) : currentQuestion.type === 'MULTI_SELECT' ? (
                    "Complete the sentence by dragging the missing words into the blanks:"
                  ) : (
                    currentQuestion.question_text
                  )}
                </h3>

                {currentQuestion.image_url && (
                  <div className="rounded-3xl overflow-hidden border-4 border-black/5 shadow-inner bg-white">
                    <img
                      src={currentQuestion.image_url}
                      alt="Question illustration"
                      className="w-full h-auto object-contain max-h-[300px]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => {
                      setShowHint(!showHint);
                      playSound('NEXT');
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-700 font-bold text-sm hover:bg-yellow-200 transition-colors border border-yellow-200"
                  >
                    <Lightbulb className={`w-4 h-4 ${showHint ? 'fill-current' : ''}`} />
                    {showHint ? 'Hide Hint' : 'Need a Hint?'}
                  </button>

                  <button
                    onClick={handleSkip}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 text-zinc-500 font-bold text-sm hover:bg-zinc-200 transition-colors border border-zinc-200"
                  >
                    Skip Question
                  </button>
                </div>

                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-blue-50 border border-blue-100 p-6 rounded-2xl text-blue-800 text-center overflow-hidden"
                    >
                      <div className="flex flex-wrap justify-center gap-x-1.5 gap-y-1 text-lg font-medium italic">
                        {currentQuestion.hint.split(/\s+/).map((word, idx) => (
                          <motion.span
                            key={idx}
                            animate={{
                              scale: spokenWordIndex === idx ? 1.15 : 1,
                              color: spokenWordIndex === idx ? '#2563eb' : '#1e40af',
                              backgroundColor: spokenWordIndex === idx ? '#dbeafe' : 'transparent',
                            }}
                            className="px-1 rounded transition-colors"
                          >
                            {word}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid gap-4">
                  {currentQuestion.type === 'INPUT' ? (
                    <button
                      onClick={handleSubmitInput}
                      disabled={inputValues.some(v => !v.trim())}
                      className={`w-full group flex items-center justify-center gap-3 p-6 rounded-2xl font-bold text-xl transition-all shadow-lg ${inputValues.every(v => v.trim())
                        ? 'bg-black text-white hover:bg-zinc-800 active:scale-95 shadow-black/10'
                        : 'bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none'
                        }`}
                    >
                      Check Answer
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : currentQuestion.type === 'MATCHING' ? (
                    <div className="space-y-8">
                      {/* Left: Fixed Items & Drop Zones */}
                      <div className="space-y-4">
                        {currentQuestion.matching_pairs?.map((pair) => {
                          const matchedRight = matchedPairs[pair.id];
                          const isSlotCorrect = matchedRight ? matchedRight.value === String(pair.drop_value) : false;
                          const slotStyles = matchedRight
                            ? showValidationColors
                              ? isSlotCorrect
                                ? 'border-emerald-500 bg-emerald-100 shadow-[inset_0_2px_10px_rgba(16,185,129,0.15)] text-emerald-800 border-solid'
                                : 'border-rose-500 bg-rose-100 shadow-[inset_0_2px_10px_rgba(244,63,94,0.15)] text-rose-800 border-solid'
                              : 'border-emerald-400 bg-emerald-50 shadow-sm text-emerald-700 border-solid cursor-pointer'
                            : 'border-zinc-300 bg-zinc-50 border-dashed';

                          return (
                            <div key={pair.id} className="flex items-center gap-4 bg-white/50 p-4 rounded-xl border border-black/5">
                              <div className="w-1/3 font-bold text-lg text-right pr-4 border-r-2 border-dashed border-black/10">
                                {pair.left}
                              </div>
                              <div
                                className={`w-1/3 h-16 rounded-xl border-2 flex items-center justify-center transition-all ${slotStyles}`}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop(e, pair.id)}
                                onClick={() => draggedItem ? handleDrop(null, pair.id) : (matchedRight && handleRemoveMatch(pair.id))}
                              >
                                {matchedRight ? (
                                  <span className="font-bold text-xl">{matchedRight.value}</span>
                                ) : (
                                  <span className="text-zinc-400 text-sm font-bold uppercase tracking-widest">Drop Here</span>
                                )}
                              </div>
                              <div className="w-1/3 font-bold text-lg text-left pl-4 border-l-2 border-dashed border-black/10">
                                {pair.right}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Right: Draggable Options Bank */}
                      <div className="p-6 bg-black/5 rounded-2xl">
                        <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-widest text-center mb-4">
                          Drag these to match
                        </h4>
                        <div className="flex flex-wrap gap-3 justify-center">
                          {matchingOptions.map((option) => {
                            // Hide if it's currently dropped in a slot
                            const isMatched = Object.values(matchedPairs).some((v: any) => v.id === option.id);
                            if (isMatched) return null;

                            return (
                              <div
                                key={option.id}
                                draggable
                                onClick={() => handleItemClick(option)}
                                onDragStart={(e) => handleDragStart(e, option)}
                                className={`px-6 py-3 bg-white border-2 shadow-sm rounded-xl font-bold cursor-pointer hover:border-black/20 hover:shadow-md transition-all select-none touch-manipulation text-xl ${
                                  draggedItem?.id === option.id ? 'ring-4 ring-yellow-400 border-yellow-400 scale-105' : 'border-zinc-200'
                                }`}
                              >
                                {option.value}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : currentQuestion.type === 'MULTI_SELECT' ? (
                    <div className="space-y-8">
                      {/* Left/Top: Inline Sentence with Drop Zones */}
                      <div className="bg-white/50 p-6 rounded-2xl border border-black/5 text-xl font-medium leading-relaxed shadow-sm">
                        {currentQuestion.question_text.split(/(____)/g).map((part, idx) => {
                          if (part === '____') {
                            const blankIndex = Math.floor(idx / 2);
                            const droppedItem = inlineAnswers[blankIndex];
                            const correctAnswersArr = currentQuestion.correct_answer.split(',');
                            const isSlotCorrect = droppedItem ? droppedItem.value === correctAnswersArr[blankIndex] : false;

                            const slotStyles = droppedItem
                              ? showValidationColors
                                ? isSlotCorrect
                                  ? 'border-emerald-500 bg-emerald-100 shadow-[inset_0_1px_5px_rgba(16,185,129,0.15)] text-emerald-800 border-solid cursor-pointer'
                                  : 'border-rose-500 bg-rose-100 shadow-[inset_0_1px_5px_rgba(244,63,94,0.15)] text-rose-800 border-solid cursor-pointer'
                                : 'border-emerald-400 bg-emerald-50 shadow-sm text-emerald-700 border-solid cursor-pointer'
                              : 'border-zinc-300 bg-zinc-50 border-dashed';

                            return (
                              <span
                                key={`blank-${blankIndex}`}
                                className={`inline-flex items-center justify-center min-w-[8rem] h-10 mx-2 rounded-lg border-2 align-middle transition-all ${slotStyles}`}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleInlineDrop(e, blankIndex)}
                                onClick={() => draggedItem ? handleInlineDrop(null, blankIndex) : (droppedItem && handleRemoveInlineMatch(blankIndex))}
                              >
                                {droppedItem ? (
                                  <span className="font-bold text-base">{droppedItem.value}</span>
                                ) : (
                                  <span className="text-zinc-400 text-xs font-bold uppercase tracking-widest px-4">Drop Here</span>
                                )}
                              </span>
                            );
                          }
                          return <span key={`text-${idx}`}>{part}</span>;
                        })}
                      </div>

                      {/* Right/Bottom: Draggable Options Bank */}
                      <div className="p-6 bg-black/5 rounded-2xl">
                        <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-widest text-center mb-4">
                          Drag the missing words
                        </h4>
                        <div className="flex flex-wrap gap-3 justify-center">
                          {matchingOptions.map((option) => {
                            // Hide if it's currently dropped in a slot
                            const isMatched = Object.values(inlineAnswers).some((v: any) => v.id === option.id);
                            if (isMatched) return null;

                            return (
                              <div
                                key={option.id}
                                draggable
                                onClick={() => handleItemClick(option)}
                                onDragStart={(e) => handleDragStart(e, option)}
                                className={`px-6 py-2 bg-white border-2 shadow-sm rounded-xl font-bold cursor-pointer hover:border-black/20 hover:shadow-md transition-all select-none touch-manipulation text-lg ${
                                  draggedItem?.id === option.id ? 'ring-4 ring-yellow-400 border-yellow-400 scale-105' : 'border-zinc-200'
                                }`}
                              >
                                {option.value}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    shuffledOptions.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(option)}
                        className="w-full text-left p-6 rounded-2xl border-2 border-black/5 bg-white hover:border-black hover:bg-zinc-50 transition-all active:scale-[0.98] group"
                      >
                        <div className="flex items-center gap-4">
                          <span className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center text-sm font-bold group-hover:bg-black group-hover:text-white transition-colors">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="text-lg font-medium">{option}</span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </motion.div>
            )}

            {gameState === 'FEEDBACK' && (
              <motion.div
                key="feedback"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="space-y-8"
              >
                <div className={`p-8 rounded-3xl border-2 ${isCorrect ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
                  <div className="flex items-start gap-4 mb-6">
                    {isCorrect ? (
                      <CheckCircle2 className="w-12 h-12 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-12 h-12 text-rose-500 shrink-0" />
                    )}
                    <div>
                      <h4 className={`text-2xl font-black ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isCorrect ? 'Awesome!' : 'Not quite!'}
                      </h4>
                      <p className="text-lg font-medium opacity-80">
                        {isCorrect
                          ? 'You nailed it!'
                          : `The correct answer was: ${currentQuestion.correct_answer.split(',').join(' and ')}`
                        }
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/60 p-6 rounded-2xl border border-black/5 relative overflow-hidden">
                      <p className="text-lg leading-relaxed text-black/80 italic">
                        {isCorrect
                          ? currentQuestion.explanation_correct
                          : currentQuestion.explanation_wrong
                        }
                      </p>
                      {hasReadExplanation && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute top-2 right-2 bg-emerald-500 text-white p-1 rounded-full"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </motion.div>
                      )}
                    </div>

                    {!isCorrect && (
                      <div className="bg-white/60 p-6 rounded-2xl border border-black/5">
                        <p className="text-lg leading-relaxed text-black/80">
                          <span className="font-bold text-emerald-600">Why "{currentQuestion.correct_answer}" is right:</span><br />
                          {currentQuestion.explanation_correct}
                        </p>
                      </div>
                    )}

                    {/* Voice reading section - Required for correct answers */}
                    <div className="pt-4 space-y-4">
                      {isCorrect && (
                        <div className="text-center">
                          <p className="text-sm font-bold text-black/40 uppercase tracking-widest mb-3">
                            {hasReadExplanation ? "Great reading!" : "Read the explanation out loud to continue"}
                          </p>

                          {!hasReadExplanation ? (
                            <button
                              onClick={startListening}
                              disabled={isListening}
                              className={`flex items-center gap-3 mx-auto px-6 py-3 rounded-2xl font-bold transition-all ${isListening
                                ? 'bg-yellow-100 text-yellow-600 animate-pulse'
                                : 'bg-yellow-400 text-white hover:bg-yellow-500 shadow-md active:scale-95'
                                }`}
                            >
                              <Volume2 className={`w-5 h-5 ${isListening ? 'animate-bounce' : ''}`} />
                              {isListening ? 'Listening...' : 'Tap to Read Aloud'}
                            </button>
                          ) : (
                            <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                              <CheckCircle2 className="w-5 h-5" />
                              Verified!
                            </div>
                          )}

                          {voiceError && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-rose-500 text-sm font-medium mt-2"
                            >
                              {voiceError}
                            </motion.p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  disabled={!hasReadExplanation}
                  className={`w-full group flex items-center justify-center gap-3 p-6 rounded-2xl font-bold text-xl transition-all shadow-lg ${hasReadExplanation
                    ? 'bg-black text-white hover:bg-zinc-800 active:scale-95 shadow-black/10'
                    : 'bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none'
                    }`}
                >
                  {progress.currentQuestionIndex === gameQuestions.length - 1 ? 'See Final Score' : 'Next Question'}
                  <ArrowRight className={`w-6 h-6 transition-transform ${hasReadExplanation ? 'group-hover:translate-x-1' : ''}`} />
                </button>
              </motion.div>
            )}

            {gameState === 'END' && (
              <motion.div
                key="end"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-10"
              >
                <div className="space-y-4">
                  <div className="relative inline-block">
                    <Trophy className="w-32 h-32 text-yellow-400 mx-auto" />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5, type: 'spring' }}
                      className="absolute -top-2 -right-2 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg"
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </motion.div>
                  </div>
                  <h2 className="text-4xl font-black tracking-tight">Adventure Complete!</h2>
                  <p className="text-xl text-black/60">You've powered up your knowledge!</p>
                </div>

                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                  <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
                    <div className="text-3xl font-black text-yellow-500">{progress.score}</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-black/40">Correct</div>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
                    <div className="text-3xl font-black text-emerald-500">{Math.round((progress.score / gameQuestions.length) * 100)}%</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-black/40">Accuracy</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={handleRestart}
                    className="group flex items-center justify-center gap-3 bg-black text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-zinc-800 transition-all active:scale-95 shadow-lg shadow-black/10 w-full md:w-auto mx-auto"
                  >
                    Play Again
                    <RotateCcw className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                  </button>
                  <button
                    onClick={handleBackToSections}
                    className="group flex items-center justify-center gap-3 bg-white text-black border-2 border-black/5 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-zinc-50 transition-all active:scale-95 w-full md:w-auto mx-auto"
                  >
                    Choose Another Topic
                    <LayoutGrid className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {popupFeedback?.isVisible && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className={`w-full max-w-lg p-8 rounded-[2rem] shadow-2xl border-4 ${popupFeedback.isCorrect
                  ? 'bg-emerald-50 border-emerald-400'
                  : 'bg-rose-50 border-rose-400'
                  }`}
              >
                <div className="flex flex-col items-center text-center space-y-6">
                  {popupFeedback.isCorrect ? (
                    <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                    </div>
                  ) : (
                    <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center">
                      <XCircle className="w-12 h-12 text-rose-600" />
                    </div>
                  )}

                  <h2 className={`text-4xl font-black ${popupFeedback.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}>
                    {popupFeedback.title}
                  </h2>

                  <p className="text-xl font-medium text-black/70 leading-relaxed text-left w-full bg-white/50 p-4 rounded-xl border border-black/5">
                    {popupFeedback.isCorrect && <span className="font-bold text-emerald-600 block mb-2">Why this is right:</span>}
                    {popupFeedback.explanation}
                  </p>

                  <button
                    onClick={handlePopupContinue}
                    className={`w-full py-4 rounded-xl font-bold text-xl text-white transition-all active:scale-95 shadow-lg ${popupFeedback.isCorrect
                      ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/30'
                      : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/30'
                      }`}
                  >
                    {popupFeedback.isCorrect ? 'Continue' : 'Try Again'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-black/5 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-black/20">
            Learning is the best energy source
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
