import HomePageWrapper from "@/components/pages/home/home-page";
import ParallaxTester from "@/components/pages/home/ParallaxSection/parallax-tester";
import ParallaxSection2 from "@/components/pages/home/ParallaxSection/ParallaxSection2";
import RunningTextSection from "@/components/pages/home/running-texts/running-page";

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="">
        <HomePageWrapper />
      </div>
      <RunningTextSection />
      <ParallaxSection2
        // background="/images/parallax01.jpg"
        title="Welcome to DigiBooks"
        subtitle="Your gateway to amazing digital stories"
      />
      <ParallaxTester />
      <div className="flex flex-col">
        {/* <ParallaxSection
          background="/images/banner02.avif"
          title="Create Your Own Book"
          subtitle="Turn your ideas into reality"
        /> */}
      </div>
    </section>
  );
}
