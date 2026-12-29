import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock, FileText, AlertCircle, CalendarDays } from "lucide-react";
import FloatingOrbs from "./FloatingOrbs";

const Strong = ({ children }) => (
    <strong style={{ fontWeight: 700 }}>{children}</strong>
);

const noteStyle = {
    color: "var(--color-text-muted)", fontWeight: 300,
    fontSize: "0.95rem", lineHeight: 1.8,
};

const noteLinkStyle = {
    color: "var(--color-wine-dark)", fontWeight: 500,
    textDecoration: "underline", textUnderlineOffset: "3px",
};

const individualFees = [
    {
        title: "Virtual Meet & Greet",
        description: "A brief introductory consultation to ask questions, learn more about my therapeutic approach, and explore whether working together feels like the right fit.",
        detail: "20 minutes",
        price: "$100",
    },
    {
        title: "Initial Intake Appointment",
        description: "Our first clinical appointment provides an opportunity to explore your presenting concerns, relevant personal history, current challenges, and goals for therapy. This longer session allows us to begin developing a shared understanding of your experiences and identify an approach to care that reflects your individual needs.",
        detail: "80 minutes",
        price: "$375",
    },
];

const followUpFees = [
    { duration: "25-minute", name: "brief session", price: "$125" },
    { duration: "50-minute", name: "standard session", price: "$250" },
    { duration: "80-minute", name: "extended session", price: "$375" },
];

const additionalTimeFees = [
    { duration: "10 additional minutes", price: "$50" },
    { duration: "15 additional minutes", price: "$75" },
];

const faqItems = [
    {
        question: "What is the difference between a Meet & Greet and an intake appointment?",
        answer: [
            "A Meet & Greet is a 20-minute introductory consultation intended to help you learn about my approach, ask questions, and determine whether we may be a good therapeutic fit. It is not a full clinical assessment or therapy session.",
            "An intake is an 80-minute clinical appointment where we explore your concerns, relevant history, and therapeutic goals in greater depth to begin developing an individualized treatment approach.",
        ],
    },
    {
        question: "Do you offer both virtual and in-person appointments?",
        answer: [
            "Yes. Intake and follow-up appointments are available virtually or in person. Meet & Greet consultations are offered virtually.",
        ],
    },
    {
        question: "How do I know which session length to book?",
        answer: [
            "Session length can be tailored to your therapeutic needs, preferences, and the type of work we are doing together.",
            <ul key="lengths" className="list-disc pl-6 space-y-2">
                <li><Strong>25 minutes:</Strong> Brief check-ins, focused follow-ups, or addressing a specific concern.</li>
                <li><Strong>50 minutes:</Strong> Standard therapy sessions suitable for most ongoing therapeutic work.</li>
                <li><Strong>80 minutes:</Strong> Extended sessions that allow additional space for deeper emotional processing, complex concerns, or therapeutic work that benefits from a slower pace.</li>
            </ul>,
            "If you are unsure which option is most appropriate, we can discuss this together.",
        ],
    },
    {
        question: "What happens if my appointment runs longer than scheduled?",
        answer: [
            "Occasionally, additional time may be helpful to bring a therapeutic conversation to a meaningful close. Where scheduling permits, sessions may be extended by 10 or 15 minutes at the rates listed above.",
            "Any extension and associated fee will be discussed and agreed upon beforehand. Additional time will not be billed without prior discussion and agreement.",
        ],
    },
    {
        question: "How much does a psychodiagnostic assessment cost?",
        answer: [
            "Assessment fees vary depending on the referral question, complexity of concerns, clinical time involved, and standardized measures required. Please contact me directly to discuss your assessment needs and receive more detailed pricing information.",
        ],
    },
    {
        question: "Do you provide clinical reports or consultation letters?",
        answer: [
            "Yes. Where clinically appropriate, reports for insurance providers, third parties, or physician consultation may be prepared.",
            "Reports are billed according to the total time required, at a rate of $375 per 80 minutes. More detailed or comprehensive reports may require additional preparation time, which will be billed proportionately at the same rate.",
        ],
    },
    {
        question: "Do you offer couples therapy?",
        answer: [
            "No. At this time, I provide individual psychological services only.",
        ],
    },
];

export default function FeesAndFAQ() {
    const [openFAQ, setOpenFAQ] = useState(null);

    return (
        <div style={{ backgroundColor: "var(--color-cream)", position: "relative", overflow: "hidden" }} className="w-full">

            {/* Section Header */}
            <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <p className="section-label mb-4">Investment in Your Well-Being</p>
                    <h2 style={{
                        fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 3.5vw, 3rem)",
                        color: "var(--color-text-dark)", lineHeight: 1.15,
                        maxWidth: "700px", margin: "0 auto 1.5rem",
                    }}>
                        Fees & Frequently <br /><em>Asked Questions</em>
                    </h2>
                    <p style={{
                        color: "var(--color-text-muted)", fontWeight: 300,
                        fontSize: "1.1rem", lineHeight: 1.9,
                        maxWidth: "680px", margin: "0 auto",
                    }}>
                        Choosing to seek support can feel like a significant step, and having clear information about services and fees can make that process a little easier. Below, you'll find information about my appointment options, fees, and answers to some frequently asked questions.
                    </p>
                </motion.div>
                <motion.div
                    role="note"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    style={{
                        display: "flex", alignItems: "flex-start", gap: "0.75rem",
                        maxWidth: "760px", margin: "2rem auto 0", padding: "1rem 1.25rem",
                        backgroundColor: "rgba(181, 123, 102, 0.08)",
                        border: "1px solid rgba(181, 123, 102, 0.25)",
                        borderRadius: "1rem", textAlign: "left",
                    }}
                >
                    <CalendarDays
                        size={18}
                        strokeWidth={1.5}
                        style={{ color: "var(--color-wine)", flexShrink: 0, marginTop: "0.25rem" }}
                        aria-hidden="true"
                    />
                    <p style={{
                        color: "var(--color-text-muted)", fontWeight: 400,
                        fontSize: "0.9rem", lineHeight: 1.7,
                    }}>
                        Updated service fees take effect <strong>January 1, 2027</strong>.
                    </p>
                </motion.div>
            </div>

            {/* Individual Therapy Fees */}
            <div className="max-w-5xl mx-auto px-6 md:px-12 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-label mb-6">Individual Therapy</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {individualFees.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                style={{
                                    backgroundColor: "var(--color-cream-dark)",
                                    borderRadius: "1.25rem", padding: "2.5rem",
                                    border: "1px solid rgba(217, 187, 186,0.2)",
                                    transition: "transform 0.3s, box-shadow 0.3s",
                                    display: "flex", flexDirection: "column",
                                }}
                                className="hover:shadow-lg hover:-translate-y-1"
                            >
                                <h3 style={{
                                    fontFamily: "var(--font-serif)", fontSize: "1.5rem",
                                    color: "var(--color-text-dark)", marginBottom: "0.75rem", lineHeight: 1.2,
                                }}>
                                    {item.title}
                                </h3>
                                <p style={{
                                    color: "var(--color-text-muted)", fontWeight: 300,
                                    fontSize: "0.95rem", lineHeight: 1.8, flexGrow: 1,
                                    marginBottom: "1.5rem",
                                }}>
                                    {item.description}
                                </p>
                                <div style={{
                                    borderTop: "1px solid rgba(217, 187, 186,0.3)",
                                    paddingTop: "1.25rem",
                                    display: "flex", alignItems: "center", justifyContent: "space-between",
                                }}>
                                    {item.detail && (
                                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                            <Clock size={16} strokeWidth={1.5} style={{ color: "var(--color-wine)" }} />
                                            <strong style={{
                                                color: "var(--color-text-muted)", fontSize: "0.95rem", fontWeight: 700,
                                            }}>
                                                {item.detail}
                                            </strong>
                                        </div>
                                    )}
                                    <span style={{
                                        fontFamily: "var(--font-serif)", fontSize: "1.6rem",
                                        color: "var(--color-wine)", fontWeight: 700,
                                        marginLeft: "auto",
                                    }}>
                                        {item.price}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Follow-Up Appointments */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-8"
                >
                    <div style={{
                        backgroundColor: "var(--color-cream-dark)",
                        borderRadius: "1.25rem", padding: "2.5rem",
                        border: "1px solid rgba(217, 187, 186,0.2)",
                    }}>
                        <h3 style={{
                            fontFamily: "var(--font-serif)", fontSize: "1.5rem",
                            color: "var(--color-text-dark)", marginBottom: "0.5rem", lineHeight: 1.2,
                        }}>
                            Follow-Up Appointments
                        </h3>
                        <p style={{
                            color: "var(--color-text-muted)", fontWeight: 300,
                            fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "1.5rem",
                        }}>
                            Follow-up sessions offer a collaborative space to explore ongoing concerns, process experiences, develop insight, and work toward your therapeutic goals. Sessions are available virtually or in person, with different appointment lengths to accommodate individual needs and preferences.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {followUpFees.map((item, i) => (
                                <div key={i} style={{
                                    backgroundColor: "var(--color-cream)",
                                    borderRadius: "1rem", padding: "1.5rem",
                                    border: "1px solid rgba(217, 187, 186,0.25)",
                                    display: "flex", flexDirection: "column", alignItems: "flex-start",
                                    justifyContent: "space-between", gap: "0.75rem",
                                }}>
                                    <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <Clock size={16} strokeWidth={1.5} style={{ color: "var(--color-wine)", flexShrink: 0, marginTop: "0.25rem" }} />
                                        <span style={{ color: "var(--color-text-muted)", fontSize: "1rem", fontWeight: 400 }}>
                                            <strong style={{ fontWeight: 700 }}>{item.duration}</strong> {item.name}
                                        </span>
                                    </div>
                                    <span style={{
                                        fontFamily: "var(--font-serif)", fontSize: "1.6rem",
                                        color: "var(--color-wine)", fontWeight: 700,
                                    }}>
                                        {item.price}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Additional Session Time */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-8"
                >
                    <div style={{
                        backgroundColor: "var(--color-cream-dark)",
                        borderRadius: "1.25rem", padding: "2.5rem",
                        border: "1px solid rgba(217, 187, 186,0.2)",
                    }}>
                        <h3 style={{
                            fontFamily: "var(--font-serif)", fontSize: "1.5rem",
                            color: "var(--color-text-dark)", marginBottom: "0.75rem", lineHeight: 1.2,
                        }}>
                            Additional Session Time
                        </h3>
                        <p style={{
                            color: "var(--color-text-muted)", fontWeight: 300,
                            fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "0.75rem",
                        }}>
                            I recognize that meaningful therapeutic work does not always fit neatly within a scheduled appointment. At times, additional minutes may be helpful to support emotional processing, therapeutic closure, or the completion of important clinical discussions.
                        </p>
                        <p style={{
                            color: "var(--color-text-muted)", fontWeight: 300,
                            fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "1.25rem",
                        }}>
                            Where clinically appropriate and scheduling permits, additional time may be accommodated at the following rates:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {additionalTimeFees.map((item, i) => (
                                <div key={i} style={{
                                    backgroundColor: "var(--color-cream)",
                                    borderRadius: "1rem", padding: "1.25rem 1.5rem",
                                    border: "1px solid rgba(217, 187, 186,0.25)",
                                    display: "flex", alignItems: "center", justifyContent: "space-between",
                                    flexWrap: "wrap", gap: "0.75rem",
                                }}>
                                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", fontWeight: 700 }}>
                                        {item.duration}
                                    </span>
                                    <span style={{
                                        fontFamily: "var(--font-serif)", fontSize: "1.5rem",
                                        color: "var(--color-wine)", fontWeight: 700,
                                    }}>
                                        {item.price}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <p style={{
                            color: "var(--color-text-muted)", fontWeight: 300,
                            fontSize: "0.95rem", lineHeight: 1.8, marginTop: "1.5rem",
                        }}>
                            Any additional session time and associated fees will be discussed and mutually agreed upon before an extension is provided or billed. This ensures transparency and allows us to make informed decisions about how best to use our time together.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Assessment Services — Wine Banner */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ backgroundColor: "var(--color-wine)", position: "relative", overflow: "hidden" }}
                className="py-20 px-6"
            >
                <FloatingOrbs variant="wine" />
                <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    <div>
                        <p style={{
                            fontFamily: "var(--font-sans)", fontSize: "0.7rem", fontWeight: 600,
                            letterSpacing: "0.2em", textTransform: "uppercase",
                            color: "var(--color-lilac)", marginBottom: "1.5rem",
                        }}>
                            Assessment Services
                        </p>
                        <h3 style={{
                            fontFamily: "var(--font-serif)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                            color: "var(--color-cream)", lineHeight: 1.2, marginBottom: "1.5rem",
                        }}>
                            Psychodiagnostic Assessments
                        </h3>
                        <p style={{
                            color: "rgba(252, 246, 242, 0.7)", fontWeight: 300,
                            fontSize: "1.05rem", lineHeight: 1.9,
                        }}>
                            Psychodiagnostic assessments are individualized based on the referral question, presenting concerns, clinical complexity, and assessment measures required. The process may include clinical interviews, standardized measures, diagnostic exploration, and recommendations tailored to your needs.
                        </p>
                        <p style={{
                            color: "rgba(252, 246, 242, 0.7)", fontWeight: 300,
                            fontSize: "1.05rem", lineHeight: 1.9, marginTop: "1.25rem",
                        }}>
                            <strong style={{ fontWeight: 700, color: "var(--color-cream)" }}>Pricing varies.</strong> Please contact me to discuss assessment options, availability, and associated fees.
                        </p>
                    </div>
                    <div className="space-y-6">
                        <div style={{
                            backgroundColor: "rgba(252, 246, 242, 0.08)",
                            border: "1px solid rgba(252, 246, 242, 0.12)",
                            borderRadius: "1.25rem", padding: "2rem",
                        }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                                <FileText size={20} strokeWidth={1.5} style={{ color: "var(--color-lilac)" }} />
                                <h4 style={{
                                    fontFamily: "var(--font-serif)", fontSize: "1.2rem",
                                    color: "var(--color-cream)",
                                }}>
                                    Clinical Reports & Consultation Letters
                                </h4>
                            </div>
                            <p style={{
                                color: "var(--color-cream)", fontWeight: 400,
                                fontSize: "1rem", lineHeight: 1.8, marginBottom: "1rem",
                            }}>
                                Written reports for insurance providers, third parties, or physician consultations may be prepared where clinically appropriate.
                            </p>
                            <p style={{
                                color: "var(--color-cream)", fontWeight: 400,
                                fontSize: "1rem", lineHeight: 1.8, marginBottom: "1rem",
                            }}>
                                Reports are billed based on the total clinical time required for their preparation, using the equivalent rate of an 80-minute extended session.
                            </p>
                            <div style={{
                                display: "flex", alignItems: "center", justifyContent: "space-between",
                                flexWrap: "wrap", gap: "0.75rem",
                                borderTop: "1px solid rgba(252, 246, 242, 0.2)", paddingTop: "1rem",
                            }}>
                                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-cream)", fontSize: "0.95rem", fontWeight: 700 }}>
                                    <Clock size={16} strokeWidth={1.5} style={{ color: "var(--color-lilac)" }} />
                                    80 minutes
                                </span>
                                <span style={{
                                    fontFamily: "var(--font-serif)", fontSize: "1.8rem",
                                    color: "var(--color-cream)", fontWeight: 700,
                                }}>
                                    $375
                                </span>
                            </div>
                            <p style={{
                                color: "var(--color-cream)", fontWeight: 400,
                                fontSize: "1rem", lineHeight: 1.8, marginTop: "1rem",
                            }}>
                                The time required may vary depending on the purpose, complexity, level of detail, and extent of clinical documentation or record review involved. More comprehensive reports may require additional time beyond 80 minutes and will be billed accordingly, at the same proportional rate.
                            </p>
                        </div>
                        <div style={{
                            display: "flex", alignItems: "flex-start", gap: "0.75rem",
                            backgroundColor: "rgba(252, 246, 242, 0.05)",
                            border: "1px solid rgba(252, 246, 242, 0.08)",
                            borderRadius: "1rem", padding: "1.25rem 1.5rem",
                        }}>
                            <AlertCircle size={18} strokeWidth={1.5} style={{ color: "var(--color-lilac)", flexShrink: 0, marginTop: "2px" }} />
                            <p style={{
                                color: "var(--color-cream)", fontWeight: 400,
                                fontSize: "0.95rem", lineHeight: 1.7, fontStyle: "italic",
                            }}>
                                I currently provide individual services only and do not offer couples therapy.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Fees & Financial Accessibility */}
            <div className="max-w-5xl mx-auto px-6 md:px-12 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="p-6 md:p-10"
                    style={{
                        backgroundColor: "var(--color-cream-dark)",
                        borderRadius: "1.25rem",
                        border: "1px solid rgba(217, 187, 186,0.2)",
                    }}
                >
                    <h3 style={{
                        fontFamily: "var(--font-serif)", fontSize: "1.5rem",
                        color: "var(--color-text-dark)", marginBottom: "1rem", lineHeight: 1.2,
                    }}>
                        Fees & Financial Accessibility
                    </h3>
                    <div className="space-y-4">
                        <p style={noteStyle}>
                            I recognize that the financial cost of therapy can create significant barriers to accessing and maintaining psychological care. My service fees are informed by the{" "}
                            <a
                                href="https://psychologistsassociation.ab.ca/recommended-fee-schedule"
                                target="_blank"
                                rel="noreferrer"
                                style={{ ...noteLinkStyle, fontStyle: "italic" }}
                            >
                                Psychologists’ Association of Alberta's Recommended Fee Schedule
                            </a>, alongside the increasing costs of maintaining a sustainable private practice.
                        </p>
                        <p style={noteStyle}>
                            My commitment to providing compassionate, collaborative, trauma-informed, and individualized care remains unchanged.
                        </p>
                        <h4 style={{
                            fontFamily: "var(--font-serif)", fontSize: "1.2rem", fontStyle: "italic",
                            color: "var(--color-text-dark)", lineHeight: 1.2, paddingTop: "0.75rem",
                        }}>
                            Sliding Scale Services
                        </h4>
                        <p style={noteStyle}>
                            To support financial accessibility, I offer a limited number of sliding scale spaces for individuals experiencing financial constraints. Reduced rates may be available for 6–12 sessions, depending on your individual circumstances and availability.
                        </p>
                        <p style={noteStyle}>
                            Offering sliding scale rates on a time-limited basis allows me to balance continuity of care with the opportunity to extend financial support to others who may also benefit from reduced-fee services.
                        </p>
                        <p style={noteStyle}>
                            If financial circumstances are a barrier to accessing therapy, I encourage you to reach out to me at{" "}
                            <a href="mailto:info@iosinsights.ca" style={noteLinkStyle}>info@iosinsights.ca</a>{" "}
                            to discuss sliding scale availability.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto px-6 md:px-12 py-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="section-label mb-4">Common Questions</p>
                    <h2 style={{
                        fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 3.5vw, 3rem)",
                        color: "var(--color-text-dark)", lineHeight: 1.15,
                    }}>
                        Frequently Asked <em>Questions</em>
                    </h2>
                </motion.div>

                <div className="flex flex-col gap-4">
                    {faqItems.map((item, i) => {
                        const isOpen = openFAQ === i;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.05 }}
                                className="overflow-hidden"
                                style={{
                                    backgroundColor: "var(--color-cream-dark)",
                                    borderRadius: "1rem",
                                    border: "1px solid rgba(217, 187, 186,0.3)",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                <button
                                    onClick={() => setOpenFAQ(isOpen ? null : i)}
                                    aria-expanded={isOpen}
                                    className="w-full text-left flex justify-between items-center px-6 py-5 cursor-pointer"
                                >
                                    <span style={{
                                        fontFamily: "var(--font-serif)",
                                        color: "var(--color-text-dark)",
                                        fontSize: "1.2rem",
                                        fontWeight: 500,
                                        lineHeight: 1.4,
                                        paddingRight: "1rem",
                                    }}>
                                        {item.question}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: isOpen ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="flex-shrink-0"
                                        style={{ color: "var(--color-wine)" }}
                                    >
                                        <ChevronDown size={20} />
                                    </motion.div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div
                                                className="px-6 pb-6 pt-2"
                                                style={{
                                                    color: "var(--color-text-muted)",
                                                    fontWeight: 300,
                                                    fontSize: "1.05rem",
                                                    lineHeight: 1.8,
                                                }}
                                            >
                                                <div className="space-y-4">
                                                    {item.answer.map((block, j) => (
                                                        typeof block === "string"
                                                            ? <p key={j} style={{ fontSize: "inherit", lineHeight: "inherit" }}>{block}</p>
                                                            : block
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
