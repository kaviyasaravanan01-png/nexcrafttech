import AcademySubnav from "@/components/training/AcademySubnav";

export default function TrainingLayout({ children }) {
  return (
    <div className="academy-page">
      <AcademySubnav />
      {children}
    </div>
  );
}
