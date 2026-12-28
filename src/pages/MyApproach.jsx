import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SpinningLogo from "../components/SpinningLogo";
import FloatingOrbs from "../components/FloatingOrbs";
import { CheckCircle2, Heart, Brain, Shield, Users, Sparkles, BookOpen, ChevronDown } from "lucide-react";

const approachPrinciples = [
    {
        icon: <Heart size={28} strokeWidth={1.5} />,
        title: "Trauma-Informed & Person-Centered",
        body: "I operate from a trauma-informed and person-centered approach. I aim to listen non-judgmentally and with care. Most importantly, I believe that people are resilient."
    },
    {
        icon: <Brain size={28} strokeWidth={1.5} />,
        title: "Safe Therapeutic Relationship",
        body: "I focus on developing a safe therapeutic relationship, which includes healthy authentic communication, and makes use of humor, information sharing, and evidence-based approaches."
    },
    {
        icon: <Shield size={28} strokeWidth={1.5} />,
        title: "Culturally Sensitive Treatment",
        body: "I aim to offer culturally sensitive treatment, which includes the acknowledgment and encouragement of people to explore the way their thoughts, feelings, and surroundings impact the choices they make."
    },
    {
        icon: <Users size={28} strokeWidth={1.5} />,
        title: "Connection & Healing",
        body: "Humans are social animals; our brains are built for connection. We crave safe relationships to support us to feel, heal, deal, and grow. We all want to be the best version of ourselves."
    },
    {
        icon: <Sparkles size={28} strokeWidth={1.5} />,
        title: "Warm Presence",
        body: "My approach within sessions is to intentionally strive to provide a warm presence — to listen with care, to be open to diverse opinions. Most importantly, I aim to create a warm and caring connection that helps provide positive emotional experiences. This shows how real change can happen when someone feels safe, understood, and secure in their relationships."
    },
    {
        icon: <BookOpen size={28} strokeWidth={1.5} />,
        title: "Holistic Perspective",
        body: "My multifaceted and holistic perspective compliments my ability to support in the healing of traumatic experiences and facilitate post-traumatic growth."
    },
];

const specialties = [
    "Trauma-Informed Therapy",
    "Emotion-Focused Therapy",
    "Internal Family Systems (IFS)",
    "Somatic Therapy",
    "Play Therapy",
    "Acceptance & Commitment Therapy (ACT)",
];

const therapyModalities = [
    {
        title: "Attachment-Based Therapy",
        content: [
            "Attachment-based therapy explores how our early and ongoing relational experiences shape the way we understand ourselves, connect with others, express our needs, and experience emotional safety.",
            "Together, we explore the relational patterns and protective strategies you may have developed in response to experiences of connection, rejection, inconsistency, or disconnection. Through a supportive and attuned therapeutic relationship, we work toward developing new experiences of trust, emotional safety, vulnerability, and connection, both within yourself and in your relationships with others.",
        ],
        helpfulFor: "childhood emotional neglect, attachment wounds, relational trauma, fear of abandonment, difficulties with intimacy or trust, people-pleasing, boundary-setting, and recurring relationship patterns.",
    },
    {
        title: "Emotion-Focused Therapy (EFT)",
        content: [
            "Emotion-Focused Therapy helps us better understand, experience, and work through our emotions rather than suppress, avoid, or become overwhelmed by them. Emotions provide valuable information about our needs, experiences, relationships, and sense of self.",
            "In sessions, we explore the emotions beneath your reactions, identify unmet emotional and attachment needs, and work toward transforming painful emotional experiences. This may involve experiential exercises, guided reflection, or chair work to explore unresolved feelings and internal conflicts.",
        ],
        helpfulFor: "emotional regulation difficulties, attachment wounds, relationship patterns, grief, shame, self-criticism, anxiety, depression, and unresolved emotional experiences.",
    },
    {
        title: "Somatic Therapy",
        content: [
            "Somatic therapy supports the connection between mind, body, emotion, and relationship. Sometimes we understand something logically, but our body is still carrying the alarm. Somatic therapy helps bridge the gap between intellectual understanding and felt emotional change.",
            "In sessions, we gently explore bodily sensations, nervous system responses, and protective patterns through practices such as grounding, mindful awareness, movement, and breath. Rather than forcing emotional processing, we work at a pace that supports your sense of safety and capacity to experience difficult emotions.",
        ],
        helpfulFor: "trauma, chronic stress, anxiety, emotional overwhelm, shutdown, disconnection, hypervigilance, and difficulties feeling safe or present in your body.",
    },
    {
        title: "Internal Family Systems (IFS)",
        content: [
            "Internal Family Systems is a compassionate, parts-based approach that recognizes the different parts of ourselves that carry emotions, beliefs, memories, and protective roles. One part of you may crave connection, while another fears vulnerability. One may want to rest, while another insists you keep going.",
            "Rather than trying to eliminate these parts, we explore their intentions, the experiences that shaped them, and what they may be protecting. Through curiosity and compassion, we work toward developing a more trusting relationship with yourself, accessing your inner resources, and supporting the healing of vulnerable parts.",
        ],
        helpfulFor: "childhood trauma, attachment wounds, inner conflict, perfectionism, people-pleasing, procrastination, shame, self-criticism, and recurring emotional or behavioural patterns.",
    },
    {
        title: "Acceptance & Commitment Therapy (ACT)",
        content: [
            "Acceptance and Commitment Therapy helps us develop a more flexible relationship with our thoughts, emotions, and internal experiences. Rather than focusing on eliminating uncomfortable feelings or challenging every difficult thought, ACT helps us learn how to make room for these experiences without allowing them to dictate our lives.",
            "In sessions, we may explore mindfulness, personal values, patterns of avoidance, and practical ways to move toward what matters to you, even when discomfort is present. The goal is not to feel good all the time, but to build a meaningful life while making space for the full range of human experiences.",
        ],
        helpfulFor: "anxiety, depression, perfectionism, procrastination, chronic pain, emotional avoidance, life transitions, and feeling stuck or disconnected from personal values.",
    },
    {
        title: "Trauma-Focused Cognitive Behavioural Therapy (TF-CBT)",
        content: [
            "Trauma-Focused Cognitive Behavioural Therapy is an evidence-based approach designed to support children and adolescents who have experienced trauma. It helps young people understand their experiences, develop emotional regulation skills, and gradually process difficult memories within a supportive therapeutic environment.",
            "Sessions may include trauma psychoeducation, relaxation and coping strategies, emotional expression, exploration of trauma-related beliefs, and developmentally appropriate trauma narrative work. When appropriate and safe, caregivers are involved to strengthen understanding, communication, and emotional support outside of therapy.",
        ],
        helpfulFor: "childhood trauma, abuse, traumatic loss, exposure to violence, post-traumatic stress, trauma-related anxiety, avoidance, and feelings of guilt or shame.",
    },
    {
        title: "Strengths-Based Therapy",
        content: [
            "Strengths-based therapy recognizes that you bring existing abilities, resources, resilience, and knowledge into the therapeutic process. Rather than focusing exclusively on difficulties or perceived deficits, this approach creates space to recognize what has helped you survive, adapt, and navigate life's challenges.",
            "Together, we identify personal strengths, supportive relationships, cultural and community resources, and experiences of competence that may have been overlooked. We build upon these resources while acknowledging the very real challenges you may be experiencing.",
        ],
        helpfulFor: "low self-esteem, identity exploration, self-doubt, life transitions, neurodivergent experiences, burnout, and rebuilding a sense of confidence and agency.",
    },
    {
        title: "Solution-Focused Therapy",
        content: [
            "Solution-Focused Therapy is a collaborative, goal-oriented approach that emphasizes possibilities for change. While acknowledging the challenges that bring you to therapy, it also explores what is already working, what you would like to be different, and what small steps might move you toward your preferred future.",
            "Sessions may involve identifying exceptions to difficulties, exploring existing resources, imagining desired outcomes, and developing realistic, manageable goals. This approach recognizes that meaningful change does not always require resolving every aspect of a problem before moving forward.",
        ],
        helpfulFor: "everyday stressors, decision-making, life transitions, goal-setting, interpersonal difficulties, and navigating specific challenges or periods of uncertainty.",
    },
    {
        title: "Motivational Interviewing (MI)",
        content: [
            "Motivational Interviewing is a collaborative, nonjudgmental approach that helps individuals explore their relationship with change. Sometimes we recognize that something needs to change while simultaneously feeling hesitant, uncertain, or attached to familiar ways of coping.",
            "In sessions, we explore this ambivalence with curiosity, identify your personal motivations, and consider the benefits and challenges of making changes. Rather than telling you what you should do, this approach honours your autonomy and supports you in making decisions that align with your own values, goals, and readiness.",
        ],
        helpfulFor: "substance use, habit change, avoidance, difficulties with motivation, treatment engagement, health-related behaviours, and conflicting feelings about change.",
    },
    {
        title: "Theraplay® (Level One Foundational Training)",
        content: [
            "Theraplay is an attachment-based, play-oriented approach that supports the development of secure, nurturing relationships between children and their caregivers. It recognizes that children often develop emotional safety and regulation through shared relational experiences rather than through words alone.",
            "Theraplay-informed sessions incorporate playful, developmentally appropriate activities centred around four key dimensions: structure, engagement, nurture, and challenge. These experiences aim to strengthen connection, build trust, support co-regulation, and foster a child's sense of competence and belonging. Caregivers may also develop a deeper understanding of their child's emotional and relational needs.",
        ],
        helpfulFor: "attachment difficulties, parent-child relationship challenges, developmental trauma, emotional dysregulation, separation anxiety, and difficulties with trust or connection.",
    },
    {
        title: "Trauma-Focused Expressive Arts Therapy",
        content: [
            "Trauma-Focused Expressive Arts Therapy incorporates creative expression into the therapeutic process, recognizing that some experiences are difficult to communicate through words alone.",
            "Sessions may involve drawing, painting, collage, storytelling, movement, imagery, or other creative activities to explore emotions, experiences, identity, and internal worlds. The focus is not on artistic ability or producing something aesthetically pleasing, but on the process of expression, exploration, and meaning-making. Creative approaches can offer an accessible way to engage with difficult experiences while supporting emotional safety and personal choice.",
        ],
        helpfulFor: "trauma, grief, emotional overwhelm, difficulties expressing emotions verbally, identity exploration, and experiences that feel difficult to articulate.",
    },
    {
        title: "Cognitive Processing Therapy (CPT)",
        content: [
            "Cognitive Processing Therapy is an evidence-based treatment for post-traumatic stress that explores how traumatic experiences can shape our beliefs about ourselves, others, and the world.",
            "Following trauma, we may develop beliefs about safety, trust, responsibility, control, self-worth, or intimacy that continue to affect our daily lives. In CPT, we identify and examine these beliefs, sometimes referred to as stuck points, and work toward developing more balanced and compassionate perspectives. Sessions may involve guided discussions, structured reflection, and therapeutic worksheets.",
        ],
        helpfulFor: "PTSD, trauma-related guilt and shame, self-blame, difficulties with trust, negative self-beliefs, and persistent emotional distress following traumatic experiences.",
    },
    {
        title: "Flash Technique (FT)",
        content: [
            "The Flash Technique is an emerging trauma-processing intervention designed to help reduce the emotional intensity associated with distressing memories while minimizing the need for prolonged, direct engagement with them.",
            "During sessions, you are guided to briefly identify a distressing memory before shifting your attention toward a positive or engaging experience, alongside specific therapist-guided procedures. The approach may be incorporated into broader trauma therapy to support preparation for deeper processing or reduce distress associated with particular memories.",
        ],
        helpfulFor: "distressing memories, trauma-related triggers, intrusive recollections, and apprehension about engaging in more direct trauma-processing approaches. Research into its effectiveness is still developing.",
    },
    {
        title: "Sandtray Therapy",
        content: [
            "Sandtray therapy is an experiential and expressive approach that uses sand, miniature figures, and symbolic objects to explore your inner world. It provides an opportunity to communicate experiences, emotions, relationships, and internal conflicts that may be difficult to put into words.",
            "In sessions, you may be invited to create a scene representing an experience, relationship, memory, emotion, or different parts of yourself. Together, we explore its meaning with curiosity, without imposing interpretations or expectations. Sandtray therapy can be integrated with attachment-based, somatic, emotion-focused, and parts-based approaches and is suitable for children, adolescents, and adults.",
        ],
        helpfulFor: "trauma, attachment wounds, grief, family and relationship difficulties, identity exploration, inner conflict, and experiences that are difficult to access or express through traditional talk therapy.",
    },
];

const education = [
    "Master of Counselling (Applied Psychology) — University of Lethbridge, 2019",
    "School of Graduate Studies Silver Medal of Merit Award recipient",
    "9+ years of clinical experience in evidence-based assessment, diagnosis, and treatment",
    "Worked with non-profit organizations, school-based services, and Alberta Health Services",
];

const inProgressCerts = [
    {
        title: "ADHD Certified Clinical Services Provider (ADHD-CCSP) certification",
        content: "I am currently pursuing the ADHD Certified Clinical Services Provider (ADHD-CCSP) certification. This training is deepening my knowledge of ADHD across the lifespan, including assessment and evidence-based support.",
    },
];

export default function MyApproach() {
    const [openModality, setOpenModality] = useState(null);
    const [openInProgress, setOpenInProgress] = useState(null);

    return (
        <div style={{ backgroundColor: "var(--color-cream)", position: "relative", overflow: "hidden" }} className="w-full pt-28">
            <FloatingOrbs variant="sage" />

            {/* Hero Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ backgroundColor: "#A1A79E", padding: "5rem 1.5rem", position: "relative", overflow: "hidden" }}
            >
                <FloatingOrbs variant="cream" />
                <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Photo */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative mx-auto md:mx-0"
                        style={{ maxWidth: "380px" }}
                    >
                        <div style={{
                            position: "absolute", top: "-1rem", left: "-1rem",
                            width: "100%", height: "100%", borderRadius: "1.5rem",
                            border: "2px solid var(--color-lilac)", opacity: 0.3,
                        }} />
                        <img
                            src={`${import.meta.env.BASE_URL}iso-profile.png`}
                            alt="Isoken (Iso) Ogumbor"
                            style={{
                                width: "100%", borderRadius: "1.5rem",
                                objectFit: "cover", aspectRatio: "4/5",
                                position: "relative", zIndex: 1,
                                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                            }}
                        />
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="text-center md:text-left"
                    >

                        <h1 style={{
                            fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
                            color: "var(--color-cream)", lineHeight: 1.1,
                            marginBottom: "2rem",
                        }}>
                            My Approach <br />
                            <em style={{ color: "rgba(252, 246, 242,0.65)" }}>to Healing & Growth</em>
                        </h1>
                        <p style={{
                            color: "rgba(252, 246, 242,0.7)", fontWeight: 400,
                            fontSize: "1.2rem", lineHeight: 1.9
                        }}>
                            When we are supported to identify and address the unmet needs that may block us from feeling like 'our best', we gain a greater sense of self.
                        </p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Core Approach Principles */}
            <div className="max-w-7xl mx-auto px-6 py-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="section-label mb-4">Core Principles</p>
                    <h2 style={{
                        fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 3.5vw, 3rem)",
                        color: "var(--color-text-dark)", lineHeight: 1.15, maxWidth: "600px", margin: "0 auto",
                    }}>
                        The Foundation of<br /> <em>My Therapeutic Practice</em>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {approachPrinciples.map((principle, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: i * 0.1 }}
                            style={{
                                backgroundColor: "var(--color-cream-dark)",
                                borderRadius: "1.25rem", padding: "2.5rem",
                                border: "1px solid rgba(217, 187, 186,0.2)",
                                transition: "transform 0.3s, box-shadow 0.3s",
                            }}
                            className="hover:shadow-lg hover:-translate-y-1"
                        >
                            <div style={{ color: "var(--color-wine)", marginBottom: "1.5rem" }}>
                                {principle.icon}
                            </div>
                            <h3 style={{
                                fontFamily: "var(--font-serif)", fontSize: "1.6rem",
                                color: "var(--color-text-dark)", marginBottom: "1rem", lineHeight: 1.2
                            }}>
                                {principle.title}
                            </h3>
                            <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.15rem", lineHeight: 1.8 }}>
                                {principle.body}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Philosophy Quote — Wine section */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ backgroundColor: "var(--color-wine)", position: "relative", overflow: "hidden" }}
                className="py-20 px-6 text-center"
            >
                <FloatingOrbs variant="wine" />
                <div className="relative z-10 max-w-4xl mx-auto">
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "6rem", color: "var(--color-lilac)", lineHeight: 0.5, display: "block", marginBottom: "1rem", opacity: 0.5 }}>"</span>
                    <p style={{
                        fontFamily: "var(--font-serif)", fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                        color: "var(--color-cream)", lineHeight: 1.6, fontStyle: "italic",
                    }}>
                        Do the best you can until you know better. Then when you know better, do better.
                    </p>
                    <p style={{ color: "var(--color-lilac)", fontFamily: "var(--font-sans)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "2rem" }}>
                        — Maya Angelou
                    </p>
                </div>
            </motion.div>

            {/* Session Promise — Cream */}
            <div className="max-w-4xl mx-auto px-6 py-24 space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <p className="section-label">In Session</p>
                    <div className="divider" />
                    <h2 style={{
                        fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 3.5vw, 3rem)",
                        color: "var(--color-text-dark)", lineHeight: 1.15,
                    }}>
                        What You Can Expect
                    </h2>
                    <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.2rem", lineHeight: 1.9, marginBottom: "1.5rem" }}>
                        My job is to help you gently explore what’s been getting in the way — usually unmet needs that haven’t been named, or emotional patterns that made sense at some point, but now feel stuck. When we understand the ways our past relationships and environments have shaped how we see ourselves and others, it starts to make sense why we react the way we do — or avoid, shut down, or feel overwhelmed.
                    </p>
                    <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.2rem", lineHeight: 1.9, marginBottom: "1.5rem" }}>
                        I use a mix of humor, education, and structured approaches like Emotion-Focused Therapy and ACT. I also draw a lot on somatic therapy and attachment theory. One metaphor I often use is to imagine the self like a house. Your earliest attachments — the relationships that helped form your nervous system and sense of self — are like the foundation. If there were cracks in that foundation, it can show up later as issues in the ‘upper floors’: relationships, emotional regulation, confidence, decision-making, etc.
                    </p>
                    <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.2rem", lineHeight: 1.9, marginBottom: "2rem" }}>
                        Sometimes we end up spending years trying to patch up those upper floors — but real change happens when we slowly and safely go down into the basement, where those original patterns or beliefs live, and start doing the core repairs. That’s where we begin shifting what’s called your internal working model — which is just a fancy way of saying the mental blueprint that has been formed in your mind and informs how you expect the world to treat you, and how you believe you’re allowed to show up in it.
                    </p>

                    {/* Specialty pills — Terracotta */}
                    <div className="flex flex-wrap gap-2 pt-2">
                        {specialties.map((s, i) => (
                            <span key={i} style={{
                                backgroundColor: "rgba(181, 123, 102, 0.1)", color: "#B57B66",
                                border: "1px solid rgba(181, 123, 102, 0.25)",
                                fontSize: "0.7rem", letterSpacing: "0.1em", fontWeight: 600,
                                padding: "0.4rem 1rem", borderRadius: "9999px", textTransform: "uppercase",
                            }}>
                                {s}
                            </span>
                        ))}
                    </div>

                    <div style={{
                        borderLeft: "3px solid var(--color-wine)",
                        paddingLeft: "1.5rem",
                        marginTop: "0.5rem",
                    }}>
                        <p style={{
                            fontFamily: "var(--font-serif)", fontStyle: "italic",
                            fontSize: "clamp(1.3rem, 2.2vw, 1.65rem)",
                            color: "var(--color-text-dark)", lineHeight: 1.8,
                        }}>
                            If you're a human, you've likely had some type of hardship that has left you feeling 'off', 'triggered', or 'stuck'. My aim is to support your stride until you can return to a state of balance — emotionally and within every day life.
                        </p>
                        <p style={{ color: "var(--color-wine)", fontFamily: "var(--font-sans)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "1rem" }}>
                            — Isoken (Iso) Ogumbor
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Therapy Modalities — Cream-dark */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-5xl mx-auto px-6 pb-24"
            >
                <div
                    className="p-6 md:p-14"
                    style={{
                        backgroundColor: "var(--color-cream-dark)", borderRadius: "1.5rem",
                        border: "1px solid var(--color-lilac)",
                    }}
                >
                    <h2 style={{
                        fontFamily: "var(--font-serif)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                        color: "var(--color-text-dark)", marginBottom: "1.25rem", lineHeight: 1.2
                    }}>
                        Therapeutic Modalities & Training
                    </h2>
                    <div className="space-y-4" style={{ marginBottom: "2rem" }}>
                        <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.1rem", lineHeight: 1.8 }}>
                            Rather than working from a single therapeutic framework, I draw from a range of approaches that consider the interconnectedness of our thoughts, emotions, bodies, relationships, and lived experiences.
                        </p>
                        <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.1rem", lineHeight: 1.8 }}>
                            Below are some of the therapeutic modalities and specialized training that inform my work. Together, we can explore which approaches best align with your needs, goals, preferences, and readiness.
                        </p>
                    </div>
                    <div className="flex flex-col gap-4">
                        {therapyModalities.map((item, i) => {
                            const isOpen = openModality === i;
                            return (
                                <div 
                                    key={i} 
                                    className="overflow-hidden"
                                    style={{
                                        backgroundColor: "var(--color-cream)", 
                                        borderRadius: "1rem",
                                        border: "1px solid rgba(217, 187, 186,0.3)",
                                        transition: "all 0.3s ease"
                                    }}
                                >
                                    <button 
                                        onClick={() => setOpenModality(isOpen ? null : i)}
                                        aria-expanded={isOpen}
                                        className="w-full text-left flex justify-between items-center px-6 py-5 cursor-pointer"
                                    >
                                        <div className="flex items-center gap-3">
                                            <CheckCircle2 size={20} className="flex-shrink-0" style={{ color: "var(--color-wine)" }} />
                                            <span style={{ 
                                                fontFamily: "var(--font-serif)", 
                                                color: "var(--color-text-dark)", 
                                                fontSize: "1.3rem",
                                                fontWeight: 500,
                                                lineHeight: 1.3
                                            }}>
                                                {item.title}
                                            </span>
                                        </div>
                                        <motion.div
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="flex-shrink-0 ml-4"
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
                                                        fontSize: "1.1rem", 
                                                        lineHeight: 1.8 
                                                    }}
                                                >
                                                    <div className="space-y-4">
                                                        {item.content.map((para, j) => (
                                                            <p key={j} style={{ fontSize: "inherit", lineHeight: "inherit" }}>{para}</p>
                                                        ))}
                                                        <p style={{ fontSize: "inherit", lineHeight: "inherit" }}>
                                                            <strong style={{ fontWeight: 600 }}>May be helpful for:</strong> {item.helpfulFor}
                                                        </p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </motion.div>

            {/* Education — Cream */}
            <div className="max-w-4xl mx-auto px-6 pb-24 space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    <p className="section-label">Education & Training 👩🏾‍🎓</p>
                    <div className="divider" />
                    <h2 style={{
                        fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 3.5vw, 3rem)",
                        color: "var(--color-text-dark)", lineHeight: 1.15,
                    }}>
                        Academic Background
                    </h2>
                    {education.map((item, i) => (
                        <div key={i} className="flex gap-4 items-start">
                            <span style={{ color: "var(--color-wine)", fontSize: "1.1rem", lineHeight: 1.5, flexShrink: 0 }}>✦</span>
                            <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.2rem", lineHeight: 1.8 }}>
                                {item}
                            </p>
                        </div>
                    ))}

                    <div className="pt-8 space-y-6">
                        <p className="section-label">In-Progress Certifications</p>
                        <div className="flex flex-col gap-4">
                            {inProgressCerts.map((item, i) => {
                                const isOpen = openInProgress === i;
                                return (
                                    <div 
                                        key={i} 
                                        className="overflow-hidden"
                                        style={{
                                            backgroundColor: "var(--color-cream-dark)", 
                                            borderRadius: "1rem",
                                            border: "1px solid rgba(217, 187, 186,0.3)",
                                            transition: "all 0.3s ease"
                                        }}
                                    >
                                        <button 
                                            onClick={() => setOpenInProgress(isOpen ? null : i)}
                                            aria-expanded={isOpen}
                                            className="w-full text-left flex justify-between items-center px-6 py-5 cursor-pointer"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span style={{ color: "var(--color-wine)", fontSize: "1.1rem", lineHeight: 1.5, flexShrink: 0 }}>✦</span>
                                                <span style={{ 
                                                    fontFamily: "var(--font-serif)", 
                                                    color: "var(--color-text-dark)", 
                                                    fontSize: "1.25rem",
                                                    fontWeight: 500,
                                                    lineHeight: 1.3
                                                }}>
                                                    {item.title}
                                                </span>
                                            </div>
                                            <motion.div
                                                animate={{ rotate: isOpen ? 180 : 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="flex-shrink-0 ml-4"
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
                                                            fontSize: "1.1rem", 
                                                            lineHeight: 1.8 
                                                        }}
                                                    >
                                                        {item.content}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Personal note — light touch */}
            <div className="max-w-4xl mx-auto px-6 pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        backgroundColor: "var(--color-cream-dark)", borderRadius: "1.5rem",
                        padding: "3rem", border: "1px solid rgba(217, 187, 186,0.2)",
                    }}
                >
                    <p className="section-label mb-4">Beyond the Office</p>
                    <p style={{ color: "var(--color-text-muted)", fontWeight: 300, fontSize: "1.2rem", lineHeight: 1.9 }}>
                        In my spare time, I enjoy spending time with my family, friends, and my furry angels (aka my dogs). When I am not in therapist-mode, you can catch me binge-watching something completely random — reality TV, true crime documentaries, or Disney shows circa 2010. My go-to forms of self-care are weightlifting and spending time perfecting my skills as a dissectologist (it's a fancy way of saying I love to do puzzles) 😊.
                    </p>
                </motion.div>
            </div>

            {/* Bottom CTA — Wine */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ backgroundColor: "var(--color-wine)" }}
                className="py-24 px-6 text-center"
            >
                <div className="flex justify-center mb-3 -mt-8">
                    <SpinningLogo size={180} variant="black" />
                </div>
                <h2 style={{
                    fontFamily: "var(--font-serif)", fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
                    color: "var(--color-cream)", maxWidth: "700px",
                    margin: "0 auto 1.5rem", lineHeight: 1.15
                }}>
                    Ready to Begin Your Journey?
                </h2>
                <p style={{ color: "rgba(252, 246, 242,0.65)", fontWeight: 300, maxWidth: "500px", margin: "0 auto 2.5rem", fontSize: "1.05rem", lineHeight: 1.9 }}>
                    Book a free 15-minute telephone call to see if we're the right fit for your healing journey.
                </p>
                <a href="https://iosinsights.janeapp.com/" target="_blank" rel="noreferrer" className="btn-light">
                    Connect with Me
                </a>
            </motion.div>
        </div>
    );
}
