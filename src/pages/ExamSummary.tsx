import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { BookOpen, ArrowLeft, CheckCircle2, Circle } from "lucide-react";
import { toast } from "sonner";

const ExamSummary = () => {
  const navigate = useNavigate();
  const { examId } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    if (!user.isAuthenticated) {
      navigate("/login");
    }
  }, [navigate, user.isAuthenticated]);

  // In real app, this would come from state/context
  const totalQuestions = 100;
  const answeredCount = 45; // Example
  const flaggedCount = 8; // Example

  const handleReturnToAttempt = () => {
    navigate(`/exam/${examId}/attempt`);
  };

  const handleSubmitAll = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmSubmit = () => {
    toast.success("Exam submitted successfully!");
    navigate(`/exam/${examId}/result`);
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
              <p className="text-xs text-muted-foreground">Attempt Summary</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Button variant="ghost" onClick={handleReturnToAttempt} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Return to Attempt
        </Button>

        <Card className="p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Summary of Attempt</h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-muted rounded-lg text-center">
              <div className="text-3xl font-bold text-primary">{totalQuestions}</div>
              <div className="text-sm text-muted-foreground">Total Questions</div>
            </div>
            <div className="p-4 bg-success/10 rounded-lg text-center">
              <div className="text-3xl font-bold text-success">{answeredCount}</div>
              <div className="text-sm text-muted-foreground">Answered</div>
            </div>
            <div className="p-4 bg-warning/10 rounded-lg text-center">
              <div className="text-3xl font-bold text-warning">{flaggedCount}</div>
              <div className="text-sm text-muted-foreground">Flagged</div>
            </div>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {Array.from({ length: totalQuestions }, (_, i) => {
              const isAnswered = i < answeredCount;
              const isFlagged = i >= answeredCount && i < answeredCount + flaggedCount;
              
              return (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {isAnswered ? (
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted-foreground" />
                    )}
                    <span className="font-medium">Question {i + 1}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isFlagged && <Badge variant="outline" className="text-warning">Flagged</Badge>}
                    <Badge variant={isAnswered ? "default" : "secondary"}>
                      {isAnswered ? "Answered" : "Not Answered"}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="flex gap-4">
          <Button variant="outline" onClick={handleReturnToAttempt} className="flex-1">
            Return to Attempt
          </Button>
          <Button onClick={handleSubmitAll} className="flex-1 bg-success hover:bg-success/90">
            Submit All and Finish
          </Button>
        </div>
      </main>

      <Dialog open={showConfirmModal} onOpenChange={setShowConfirmModal}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle>Confirm Submission</DialogTitle>
            <DialogDescription>
              Once you submit, you will no longer be able to change your answers for this attempt.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">
              You have answered {answeredCount} out of {totalQuestions} questions. 
              {totalQuestions - answeredCount > 0 && ` ${totalQuestions - answeredCount} questions remain unanswered.`}
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmSubmit} className="bg-success hover:bg-success/90">
              Submit All and Finish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ExamSummary;
