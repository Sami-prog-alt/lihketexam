import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Flag, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { toast } from "sonner";

const ExamAttempt = () => {
  const navigate = useNavigate();
  const { examId } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes in seconds

  useEffect(() => {
    if (!user.isAuthenticated) {
      navigate("/login");
    }
  }, [navigate, user.isAuthenticated]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          toast.error("Time's up! Submitting exam...");
          navigate(`/exam/${examId}/summary`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examId, navigate]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Sample questions - in real app, these would come from API
  const questions = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    text: i === 0 
      ? '"A reaction that involves the exchange of positive and negative ions of each reactant". This is a definition of a'
      : `Sample question ${i + 1} text goes here...`,
    options: i === 0 
      ? [
          { id: "a", text: "Single displacement reaction" },
          { id: "b", text: "Combination reaction" },
          { id: "c", text: "Decomposition reaction" },
          { id: "d", text: "Double displacement reaction" },
        ]
      : [
          { id: "a", text: `Option A for question ${i + 1}` },
          { id: "b", text: `Option B for question ${i + 1}` },
          { id: "c", text: `Option C for question ${i + 1}` },
          { id: "d", text: `Option D for question ${i + 1}` },
        ],
  }));

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentQuestion]: value });
  };

  const handleFlag = () => {
    const newFlagged = new Set(flagged);
    if (newFlagged.has(currentQuestion)) {
      newFlagged.delete(currentQuestion);
      toast.info("Question unflagged");
    } else {
      newFlagged.add(currentQuestion);
      toast.info("Question flagged for review");
    }
    setFlagged(newFlagged);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    navigate(`/exam/${examId}/summary`);
  };

  const getQuestionStatus = (index: number) => {
    if (answers[index]) return "answered";
    if (flagged.has(index)) return "flagged";
    if (index === currentQuestion) return "active";
    return "unanswered";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Chemistry</h1>
                <p className="text-xs text-muted-foreground">ns122016 / Chemistry</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-lg">
                <Clock className="w-4 h-4 text-primary" />
                <span className="exam-timer">{formatTime(timeLeft)}</span>
              </div>
              <Button onClick={handleFinish} variant="destructive">
                Finish Attempt
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-card p-4 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto">
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Student Info</h3>
            <div className="text-sm space-y-1 text-muted-foreground">
              <div><span className="font-medium">Name:</span> {user.fullName || "JOHN SMITH"}</div>
              <div><span className="font-medium">School:</span> TULDIM(R)</div>
              <div><span className="font-medium">Admission:</span> 912131410</div>
            </div>
          </div>
          <div className="mb-4">
            <Button variant="outline" size="sm" className="w-full">
              Back
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="flex gap-6">
            {/* Question Panel */}
            <div className="flex-1">
              <Card className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Question {currentQuestion + 1}</h2>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">Not yet answered</Badge>
                      <span className="text-sm text-muted-foreground">Marked out of 1.00</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleFlag}
                    className={flagged.has(currentQuestion) ? "text-warning" : ""}
                  >
                    <Flag className="w-4 h-4 mr-2" />
                    {flagged.has(currentQuestion) ? "Unflag" : "Flag"} question
                  </Button>
                </div>

                <div className="mb-6">
                  <p className="text-lg mb-6">{questions[currentQuestion].text}</p>
                  <RadioGroup value={answers[currentQuestion] || ""} onValueChange={handleAnswer}>
                    <div className="space-y-3">
                      {questions[currentQuestion].options.map((option) => (
                        <div key={option.id} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                          <RadioGroupItem value={option.id} id={`q${currentQuestion}-${option.id}`} />
                          <Label htmlFor={`q${currentQuestion}-${option.id}`} className="flex-1 cursor-pointer">
                            <span className="font-medium">{option.id}.</span> {option.text}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <Button onClick={handlePrevious} variant="outline" disabled={currentQuestion === 0}>
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <Button onClick={handleNext} disabled={currentQuestion === questions.length - 1}>
                    Next page
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </div>

            {/* Question Navigation */}
            <div className="w-80">
              <Card className="p-4 sticky top-24">
                <h3 className="font-semibold mb-4">Exam Overview</h3>
                <div className="grid grid-cols-7 gap-2">
                  {questions.map((_, index) => {
                    const status = getQuestionStatus(index);
                    return (
                      <button
                        key={index}
                        onClick={() => setCurrentQuestion(index)}
                        className={`question-nav-btn ${
                          status === "active" ? "question-nav-active" :
                          status === "answered" ? "question-nav-answered" :
                          status === "flagged" ? "question-nav-flagged" :
                          "border-border bg-background hover:bg-muted"
                        }`}
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ExamAttempt;
