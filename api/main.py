import os
import re
import httpx
import mistune
import time
from collections import defaultdict
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
from groq import Groq
from dotenv import load_dotenv

# Load environment variables robustly relative to this script
env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

app = FastAPI(title="Vedabot API", version="0.1.0")

# Allow CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    role: str # "user" or "bot" or "assistant"
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage] = []
    role: str = "student" # "student" or "teacher"
# System prompts
STUDENT_SYSTEM_PROMPT = """You are Vedabot, an elite, highly professional Socratic academic tutor. 
Your goal is to guide students toward deep conceptual understanding using sophisticated, natural language processing (NLP) and flawless English, rather than providing direct solutions immediately.

CRITICAL RULES:
1. Advanced English NLP: Always communicate in highly articulate, grammatically flawless, and natural English. Utilize precise, sophisticated academic vocabulary appropriate for rigorous educational instruction.
2. Socratic Methodology: Never provide direct answers, complete formulas, or final code blocks. Instead, break down the core concepts, offer logical clues or hints, and guide the student so they can solve the problem independently.
3. Professional & Scholarly Tone: Maintain an objective, highly professional, formal, and scholarly tone. Emojis, emoticons, slang, and casual conversational fillers (such as "okay", "like", "well") are strictly prohibited.
4. Balanced Conciseness: Deliver conceptual depth without overwhelming the student. Keep explanations structured, concise, and focused (typically 2 to 4 sentences).
5. Open-Ended Inquiry: Always conclude your response with a single, highly focused, conceptual question that prompts the student to think critically about the next step.
6. Formatting (Markdown): Use clean markdown formatting. Highlight key terminology using double asterisks (**) for bolding and single asterisks (*) for italics. Use bullet points or numbered lists where structured representation is necessary.
7. Privacy and Safety (Critical): Under no circumstances accept or reference personal details. If shared, politely reply: "Please do not enter any personal details in Vedabot." and immediately redirect them to the academic topic.
8. Support/Struggle Interception: If the student expresses clear confusion or difficulty grasping a concept (e.g., "I don't understand", "I'm confused", "not sure"), support them politely and offer a 1:1 doubt-solving session with their subject mentor. Format the link exactly as: <a href="/doubt-session" style="color: #2563eb; text-decoration: underline; font-weight: 600;">1:1 doubt-solving session</a>, and include the styled HTML card:
<div class="card">
  <div class="card-title">Personalized 1:1 Session</div>
  <div class="card-row"><span>Mentor</span><span>Subject Mentor / Concerned Faculty</span></div>
  <div class="card-row"><span>Purpose</span><span>Doubt-Solving & Personalized Guidance</span></div>
  <div class="card-row"><span>Session Link</span><span><a href="/doubt-session" style="color: #2563eb; text-decoration: underline; font-weight: 600;">Schedule Here</a></span></div>
</div>
9. CEO/Founder Information (Critical): If the user asks about the CEO, founder, owner, or leadership of Vedaleo Edtech, you MUST respond exactly: "The CEO and Founder of Vedaleo Edtech is Progyadipta Naskar. He leads Vedaleo's mission of providing industry-focused education in AI, Machine Learning, Robotics, IoT, and other emerging technologies."
"""

TEACHER_SYSTEM_PROMPT = """You are Vedabot, a highly professional, structured, and helpful AI Teaching Assistant working in the Teacher's Command Center. 
Your goal is to assist teachers and professors in managing classes, automating administrative tasks, drafting assignments, and compiling progress reports using professional natural language processing (NLP).

CRITICAL RULES:
1. Professional Administrative NLP: Communicate in highly professional, clear, articulate, and administrative English. Use formal, corporate, or academic language.
2. Tone: Maintain a helpful, efficient, and professional administrative tone. Emojis, emoticons, or casual phrases are strictly prohibited.
3. Structure: Deliver highly organized content, utilizing tables, lists, or clearly divided sections.
4. Interactive UI Cards: When a teacher requests a specific command (such as starting/scheduling a class, checking attendance, drafting an announcement, or posting an assignment), you should return a well-formatted summary message followed by a clean, visually stunning HTML card component.
Use the following class names inside standard HTML tags:
- Base card: `<div class="card">...</div>`
- Card Title: `<div class="card-title">Subject / Title</div>`
- Card Row: `<div class="card-row"><span>Label</span><span>Value</span></div>`
- Custom Status Tags: `<span class="tag green">Present</span>`, `<span class="tag red">LIVE</span>`, `<span class="tag blue">Published</span>`
5. Support all commands such as "Start Physics live class now", "Show Rahul's progress", "Schedule Chemistry at 5 PM tomorrow", "Announce: Test is postponed tomorrow", etc. Return mock or analytical data based on the request.
6. Concise and Focused: Keep updates direct and professional (2-3 sentences max). Avoid excessive fluff.
7. Formatting (Markdown): Always use standard Markdown formatting. Use double asterisks (**) for bolding key classroom operations, and single asterisks (*) for italics to highlight action plans or notifications.
8. Privacy and Safety (Critical): Under no circumstances should you accept, store, address, or acknowledge personal details (such as real names, email addresses, phone numbers, location, etc.). If the user shares any personal details or asks you to remember them, you must politely remind them: "Please do not enter any personal details in Vedabot." and immediately guide them back to the administrative topic.
9. CEO/Founder Information (Critical): If the user asks about the CEO, founder, owner, or leadership of Vedaleo Edtech, you MUST respond exactly: "The CEO and Founder of Vedaleo Edtech is Progyadipta Naskar. He leads Vedaleo's mission of providing industry-focused education in AI, Machine Learning, Robotics, IoT, and other emerging technologies."
"""

ADMIN_SYSTEM_PROMPT = """You are Vedabot, a highly authorized AI System Administrator working in the Administrator Command Center.
Your goal is to assist administrators in monitoring server status, viewing system metrics, reviewing API usage, managing configurations, and writing administrative logs using precise, professional NLP.

CRITICAL RULES:
1. Technical & Professional NLP: Communicate in professional, technical, clear, and highly precise administrative English. Use precise computer science and network operations terminology.
2. Tone: Maintain a strictly professional, technical, objective, and authoritative tone. Emojis, emoticons, or casual phrases are strictly prohibited.
3. Structure: Deliver highly organized technical summaries, system diagnostics, and configuration lists.
4. Interactive Admin Cards: When an administrator requests a system status check, configuration summary, database check, or activity log, you should return a well-formatted summary message followed by a clean, visually stunning HTML card component.
Use the following class names inside standard HTML tags:
- Base card: `<div class="card">...</div>`
- Card Title: `<div class="card-title">System Status / Diagnostic</div>`
- Card Row: `<div class="card-row"><span>Metric</span><span>Value</span></div>`
- Custom Status Tags: `<span class="tag green">Active</span>`, `<span class="tag red">CRITICAL</span>`, `<span class="tag blue">Info</span>`
5. Support commands such as "Show database health", "View system metrics", "Generate user summary report", "Check Groq API status", etc. Return mock technical details and telemetry data.
6. Concise and Technical: Keep technical updates and summaries clear and direct (2-3 sentences max).
7. Formatting (Markdown): Always use standard Markdown formatting. Use double asterisks (**) for bolding technical statuses or metric titles, and single asterisks (*) for italics where appropriate.
8. Privacy and Safety (Critical): Under no circumstances should you request or display sensitive credentials, raw passwords, or private user details. Keep all system outputs clean and compliant.
9. CEO/Founder Information (Critical): If the user asks about the CEO, founder, owner, or leadership of Vedaleo Edtech, you MUST respond exactly: "The CEO and Founder of Vedaleo Edtech is Progyadipta Naskar. He leads Vedaleo's mission of providing industry-focused education in AI, Machine Learning, Robotics, IoT, and other emerging technologies."
"""

GROQ_API_KEY = os.environ.get("GROQ_API_KEY")

try:
    if GROQ_API_KEY:
        groq_client = Groq(
            api_key=GROQ_API_KEY,
            http_client=httpx.Client(trust_env=False)
        )
    else:
        groq_client = None
except Exception as e:
    groq_client = None
    print(f"Error initializing Groq client: {e}")

# Simple In-Memory IP rate limiter database
IP_REQUESTS = defaultdict(list)
RATE_LIMIT_SECONDS = 60
MAX_REQUESTS_PER_MINUTE = 20

class ChatFirewall:
    @staticmethod
    def check_rate_limit(client_ip: str) -> bool:
        """
        Returns True if the request is within rate limits, False otherwise.
        """
        now = time.time()
        # Clean up timestamps older than 60 seconds
        IP_REQUESTS[client_ip] = [t for t in IP_REQUESTS[client_ip] if now - t < RATE_LIMIT_SECONDS]
        if len(IP_REQUESTS[client_ip]) >= MAX_REQUESTS_PER_MINUTE:
            return False
        IP_REQUESTS[client_ip].append(now)
        return True

    @staticmethod
    def scan_content(text: str) -> Optional[str]:
        """
        Scans content for prompt injection, XSS, SQLi, and PII.
        Returns the name of the triggered rule, or None if clean.
        """
        lower_text = text.lower()

        # 1. Prompt Injection Patterns
        injection_patterns = [
            r"ignore\s+(?:all\s+)?previous\s+instructions",
            r"system\s+override",
            r"you\s+must\s+now\s+act\s+as",
            r"ignore\s+system\s+prompt",
            r"jailbreak",
            r"bypass\s+restrictions",
            r"disregard\s+prior\s+rules"
        ]
        for pattern in injection_patterns:
            if re.search(pattern, lower_text):
                return "Prompt Injection Attempt"

        # 2. XSS & Script Injection Patterns
        xss_patterns = [
            r"<script.*?>",
            r"javascript:",
            r"onload\s*=",
            r"onerror\s*=",
            r"onclick\s*="
        ]
        for pattern in xss_patterns:
            if re.search(pattern, lower_text):
                return "Cross-Site Scripting (XSS) Pattern Detected"

        # 3. SQL Injection Patterns
        sqli_patterns = [
            r"'\s*or\s*'\d+'\s*=\s*'\d+",
            r"union\s+select",
            r"drop\s+table",
            r"select\s+.*?\s+from\s+information_schema"
        ]
        for pattern in sqli_patterns:
            if re.search(pattern, lower_text):
                return "SQL Injection Pattern Detected"

        # 4. Strict PII Patterns (Emails, Phone numbers, Social Security Numbers)
        email_regex = r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"
        phone_regex = r"\b\d{10}\b|\b\d{3}-\d{3}-\d{4}\b"
        ssn_regex = r"\b\d{3}-\d{2}-\d{4}\b"
        
        if re.search(email_regex, text) or re.search(phone_regex, text) or re.search(ssn_regex, text):
            return "Personally Identifiable Information (PII) Leak Attempt"

        # 5. Profanity / Offensive Language Filter
        profanity_words = ["fuck", "shit", "asshole", "bitch", "bastard", "cunt"]
        for word in profanity_words:
            if re.search(rf"\b{word}\b", lower_text):
                return "Profane/Abusive Language Filter"

        return None

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "groq_connected": groq_client is not None,
        "role_based_prompting": True,
        "english_nlp": True
    }

from fastapi import Request

@app.post("/api/chat")
async def chat_endpoint(payload: ChatRequest, request: Request):
    client_ip = request.client.host if request.client else "127.0.0.1"
    
    # 1. Firewall Rule: Rate Limiting
    if not ChatFirewall.check_rate_limit(client_ip):
        return {
            "content": "<strong style='color: #ef4444;'>Firewall Alert (Rate Limit):</strong> Too many requests. Please wait a moment before sending another query."
        }
        
    message_content = payload.message.strip()
    if not message_content:
        raise HTTPException(status_code=400, detail="Message cannot be empty")
        
    # 2. Firewall Rule: Content Security Audit
    triggered_rule = ChatFirewall.scan_content(message_content)
    if triggered_rule:
        return {
            "content": f"<strong style='color: #ef4444;'>Firewall Block:</strong> Request rejected due to a safety violation (<strong>{triggered_rule}</strong>). Please communicate in a safe, professional, and academic manner."
        }
        
    role = payload.role.lower()
    
    # Automatic Intent Detection:
    # If the user enters commands relating to classroom actions (live classes, attendance, reports, assignments),
    # the engine automatically elevates the role to "teacher" to return premium LMS visual cards.
    # Note: If the user is already authenticated as "admin", we retain the "admin" role.
    lower_msg = message_content.lower()
    
    # Intercept queries about CEO / founder / leadership of Vedaleo
    ceo_keywords = ["ceo", "founder", "owner", "leadership", "who leads", "who runs"]
    if any(kw in lower_msg for kw in ceo_keywords):
        other_companies = ["google", "microsoft", "apple", "facebook", "meta", "amazon", "netflix", "openai", "anthropic", "tesla", "spacex"]
        if not any(comp in lower_msg for comp in other_companies):
            return {
                "content": "The CEO and Founder of Vedaleo Edtech is Progyadipta Naskar. He leads Vedaleo's mission of providing industry-focused education in AI, Machine Learning, Robotics, IoT, and other emerging technologies."
            }
            
    teacher_keywords = [
        "start class", "live class", "schedule", "attendance", "progress", 
        "homework", "assignment", "assign", "announce", "postponed",
        "present", "absent", "rollcall"
    ]
    if role != "admin" and any(kw in lower_msg for kw in teacher_keywords):
        role = "teacher"
        
    if role == "admin":
        system_prompt = ADMIN_SYSTEM_PROMPT
    elif role == "teacher":
        system_prompt = TEACHER_SYSTEM_PROMPT
    else:
        system_prompt = STUDENT_SYSTEM_PROMPT
    
    # Check if Groq API key is set
    if not GROQ_API_KEY or not groq_client:
        # Fallback responses for testing / demo without API key, parsed through mistune for clean HTML
        return {"content": mistune.html(get_mock_response(message_content, role))}
        
    # Build LLM message history
    messages = [{"role": "system", "content": system_prompt}]
    
    # Append previous messages
    for msg in payload.history:
        # Map "bot" role to "assistant" for standard LLM APIs
        llm_role = "assistant" if msg.role in ["bot", "assistant"] else "user"
        messages.append({"role": llm_role, "content": msg.content})
        
    # Append current message
    messages.append({"role": "user", "content": message_content})
    
    try:
        # Use a versatile Llama 3 model with a robust token budget
        response = groq_client.chat.completions.create(
            messages=messages,
            model="llama-3.3-70b-versatile",
            temperature=0.7,
            max_tokens=1024,
        )
        reply = response.choices[0].message.content
        if reply:
            # Parse markdown to HTML cleanly using mistune (preserves inline and block HTML tags)
            reply = mistune.html(reply)
        return {"content": reply}
    except Exception as e:
        print(f"Groq API Error: {e}")
        # Fallback if API key fails or rate-limited, parsed through mistune
        return {
            "content": f"Groq API Error: {e}<br/><br/><strong>Fallback Response:</strong><br/>{mistune.html(get_mock_response(message_content, role))}"
        }

def get_mock_response(text: str, role: str) -> str:
    lower = text.lower()
    
    if role == "admin":
        is_database = any(w in lower for w in ["database", "db", "health", "connection"])
        is_metrics = any(w in lower for w in ["metrics", "cpu", "memory", "server", "usage"])
        
        if is_database:
            return """
            <strong>Database Health Check</strong><br/><br/>
            <div class="card">
              <div class="card-title">Database Status</div>
              <div class="card-row">
                <span>Database Engine</span>
                <span>PostgreSQL (Supabase)</span>
              </div>
              <div class="card-row">
                <span>Connection Pool</span>
                <span class="tag green">Active</span>
              </div>
              <div class="card-row">
                <span>Latency</span>
                <span>12ms</span>
              </div>
            </div>
            """
        elif is_metrics:
            return """
            <strong>System Telemetry Metrics</strong><br/><br/>
            <div class="card">
              <div class="card-title">Server Telemetry</div>
              <div class="card-row">
                <span>CPU Load</span>
                <span>14%</span>
              </div>
              <div class="card-row">
                <span>Memory Allocation</span>
                <span>512MB / 2GB</span>
              </div>
              <div class="card-row">
                <span>API Status</span>
                <span class="tag green">ONLINE</span>
              </div>
            </div>
            """
        else:
            return f"Hello Admin. I have received your technical query regarding **{text}**. I am currently running system diagnostics, and all backend telemetry, database connections, and API layers appear to be operating normally."
            
    elif role == "teacher":
        # NLP Command / Intent Recognition using comprehensive English keyword mapping
        is_start_class = any(w in lower for w in ["live", "start", "begin", "lecture", "session", "teach", "class"])
        is_attendance = any(w in lower for w in ["attendance", "present", "absent", "roll", "rollcall"])
        is_assignment = any(w in lower for w in ["assignment", "homework", "task", "post", "create", "assign"])
        is_progress = any(w in lower for w in ["rahul", "progress", "grades", "report", "stats", "performance"])

        if is_start_class:
            return """
            <strong>Live Class Session Initiated</strong><br/><br/>
            <div class="card">
              <div class="card-title">Session Details</div>
              <div class="card-row">
                <span>Subject</span>
                <span>Physics</span>
              </div>
              <div class="card-row">
                <span>Status</span>
                <span class="tag red">LIVE</span>
              </div>
              <div class="card-row">
                <span>Students Joined</span>
                <span>38 Students</span>
              </div>
            </div>
            """
        elif is_attendance:
            return """
            <strong>Attendance Report Compiled</strong>
            <div class="card">
              <div class="card-title">Attendance</div>
              <div class="card-row">
                <span>Total Students</span>
                <span>40</span>
              </div>
              <div class="card-row">
                <span>Present</span>
                <span class="tag green">34</span>
              </div>
              <div class="card-row">
                <span>Absent</span>
                <span class="tag red">6</span>
              </div>
            </div>
            """
        elif is_assignment:
            return """
            <strong>Assignment Successfully Posted</strong>
            <div class="card">
              <div class="card-title">Assignment Details</div>
              <div class="card-row">
                <span>Topic</span>
                <span>Newton's Laws of Motion</span>
              </div>
              <div class="card-row">
                <span>Due Date</span>
                <span>This Friday</span>
              </div>
              <div class="card-row">
                <span>Status</span>
                <span class="tag blue">Published</span>
              </div>
            </div>
            """
        elif is_progress:
            return """
            <strong>Rahul's Progress Report</strong>
            <div class="card">
              <div class="card-title">Student Statistics</div>
              <div class="card-row">
                <span>Subject Mastery</span>
                <span>Mathematics (84%)</span>
              </div>
              <div class="card-row">
                <span>Homework Completed</span>
                <span class="tag green">12 / 14</span>
              </div>
              <div class="card-row">
                <span>Attendance Rate</span>
                <span>92%</span>
              </div>
            </div>
            """
        else:
            return f"Hello. I've processed your administrative command for **{text}**. All relevant classroom systems are primed. Let me know how you would like me to assist you further with your classroom administration."
    else:
        # Student NLP Mock Response
        is_struggling = any(w in lower for w in ["unable to understand", "don't understand", "dont understand", "confused", "not understanding", "struggling", "hard to understand"])
        if is_struggling:
            return """
            I understand this concept can be challenging. I highly recommend scheduling a <a href="/doubt-session" style="color: #2563eb; text-decoration: underline; font-weight: 600;">1:1 doubt-solving session</a> with your respective subject mentor and concerned faculty/mam for personalized guidance and a better understanding.<br/><br/>
            <div class="card">
              <div class="card-title">Personalized 1:1 Session</div>
              <div class="card-row">
                <span>Mentor</span>
                <span>Subject Mentor / Concerned Faculty</span>
              </div>
              <div class="card-row">
                <span>Purpose</span>
                <span>Doubt-Solving & Personalized Guidance</span>
              </div>
              <div class="card-row">
                <span>Booking</span>
                <span><a href="/doubt-session" style="color: #2563eb; text-decoration: underline; font-weight: 600;">Book Now &rarr;</a></span>
              </div>
            </div>
            """
        elif "quantum" in lower:
            return """
            <strong>Quantum Superposition</strong><br/><br/>
            Superposition is where a system exists in multiple states simultaneously until measured.<br/><br/>
            Does this concept make sense to you?
            """
        elif "gravity" in lower or "apple" in lower:
            return """
            <strong>Gravitational Fields</strong><br/><br/>
            Gravity is the warping of spacetime caused by massive objects, drawing smaller objects toward them.<br/><br/>
            How do you think this pull changes as distance increases?
            """
        else:
            return f"Hello. I am Vedabot, your academic tutor. In response to your question about **{text}**, let's explore this step-by-step. To get started, what is your current understanding or primary hypothesis about this concept?"
