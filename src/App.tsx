import React, { useState, CSSProperties } from "react";
import { ArrowRight, Check } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import logo from "./assests/webpipl-logo-blue (1).png";

const BRAND = {
  primary: "#0C3B5B",
  accent: "#22B8CF",
  ink: "#0F172A",
  bg: "#F8FAFC",
};

const skills = [
  "Java",
  ".NET",
  "Python",
  "Node.js",
  "React",
  "Angular",
  "Data Engineering",
  "DevOps",
  "Cybersecurity",
  "AI/ML",
  "Mobile (Android/iOS)",
  "SAP",
  "Salesforce",
];

const skillCombos: Record<string, string[]> = {
  Java: ["Spring Boot", "Microservices", "Kafka", "Hibernate", "AWS"],
  ".NET": ["ASP.NET Core", "Azure", "Microservices", "EF Core", "Docker"],
  Python: ["Django", "FastAPI", "Pandas", "Airflow", "AWS Lambda"],
  "Node.js": ["Express", "NestJS", "TypeScript", "MongoDB", "Docker"],
  React: ["TypeScript", "Redux", "Next.js", "TailwindCSS", "Testing Library"],
  Angular: ["RxJS", "NgRx", "TypeScript", "REST APIs", "Jest"],
  "Data Engineering": ["Spark", "Databricks", "dbt", "Kafka", "Airflow"],
  DevOps: ["Kubernetes", "Terraform", "CI/CD", "AWS", "Grafana"],
  Cybersecurity: [
    "SIEM",
    "SOAR",
    "Azure Sentinel",
    "IAM",
    "Vulnerability Mgmt",
  ],
  "AI/ML": ["PyTorch", "TensorFlow", "MLOps", "LangChain", "RAG"],
  "Mobile (Android/iOS)": [
    "Kotlin",
    "Swift",
    "Flutter",
    "React Native",
    "CI/CD",
  ],
  SAP: ["S/4HANA", "ABAP", "Fiori", "BTP", "BW/4HANA"],
  Salesforce: ["Apex", "LWC", "Integration", "Sales Cloud", "Service Cloud"],
};

const jobs = [
  {
    id: 1,
    title: "Senior Java Developer",
    location: "Remote",
    experience: "5+ years",
    skills: ["Java", "Spring Boot", "Microservices"],
  },
  {
    id: 2,
    title: "Frontend React Engineer",
    location: "New York, NY",
    experience: "3+ years",
    skills: ["React", "TypeScript", "Redux"],
  },
  {
    id: 3,
    title: "DevOps Engineer",
    location: "San Francisco, CA",
    experience: "4+ years",
    skills: ["Kubernetes", "Terraform", "AWS"],
  },
];

// Questions per skill
const skillQuestions: Record<
  string,
  { question: string; options: string[]; answer: string }[]
> = {
  Java: [
    {
      question: "Which of these is a Java framework?",
      options: ["Spring Boot", "Django", "React"],
      answer: "Spring Boot",
    },
    {
      question: "What is the size of int in Java?",
      options: ["2 bytes", "4 bytes", "8 bytes"],
      answer: "4 bytes",
    },
  ],
  Python: [
    {
      question: "Which of these is used for data analysis in Python?",
      options: ["Pandas", "Hibernate", "Spring"],
      answer: "Pandas",
    },
    {
      question: "Python is a ___ language?",
      options: ["Compiled", "Interpreted", "Assembly"],
      answer: "Interpreted",
    },
  ],
  React: [
    {
      question: "Which hook is used for state management?",
      options: ["useState", "useEffect", "useRef"],
      answer: "useState",
    },
    {
      question: "React is developed by?",
      options: ["Google", "Facebook", "Microsoft"],
      answer: "Facebook",
    },
  ],
  ".NET": [
    {
      question: "Which is a .NET framework?",
      options: ["ASP.NET Core", "Django", "React"],
      answer: "ASP.NET Core",
    },
    {
      question: "EF Core is used for?",
      options: ["Database ORM", "Frontend", "Networking"],
      answer: "Database ORM",
    },
  ],
  "Node.js": [
    {
      question: "Node.js is built on?",
      options: ["V8 Engine", "Java VM", "CLR"],
      answer: "V8 Engine",
    },
    {
      question: "NestJS is for?",
      options: ["Backend Framework", "Frontend UI", "Data Analysis"],
      answer: "Backend Framework",
    },
  ],
  Angular: [
    {
      question: "Angular uses which language?",
      options: ["TypeScript", "Python", "Java"],
      answer: "TypeScript",
    },
    {
      question: "NgRx is used for?",
      options: ["State Management", "Routing", "Styling"],
      answer: "State Management",
    },
  ],
  "AI/ML": [
    {
      question: "TensorFlow is used for?",
      options: ["Machine Learning", "Frontend", "Backend"],
      answer: "Machine Learning",
    },
    {
      question: "LangChain is used for?",
      options: ["LLM Pipelines", "Cloud Storage", "CI/CD"],
      answer: "LLM Pipelines",
    },
  ],
};

export default function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    skill: "",
    exp: "",
    secondary: [] as string[],
  });
  const [consent, setConsent] = useState(true);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const toggleSecondary = (s: string) => {
    setForm((prev) => {
      const exists = prev.secondary.includes(s);
      return {
        ...prev,
        secondary: exists
          ? prev.secondary.filter((x) => x !== s)
          : [...prev.secondary, s],
      };
    });
  };

  const canStart =
    form.name && form.email && form.phone && form.skill && form.exp && consent;

  const calculateResults = () => {
    if (!form.skill) return [];
    return (skillQuestions[form.skill] || []).map((q, index) => ({
      question: q.question,
      correct: answers[index] === q.answer,
    }));
  };

  const results = calculateResults();

  const chartData = results.map((r, index) => ({
    name: `Q${index + 1}`,
    Correct: r.correct ? 1 : 0,
    Incorrect: r.correct ? 0 : 1,
  }));

  const styles: Record<string, CSSProperties> = {
    container: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      background: BRAND.bg,
    },
    header: {
      position: "sticky",
      top: 0,
      zIndex: 30,
      backdropFilter: "blur(10px)",
      backgroundColor: "rgba(255,255,255,0.7)",
      borderBottom: "1px solid #E2E8F0",
      padding: "12px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    buttonPrimary: {
      background: BRAND.primary,
      color: "white",
      borderRadius: "12px",
      padding: "12px 24px",
      border: "none",
      cursor: "pointer",
    },
    buttonSecondary: {
      border: "1px solid #CBD5E1",
      borderRadius: "12px",
      padding: "12px 24px",
      cursor: "pointer",
      background: "white",
    },
    chip: {
      borderRadius: "9999px",
      border: "1px solid #CBD5E1",
      padding: "4px 12px",
      marginRight: "4px",
      cursor: "pointer",
      display: "inline-block",
      marginTop: 4,
    },
    chipSelected: {
      background: BRAND.primary,
      color: "white",
      border: "1px solid " + BRAND.primary,
      padding: "4px 12px",
      marginRight: "4px",
      cursor: "pointer",
      display: "inline-block",
      marginTop: 4,
    },
    input: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: "12px",
      border: "1px solid #CBD5E1",
      marginBottom: "12px",
    },
    section: { maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" },
    card: {
      border: "1px solid #E2E8F0",
      borderRadius: "16px",
      padding: "24px",
      background: "white",
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
    <header
  style={{
    ...styles.header,
    position: "relative",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 32px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    zIndex: 10,
  }}
>
  {/* Logo */}
  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
    <img src={logo} alt="WebPipl-Logo" style={{ height: 36 }} />
    <span
      style={{
        fontWeight: 600,
        fontSize: 18,
        color: BRAND.primary,
        letterSpacing: 1,
      }}
    >
    </span>
  </div>

  {/* Centered Title */}
  <span
    style={{
      position: "absolute",
      left: "50%",
      transform: "translateX(-50%)",
      fontSize: 26,
      fontWeight: 700,
      background: "linear-gradient(to right,#0C3B5B,#22B8CF)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textTransform: "uppercase",
      letterSpacing: "1px",
      whiteSpace: "nowrap",
    }}
  >
    Candidate Assessment
  </span>

  {/* Button */}
  <a
    href="#jobs"
    style={{
      ...styles.buttonPrimary,
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "10px 24px",
      borderRadius: 12,
      fontWeight: 600,
      fontSize: 15,
      transition: "all 0.3s ease",
    }}
    onMouseEnter={(e: any) => {
      e.currentTarget.style.transform = "translateY(-2px)";
      e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.15)";
    }}
    onMouseLeave={(e: any) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "none";
    }}
    onClick={(e) => {
      e.preventDefault();
      setStep(100);
    }}
  >
    View Open Roles <ArrowRight size={16} />
  </a>
</header>



      {/* Step 0: Landing */}
     {step === 0 && (
  <section
    style={{
      minHeight: "100vh",
      padding: "80px 20px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      background: "linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)",
      fontFamily: "'Inter', sans-serif",
    }}
  >
    <h1
      style={{
        fontSize: 42,
        fontWeight: 800,
        color: BRAND.ink,
        lineHeight: 1.2,
      }}
    >
      Showcase your skills.{" "}
      <span style={{ color: BRAND.accent }}>Get instant insights.</span>
    </h1>

    <p
      style={{
        marginTop: 20,
        fontSize: 17,
        color: "#475569",
        maxWidth: 650,
        lineHeight: 1.6,
      }}
    >
      Take a 25-question AI-backed assessment tailored to your skill & experience.
      Receive a market-standard benchmark and a personalized improvement plan.
    </p>

    <div style={{ marginTop: 36, display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
      <button
        style={{
          padding: "14px 36px",
          borderRadius: 16,
          fontSize: 16,
          fontWeight: 700,
          background: `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.accent})`,
          color: "#fff",
          border: "none",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e: any) => {
          e.currentTarget.style.transform = "scale(1.08)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
        }}
        onMouseLeave={(e: any) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "none";
        }}
        onClick={() => setStep(1)}
      >
        Start Free Assessment
      </button>

      <button
        style={{
          padding: "14px 36px",
          borderRadius: 16,
          fontSize: 16,
          fontWeight: 700,
          background: "#f0f4f8",
          color: BRAND.primary,
          border: "2px solid transparent",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e: any) => {
          e.currentTarget.style.background = "#e0f7ff";
          e.currentTarget.style.borderColor = BRAND.accent;
        }}
        onMouseLeave={(e: any) => {
          e.currentTarget.style.background = "#f0f4f8";
          e.currentTarget.style.borderColor = "transparent";
        }}
        onClick={() => setStep(99)}
      >
        How it works
      </button>
    </div>
  </section>
)}


      {/* Step 1: Form */}
     {step === 1 && (
  <section
    style={{
      padding: "60px 20px",
      backgroundColor: "#f0f4f8",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      fontFamily: "'Inter', sans-serif",
    }}
  >
    <div
      style={{
        maxWidth: 700,
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: 24,
        padding: "40px 32px",
        boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: BRAND.primary,
          textAlign: "center",
          marginBottom: 32,
        }}
      >
        Tell us about you
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <input
          style={styles.input}
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          style={styles.input}
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          style={styles.input}
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <select
          style={styles.input}
          value={form.skill}
          onChange={(e) =>
            setForm({ ...form, skill: e.target.value, secondary: [] })
          }
        >
          <option value="">Select Primary Skill</option>
          {skills.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          style={styles.input}
          value={form.exp}
          onChange={(e) => setForm({ ...form, exp: e.target.value })}
        >
          <option value="">Years of Experience</option>
          {["0-1", "1-3", "3-5", "5-8", "8-12", "12+"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>

        {form.skill && (
          <div>
            <label
              style={{
                display: "block",
                marginBottom: 8,
                fontWeight: 600,
                color: BRAND.ink,
              }}
            >
              Secondary Skills:
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {(skillCombos[form.skill] || []).map((s) => (
                <span
                  key={s}
                  style={
                    form.secondary.includes(s)
                      ? {
                          padding: "6px 12px",
                          borderRadius: 12,
                          backgroundColor: BRAND.accent,
                          color: "#fff",
                          fontWeight: 500,
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }
                      : {
                          padding: "6px 12px",
                          borderRadius: 12,
                          backgroundColor: "#f0f4f8",
                          color: BRAND.primary,
                          fontWeight: 500,
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }
                  }
                  onClick={() => toggleSecondary(s)}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Privacy Consent */}
      <div
        style={{
          marginTop: 24,
          padding: 16,
          borderRadius: 16,
          backgroundColor: "#f9fafb",
          boxShadow: "inset 0 2px 6px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            checked={consent}
            onChange={() => setConsent(!consent)}
            id="privacy-consent"
          />
          <label htmlFor="privacy-consent" style={{ fontWeight: 500 }}>
            I agree to the privacy notice
          </label>
        </div>
        {!consent && (
          <p style={{ color: "red", marginTop: 8, fontSize: 14 }}>
            You must agree to the privacy notice to start the assessment.
          </p>
        )}
        <ul style={{ marginTop: 12, fontSize: 14, color: "#475569", paddingLeft: 20 }}>
          <li>Your data is secure and only used for assessment purposes.</li>
          <li>Results will not be shared without your consent.</li>
          <li>We follow GDPR and privacy best practices.</li>
        </ul>
      </div>

      {/* Buttons */}
      <div
        style={{
          marginTop: 32,
          display: "flex",
          justifyContent: "flex-end",
          gap: 12,
        }}
      >
        <button
          style={{
            ...styles.buttonPrimary,
            padding: "12px 28px",
            borderRadius: 14,
            fontWeight: 600,
            opacity: canStart ? 1 : 0.6,
            cursor: canStart ? "pointer" : "not-allowed",
            transition: "all 0.2s ease",
          }}
          disabled={!canStart}
          onClick={() => {
            if (!consent) {
              alert("Please agree to the privacy notice to continue.");
            } else {
              setStep(2);
            }
          }}
        >
          Start Assessment
        </button>
        <button
          style={{
            ...styles.buttonSecondary,
            padding: "12px 28px",
            borderRadius: 14,
            fontWeight: 600,
          }}
          onClick={() => setStep(0)}
        >
          Back
        </button>
      </div>
    </div>
  </section>
)}


      {/* Step 2: Questions */}
     {step === 2 && form.skill && (
  <section
    style={{
      padding: "40px 20px",
      backgroundColor: "#F3F6F9",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: 700,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: "32px 24px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          fontSize: 28,
          fontWeight: 700,
          color: BRAND.primary,
          marginBottom: 24,
          textAlign: "center",
        }}
      >
        {form.skill} Assessment
      </h2>

      {(skillQuestions[form.skill] || []).map((q, index) => (
        <div
          key={index}
          style={{
            marginBottom: 24,
            padding: 16,
            borderRadius: 12,
            backgroundColor: "#F9FAFB",
            border: "1px solid #E5E7EB",
          }}
        >
          <p style={{ marginBottom: 12, fontWeight: 600, fontSize: 16 }}>
            {index + 1}. {q.question}
          </p>
          {q.options.map((opt) => (
            <label
              key={opt}
              htmlFor={`q${index}_${opt}`}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: 8,
                padding: "8px 12px",
                borderRadius: 8,
                cursor: "pointer",
                transition: "all 0.2s ease",
                border:
                  answers[index] === opt
                    ? `2px solid ${BRAND.accent}`
                    : "1px solid #D1D5DB",
                backgroundColor:
                  answers[index] === opt ? "#E0F7FA" : "#FFFFFF",
              }}
            >
              <input
                type="radio"
                id={`q${index}_${opt}`}
                name={`q${index}`}
                value={opt}
                checked={answers[index] === opt}
                onChange={() => setAnswers({ ...answers, [index]: opt })}
                style={{ marginRight: 12 }}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: 32,
        }}
      >
        <button
          style={{
            ...styles.buttonPrimary,
            padding: "10px 24px",
            fontWeight: 600,
            fontSize: 16,
            borderRadius: 12,
            background: `linear-gradient(90deg, ${BRAND.primary} 0%, ${BRAND.accent} 100%)`,
            color: "#FFFFFF",
            opacity:
              Object.keys(answers).length ===
              (skillQuestions[form.skill] || []).length
                ? 1
                : 0.6,
            cursor:
              Object.keys(answers).length ===
              (skillQuestions[form.skill] || []).length
                ? "pointer"
                : "not-allowed",
            transition: "all 0.2s ease",
          }}
          disabled={
            Object.keys(answers).length !==
            (skillQuestions[form.skill] || []).length
          }
          onClick={() => setStep(3)}
        >
          Submit Answers <ArrowRight size={18} style={{ marginLeft: 8 }} />
        </button>
        <button
          style={{
            ...styles.buttonSecondary,
            marginLeft: 16,
            padding: "10px 24px",
            fontWeight: 600,
            fontSize: 16,
            borderRadius: 12,
            border: "1px solid #CBD5E1",
            backgroundColor: "#FFFFFF",
            color: "#475569",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onClick={() => setStep(1)}
        >
          Back
        </button>
      </div>
    </div>
  </section>
)}


      {/* Step 3: Results */}
     {step === 3 && (
  <section
    style={{
      padding: "60px 20px",
      backgroundColor: "#f5f8fb",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
    }}
  >
    <div
      style={{
        maxWidth: 900,
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: 24,
        padding: "40px 32px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: BRAND.primary,
          textAlign: "center",
          marginBottom: 32,
        }}
      >
        Assessment Results
      </h2>

      {/* Results List */}
      <ul style={{ listStyle: "none", padding: 0, marginBottom: 40 }}>
        {results.map((r, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12,
              padding: "12px 16px",
              borderRadius: 12,
              backgroundColor: r.correct ? "#e6f7ea" : "#ffe6e6",
              color: r.correct ? "#237804" : "#a8071a",
              fontWeight: 500,
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            }}
          >
            <Check size={20} color={r.correct ? "#52c41a" : "#ff4d4f"} />
            <span style={{ flex: 1 }}>
              {r.question}: {r.correct ? "Correct" : "Incorrect"}
            </span>
          </li>
        ))}
      </ul>

      {/* Chart */}
      <div
        style={{
          width: "100%",
          height: 350,
          backgroundColor: "#f0f4f8",
          borderRadius: 20,
          padding: 16,
          boxShadow: "inset 0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#d9e2ec" />
            <XAxis dataKey="name" tick={{ fill: "#475569", fontWeight: 500 }} />
            <YAxis allowDecimals={false} tick={{ fill: "#475569", fontWeight: 500 }} />
            <Tooltip
              contentStyle={{ borderRadius: 12, backgroundColor: "#ffffff", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
            />
            <Legend />
            <Bar dataKey="Correct" fill={BRAND.accent} radius={[6, 6, 0, 0]} />
            <Bar dataKey="Incorrect" fill="#FF4D4F" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: 40, textAlign: "center" }}>
        <button
          style={{
            padding: "14px 36px",
            borderRadius: 14,
            fontSize: 16,
            fontWeight: 600,
            background: `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.accent})`,
            color: "#fff",
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e: any) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e: any) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
          onClick={() => setStep(0)}
        >
          Back to Landing
        </button>
      </div>
    </div>
  </section>
)}


      {/* Step 99: How it works */}
   {step === 99 && (
  <section
    style={{
      padding: "60px 20px",
      backgroundColor: "#f0f4f8",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
    }}
  >
    <div
      style={{
        maxWidth: 1100,
        width: "100%",
        padding: "40px 32px",
        borderRadius: 24,
        background: "linear-gradient(135deg, #ffffff 0%, #e0f7ff 100%)",
        boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: BRAND.primary,
          textAlign: "center",
          marginBottom: 48,
        }}
      >
        How it Works
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 28,
        }}
      >
        {[
          {
            icon: "📝",
            title: "Tell us your skill",
            text: "Fill out your details and select the skills you want to be assessed on.",
          },
          {
            icon: "🤖",
            title: "AI-curated test",
            text: "Answer a set of assessment questions tailored to your skill level.",
          },
          {
            icon: "⚡",
            title: "Instant insights",
            text: "View your results immediately and benchmark your performance.",
          },
          {
            icon: "🚀",
            title: "Apply fast",
            text: "Use your results to apply confidently and improve with our plan.",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              background: "linear-gradient(145deg, #ffffff, #f9fcff)",
              borderRadius: 20,
              padding: "32px 24px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.05)";
            }}
          >
            <div
              style={{
                fontSize: 40,
                marginBottom: 20,
              }}
            >
              {item.icon}
            </div>
            <h3
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: BRAND.primary,
                marginBottom: 12,
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                fontSize: 15,
                color: "#475569",
                lineHeight: 1.6,
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 50, textAlign: "center" }}>
        <button
          style={{
            padding: "14px 32px",
            borderRadius: 14,
            fontSize: 16,
            fontWeight: 600,
            background: `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.accent})`,
            color: "#fff",
            border: "none",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e: any) => {
            e.currentTarget.style.transform = "scale(1.07)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e: any) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
          onClick={() => setStep(0)}
        >
          Back
        </button>
      </div>
    </div>
  </section>
)}




      {/* Step 100: Jobs Listing */}
      {step === 100 && (
        <section style={styles.section} id="jobs">
          <div style={styles.card}>
            <h2
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: BRAND.primary,
                marginBottom: 24,
              }}
            >
              Explore Open Roles
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {jobs.map((job) => (
                <div
                  key={job.id}
                  style={{
                    border: "1px solid #E2E8F0",
                    borderRadius: 16,
                    padding: 20,
                    background: "#fff",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                    cursor: "pointer",
                    transition: "transform 0.2s, box-shadow 0.2s",
                  }}
                  onClick={() => alert(`Clicked on job: ${job.title}`)}
                  onMouseEnter={(e: any) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 12px rgba(0,0,0,0.1)";
                  }}
                  onMouseLeave={(e: any) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 6px rgba(0,0,0,0.05)";
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 8px 0",
                      fontSize: 20,
                      color: BRAND.ink,
                    }}
                  >
                    {job.title}
                  </h3>
                  <p
                    style={{
                      margin: "0 0 8px 0",
                      color: "#64748B",
                      fontSize: 14,
                    }}
                  >
                    <strong>Location:</strong> {job.location} |{" "}
                    <strong>Experience:</strong> {job.experience}
                  </p>
                  <p style={{ margin: 0, fontSize: 14, color: "#475569" }}>
                    <strong>Skills:</strong> {job.skills.join(", ")}
                  </p>
                  <div style={{ marginTop: 12 }}>
                    <button
                      style={{
                        ...styles.buttonPrimary,
                        padding: "8px 16px",
                        fontSize: 14,
                        borderRadius: 12,
                        background: BRAND.accent,
                        border: "none",
                        cursor: "pointer",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        alert(`Apply clicked for: ${job.title}`);
                      }}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 32, textAlign: "center" }}>
              <button style={styles.buttonSecondary} onClick={() => setStep(0)}>
                Back to Landing
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
