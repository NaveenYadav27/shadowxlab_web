import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import InterviewEcologyApp from "@/interview-ecology/InterviewEcologyApp";

const InterviewEcology = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <InterviewEcologyApp />
      </main>
      <Footer />
    </div>
  );
};

export default InterviewEcology;
