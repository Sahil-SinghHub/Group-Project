import { loadHeartData } from "@/lib/loadData";
import { getAllAggregatedData } from "@/lib/dataUtils";
import Hero from "@/components/Hero";
import StorySection from "@/components/StorySection";
import StoryPanelGender from "@/components/StoryPanelGender";
import StoryPanelAge from "@/components/StoryPanelAge";
import StoryPanelDiabetes from "@/components/StoryPanelDiabetes";
import StoryPanelSmoking from "@/components/StoryPanelSmoking";
import StoryPanelActivity from "@/components/StoryPanelActivity";
import StoryPanelGenHealth from "@/components/StoryPanelGenHealth";
import InteractiveDashboard from "@/components/InteractiveDashboard";
import ProjectCards from "@/components/ProjectCards";
import InsightsSection from "@/components/InsightsSection";
import Footer from "@/components/Footer";

export default function Home() {
  const data = loadHeartData();
  const agg = getAllAggregatedData(data);

  return (
    <main>
      {/* Section 1: Hero */}
      <Hero totalRecords={agg.totalRecords} />

      {/* Section 2: Cinematic Scroll Story */}
      <StorySection>
        <StoryPanelGender genderData={agg.gender} raceData={agg.race} />
        <StoryPanelAge ageData={agg.age} />
        <StoryPanelDiabetes diabeticData={agg.diabeticStroke} />
        <StoryPanelSmoking smokingData={agg.smokingAlcohol} />
        <StoryPanelActivity activityData={agg.physicalActivity} />
        <StoryPanelGenHealth genHealthData={agg.genHealth} />
      </StorySection>

      {/* Section 3: Interactive Dashboard */}
      <InteractiveDashboard data={data} />

      {/* Section 4: About the Project */}
      <ProjectCards />

      {/* Section 5: Key Insights */}
      <InsightsSection />

      {/* Section 6: Team & Footer */}
      <Footer />
    </main>
  );
}
