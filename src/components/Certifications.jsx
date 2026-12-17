import redTeam from "../assets/certificates/Certified LLM Security Expert.png";
import hackFix from "../assets/certificates/Certified Online Fraud Prevention Specialist.png";
import digitalSafety from "../assets/certificates/Digital Safety And Security Awareness.png";
import ethicalHacker from "../assets/certificates/Ethical Hacker.png";
import qradar from "../assets/certificates/IBM QRadar SIEM Foundations.png";
import industrialNetworking from "../assets/certificates/Industrial Networking Essentials.png";
import cloudAZ from "../assets/certificates/Introduction To Cloud Az-900 Prep.png";
import cybersecurity from "../assets/certificates/Introduction To Cybersecurity.png";
import database from "../assets/certificates/Introduction to Modern Database Systems.png";
import learnathon from "../assets/certificates/Learn-A-Thon 2026.png";
import linuxessentials from "../assets/certificates/Linux Essentials.png";
import cppCertificate from "../assets/certificates/C++ Certificate.png";

const certificates = [
  {
    title: "C++ Essentials",
    organization: "Cisco Networking Academy",
    image: cppCertificate,
    pdf: "/certificates/C++ Certificate.pdf",
  },
  {
    title: "Introduction to Modern Database Systems",
    organization: "Saylor.org",
    image: database,
    pdf: "/certificates/Introduction to Modern Database Systems.pdf",
  },
  {
    title: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    image: cybersecurity,
    pdf: "/certificates/Introduction To Cybersecurity.pdf",
  },
  {
    title: "Industrial Networking Essentials",
    organization: "Cisco Networking Academy",
    image: industrialNetworking,
    pdf: "/certificates/Industrial Networking Essentials.pdf",
  },
  {
    title: "Digital Safety and Security Awareness",
    organization: "Cisco Networking Academy",
    image: digitalSafety,
    pdf: "/certificates/Digital Safety And Security Awareness.pdf",
  },
  {
    title: "Certified Online Fraud Prevention Specialist",
    organization: "Hack & Fix Academy",
    image: hackFix,
    pdf: "/certificates/Certified Online Fraud Prevention Specialist.pdf",
  },
  {
    title: "IBM QRadar SIEM Foundation",
    organization: "IBM",
    image: qradar,
    pdf: "/certificates/IBM QRadar SIEM Foundations.pdf",
  },
  {
    title: "Ethical Hacker",
    organization: "Cisco Networking Academy",
    image: ethicalHacker,
    pdf: "/certificates/Ethical Hacker.pdf",
  },
  {
    title: "Certified LLM Security Expert",
    organization: "Red Team Leaders",
    image: redTeam,
    pdf: "/certificates/Certified LLM Security Expert.pdf",
  },
  {
    title: "Linux Essentials",
    organization: "Cisco Networking Academy",
    image: linuxessentials,
    pdf: "/certificates/Linux Essentials.pdf",
  },
  {
    title: "Introduction to Cloud AZ-900 Prep",
    organization: "Muhammad Ali Jinnah University",
    image: cloudAZ,
    pdf: "/certificates/Introduction To Cloud Az-900 Prep.pdf",
  },
  {
    title: "Learn-A-Thon 2026",
    organization: "Cisco Networking Academy",
    image: learnathon,
    pdf: "/certificates/Learn-A-Thon 2026.pdf",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-950 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            Learning & Development
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Certifications
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A collection of certifications, professional training, and technical
            learning achievements across cybersecurity, networking, and
            information technology.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {certificates.map((certificate) => (
            <div
              key={certificate.title}
              className="group overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-cyan-500/50 sm:rounded-2xl"
            >
              <div className="flex h-48 items-center justify-center overflow-hidden bg-slate-800 p-3 sm:h-56 sm:p-4">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex h-full flex-col p-5 sm:p-6">
                <h3 className="text-base font-bold leading-relaxed text-white sm:text-lg">
                  {certificate.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-cyan-400">
                  {certificate.organization}
                </p>

                <a
                  href={`${import.meta.env.BASE_URL}${certificate.pdf.slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block self-start rounded-lg border border-cyan-500 px-4 py-2 text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-slate-950 sm:mt-6 sm:px-5 sm:text-sm"
                >
                  View Certificate ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
