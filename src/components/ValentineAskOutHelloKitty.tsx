import { motion } from "framer-motion";
import { useState } from "react";
import kitty from "../assets/hk_2.webp";
import mekong from "../assets/mekong.avif";

export default function ValentineAskOutHelloKitty() {
  const [opened, setOpened] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);

  const moveNo = () => {
    const x = Math.random() * 260 - 130;
    const y = Math.random() * 160 - 80;
    setNoPos({ x, y });
    setYesScale((s) => Math.min(s + 0.12, 2.2));
  };

  return (
    <div style={page}>
      {/* animated floating hearts background */}
      <div className="heart">💖</div>
      <div className="heart">💕</div>
      <div className="heart">💗</div>
      <div className="heart">💝</div>
      <div className="heart">✨</div>

      {/* cute pattern background */}
      <div style={pattern} />

      <div style={centerWrap}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={card}
        >
          <motion.img
            src={kitty}
            style={heroKitty}
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 2.6 }}
          />

          {!opened && (
            <>
              <h1 style={title}>Hello Pixie (Inshuuuu)🎀</h1>
              <p style={text}>
                I have a special Valentine invitation for you…
              </p>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                style={yesBtn}
                onClick={() => setOpened(true)}
              >
                💝 Open Invitation
              </motion.button>
            </>
          )}

          {opened && !accepted && (
            <>
              <h1 style={title}>A Special Invitation 🌹</h1>
              <p style={question}>
                February 13th
              </p>
              <p style={text}>
                My beautiful lady, I'd love to take you to an elegant dinner on the evening of February 13th. You are absolutely breathtaking, and I want to celebrate this Valentine's with you.
              </p>
              <p style={text}>
                Please dress elegantly — orelse you wont match my stunning self.😉
              </p>

              <div style={buttonArea}>
                <motion.button
                  animate={{ scale: yesScale }}
                  style={yesBtn}
                  onClick={() => setAccepted(true)}
                >
                  YES, I'd Love To 💕
                </motion.button>

                <motion.button
                  animate={{ x: noPos.x, y: noPos.y, rotate: noPos.x }}
                  transition={{ type: "spring", stiffness: 260 }}
                  onMouseEnter={moveNo}
                  onClick={moveNo}
                  style={noBtn}
                >
                  Not Ready 😊
                </motion.button>
              </div>

              <p style={hint}>Say yes — I'll reveal the surprise location ✨</p>
            </>
          )}

          {accepted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 180 }}
            >
              <motion.img
                src={mekong}
                style={mekongImg}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              />
              <h1 style={title}>It's a Date! 🎉</h1>
              <p style={text}>February 13th • By the Mekong , St Regis!</p>
              <p style={text}>You are going to look absolutely stunning, and this night will be unforgettable. 💕✨</p>
              <div style={{ fontSize: 42 }}>🌃💖✨</div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------- MOBILE‑FIRST PERFECT LAYOUT ---------------- */

const page: React.CSSProperties = {
  minHeight: "100vh",
  position: "relative",
  overflow: "hidden",
  background: "linear-gradient(135deg, #ff0844 0%, #ff477a 25%, #ffa6c1 50%, #ffe5f0 75%, #fff0f7 100%)",
  animation: "bgShift 8s ease-in-out infinite",
};

const pattern: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  opacity: 1,
  background: `
    radial-gradient(circle at 20% 50%, rgba(255,150,200,0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255,200,230,0.15) 0%, transparent 50%),
    radial-gradient(circle at 40% 20%, rgba(255,100,180,0.1) 0%, transparent 50%)
  `,
};

const centerWrap: React.CSSProperties = {
  position: "relative",
  zIndex: 2,
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "16px",
};

const card: React.CSSProperties = {
  width: "100%",
  maxWidth: 520,
  background: "rgba(255,255,255,0.95)",
  borderRadius: 28,
  padding: "28px 22px 32px",
  textAlign: "center",
  boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
  backdropFilter: "blur(6px)",
};

const heroKitty: React.CSSProperties = {
  width: 140,
  maxWidth: "60%",
  marginBottom: 8,
};

const mekongImg: React.CSSProperties = {
  width: "100%",
  maxWidth: 280,
  borderRadius: 12,
  marginBottom: 14,
  objectFit: "cover",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
};

const title: React.CSSProperties = {
  fontSize: 24,
  margin: "6px 0 8px",
};

const text: React.CSSProperties = {
  fontSize: 15,
  opacity: 0.85,
  marginBottom: 12,
};

const question: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 600,
  marginBottom: 14,
};

const buttonArea: React.CSSProperties = {
  position: "relative",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: 14,
  minHeight: 110,
  flexWrap: "wrap",
};

const yesBtn: React.CSSProperties = {
  background: "#ff4da6",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: 16,
  fontSize: 15,
  cursor: "pointer",
  boxShadow: "0 10px 25px rgba(255,77,166,0.45)",
  minWidth: 130,
};

const noBtn: React.CSSProperties = {
  background: "white",
  color: "#ff4da6",
  border: "2px solid #ff4da6",
  padding: "12px 18px",
  borderRadius: 16,
  fontSize: 15,
  cursor: "pointer",
  minWidth: 130,
};

const hint: React.CSSProperties = {
  fontSize: 12,
  opacity: 0.6,
  marginTop: 8,
};

/* Inject CSS animations into the page */
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
    @keyframes bgShift {
      0%, 100% {
        background: linear-gradient(135deg, #ff0844 0%, #ff477a 25%, #ffa6c1 50%, #ffe5f0 75%, #fff0f7 100%);
      }
      50% {
        background: linear-gradient(135deg, #ff1461 0%, #ff5c8a 25%, #ffb3d9 50%, #ffd9ec 75%, #fff0f7 100%);
      }
    }

    @keyframes float1 {
      0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.6; }
      25% { transform: translateY(-20px) translateX(15px); opacity: 0.8; }
      50% { transform: translateY(-40px) translateX(-10px); opacity: 0.5; }
      75% { transform: translateY(-20px) translateX(20px); opacity: 0.7; }
    }

    @keyframes float2 {
      0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.5; }
      33% { transform: translateY(-30px) translateX(-20px); opacity: 0.7; }
      66% { transform: translateY(-50px) translateX(25px); opacity: 0.6; }
    }

    @keyframes float3 {
      0%, 100% { transform: translateY(0px); opacity: 0.7; }
      50% { transform: translateY(-45px); opacity: 0.5; }
    }

    .heart {
      position: absolute;
      font-size: 2.5rem;
      pointer-events: none;
    }

    .heart:nth-child(1) { animation: float1 6s ease-in-out infinite; left: 5%; top: 10%; }
    .heart:nth-child(2) { animation: float2 7s ease-in-out infinite; right: 10%; top: 20%; }
    .heart:nth-child(3) { animation: float3 5s ease-in-out infinite; left: 50%; bottom: 20%; }
    .heart:nth-child(4) { animation: float1 8s ease-in-out infinite; right: 5%; bottom: 30%; }
    .heart:nth-child(5) { animation: float2 6.5s ease-in-out infinite; left: 15%; bottom: 10%; }
  `;
  document.head.appendChild(style);
}
