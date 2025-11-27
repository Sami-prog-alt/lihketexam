import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProfileMenu from "@/components/ProfileMenu";
import { BookOpen, Clock, Lock, ArrowLeft } from "lucide-react";

const ExamList = () => {
  const navigate = useNavigate();
  const { category } = useParams();

  // Read stored user (support both flat and nested shapes)
  const raw = localStorage.getItem("user");
  const parsed = raw ? JSON.parse(raw) : null;
  const storedUser = parsed?.user ?? parsed ?? {};
  const isAuthenticated = !!(
    parsed?.isAuthenticated ||
    storedUser?.isAuthenticated ||
    storedUser?.username ||
    storedUser?.email
  );

  const [exams, setExams] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const url = new URL("http://localhost:5000/api/users/exams");
    if (category) url.searchParams.set("category", category);

    let cancelled = false;

    fetch(url.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // 'Authorization': `Bearer ${storedUser.token}`
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (cancelled) return;
        if (data && data.success && Array.isArray(data.exams)) {
         data.exams.forEach(exam => {
             if(exam.category === category){
            setExams(prevExams => [...prevExams, exam]); 
            }
          });         
        } else if (Array.isArray(data)) {
          setExams(data);
        } else {
          console.warn("Unexpected exams response", data);
          setExams([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching exams:", err);
        setExams([]);
      });

    return () => {
      cancelled = true;
    };
  }, [navigate, category, isAuthenticated]);

  
  const prettyCategoryName = (slug?: string) => {
    if (!slug) return "All Exams";
    return slug
      .split("-")
      .map((s) => s[0]?.toUpperCase() + s.slice(1))
      .join(" ");
  };

  const categoryName = prettyCategoryName(category);

  // Group exams by their `category` property for easy separation
  const grouped = exams.reduce<Record<string, any[]>>((acc, exam) => {
    const cat = exam.category || "uncategorized";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(exam);
    return acc;
  }, {});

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

      <main className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Categories
        </Button>

        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">{categoryName}</h2>
          <p className="text-muted-foreground">Select an exam to view details and start</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <Card key={exam.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="secondary">{exam.subject}</Badge>
                  {exam.password && (
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
                <CardTitle className="text-xl">{exam.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-2">
                  <Clock className="w-4 h-4" />
                  {exam.duration} minutes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to={`/exam/${exam.id}/details`}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ExamList;
