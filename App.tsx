
import React, { useState } from 'react';
import { 
  Sparkles, 
  Crown, 
  BookOpen, 
  CheckCircle, 
  XCircle, 
  ArrowRight,
  Star,
  Music,
  RotateCcw,
  Hand
} from 'lucide-react';
import { ViewState, QuizQuestion } from './types';
import { MagicButton } from './components/MagicButton';

// --- Data ---

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    context: "O céu de Enchancia está ficando cinza e escuro...",
    question: "If it rains this afternoon, we ______ play in the garden.",
    options: ["will", "won't", "do"],
    correctIndex: 1,
    explanation: "Isso mesmo! Se chover, é certeza que NÃO (won't) vamos brincar lá fora. Ninguém quer molhar a coroa!"
  },
  {
    id: 2,
    context: "O Feiticeiro Cedric está testando uma poção nova e instável!",
    question: "If Cedric drops the potion, it ______ explode!",
    options: ["won't", "is", "might"],
    correctIndex: 2,
    explanation: "Cuidado! 'Might' indica uma possibilidade. Com o Cedric, tudo pode acontecer (50% de chance)!"
  },
  {
    id: 3,
    context: "A Amber prometeu te ajudar a escolher o vestido para o baile.",
    question: "If Amber helps me, I ______ look beautiful!",
    options: ["will", "might not", "am"],
    correctIndex: 0,
    explanation: "Confiança Real! 'Will' mostra que você tem certeza que vai ficar linda com a ajuda dela!"
  },
  {
    id: 4,
    context: "O Rei Roland talvez tenha uma reunião com os trolls.",
    question: "If the King is busy, he ______ miss dinner.",
    options: ["won't", "may", "did"],
    correctIndex: 1,
    explanation: "Perfeito! 'May' é usado quando existe uma possibilidade, mas não temos certeza absoluta."
  },
  {
    id: 5,
    context: "Você está treinando muito para a corrida de cavalos voadores (Minimus).",
    question: "If I practice with Minimus, we ______ win the race!",
    options: ["will", "won't", "may"],
    correctIndex: 0,
    explanation: "É isso aí! 'Will' é usado para previsões confiantes. Com treino, a vitória é certa!"
  },
  {
    id: 6,
    context: "O coelho Clover está olhando faminto para a horta...",
    question: "If Clover sees a carrot, he ______ eat it immediately!",
    options: ["will", "won't", "is"],
    correctIndex: 0,
    explanation: "Com certeza! O Clover ama cenouras, então ele VAI (will) comer na hora!"
  },
  {
    id: 7,
    context: "O Baileywick (o mordomo real) gosta de tudo pontual.",
    question: "If we are late for class, Baileywick ______ be happy.",
    options: ["will", "won't", "do"],
    correctIndex: 1,
    explanation: "Exato! Se atrasarmos, ele NÃO vai (won't) ficar feliz. Ele gosta de pontualidade!"
  },
  {
    id: 8,
    context: "O Amuleto de Avalor brilha quando você precisa de ajuda.",
    question: "If I am in trouble, the Amulet ______ give me a power.",
    options: ["won't", "will", "are"],
    correctIndex: 1,
    explanation: "Isso! É uma promessa do amuleto: se precisar, ele VAI (will) te dar um poder."
  },
  {
    id: 9,
    context: "A Princesa Ivy quer roubar o reino e destruir as cores!",
    question: "If Ivy takes the crown, Enchancia ______ be in danger.",
    options: ["will", "won't", "am"],
    correctIndex: 0,
    explanation: "Sim! É uma certeza triste: se ela pegar a coroa, o reino ESTARÁ (will be) em perigo."
  },
  {
    id: 10,
    context: "Você não tem certeza se as fadas madrinhas receberam o convite.",
    question: "If we send a letter, the fairies ______ come to the party.",
    options: ["might", "will", "is"],
    correctIndex: 0,
    explanation: "Boa! Como não temos certeza se elas estão livres, usamos 'MIGHT' (talvez)."
  },
  {
    id: 11,
    context: "O Príncipe James está brincando com lama no jardim real.",
    question: "If James comes inside with mud, the carpets ______ get dirty.",
    options: ["won't", "will", "may"],
    correctIndex: 1,
    explanation: "Certeza absoluta! Lama + Tapete = Sujeira. Então usamos WILL."
  },
  {
    id: 12,
    context: "Sofia quer falar com os animais, mas o amuleto não está brilhando.",
    question: "If the amulet doesn't glow, she ______ understand them.",
    options: ["will", "won't", "might"],
    correctIndex: 1,
    explanation: "Isso aí. Sem a magia do amuleto, ela NÃO VAI (won't) entender os animais."
  },
  {
    id: 13,
    context: "Estamos explorando o castelo e achamos um livro suspeito na estante.",
    question: "If we push this book, a secret door ______ open.",
    options: ["won't", "is", "might"],
    correctIndex: 2,
    explanation: "Mistério! Não sabemos o que o livro faz, então 'MIGHT' (pode ser que) abra uma porta."
  },
  {
    id: 14,
    context: "A carruagem real quebrou uma roda no caminho.",
    question: "If the carriage is broken, we ______ walk to the village.",
    options: ["will", "won't", "are"],
    correctIndex: 0,
    explanation: "É a única opção! Se quebrou, nós VAMOS (will) ter que andar."
  },
  {
    id: 15,
    context: "A Gabriela (você!) está estudando muito com a Princesinha Sofia.",
    question: "If Gabriela studies hard, she ______ get a 10 on the exam!",
    options: ["will", "won't", "might"],
    correctIndex: 0,
    explanation: "Com certeza absoluta! Com seu esforço, o 10 é garantido! WILL!"
  }
];

// --- Main Component ---

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.ONBOARDING);
  
  // Quiz State
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleQuizAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return; // Prevent double click
    
    setSelectedOption(optionIndex);
    setShowExplanation(true);
    
    if (optionIndex === quizQuestions[currentQuizIndex].correctIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setView(ViewState.VICTORY);
    }
  };

  const resetApp = () => {
    setCurrentQuizIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setView(ViewState.ONBOARDING);
  };

  // --- Views ---

  const renderOnboarding = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8 animate-fade-in relative overflow-hidden bg-royal-900/30 backdrop-blur-[2px]">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30 z-0">
          <div className="absolute top-10 left-10 text-royal-300 animate-bounce"><Sparkles size={40} /></div>
          <div className="absolute bottom-20 right-10 text-royal-300 animate-pulse"><Crown size={60} /></div>
          <div className="absolute top-1/2 right-20 text-pink-200 animate-pulse"><Music size={50} /></div>
      </div>

      <div className="relative z-10 bg-white/90 backdrop-blur-md p-10 rounded-[3rem] shadow-2xl border-4 border-royal-200 max-w-lg">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-royal-400 to-purple-600 p-6 rounded-full shadow-lg text-white ring-4 ring-royal-100">
            <Crown size={64} strokeWidth={1.5} />
          </div>
        </div>
        
        <h1 className="font-script text-5xl text-royal-900 mb-4 drop-shadow-sm">Olá, Gabriela! 👑</h1>
        
        <div className="space-y-4 text-royal-800 text-lg leading-relaxed font-medium">
          <p>
            Bem-vinda à sua <strong>Jornada Real de Inglês</strong>!
          </p>
          <div className="bg-royal-50 p-5 rounded-2xl border border-royal-100 text-sm shadow-inner">
            <p className="font-bold text-royal-600 mb-3 uppercase tracking-wide flex items-center justify-center gap-2">
              <Sparkles size={16} /> Seus Talentos Mágicos <Sparkles size={16} />
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
               <span className="flex items-center justify-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm text-purple-700 font-bold border border-purple-100">
                 <Music size={18} /> Musical (93%)
               </span>
               <span className="flex items-center justify-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm text-pink-700 font-bold border border-pink-100">
                 <Hand size={18} /> Cinestésica (77%)
               </span>
            </div>
          </div>
          <p>
            Hoje vamos usar sua magia para dominar a <strong>Previsão do Futuro (First Conditionals)</strong> para você tirar 10 na prova!
          </p>
        </div>

        <div className="mt-8">
          <MagicButton onClick={() => setView(ViewState.LEARN)} className="w-full text-xl py-4 shadow-royal-300/50">
             Descobrir o Futuro <ArrowRight className="ml-2 inline" />
          </MagicButton>
        </div>
      </div>
    </div>
  );

  const renderLearn = () => (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6 animate-fade-in pb-20">
      <div className="flex items-center justify-between mb-2 bg-white/50 backdrop-blur-sm p-3 rounded-full border border-white/40 shadow-sm">
         <button 
           onClick={() => setView(ViewState.ONBOARDING)} 
           className="text-royal-800 hover:text-royal-900 font-bold flex items-center gap-1 transition-colors px-2"
         >
           ← Voltar
         </button>
         <div className="bg-royal-100 text-royal-800 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
            <BookOpen size={16} /> Grimório de Estudos
         </div>
      </div>

      <div className="bg-white/95 backdrop-blur-md rounded-[2.5rem] shadow-xl overflow-hidden border-4 border-royal-100/50">
          <div className="bg-gradient-to-r from-royal-600 to-purple-600 p-10 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
              <h2 className="text-4xl font-script font-bold relative z-10 drop-shadow-md">Previsões do Futuro</h2>
              <p className="opacity-90 mt-2 relative z-10 text-royal-100 font-medium">Dominando as First Conditionals</p>
          </div>

          <div className="p-8 space-y-10">
              {/* Formula */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-xl font-bold text-royal-900 bg-royal-50 p-8 rounded-3xl border border-royal-200 shadow-inner">
                <div className="text-center group">
                   <span className="block text-xs text-royal-500 uppercase mb-2 tracking-wider">A Condição (Agora)</span>
                   <span className="bg-white px-6 py-3 rounded-2xl shadow-md border border-royal-100 group-hover:scale-105 transition-transform block">IF + Presente</span>
                </div>
                <div className="text-royal-300 animate-pulse hidden md:block"><ArrowRight size={40} /></div>
                <div className="text-royal-300 animate-pulse md:hidden">⬇️</div>
                <div className="text-center group">
                   <span className="block text-xs text-royal-500 uppercase mb-2 tracking-wider">O Resultado (Futuro)</span>
                   <span className="bg-white px-6 py-3 rounded-2xl shadow-md border border-royal-100 group-hover:scale-105 transition-transform block">Will / Won't / May</span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Will Card */}
                <div className="bg-white p-6 rounded-3xl border-2 border-yellow-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Star size={80} /></div>
                    <div className="bg-yellow-100 w-14 h-14 flex items-center justify-center rounded-full text-yellow-600 mb-4 text-2xl shadow-sm">☀️</div>
                    <h4 className="font-bold text-xl text-royal-900 mb-2">WILL</h4>
                    <p className="text-gray-600 text-sm mb-4 min-h-[40px]">
                       <strong>100% Certeza.</strong> Vai acontecer! É uma promessa real.
                    </p>
                    <div className="bg-yellow-50 p-3 rounded-xl border border-yellow-100">
                        <p className="text-sm text-yellow-800 italic">
                           "If Sofia has time, she <strong>WILL</strong> play with Clover."
                        </p>
                    </div>
                </div>

                {/* Won't Card */}
                <div className="bg-white p-6 rounded-3xl border-2 border-red-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><XCircle size={80} /></div>
                    <div className="bg-red-100 w-14 h-14 flex items-center justify-center rounded-full text-red-600 mb-4 text-2xl shadow-sm">🚫</div>
                    <h4 className="font-bold text-xl text-royal-900 mb-2">WON'T</h4>
                    <p className="text-gray-600 text-sm mb-4 min-h-[40px]">
                       <strong>100% Certeza que NÃO.</strong> O feitiço não vai funcionar.
                    </p>
                    <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                        <p className="text-sm text-red-800 italic">
                           "If Cedric casts a bad spell, it <strong>WON'T</strong> work!"
                        </p>
                    </div>
                </div>

                {/* Might Card */}
                <div className="bg-white p-6 rounded-3xl border-2 border-purple-100 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Sparkles size={80} /></div>
                    <div className="bg-purple-100 w-14 h-14 flex items-center justify-center rounded-full text-purple-600 mb-4 text-2xl shadow-sm">🌫️</div>
                    <h4 className="font-bold text-xl text-royal-900 mb-2">MAY / MIGHT</h4>
                    <p className="text-gray-600 text-sm mb-4 min-h-[40px]">
                       <strong>Dúvida (50%).</strong> Talvez aconteça, talvez não.
                    </p>
                    <div className="bg-purple-50 p-3 rounded-xl border border-purple-100">
                        <p className="text-sm text-purple-800 italic">
                           "If Amber is nice, she <strong>MIGHT</strong> lend me a dress."
                        </p>
                    </div>
                </div>
              </div>

              {/* Learning Tips (Styles adapted for Gabriela) */}
              <div className="grid md:grid-cols-2 gap-6">
                  {/* Kinesthetic */}
                  <div className="bg-pink-50 p-6 rounded-3xl border border-pink-100 relative">
                      <div className="absolute -top-3 left-6 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                          <Hand size={12} /> Para Cinestésicos
                      </div>
                      <p className="text-pink-900 font-bold mb-3 mt-1">Use seus gestos reais!</p>
                      <ul className="space-y-2 text-sm text-pink-800">
                          <li className="flex items-center gap-2"><span className="bg-white p-1 rounded-lg shadow-sm">👍</span> <strong>WILL:</strong> Faça um joinha firme!</li>
                          <li className="flex items-center gap-2"><span className="bg-white p-1 rounded-lg shadow-sm">🙅‍♀️</span> <strong>WON'T:</strong> Faça um X com os braços!</li>
                          <li className="flex items-center gap-2"><span className="bg-white p-1 rounded-lg shadow-sm">🤷‍♀️</span> <strong>MIGHT:</strong> Levante os ombros!</li>
                      </ul>
                  </div>

                  {/* Musical */}
                  <div className="bg-purple-50 p-6 rounded-3xl border border-purple-100 relative">
                      <div className="absolute -top-3 left-6 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                          <Music size={12} /> Para Musicais
                      </div>
                      <p className="text-purple-900 font-bold mb-3 mt-1">Cante no ritmo (Rap)!</p>
                      <div className="text-sm text-purple-800 italic space-y-1 bg-white/50 p-3 rounded-xl border border-purple-100">
                          <p>🎵 "Se tá sol, WILL WILL acontecer!"</p>
                          <p>🎵 "Se tá frio, WON'T WON'T vai rolar!"</p>
                          <p>🎵 "Tá em dúvida? MAY MAY pode ser!"</p>
                      </div>
                  </div>
              </div>

              <div className="text-center pt-2">
                  <MagicButton onClick={() => setView(ViewState.QUIZ)} variant="primary" className="text-lg px-10 py-4 shadow-xl shadow-royal-500/20">
                    Estou pronta para o Desafio! <Sparkles className="ml-2 inline animate-pulse" size={20} />
                  </MagicButton>
              </div>
          </div>
      </div>
    </div>
  );

  const renderQuiz = () => (
    <div className="max-w-2xl mx-auto py-10 px-4 space-y-6 animate-fade-in h-screen flex flex-col justify-center">
       <div className="flex items-center justify-between mb-4 bg-white/50 backdrop-blur-sm p-3 rounded-full border border-white/40 shadow-sm">
         <button 
           onClick={() => setView(ViewState.LEARN)} 
           className="text-royal-800 hover:text-royal-900 font-bold flex items-center gap-1 px-2"
         >
           ← Voltar ao Grimório
         </button>
         <div className="flex items-center gap-2">
            <span className="bg-royal-100 text-royal-700 px-3 py-1 rounded-full text-sm font-bold">
               Questão {currentQuizIndex + 1} / {quizQuestions.length}
            </span>
         </div>
      </div>

       <div className="bg-white/95 backdrop-blur-md rounded-[2rem] shadow-2xl overflow-hidden border-2 border-royal-100 relative">
          {/* Progress Bar */}
          <div className="h-3 bg-gray-100 w-full">
              <div 
                className="h-full bg-gradient-to-r from-royal-400 to-purple-600 transition-all duration-500 ease-out" 
                style={{ width: `${((currentQuizIndex + 1) / quizQuestions.length) * 100}%` }}
              />
          </div>

          <div className="p-8">
             <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                   <span className="bg-purple-100 text-purple-600 p-2 rounded-xl">
                      <Sparkles size={18} />
                   </span>
                   <p className="text-purple-500 font-bold text-sm uppercase tracking-wide">Situação no Reino</p>
                </div>
                
                <div className="bg-royal-50 p-4 rounded-xl border border-royal-100 mb-6">
                    <p className="text-royal-800 italic text-lg text-center font-medium">
                        "{quizQuestions[currentQuizIndex].context}"
                    </p>
                </div>
                
                <h4 className="text-2xl font-bold text-gray-800 leading-relaxed text-center">
                    {quizQuestions[currentQuizIndex].question}
                </h4>
             </div>

             <div className="space-y-3">
                {quizQuestions[currentQuizIndex].options.map((option, idx) => {
                     let buttonStyle = "border-2 border-gray-100 hover:border-royal-300 hover:bg-royal-50 text-gray-600 hover:text-royal-700";
                     let icon = <div className="w-6 h-6 rounded-full border-2 border-gray-200"></div>;

                     if (selectedOption !== null) {
                         if (idx === quizQuestions[currentQuizIndex].correctIndex) {
                             buttonStyle = "bg-green-100 border-green-400 text-green-800 shadow-md transform scale-[1.02]";
                             icon = <CheckCircle size={24} className="text-green-600" fill="white" />;
                         } else if (idx === selectedOption) {
                             buttonStyle = "bg-red-50 border-red-200 text-red-800 opacity-70";
                             icon = <XCircle size={24} className="text-red-500" fill="white" />;
                         } else {
                             buttonStyle = "opacity-40 grayscale border-gray-100";
                         }
                     }

                     return (
                        <button
                            key={idx}
                            onClick={() => handleQuizAnswer(idx)}
                            disabled={selectedOption !== null}
                            className={`w-full p-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-between ${buttonStyle}`}
                        >
                            <span>{option}</span>
                            {icon}
                        </button>
                     );
                })}
             </div>

             {showExplanation && (
                 <div className="mt-6 bg-gradient-to-br from-royal-50 to-white p-6 rounded-2xl border border-royal-200 animate-fade-in-up shadow-lg">
                     <div className="flex items-start gap-4">
                         <div className="bg-royal-100 p-2 rounded-full shadow-sm text-royal-600 mt-1 shrink-0">
                             <Crown size={24} />
                         </div>
                         <div>
                             <p className="font-bold text-royal-900 mb-1">A Princesa Sofia explica:</p>
                             <p className="text-royal-700 leading-relaxed text-sm">
                                 {quizQuestions[currentQuizIndex].explanation}
                             </p>
                         </div>
                     </div>
                     <div className="mt-6 text-right">
                         <button 
                            onClick={nextQuestion}
                            className="bg-royal-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-royal-700 hover:shadow-royal-500/30 transition-all transform hover:-translate-y-1 flex items-center gap-2 ml-auto"
                         >
                            {currentQuizIndex === quizQuestions.length - 1 ? 'Ver Resultado' : 'Próximo Desafio'} <ArrowRight size={20} />
                         </button>
                     </div>
                 </div>
             )}
          </div>
       </div>
    </div>
  );

  const renderVictory = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-8 animate-fade-in bg-royal-900/30 backdrop-blur-[2px]">
        <div className="bg-white/95 backdrop-blur-md p-10 rounded-[3rem] shadow-2xl border-4 border-royal-200 max-w-lg w-full relative overflow-hidden">
            {/* Confetti effect placeholder */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600"></div>

            <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-8 rounded-full text-yellow-600 animate-bounce shadow-lg ring-8 ring-yellow-50 border border-yellow-300">
                    <Crown size={80} fill="#ca8a04" strokeWidth={1} />
                </div>
            </div>
            
            <h2 className="text-5xl font-script text-royal-900 mb-2 drop-shadow-sm">Parabéns!</h2>
            <p className="text-xl text-royal-600 font-medium uppercase tracking-wide">Desafio Real Completado!</p>
            
            <div className="my-8 py-8 bg-royal-50 rounded-3xl border border-royal-100 shadow-inner">
                <p className="text-sm text-royal-400 font-bold uppercase mb-2 tracking-wider">Sua Pontuação</p>
                <div className="text-7xl font-bold text-royal-800 flex items-center justify-center gap-3 font-script">
                    {quizScore} <span className="text-3xl text-royal-300 font-sans mt-4">/ {quizQuestions.length}</span>
                </div>
                <div className="flex justify-center gap-2 mt-4 px-4">
                    {[...Array(5)].map((_, i) => (
                        <Star 
                            key={i} 
                            size={36} 
                            fill={i < (quizScore / quizQuestions.length) * 5 ? "#fbbf24" : "#f3f4f6"} 
                            className={`transition-all duration-500 ${i < (quizScore / quizQuestions.length) * 5 ? "text-yellow-400 scale-110 drop-shadow-md" : "text-gray-100"}`}
                        />
                    ))}
                </div>
            </div>

            <p className="text-gray-600 mb-8 italic text-lg px-4">
                {quizScore === quizQuestions.length
                    ? "Incrível, Gabriela! Você dominou a magia do inglês! 🌟" 
                    : quizScore >= 10 
                    ? "Muito bem! Sua coroa está brilhando! 💜"
                    : "Bom esforço! Continue praticando para se tornar uma expert! ✨"}
            </p>
            
            <div className="flex flex-col gap-3">
                <MagicButton onClick={resetApp} variant="primary">
                   <RotateCcw className="mr-2" size={20} /> Jogar Novamente
                </MagicButton>
                <MagicButton onClick={() => setView(ViewState.LEARN)} variant="secondary">
                   <BookOpen className="mr-2" size={20} /> Revisar Grimório
                </MagicButton>
            </div>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen font-sans text-gray-800 selection:bg-royal-200 selection:text-royal-900 bg-royal-900/10 bg-fixed">
      {view === ViewState.ONBOARDING && renderOnboarding()}
      {view === ViewState.LEARN && renderLearn()}
      {view === ViewState.QUIZ && renderQuiz()}
      {view === ViewState.VICTORY && renderVictory()}
    </div>
  );
};

export default App;
