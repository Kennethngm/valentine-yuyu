import { Routes, Route, useNavigate } from "react-router-dom"

import background from "./assets/bg.gif"
import titleImage from "./assets/title.png"
import folder from "./assets/folder.png"
import catYawm from "./assets/cat-yawn.gif"
import back from "./assets/back.gif"
import boom from "./assets/boom.gif"

import p1 from "./assets/coup/1.jpeg"
import p2 from "./assets/coup/2.jpeg"
import p3 from "./assets/coup/3.jpeg"
import p4 from "./assets/coup/4.jpeg"
import p5 from "./assets/coup/5.jpeg"
import p6 from "./assets/coup/6.jpeg"
import p7 from "./assets/coup/7.jpeg"
import p8 from "./assets/coup/8.jpeg"
import p9 from "./assets/coup/9.jpeg"
import { useState } from "react"

function Carousel() {
  const images = [p1, p2, p3, p4, p5, p6, p7, p8, p9]
  const [index, setIndex] = useState(0)

  const next = () => {
    setIndex((prev) => (prev + 1) % images.length)
  }

  const prev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div style={carouselStyles.container}>
      <img src={images[index]} style={carouselStyles.image} />

      <div style={carouselStyles.controls}>
        <button style={carouselStyles.arrow} onClick={prev}>‹</button>
        <button style={carouselStyles.arrow} onClick={next}>›</button>
      </div>
    </div>
  )
}

function PageLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <button
          style={styles.backButton}
          onClick={() => navigate("/")}
        >
          <img src={back} style={styles.backImage}/>
        </button>

        {children}
      </div>
    </div>
  )
}

function Home() {
  const navigate = useNavigate()

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <img src={titleImage} style={styles.titleImage} />

          <div style={styles.grid}>
            <button style={styles.button} onClick={() => navigate("/page1")}>
              <img src={folder} style={styles.gif} />
            </button>

            <button style={styles.button} onClick={() => navigate("/page2")}>
              <img src={folder} style={styles.gif} />
            </button>

            <button style={styles.button} onClick={() => navigate("/page3")}>
              <img src={folder} style={styles.gif} />
            </button>

            <button style={styles.button} onClick={() => navigate("/page4")}>
              <img src={folder} style={styles.gif} />
            </button>
          </div>
        </div>
      </div>
      <img src={catYawm} style={styles.sleepingCat} />
    </div>
  )
}

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
  <Route
    path="/page1"
    element={
      <PageLayout>
        <Carousel />
      </PageLayout>
    }
  />
  <Route
    path="/page2"
    element={
      <PageLayout>
        <div style={styles.card}>
          <h1 style={styles.title}>Te Amo</h1>
          <h6>
            Soy una pequeña parte de tu historia 
            pero tu ya eres lo mejor de la mia 
            siento que conozco cada parte de ti 
            pero mientras mas la paso a tu lado 
            mas te conozco, mas te amo, mas significas para mi. 
            Nunca pienses que estas en peligro que deje de amarte
            pues eres mi motivacion, me das ganas de vivir y ser mejor
            se que ya te he dicho lo mucho que te amo
            pero no hay manera de que ni tu mente ni la mia
            comprendan la magnitud de mi amor por ti. Solo recuerda 
            que siempre te amare y siempre sere tuyo mi bebe. Te amo marcelita. 
            Hasta el borde del infinito


          </h6>
        </div>
      </PageLayout>
    }
  />
  <Route
    path="/page3"
    element={
      <PageLayout>
        <div style={styles.spotifyContainer}>
          <iframe
            src="https://open.spotify.com/embed/playlist/6lHeS7YhEqUB5cBwWO0I8z?utm_source=generator"
            width="100%"
            height="380"
            style={{ borderRadius: "12px" }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </PageLayout>
    }
  />
  <Route
    path="/page4"
    element={
      <PageLayout>
        <div style={styles.card}>
          <h1 style={styles.title}>HAPPY VALENTINE BEBE</h1>
          <img src={boom} style={styles.boom} alt="" />
        </div>
      </PageLayout>
    }
  />
      </Routes>

  )
}

const styles: { [key: string]: React.CSSProperties } = {
page: {
  minHeight: "100dvh",
  width: "100%",
  backgroundImage: `url(${background})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
},

overlay: {
  minHeight: "100dvh",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "16px",
  boxSizing: "border-box",
  position: "relative",
  backgroundColor: "rgba(0,0,0,0.35)",
},

card: {
  background: "rgba(255,255,255,0.15)",
  padding: "24px",
  borderRadius: "24px",
  backdropFilter: "blur(15px)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  textAlign: "center",
  width: "100%",   // 👈 fills available space
  maxWidth: "500px",
  boxSizing: "border-box",
},

  title: {
    color: "white",
    marginBottom: "25px",
    fontSize: "clamp(22px, 6vw, 32px)", // scales with screen
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },

  button: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: 0,
    borderRadius: "18px",
    overflow: "hidden",
  },

  gif: {
    width: "100%",
    aspectRatio: "1 / 1", // makes them square and bigger
    objectFit: "cover",
  },

backButton: {
  position: "absolute",
  top: "20px",
  left: "20px",
  background: "transparent",
  border: "none",
  padding: 0,
  cursor: "pointer",
},

backImage: {
  width: "clamp(40px, 12vw, 60px)",
  height: "auto",
},
titleImage: {
  width: "80%",
  maxWidth: "300px",
  marginBottom: "25px",
  objectFit: "contain",
},

sleepingCat: {
  position: "absolute",
  bottom: "calc(10px + env(safe-area-inset-bottom))",
  left: "50%",
  transform: "translateX(-50%)",
  width: "clamp(180px, 45vw, 320px)",
  pointerEvents: "none",
},

boom: {
  width: "100%"
}
}

const carouselStyles: { [key: string]: React.CSSProperties } = {
  container: {
    width: "90%",
    maxWidth: "500px",
    position: "relative",
    paddingTop: "80px",
  },

  image: {
    width: "100%",
    borderRadius: "20px",
    objectFit: "cover",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
  },

  controls: {
    position: "absolute",
    top: "50%",
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    transform: "translateY(-50%)",
  },

  arrow: {
    background: "rgba(255,255,255,0.3)",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    fontSize: "20px",
    cursor: "pointer",
  },
  
}

export default App