import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import ProfileMenu from "@/components/ProfileMenu";
import { BookOpen, Clock, Lock, ArrowLeft, AlertCircle, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const ExamDetails = () => {
  const navigate = useNavigate();
  const { examId } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!user.isAuthenticated) {
      navigate("/login");
    }
  }, [navigate, user.isAuthenticated]);

  const exam = {
    id: examId,
    title: "Chemistry Grade 12",
    subject: "Chemistry",
    duration: 60,
    totalQuestions: 100,
    attemptsAllowed: 1,
    passingScore: 50,
    description: "Comprehensive examination covering all topics in Grade 12 Chemistry curriculum."
  };

  const handleStartAttempt = () => {
    setShowPasswordModal(true);
  };

  const handlePasswordSubmit = () => {
    // Simple password validation - in real app, this would be checked against server
    if (password === "exam123") {
      toast.success("Starting exam...");
      navigate(`/exam/${examId}/attempt`);
    } else {
      toast.error("Incorrect password. Please try again.");
    }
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
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-start justify-between mb-2">
              <Badge variant="secondary" className="text-sm">{exam.subject}</Badge>
              <Badge variant="outline" className="text-sm">Grade 12</Badge>
            </div>
            <CardTitle className="text-3xl">{exam.title}</CardTitle>
            <CardDescription className="text-base mt-2">{exam.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                To attempt this quiz you need to know the quiz password
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-muted rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Duration</div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-semibold">{exam.duration} min</span>
                </div>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Questions</div>
                <div className="font-semibold">{exam.totalQuestions}</div>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Attempts</div>
                <div className="font-semibold">{exam.attemptsAllowed}</div>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Passing</div>
                <div className="font-semibold">{exam.passingScore}%</div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-lg">Exam Guidelines</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span>You must complete the exam within the time limit</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span>You can flag questions for review before submitting</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span>Once submitted, you cannot change your answers</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span>Make sure you have a stable internet connection</span>
                </li>
              </ul>
            </div>

            <Button onClick={handleStartAttempt} size="lg" className="w-full">
              <Lock className="w-4 h-4 mr-2" />
              Attempt Exam
            </Button>
          </CardContent>
        </Card>
      </main>

      <Dialog open={showPasswordModal} onOpenChange={setShowPasswordModal}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle>Enter Quiz Password</DialogTitle>
            <DialogDescription>
              This exam requires a password to start. Time limit: {exam.duration} minutes
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="exam-password">Quiz Password</Label>
              <Input
                id="exam-password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPasswordModal(false)}>
              Cancel
            </Button>
            <Button onClick={handlePasswordSubmit}>
              Start Attempt
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ExamDetails;
