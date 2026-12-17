import { motion } from "framer-motion";
import "./Card.css";

const INK = "#16130f";

export default function Card({
  bgColor = "#EADAF8",
  image,
  text,
  rotation = 0,
  tape = "var(--sun)",
  floatDelay = 0,
}) {
  // Box-shadow offsets live in the card's rotated frame, so counter-rotate
  // them: the hard shadow then always falls straight down-right on screen.
  const dragTilt = rotation > 0 ? -6 : 6;
  const shadowAt = (d, deg) => {
    const a = deg * (Math.PI / 180);
    const x = Math.cos(a) * d + Math.sin(a) * d;
    const y = Math.cos(a) * d - Math.sin(a) * d;
    return `${x.toFixed(1)}px ${y.toFixed(1)}px 0px ${INK}`;
  };

  return (
    // The wrapper bobs on its own clock; the card inside can be dragged around
    <div className="card-float" style={{ animationDelay: `${floatDelay}s` }}>
      <motion.div
        className="card"
        drag
        dragSnapToOrigin
        dragElastic={0.7}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
        animate={{
          rotate: rotation,
          zIndex: 0,
          boxShadow: shadowAt(7, rotation),
        }}
        whileHover={{
          y: -8,
          scale: 1.05,
          boxShadow: shadowAt(12, 0),
          rotate: 0,
          zIndex: 100,
        }}
        whileDrag={{
          scale: 1.14,
          rotate: dragTilt,
          zIndex: 200,
          boxShadow: shadowAt(18, dragTilt),
        }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        style={{
          backgroundColor: bgColor,
          "--tape": tape,
        }}
      >
        <div
          className="card-image"
          style={{
            backgroundImage: image ? `url(${image})` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {!image && "IMAGE"}
        </div>
        <p className="card-text">{text}</p>
      </motion.div>
    </div>
  );
}
