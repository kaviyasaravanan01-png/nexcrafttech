import AcademyImage from "@/components/training/AcademyImage";

export default function SampleCertificate() {
  return (
    <figure className="academy-sample-certificate">
      <AcademyImage
        src="/training/site/sample-certificate.webp"
        alt="Sample NexCraft Academy certificate of completion shown for illustration"
        sizes="(max-width: 700px) 100vw, 700px"
      />
      <figcaption>Sample certificate for illustration. Your certificate will show your name, course, and a unique certificate ID.</figcaption>
    </figure>
  );
}
