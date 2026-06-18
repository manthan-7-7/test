interface MessageBubbleProps {
  role: "user" | "bot";
  content: string;
}

export default function MessageBubble({
  role,
  content,
}: MessageBubbleProps) {
  return (
    <div className={`msg ${role}`}>
      <div className={`avatar ${role}`}>
        {role === "bot" ? "VB" : "P"}
      </div>

      <div
        className="bubble"
        dangerouslySetInnerHTML={{
          __html: content,
        }}
      />
    </div>
  );
}