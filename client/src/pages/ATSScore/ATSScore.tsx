import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SEO from "@/components/common/SEO";
import { aiAPI } from "@/services/api";
import {
  HiSparkles,
  HiCheckCircle,
  HiArrowPath,
  HiExclamationCircle,
  HiOutlineCheckBadge,
  HiLightBulb,
  HiBolt,
} from "react-icons/hi2";

interface ATSScoreResult {
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  jobKeywordsCount: number;
  resumeKeywordsCount: number;
  recommendations: string[];
  hiringVerdict: string;
}

const ATSScore = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [scored, setScored] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ATSScoreResult | null>(null);

  const sampleJD = `Senior Full-Stack Engineer
Requirements:
- Strong experience with React, Next.js, and TypeScript
- Backend proficiency in Node.js, Express, and REST APIs
- Familiarity with PostgreSQL, MongoDB, and Redis caching
- Experience with AWS Cloud (EC2, S3, Lambda), Docker, and CI/CD pipelines
- Proven ability in Microservices architecture, Git, and Unit Testing`;

  const handleSampleFill = () => {
    setJobDescription(sampleJD);
    setResumeText(`Full-Stack Developer with 4+ years of building web applications using React, TypeScript, and Node.js.
Proficient with MongoDB, Express RESTful services, Git version control, and responsive UI design.
Built scalable microservices and integrated frontend components with modern design tokens.`);
  };

  const calculateRealATSScore = async () => {
    if (!jobDescription.trim() || !resumeText.trim()) return;

    setLoading(true);

    try {
      const res = await aiAPI.calculateATSScore(resumeText, jobDescription);
      if (res.success && res.data) {
        setResult(res.data);
        setScored(true);
        setLoading(false);
        return;
      }
    } catch (err) {
      console.warn("ATS AI Backend call fallback:", err);
    }

    setTimeout(() => {
      // Extract words and clean
      const cleanWords = (str: string) => {
        return str
          .toLowerCase()
          .replace(/[^a-zA-Z0-9\s+#.-]/g, " ")
          .split(/\s+/)
          .filter((w) => w.length > 2);
      };

      const stopWords = new Set([
        "and", "the", "with", "for", "you", "that", "this", "have", "from", "will", "our", "your",
        "about", "are", "been", "role", "work", "years", "plus", "must", "strong", "team", "good"
      ]);

      const jdWords = Array.from(new Set(cleanWords(jobDescription).filter((w) => !stopWords.has(w))));
      const resumeWords = new Set(cleanWords(resumeText));

      const matched: string[] = [];
      const missing: string[] = [];

      jdWords.forEach((word) => {
        if (resumeWords.has(word)) {
          matched.push(word);
        } else {
          missing.push(word);
        }
      });

      // Technical prioritized check
      const priorityTech = [
        "react", "next.js", "next", "typescript", "node", "node.js", "python", "aws", "docker",
        "kubernetes", "postgresql", "postgres", "mongodb", "redis", "graphql", "rest", "api", "ci/cd"
      ];

      const jdPriority = jdWords.filter((w) => priorityTech.includes(w));
      const resumePriority = jdPriority.filter((w) => resumeWords.has(w));

      let score = 65;
      if (jdWords.length > 0) {
        const rawRatio = matched.length / jdWords.length;
        const priorityRatio = jdPriority.length > 0 ? resumePriority.length / jdPriority.length : rawRatio;
        score = Math.round((rawRatio * 0.4 + priorityRatio * 0.6) * 100);
      }

      // Bound between 35 and 98
      score = Math.max(35, Math.min(98, score));

      let verdict = "Moderate Match - Requires Keyword Optimization";
      if (score >= 85) verdict = "Exceptional Match - Guaranteed First-Round ATS Pass";
      else if (score >= 70) verdict = "Strong Candidate - Passes Standard Recruiter Filters";
      else if (score < 50) verdict = "High Risk of Automated ATS Rejection";

      setResult({
        matchScore: score,
        matchedKeywords: matched.slice(0, 12),
        missingKeywords: missing.slice(0, 10),
        jobKeywordsCount: jdWords.length,
        resumeKeywordsCount: resumeWords.size,
        hiringVerdict: verdict,
        recommendations: [
          missing.length > 0
            ? `Inject missing keywords directly into your experience bullets: ${missing.slice(0, 4).join(", ")}.`
            : "Keyword density is well-aligned with job description requirements.",
          "Ensure hard numbers accompany your key achievements (e.g., 'reduced API latency by 40%').",
          "Mirror the job title in your resume summary headline for optimal ATS ranking.",
        ],
      });

      setLoading(false);
      setScored(true);
    }, 1100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-5xl mx-auto pt-32 sm:pt-36 md:pt-40 pb-24 px-4 sm:px-6"
    >
      <SEO
        title="ATS Resume Match & Score Checker | Real-Time Compatibility Engine - NexoraLab"
        description="Compare your resume against any job description to compute keyword match percentage, missing technical skills, and recruiter parsing odds with NexoraLab ATS Engine."
        keywords={[
          "ATS score checker",
          "free ATS resume scanner",
          "job description match calculator",
          "ATS resume compatibility test",
          "ATS keyword optimization tool",
          "NexoraLab ATS score",
        ]}
        canonical="https://nexoralabtechnologies.com/ats-score"
      />

      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00D2FF] mb-4">
          <HiSparkles className="text-sm" />
          <span>ATS Algorithmic Comparator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-[-0.03em] leading-[1.1]">
          ATS Job Match{" "}
          <span className="bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
            Scoring Engine
          </span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
          Compare your resume directly against specific job specifications to calculate ATS keyword density and candidate ranking.
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0a0f1d]/85 p-5 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] space-y-6">
        <div className="flex justify-end">
          <button
            onClick={handleSampleFill}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-[#00D2FF] transition-colors cursor-pointer"
          >
            <HiBolt className="text-sm shrink-0" />
            <span>Load Sample Job Description & Resume</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div>
            <label className="text-xs font-semibold text-slate-300">
              Target Job Description *
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={6}
              placeholder="Paste target job responsibilities, required skills, and qualifications here..."
              className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#050814]/80 px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#00D2FF] focus:outline-none transition-colors resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300">
              Your Resume Raw Text *
            </label>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={6}
              placeholder="Paste summary, experience, education, and technical skill contents here..."
              className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#050814]/80 px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#00D2FF] focus:outline-none transition-colors resize-none"
            />
          </div>
        </div>

        <button
          onClick={calculateRealATSScore}
          disabled={!jobDescription.trim() || !resumeText.trim() || loading}
          className={`w-full rounded-xl py-3.5 text-sm font-bold text-white transition-all flex items-center justify-center gap-2 cursor-pointer ${
            jobDescription.trim() && resumeText.trim() && !loading
              ? "bg-gradient-to-r from-[#00D2FF] to-[#0066FF] shadow-[0_4px_20px_rgba(0,102,255,0.28)] hover:brightness-110"
              : "border border-white/[0.08] bg-white/[0.04] text-slate-500 cursor-not-allowed"
          }`}
        >
          {loading ? (
            <>
              <HiArrowPath className="animate-spin text-lg" />
              <span>Calculating Semantic Overlap & Keyword Density...</span>
            </>
          ) : (
            <>
              <HiOutlineCheckBadge className="text-lg" />
              <span>Calculate Live ATS Match Score</span>
            </>
          )}
        </button>

        {/* Results */}
        <AnimatePresence>
          {scored && result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-8 border-t border-white/[0.08] space-y-6"
            >
              {/* Score Metric Card */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
                <div className="rounded-xl border border-[#00D2FF]/25 bg-[#00D2FF]/[0.05] p-5 text-center flex flex-col justify-center items-center h-full">
                  <span className="text-[11px] font-mono font-semibold text-[#00D2FF] uppercase tracking-[0.14em]">ATS Match Score</span>
                  <div className="mt-2 text-4xl sm:text-5xl font-black bg-gradient-to-r from-[#00D2FF] to-[#0066FF] bg-clip-text text-transparent">
                    {result.matchScore}%
                  </div>
                  <span className="mt-2 text-[11px] text-slate-300 font-medium">{result.hiringVerdict}</span>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-5 h-full">
                  <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider">
                    <HiCheckCircle className="shrink-0" />
                    <span>Matched Keywords ({result.matchedKeywords.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {result.matchedKeywords.map((k) => (
                      <span key={k} className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-[11px] font-medium border border-emerald-500/25">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-5 h-full">
                  <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs uppercase tracking-wider">
                    <HiExclamationCircle className="shrink-0" />
                    <span>Missing Critical Terms ({result.missingKeywords.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {result.missingKeywords.map((k) => (
                      <span key={k} className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-[11px] font-medium border border-rose-500/25">
                        + {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actionable Recommendations */}
              <div className="rounded-xl border border-[#00D2FF]/20 bg-[#00D2FF]/[0.04] p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <HiLightBulb className="text-[#00D2FF] text-lg shrink-0" />
                  <h4 className="text-[11px] font-mono font-semibold text-[#00D2FF] uppercase tracking-[0.14em]">
                    Instant Fixes to Reach 90%+ ATS Score
                  </h4>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#00D2FF] font-bold shrink-0">→</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ATSScore;