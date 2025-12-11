import QuizCard from "@/components/quiz/QuizCard";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Test Your Knowledge - Interactive Quiz</title>
        <meta 
          name="description" 
          content="Challenge yourself with our fun interactive quiz. Answer all questions to see your results and test your knowledge!" 
        />
      </Helmet>
      
      <main className="quiz-background flex items-center justify-center min-h-screen p-4 md:p-8">
        <div className="w-full">
          <QuizCard />
        </div>
      </main>
    </>
  );
};

export default Index;
