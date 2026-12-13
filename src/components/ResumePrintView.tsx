import { RESUME_DATA } from "../types";

export default function ResumePrintView() {
  const data = RESUME_DATA;

  return (
    <div
      className="hidden print:block bg-white text-black p-8 font-serif leading-relaxed text-sm max-w-[800px] mx-auto"
      id="ats-print-resume"
    >
      {/* Name and Header */}
      <div className="text-center border-b pb-4 mb-4">
        <h1 className="text-3xl font-bold uppercase tracking-wide text-zinc-900 mb-1">
          {data.name}
        </h1>
        <p className="text-zinc-600 font-medium italic mb-2">
          {data.title} &mdash; Specializing in {data.specialization}
        </p>
        <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-700">
          <span>{data.socials.email}</span>
          <span>&middot;</span>
          <span>{data.socials.github.replace("https://", "")}</span>
          <span>&middot;</span>
          <span>{data.socials.linkedin.replace("https://", "").replace("www.", "")}</span>
        </div>
      </div>

      {/* Summary Section */}
      <div className="mb-6">
        <h2 className="text-base font-bold uppercase border-b border-zinc-300 pb-1 mb-2 text-zinc-800 tracking-wider">
          Summary
        </h2>
        <p className="text-zinc-700 text-justify text-xs leading-relaxed">
          {data.summary}
        </p>
      </div>

      {/* Experience Section */}
      <div className="mb-6">
        <h2 className="text-base font-bold uppercase border-b border-zinc-300 pb-1 mb-2 text-zinc-800 tracking-wider">
          Experience
        </h2>
        {data.experience.map((exp, idx) => (
          <div key={idx} className="mb-3">
            <div className="flex justify-between font-bold text-xs text-zinc-900">
              <span>{exp.role} &ndash; {exp.program}</span>
              <span>{exp.period}</span>
            </div>
            <div className="text-xs font-semibold italic text-zinc-600 mb-1">
              {exp.organization}
            </div>
            <ul className="list-disc list-inside text-xs text-zinc-700 space-y-1 pl-2">
              {exp.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="text-justify leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Projects Section */}
      <div className="mb-6">
        <h2 className="text-base font-bold uppercase border-b border-zinc-300 pb-1 mb-2 text-zinc-800 tracking-wider">
          Projects
        </h2>
        <div className="space-y-4">
          {data.projects.map((proj, idx) => (
            <div key={idx} className="text-xs">
              <div className="flex justify-between font-bold text-zinc-900 mb-0.5">
                <span>{proj.title} &mdash; {proj.category}</span>
                <span className="italic font-normal text-zinc-600">{proj.status}</span>
              </div>
              <p className="text-zinc-700 text-justify mb-1 leading-relaxed">
                {proj.description}
              </p>
              <div className="text-[10px] text-zinc-500 font-mono">
                <strong>Technologies:</strong> {proj.tags.join(", ")}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div className="mb-6">
        <h2 className="text-base font-bold uppercase border-b border-zinc-300 pb-1 mb-2 text-zinc-800 tracking-wider">
          Education
        </h2>
        <div className="space-y-2">
          {data.education.map((edu, idx) => (
            <div key={idx} className="flex justify-between text-xs text-zinc-800">
              <div>
                <span className="font-bold text-zinc-900">{edu.degree}</span>
                <span className="text-zinc-500"> &mdash; {edu.institution}</span>
              </div>
              <div className="flex gap-3 text-zinc-700">
                {edu.grade && <span className="font-semibold">{edu.grade}</span>}
                <span>{edu.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="mb-6">
        <h2 className="text-base font-bold uppercase border-b border-zinc-300 pb-1 mb-2 text-zinc-800 tracking-wider">
          Skills
        </h2>
        <div className="space-y-1.5 text-xs">
          {data.skills.map((cat, idx) => (
            <div key={idx}>
              <strong className="text-zinc-900">{cat.category}:</strong>{" "}
              <span className="text-zinc-700">
                {cat.skills.map(s => s.name).join(", ")}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications Section */}
      <div className="mb-6">
        <h2 className="text-base font-bold uppercase border-b border-zinc-300 pb-1 mb-2 text-zinc-800 tracking-wider">
          Certifications
        </h2>
        <div className="grid grid-cols-1 gap-1.5 text-xs text-zinc-800">
          {data.certifications.map((cert, idx) => (
            <div key={idx} className="flex justify-between items-start">
              <div className="text-justify">
                <strong className="text-zinc-950">{cert.title}</strong> &ndash; {cert.issuer}
                {cert.credentialId && (
                  <span className="text-zinc-500 text-[11px] block mt-0.5">
                    Credential ID: {cert.credentialId}
                  </span>
                )}
              </div>
              <span className="text-zinc-500 whitespace-nowrap ml-4 text-right font-mono text-[11px]">
                {cert.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership Section */}
      <div>
        <h2 className="text-base font-bold uppercase border-b border-zinc-300 pb-1 mb-2 text-zinc-800 tracking-wider">
          Leadership & Activities
        </h2>
        <div className="text-xs">
          <div className="flex justify-between font-bold text-zinc-900 mb-1">
            <span>{data.leadership.role} &ndash; {data.leadership.organization}</span>
            <span>{data.leadership.period}</span>
          </div>
          <p className="text-zinc-700 text-justify leading-relaxed">
            {data.leadership.description}
          </p>
        </div>
      </div>

      {/* Print Footer */}
      <div className="text-center text-[10px] text-zinc-400 mt-8 border-t pt-2">
        Document generated electronically. References available upon request.
      </div>
    </div>
  );
}
