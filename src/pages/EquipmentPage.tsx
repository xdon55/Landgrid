import Equipment from "../components/Equipment";
import PageHeader from "../components/PageHeader";

export default function EquipmentPage() {
  return (
    <>
      <PageHeader
        kicker="AUTHORIZED GREENVALLEY DISTRIBUTOR"
        title="GreenValley LiDAR"
        accent="products in Uganda."
        subtitle="Landgrid Uganda Limited supplies and supports GreenValley LiGrip handheld SLAM scanners, LiAir UAV LiDAR systems, LiMobile mobile mapping platforms and LiDAR360 software."
        crumbs={[{ label: "GreenValley Catalogue" }]}
        bgImage="images/ligrip-o2.jpg"
      />
      <Equipment />
    </>
  );
}
