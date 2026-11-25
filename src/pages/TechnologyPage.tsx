import Technology from "../components/Technology";
import PageHeader from "../components/PageHeader";

export default function TechnologyPage() {
  return (
    <>
      <PageHeader
        kicker="TECHNOLOGY SPOTLIGHT"
        title="Authorized distributor for"
        accent="GreenValley products."
        subtitle="We supply and support GreenValley LiDAR hardware and software while deploying the same technology in our own mapping, surveying and engineering projects."
        crumbs={[{ label: "Technology" }]}
        bgImage="images/rtk-receiver.jpg"
      />
      <Technology />
    </>
  );
}
