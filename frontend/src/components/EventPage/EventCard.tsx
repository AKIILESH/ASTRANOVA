// EventCard.tsx
import { Event } from "./EventGrid";
import { Category } from "./EventPage";
import { Calendar, IndianRupee } from "lucide-react";
import { useNavigate } from "react-router-dom"; // Add this import

interface EventCardProps {
  event: Event;
  index: number;
  category: Category;
}

const styles = `
  @keyframes card-enter {
    0% { 
      transform: translateY(30px) scale(0.92); 
      opacity: 0; 
      filter: blur(8px);
    }
    100% { 
      transform: translateY(0) scale(1); 
      opacity: 1; 
      filter: blur(0);
    }
  }
`;

export const EventCard = ({ event, index, category }: EventCardProps) => {
  const navigate = useNavigate(); // Add this hook

  // Function to generate URL-friendly event ID
  const getEventId = (eventName: string) => {
    return eventName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleCardClick = () => {
    const eventId = getEventId(event.name);
    navigate(`/event/${eventId}`);
  };

  return (
    <>
      <style>{styles}</style>
      <div
        onClick={handleCardClick} // Add onClick handler
        style={{
          position: "relative",
          background: "var(--color-surface)",
          borderRadius: "8px",
          overflow: "hidden",
          cursor: "pointer",
          transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          animation: `card-enter 0.6s ease-out ${index * 0.08}s backwards`,
          boxShadow:
            "0 4px 20px rgba(var(--color-primary-rgb, 59, 130, 246), 0.06)",
          border: "1px solid var(--color-border)",
          height: "480px",
          display: "flex",
          flexDirection: "column",
        }}
        onMouseEnter={(e) => {
          const card = e.currentTarget;
          card.style.transform = "translateY(-8px) scale(1.02)";
          card.style.borderColor = "var(--color-primary)";
          card.style.boxShadow =
            "0 20px 50px rgba(var(--color-primary-rgb, 59, 130, 246), 0.3), inset 0 1px 0 rgba(255,255,255,0.1)";
        }}
        onMouseLeave={(e) => {
          const card = e.currentTarget;
          card.style.transform = "translateY(0) scale(1)";
          card.style.borderColor = "var(--color-border)";
          card.style.boxShadow =
            "0 4px 20px rgba(var(--color-primary-rgb, 59, 130, 246), 0.06)";
        }}
      >
        {/* Corner accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "clamp(50px, 15vw, 80px)",
            height: "clamp(50px, 15vw, 80px)",
            background:
              "linear-gradient(135deg, rgba(var(--color-primary-rgb, 59, 130, 246), 0.1) 0%, transparent 60%)",
            borderRadius: "0 0 0 80px",
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            flex: 1,
          }}
        >
          {/* Image Placeholder */}
          <div
            style={{
              width: "100%",
              height: "340px",
              background: event.imageUrl
                ? `url('${event.imageUrl}') center/cover no-repeat`
                : "linear-gradient(145deg, var(--color-background) 0%, var(--color-background-alt) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
            }}
          >
            {!event.imageUrl && (
              <>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, rgba(var(--color-primary-rgb, 59, 130, 246), 0.08) 0%, transparent 50%)",
                  }}
                />
                <span
                  style={{
                    fontSize: "clamp(0.65rem, 1.5vw, 0.75rem)",
                    color: "var(--color-text-muted)",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  Event Image
                </span>
              </>
            )}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7))",
              }}
            />
          </div>
          {/* Content area */}
          <div
            style={{
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              flex: 1,
              justifyContent: "space-between",
            }}
          >
            {/* Title and Price in same line */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              {/* Title */}
              <h3
                style={{
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "var(--color-text)",
                  margin: 0,
                  textAlign: "left",
                  lineHeight: 1.4,
                  flex: 1,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {event.name}
              </h3>

              {/* Registration Price */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "6px 12px",
                  backgroundColor:
                    event.price === ""
                      ? "rgba(var(--color-primary-rgb, 220, 38, 38), 0.1)"
                      : "rgba(var(--color-primary-rgb, 220, 38, 38), 0.1)",
                  borderRadius: "6px",
                  border:
                    event.price === ""
                      ? "1px solid rgba(var(--color-primary-rgb, 220, 38, 38), 0.3)"
                      : "1px solid rgba(var(--color-primary-rgb, 220, 38, 38), 0.3)",
                  color:
                    event.price === ""
                      ? "var(--color-primary)"
                      : "var(--color-primary)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  marginTop: "2px",
                }}
              >
                {event.price === "" ? (
                  <span>FREE</span>
                ) : (
                  <>
                    <IndianRupee size={14} />
                    <span>{event.price}</span>
                  </>
                )}
              </div>
            </div>

            {/* Date at bottom */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                color: "var(--color-text-muted)",
                fontSize: "0.85rem",
                marginTop: "auto",
                paddingTop: "4px",
              }}
            >
              <Calendar size={16} />
              <span>{event.date || "April 15, 2024"}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
