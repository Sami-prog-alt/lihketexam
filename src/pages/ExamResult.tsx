import { useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProfileMenu from "@/components/ProfileMenu";
import { BookOpen, CheckCircle2, XCircle, Award, Home } from "lucide-react";

const ExamResult = () => {
  const navigate = useNavigate();
  const { examId } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!user.isAuthenticated) {
      navigate("/login");
    }
  }, [navigate, user.isAuthenticated]);

  // Example results - in real app, this would come from API
  const result = {
    totalQuestions: 100,
    correctAnswers: 72,
    incorrectAnswers: 28,
    score: 72,
    passingScore: 50,
    passed: true,
    timeSpent: "48 minutes",
    submittedAt: new Date().toLocaleString(),
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Exam Portal</h1>
              <p className="text-xs text-muted-foreground">Online Examination Platform</p>
            </div>
          </div>
          <nav className="flex items-center gap-6">
            <Link to="/" className="text-sm font-medium hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/my-exams" className="text-sm font-medium hover:text-primary transition-colors">
              My Exams
            </Link>
            <ProfileMenu />
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10 mb-4">
            <Award className="w-10 h-10 text-success" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Exam Completed!</h1>
          <p className="text-muted-foreground">Here's your performance summary</p>
        </div>

        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl">Chemistry Grade 12</CardTitle>
              <Badge variant={result.passed ? "default" : "destructive"} className="text-lg px-4 py-2">
                {result.passed ? "Passed" : "Failed"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-primary/10 rounded-lg text-center">
                <div className="text-3xl font-bold text-primary">{result.score}%</div>
                <div className="text-sm text-muted-foreground">Final Score</div>
              </div>
              <div className="p-4 bg-success/10 rounded-lg text-center">
                <div className="text-3xl font-bold text-success">{result.correctAnswers}</div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="p-4 bg-destructive/10 rounded-lg text-center">
                <div className="text-3xl font-bold text-destructive">{result.incorrectAnswers}</div>
                <div className="text-sm text-muted-foreground">Incorrect</div>
              </div>
              <div className="p-4 bg-muted rounded-lg text-center">
                <div className="text-3xl font-bold">{result.totalQuestions}</div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
            </div>

            <div className="border-t pt-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Time Spent:</span>
                <span className="font-semibold">{result.timeSpent}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Passing Score:</span>
                <span className="font-semibold">{result.passingScore}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Submitted At:</span>
                <span className="font-semibold">{result.submittedAt}</span>
              </div>
            </div>

            {result.passed ? (
              <div className="flex items-start gap-3 p-4 bg-success/10 border border-success/20 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <div className="font-semibold text-success">Congratulations!</div>
                  <p className="text-sm text-muted-foreground">
                    You've successfully passed this exam. Great job!
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <XCircle className="w-5 h-5 text-destructive mt-0.5" />
                <div>
                  <div className="font-semibold text-destructive">Better luck next time</div>
                  <p className="text-sm text-muted-foreground">
                    Keep studying and try again when you're ready.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button variant="outline" asChild className="flex-1">
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <Button asChild className="flex-1">
            <Link to="/my-exams">View My Exams</Link>
          </Button>
        </div>
      </main>
    </div>
  );
};

export default ExamResult;
