import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProfileMenu from "@/components/ProfileMenu";
import { BookOpen, Atom, Globe } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!user.isAuthenticated) {
      navigate("/login");
    }
  }, [navigate, user.isAuthenticated]);

  const categories = [
    {
      id: "natural-science",
      title: "Natural Science",
      description: "Chemistry, Physics, Biology, and Earth Science",
      icon: Atom,
      color: "text-primary",
      bgColor: "bg-primary/10",
      count: 5,
    },
    {
      id: "social-science",
      title: "Social Science",
      description: "History, Geography, Economics, and Civics",
      icon: Globe,
      color: "text-accent",
      bgColor: "bg-accent/10",
      count: 4,
    },
  ];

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
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome, {user.user.full_name || user.user.email}!</h2>
          <p className="text-muted-foreground">Select a category to view available exams</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-lg ${category.bgColor} group-hover:scale-110 transition-transform`}>
                    <category.icon className={`w-8 h-8 ${category.color}`} />
                  </div>
                  <span className="px-3 py-1 bg-muted rounded-full text-xs font-medium">
                    {category.count} Exams
                  </span>
                </div>
                <CardTitle className="text-2xl mt-4">{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to={`/exams/${category.id}`}>View Exams</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
