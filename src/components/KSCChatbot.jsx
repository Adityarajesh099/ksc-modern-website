import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bot,
  MessageCircle,
  Send,
  X,
  Minus,
  Sparkles,
  LoaderCircle,
} from "lucide-react";
import "./KSCChatbot.css";

const INITIAL_MESSAGES = [
  {
    role: "assistant",
    content:
      "Hello! I'm KSC AI, your virtual company assistant. How can I help you today?",
  },
];

const SUGGESTED_QUESTIONS = [
  "What does KSC do?",
  "What services do you offer?",
  "What projects has KSC completed?",
  "Where is your office?",
  "What is your HSE policy?",
  "How can I contact KSC?",
];

// Generate short, simple contextual follow-up questions.
const getFollowUpQuestions = (question) => {
  const q = question.toLowerCase();

  if (/fit[\s-]?out|interior fit[\s-]?out|architectural/.test(q)) {
    return [
      "What is Fitout Works?",
      "How is it different from interior design?",
      "Which projects include fitout work?",
    ];
  }

  if (/civil construction|civil works/.test(q)) {
    return [
      "What civil work does KSC do?",
      "Does KSC handle turnkey civil work?",
      "Which civil projects has KSC completed?",
    ];
  }

  if (/turnkey/.test(q)) {
    return [
      "What does turnkey mean at KSC?",
      "Which services can be part of a turnkey project?",
      "Which turnkey projects has KSC completed?",
    ];
  }

  if (/project|portfolio|completed work|client/.test(q)) {
    return [
      "Which industries has KSC served?",
      "What types of projects has KSC completed?",
      "Does KSC handle turnkey projects?",
    ];
  }

  if (/mechanical|boiler|piping|steam|process utility/.test(q)) {
    return [
      "What mechanical work does KSC do?",
      "Does KSC do industrial piping?",
      "Does KSC install machinery?",
    ];
  }

  if (
    /electrical|switchgear|transformer|substation|power distribution/.test(q)
  ) {
    return [
      "What electrical work does KSC do?",
      "Does KSC handle MV and LV systems?",
      "Does KSC install transformers?",
    ];
  }

  if (/hse|safety|health|environment/.test(q)) {
    return [
      "What safety practices does KSC follow?",
      "How does KSC manage site safety?",
      "What quality practices does KSC follow?",
    ];
  }

  if (/cleanroom|pharmaceutical|pharma/.test(q)) {
    return [
      "Does KSC build cleanrooms?",
      "What work is involved in these facilities?",
      "Which pharmaceutical projects has KSC completed?",
    ];
  }

  if (/hvac|fire detection|fire fighting|firefighting/.test(q)) {
    return [
      "What HVAC work does KSC do?",
      "Does KSC provide fire protection?",
      "What other services does KSC offer?",
    ];
  }

  if (/equipment|machine installation|machinery/.test(q)) {
    return [
      "Does KSC install heavy equipment?",
      "Does KSC connect electrical and control systems?",
      "Does KSC test installed equipment?",
    ];
  }

  if (/service|services/.test(q)) {
    return [
      "What mechanical work does KSC do?",
      "What electrical work does KSC do?",
      "Does KSC offer HVAC and fire services?",
    ];
  }

  if (/industry|industries|sector/.test(q)) {
    return [
      "Which industries does KSC serve?",
      "Does KSC work on pharmaceutical facilities?",
      "What industrial projects has KSC completed?",
    ];
  }

  if (/about|company|who is|profile|experience/.test(q)) {
    return [
      "What services does KSC offer?",
      "Which industries does KSC serve?",
      "What projects has KSC completed?",
    ];
  }

  return [
    "What services does KSC offer?",
    "Which industries does KSC serve?",
    "What projects has KSC completed?",
  ];
};

const API_BASE = (import.meta.env.VITE_KSC_AI_API_URL || "").replace(
  /\/$/,
  ""
);

const CHAT_ENDPOINT = `${API_BASE}/api/v1/chat`;

function TypewriterMarkdown({ content, onComplete }) {
  const [visibleText, setVisibleText] = useState("");
  const indexRef = useRef(0);
  const onCompleteRef = useRef(onComplete);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    setVisibleText("");
    indexRef.current = 0;

    const typingInterval = window.setInterval(() => {
      indexRef.current += 1;

      setVisibleText(content.slice(0, indexRef.current));

      if (indexRef.current >= content.length) {
        window.clearInterval(typingInterval);
        onCompleteRef.current?.();
      }
    }, 12);

    return () => window.clearInterval(typingInterval);
  }, [content]);

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {visibleText}
    </ReactMarkdown>
  );
}



function ProjectImage({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!project.image || imageFailed) {
    return (
      <div className="ksc-project-image-placeholder">
        Project image unavailable
      </div>
    );
  }

  return (
    <img
      className="ksc-project-card-image"
      src={project.image}
      alt={project.image_alt || project.title}
      loading="lazy"
      decoding="async"
      onError={() => setImageFailed(true)}
    />
  );
}



export default function KSCChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [typedMessages, setTypedMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

// Scroll to the latest message when conversation changes.
useEffect(() => {
  if (!isOpen) return;

  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "end",
  });
}, [messages, isSending]);


// Always show the chatbot landing page from the top when opened.
useEffect(() => {
  if (!isOpen) return;

  const timer = window.setTimeout(() => {
    const chatMessages = document.querySelector(
      ".ksc-chat-messages"
    );

    if (chatMessages) {
      chatMessages.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  }, 50);

  return () => window.clearTimeout(timer);
}, [isOpen]);


  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(
        () => inputRef.current?.focus(),
        150
      );

      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  // Lock website scrolling while chatbot is open.
  useEffect(() => {
    if (!isOpen) return;

    const html = document.documentElement;
    const body = document.body;

    const scrollX = window.scrollX;
    const scrollY = window.scrollY;

    // Save existing inline styles.
    const previousStyles = {
      htmlOverflow: html.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyOverflow: body.style.overflow,
      bodyPaddingRight: body.style.paddingRight,
    };

    // Prevent layout shifting when the scrollbar disappears.
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    html.style.overflow = "hidden";

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      // Restore original website styles.
      html.style.overflow = previousStyles.htmlOverflow;

      body.style.position = previousStyles.bodyPosition;
      body.style.top = previousStyles.bodyTop;
      body.style.left = previousStyles.bodyLeft;
      body.style.right = previousStyles.bodyRight;
      body.style.width = previousStyles.bodyWidth;
      body.style.overflow = previousStyles.bodyOverflow;
      body.style.paddingRight = previousStyles.bodyPaddingRight;

      // Return to the exact previous page position.
      window.scrollTo(scrollX, scrollY);
    };
  }, [isOpen]);

  const sendMessage = async (text) => {
    const content = text.trim();

    if (!content || isSending) return;

    const userMessage = {
      role: "user",
      content,
    };

    const conversationHistory = [...messages, userMessage].map(
      ({ role, content }) => ({ role, content })
    );

    setMessages((previous) => [...previous, userMessage]);
    setDraft("");
    setIsSending(true);

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: content,
          history: conversationHistory,
        }),
      });

      if (!response.ok) {
        throw new Error(`Chat API returned ${response.status}`);
      }

      const data = await response.json();
      const reply = data.reply || data.answer || data.response;

      if (typeof reply !== "string" || !reply.trim()) {
        throw new Error("The AI service returned an invalid response.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: reply,

          // Store project cards returned by FastAPI.
          projects: Array.isArray(data.projects)
            ? data.projects
            : [],
        },
      ]);
    } catch (error) {
      console.error("KSC AI request failed:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "I'm unable to reach the KSC AI service at the moment. Our private AI connection is being configured. Please try again shortly.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(draft);
  };

  const closeChat = () => {
    setIsOpen(false);
    setMessages(INITIAL_MESSAGES);
    setTypedMessages([]);
    setDraft("");
  };

  return (
    <>
      {isOpen && (
        <section
          className="ksc-chat-panel"
          role="dialog"
          aria-label="KSC AI assistant"
        >
          <header className="ksc-chat-header">
            <div className="ksc-chat-brand">
              <div className="ksc-chat-brand-icon">
                <Bot size={25} />

                <span className="ksc-chat-brand-sparkle">
                  <Sparkles size={11} />
                </span>
              </div>

              <div>
                <h3>KSC AI</h3>

                <span className="ksc-chat-status">
                  <i />
                  Company Assistant
                </span>
              </div>
            </div>

            <div className="ksc-chat-header-actions">
              <button
                type="button"
                aria-label="Minimize chat"
                title="Minimize"
                onClick={() => setIsOpen(false)}
              >
                <Minus size={19} />
              </button>

              <button
                type="button"
                aria-label="Close chat"
                title="Close"
                onClick={closeChat}
              >
                <X size={19} />
              </button>
            </div>
          </header>

          <div className="ksc-chat-welcome">
            <span className="ksc-chat-welcome-label">
              KHAMIS AL SHARJAH CONTRACTING CO.
            </span>

            <h4>Engineering what's next.</h4>

            <p>
              Ask me about our company, services, projects or engineering
              capabilities.
            </p>
          </div>

          <div
            className="ksc-chat-messages"
            data-lenis-prevent
            onWheel={(event) => event.stopPropagation()}
          >
            {messages.map((message, index) => {
              const previousUserMessage = [...messages.slice(0, index)]
                .reverse()
                .find((item) => item.role === "user");

              const followUpQuestions =
                message.role === "assistant" && previousUserMessage
                  ? getFollowUpQuestions(previousUserMessage.content)
                  : [];

              return (
                <React.Fragment key={`${index}-${message.role}`}>

                  {/* ASSISTANT / USER MESSAGE ROW */}
                  <div
                    className={`ksc-chat-message ksc-chat-${message.role}`}
                  >
                    {message.role === "assistant" && (
                      <div className="ksc-message-avatar">
                        <Bot size={17} />
                      </div>
                    )}

                    <div className="ksc-message-bubble">
                      {message.role === "assistant" ? (
                        <TypewriterMarkdown
                          content={message.content}
                          onComplete={() => {
                            setTypedMessages((previous) =>
                              previous.includes(index)
                                ? previous
                                : [...previous, index]
                            );
                          }}
                        />
                      ) : (
                        message.content
                      )}
                    </div>
                  </div>


                  {/* =====================================
                          COMPLETED PROJECT CARDS — TEXT ONLY
                      ===================================== */}

                      {message.role === "assistant" &&
                        Array.isArray(message.projects) &&
                        message.projects.length > 0 && (

                          <div className="ksc-chat-projects">

                            {message.projects.map((project) => (

                              <article
                                className="ksc-project-card"
                                key={project.title}
                              >

                                <div className="ksc-project-card-content">

                                  <span className="ksc-project-status">
                                    {project.status || "Completed"}
                                  </span>

                                  <h4>{project.title}</h4>

                                  {project.description && (
                                    <p className="ksc-project-description">
                                      {project.description}
                                    </p>
                                  )}

                                  <div className="ksc-project-meta">

                                    <div>
                                      <span>CLIENT</span>
                                      <strong>{project.client}</strong>
                                    </div>

                                    <div>
                                      <span>LOCATION</span>
                                      <strong>{project.location}</strong>
                                    </div>

                                  </div>

                                </div>

                              </article>

                            ))}

                          </div>
                      )}


                  {/* CONTEXTUAL FOLLOW-UP QUESTIONS */}
                  {followUpQuestions.length === 3 &&
                    typedMessages.includes(index) && (

                      <div className="ksc-chat-followups">

                        <span>YOU MIGHT ALSO ASK</span>

                        {followUpQuestions.map((question) => (

                          <button
                            key={question}
                            type="button"
                            onClick={() => sendMessage(question)}
                          >
                            {question}
                            <span aria-hidden="true">↗</span>
                          </button>

                        ))}

                      </div>
                    )}

                </React.Fragment>
              );
            })}

            {/* INITIAL SUGGESTED QUESTIONS */}
            {messages.length === 1 && !isSending && (
              <div className="ksc-chat-suggestions">
                <span>QUICK QUESTIONS</span>

                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                  >
                    {question}
                    <span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            )}

            {/* LOADING INDICATOR */}
            {isSending && (
              <div className="ksc-chat-message ksc-chat-assistant">
                <div className="ksc-message-avatar">
                  <Bot size={17} />
                </div>

                <div className="ksc-message-bubble ksc-chat-loading">
                  <LoaderCircle
                    size={17}
                    className="ksc-chat-spinner"
                  />
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* CHAT INPUT */}
          <form
            className="ksc-chat-input-area"
            onSubmit={handleSubmit}
          >
            <div className="ksc-chat-input-wrap">
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask KSC AI anything..."
                aria-label="Type your message"
                disabled={isSending}
                maxLength={2000}
              />

              <button
                type="submit"
                aria-label="Send message"
                disabled={!draft.trim() || isSending}
              >
                <Send size={18} />
              </button>
            </div>

            <span className="ksc-chat-disclaimer">
              KSC AI Assistant · Powered by KSC's own AI platform
            </span>
          </form>
        </section>
      )}

      {/* CHAT LAUNCHER */}
      <button
        type="button"
        className={`ksc-chat-launcher ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={
          isOpen ? "Close KSC AI assistant" : "Open KSC AI assistant"
        }
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={27} />}

        {!isOpen && <span className="ksc-chat-launcher-dot" />}
      </button>
    </>
  );
}