import Link from "next/link";
import { notFound } from "next/navigation";

const caseStudies = {
  "familyhealth-records": {
    title: "FamilyHealth Records",
    category: "Health Technology",
    status: "Private project — In development",
    introduction:
      "A private digital platform designed to organise family health information and make important medical records easier to manage.",
    overview:
      "FamilyHealth Records is a personal software project focused on organising individual family profiles, medical history, treatments, medications and supporting documents in one secure application.",
    features: [
      "Individual family member profiles",
      "Medical history and treatment records",
      "Medication and investigation tracking",
      "Document storage for medical files",
      "Secure account access and database permissions",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase"],
    availability:
      "This is a private project currently in development. Public access and source code are not available.",
  },
  "formextract-ai": {
    title: "FormExtract AI",
    category: "Artificial Intelligence",
    status: "Private project — In development",
    introduction:
      "An AI-assisted document extraction application designed to convert information from forms and documents into structured data.",
    overview:
      "FormExtract AI explores how OCR and intelligent document processing can reduce manual data entry and make information easier to review, copy and export.",
    features: [
      "Document and image text extraction",
      "PDF and photograph processing",
      "Structured field extraction",
      "Field-by-field copying and review",
      "CSV export for extracted information",
    ],
    technologies: ["Next.js", "TypeScript", "OCR", "AI-assisted workflows"],
    availability:
      "This project is under development and is not currently available as a public application.",
  },
  "ai-video-studio": {
    title: "AI Video Studio",
    category: "Creative Automation",
    status: "Local project — In development",
    introduction:
      "A local video production tool designed to combine generated video clips into longer videos with transitions and background audio.",
    overview:
      "AI Video Studio is a creative automation project exploring a practical workflow for assembling, arranging and exporting multiple video clips.",
    features: [
      "Combine multiple video clips",
      "Add transitions between clips",
      "Include background audio",
      "Configure clip duration and repetition",
      "Export completed video projects",
    ],
    technologies: ["Node.js", "Express", "FFmpeg", "FFprobe"],
    availability:
      "This application currently runs locally and is not deployed as a public web service.",
  },
};

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(caseStudies, slug)) {
    notFound();
  }

  const project = caseStudies[slug as keyof typeof caseStudies];

  return (
    <main className="case-study-page">
      <div className="case-study-shell">
        <Link href="/#projects" className="case-study-back">
          ← Back to all projects
        </Link>

        <header className="case-study-header">
          <span className="case-study-kicker">
            PROJECT CASE STUDY / {project.category.toUpperCase()}
          </span>
          <h1>{project.title}</h1>
          <p className="case-study-intro">{project.introduction}</p>
          <span className="case-study-status">{project.status}</span>
        </header>

        <section className="case-study-section">
          <span className="case-study-label">01 / OVERVIEW</span>
          <h2>About the project</h2>
          <p>{project.overview}</p>
        </section>

        <section className="case-study-section">
          <span className="case-study-label">02 / CAPABILITIES</span>
          <h2>Key features</h2>
          <ul className="case-study-features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section className="case-study-section">
          <span className="case-study-label">03 / TECHNOLOGY</span>
          <h2>Technologies used</h2>
          <div className="case-study-tech">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>

        <section className="case-study-availability">
          <span className="case-study-label">PROJECT AVAILABILITY</span>
          <p>{project.availability}</p>
        </section>

        <Link href="/#projects" className="case-study-back case-study-bottom">
          ← Return to portfolio
        </Link>
      </div>
    </main>
  );
}