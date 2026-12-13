import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./CassavaShowcase.css";

import { getSurvey } from "./firebase/surveys";
import { submitSurvey } from "./firebase/responses";

import {
  recordVisit,
  getAnalyticsVisits,
  getUniqueVisitors,
} from "./firebase/analytics";

/* =========================================================
   DESTINATIONS
========================================================= */

const DESTINATIONS = [
  
    {
    number: "01",
    id: "balay-hamoy-museum",
    title: "BALAY HAMOY",
    description:
      "This is an ancestral house constructed in 1893 and owned by Don Mariano B. Hamoy, was a frequent hangout spot for Jose Rizal during his stay in Dapitan. The second floor has been transformed into a museum showcasing various artifacts, including the chess set used by Rizal and Hamoy. Visitors are transported back in time as they explore this well-preserved heritage house.",
    image: "/Balay_Hamoy.jpg",
  },
    
  {
    number: "02",
    id: "casa-residencia-rizal-shrine",
    title: "RIZAL SHRINE PARK AND MUSEUM",
    description:
      "To Dapitanons, the Rizal Shrine Park and Museum is a hallowed ground. Here in this very place is where our national hero, Dr. Jose P. Rizal, spent his life in exile from 1892 to 1896. It also houses the state of the art museum of Rizal's memorabilia",
    image: "/casa_residencia.jpg",
  },
  {
    number: "03",
    id: "Casa-Real",
    title: "The Site of Casa Real",
    description:
      "The official residence of the Politico-Military of Dapitan during Rizal's exile in Dapitan. Demolished in 1928 to give way for the construction of a dormitory for the medical personnel of the Rizal Memorial Hospital.",
    image: "/SiteofCasa.jpg",
  },
  
  {
    number: "04",
    id: "Government-Center",
    title: "DAPITAN CITY GOVERNMENT CENTER",
    description:
      "It houses all offices of the local government. It was inaugurated on March 2, 2012. It is considered as one of the most beautiful city halls in the country in terms of architectural design and location. The construction of the New Government Center is in pursuance to the City's Cultural and Heritage Development Plan and Strategy and at the same time paved the way for the conservation of the Old City Hall into a museum.",
    image: "/government.jpg",
  },

  {
    number: "05",
    id: "punto-del-desembarco",
    title: "PUNTO DE DESEMBARCO DE RIZAL",
    description:
      "This is the arrival site where Rizal landed here at seven o'clock in the evening of July 17, 1892 on board the SS Cebu manned by Captain Delgras with three (3) artillery men to begin his life as an exile. They walked along Sta. Cruz Street with only a 'farol de combate' going to the Casa Real, the official residence of the Politico-Military Governor Capt. Ricardo Carnicero.",
    image: "/Rizal_Gwapo.jpg",
  },
{
    number: "06",
    id: "dapitan-city-plaza",
    title: "DAPITAN CITY PLAZA",
    description:
      "It has an area of more or less one hectare was developed and beautified by Dr. Jose Rizal with the assistance of the Spanish politico-military governor of Dapitan, Capt. Ricardo Carnicero. Rizal provided the lighting system around the area placing tree trunks and on each trunk a coconut oil lamp was hung all at the cost of Php 500.00 given to him by an English patient whose eyesight has been restored by Rizal's skilled surgical eye operation. Except for the elevated borders, the city plaza has retained the same original design done by Rizal.",
    image: "/Dapitan_City_Plaza.jpg",
  },
  
 
  {
    number: "07",
    id: "ST. James the Greater Parish Church",
    title: "ST. JAMES THE GREATER CHURCH",
    description:
      "Built in 1871, the St. James the Greater Church is a lasting heritage and symbol of Christianization of the region and locality. St. James Church and the Catholic Rectory are two edifices that withstood the test of time. It was also the place where Dr. Jose Rizal attended mass every Sunday during his exile.",
    image: "/ST.JAMES.jpg",
  },
  {
    number: "08",
    id: "relief-map",
    title: "RELIEF MAP OF MINDANAO",
    description:
      "The jewel of the City Plaza, this map was made by Dr. Jose P. Rizal and his friend and former teacher Rev. Fr. Francisco de Paula Sanchez, S.J., and is located right in front of the St. James Church. It is intended as a motivating device in teaching geography and history to Dapitanons and at the same time contributed to Rizal's beautification efforts to the town plaza.",
    image: "/Relief_Map.jpg",
  },
];

/* =========================================================
   FACEBOOK SETTINGS
========================================================= */

const FACEBOOK_PAGE_URL =
  "https://web.facebook.com/discover.dapitan.2026?mibextid=wwXIfr&rdid=pBcrLSMJNlvBImdl&share_url=https%3A%2F%2Fweb.facebook.com%2Fshare%2F1E5ydT9oAi%2F%3Fmibextid%3DwwXIfr%26_rdc%3D1%26_rdr#";

const REQUIRED_HASHTAG = "#DapitanChallenge";

/* =========================================================
   APP
========================================================= */

function App() {
  const [screen, setScreen] = useState("warning");

  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined"
      ? navigator.onLine
      : true
  );

  const [survey, setSurvey] = useState(null);
  const [surveyLoading, setSurveyLoading] = useState(true);
  const [surveyError, setSurveyError] = useState(null);

  const [showAnalytics, setShowAnalytics] =
    useState(false);

  /* =======================================================
     LOAD SURVEY + ONLINE STATUS
  ======================================================= */

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener(
      "online",
      handleOnline
    );

    window.addEventListener(
      "offline",
      handleOffline
    );

    loadSurvey();

    return () => {
      window.removeEventListener(
        "online",
        handleOnline
      );

      window.removeEventListener(
        "offline",
        handleOffline
      );
    };
  }, []);

  /* =======================================================
     LOAD SURVEY
  ======================================================= */

  const loadSurvey = async () => {
    try {
      setSurveyLoading(true);
      setSurveyError(null);

      const data =
        await getSurvey("dapitan-main");

      console.log(
        "Survey loaded:",
        data
      );

      setSurvey(data);
    } catch (error) {
      console.error(
        "Failed to load survey:",
        error
      );

      setSurveyError(
        error?.message ||
          "Unable to load survey."
      );
    } finally {
      setSurveyLoading(false);
    }
  };

  /* =======================================================
     WARNING → MECHANICS
  ======================================================= */

  const continueToExperience = () => {
    setScreen("mechanics");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     MECHANICS → EXPERIENCE
  ======================================================= */

  const startExperience = async () => {
    const nextScreen =
      isOnline
        ? "online"
        : "offline";

    setScreen(nextScreen);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    /* =====================================================
       RECORD ANALYTICS VISIT

       Only record visits when online.
       recordVisit() is protected with try/catch so
       analytics never prevents the actual app from opening.
    ===================================================== */

    if (isOnline) {
      try {
        await recordVisit();
        console.log(
          "Analytics visit recorded."
        );
      } catch (error) {
        console.error(
          "Failed to record analytics visit:",
          error
        );
      }
    }
  };

  /* =======================================================
   WARNING SCREEN
======================================================= */

if (screen === "warning") {
  return (
    <main className="app">
      <section className="warning-screen">

        {/* FULLSCREEN WALLPAPER */}
        <img
          src="/Wallscreen.png"
          alt="Discover Dapitan"
          className="wallpaper"
        />

        {/* DARK OVERLAY FOR READABILITY */}
        <div className="wallpaper-overlay"></div>

        {/* BUTTONS ON TOP OF WALLPAPER */}
        <div className="hero-content">

          <button
            type="button"
            className="primary-button"
            onClick={continueToExperience}
          >
            Discover Dapitan
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={() => setScreen("exit")}
          >
            NO, EXIT
          </button>

          <div className="live-status">
            <span
              className={
                isOnline
                  ? "status-dot online"
                  : "status-dot"
              }
            />

            {isOnline
              ? "Online experience available"
              : "Offline mode available"}
          </div>

        </div>

      </section>
    </main>
  );
}
  /* =======================================================
     EXIT
  ======================================================= */

  if (screen === "exit") {
    return (
      <main className="app">
        <section className="simple-screen">

          <div className="exit-icon">
            ✓
          </div>

          <h1>
            Thank You
          </h1>

          <p>
            You have chosen to leave the Discover Dapitan experience.
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={() =>
              setScreen("warning")
            }
          >
            GO BACK
          </button>

        </section>
      </main>
    );
  }

  /* =======================================================
     ANALYTICS PAGE
  ======================================================= */

  if (showAnalytics) {
    return (
      <AnalyticsDashboard
        onBack={() =>
          setShowAnalytics(false)
        }
      />
    );
  }

  

  /* =======================================================
     EXPERIENCE
  ======================================================= */

  if (screen === "offline") {
    return (
      <OfflineExperience
        onBack={() =>
          setScreen("warning")
        }
        survey={survey}
        surveyLoading={
          surveyLoading
        }
        surveyError={
          surveyError
        }
        onOpenAnalytics={() =>
          setShowAnalytics(true)
        }
      />
    );
  }

  return (
    <OnlineExperience
      onBack={() =>
        setScreen("warning")
      }
      survey={survey}
      surveyLoading={
        surveyLoading
      }
      surveyError={
        surveyError
      }
      onOpenAnalytics={() =>
        setShowAnalytics(true)
      }
    />
  );
}

/* =========================================================
   EXPERIENCE COMPONENT
========================================================= */

function ExperiencePage({
  onBack,
  survey,
  surveyLoading,
  surveyError,
  mode,
  onOpenAnalytics,
}) {
  const [selectedDestination, setSelectedDestination] =
    useState(null);

  // Opens the selected destination's information modal.
  const [showDestinationModal, setShowDestinationModal] =
    useState(false);

  const [showChallenge, setShowChallenge] =
    useState(false);

  const [selfies, setSelfies] =
    useState([]);

  const [facebookProof, setFacebookProof] =
    useState(null);

  const [challengeComplete, setChallengeComplete] =
    useState(false);

  const [showSurvey, setShowSurvey] =
    useState(false);

  const selectedDestinationRef =
    useRef(null);

  const challengeRef =
    useRef(null);

  /* =======================================================
     SELECT DESTINATION
     Selecting a destination opens its information modal.
     No selfie challenge is started from this interaction.
  ======================================================= */

  const handleDestinationSelect = (destination) => {
    setSelectedDestination(destination);
    setShowDestinationModal(true);
  };

  /* =======================================================
     START SELFIE CHALLENGE
  ======================================================= */

  const handleStartChallenge = () => {

    if (!selectedDestination) {
      return;
    }

    setShowChallenge(true);

    setTimeout(() => {

      challengeRef.current
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

    }, 180);
  };

  /* =======================================================
     CHANGE DESTINATION
  ======================================================= */

  const handleChangeDestination =
    () => {

      setSelectedDestination(null);
      setShowChallenge(false);
      setSelfies([]);
      setFacebookProof(null);
      setChallengeComplete(false);
      setShowSurvey(false);

      setTimeout(() => {

        document
          .getElementById(
            "destination-selection"
          )
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });

      }, 100);
    };

  /* =======================================================
     BACK
  ======================================================= */

  const handleBack = () => {

    onBack();

    setTimeout(() => {

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    }, 50);
  };

  return (
    <main className="tourism-page">

      <TourismHeader
        onBack={handleBack}
        status={
          mode === "online"
            ? "ONLINE"
            : "OFFLINE"
        }
        onOpenAnalytics={
          onOpenAnalytics
        }
      />

      {/* =================================================
          MAIN HERO
      ================================================= */}

      {mode === "online" ? (
        <section className="video-hero">

          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/Dapitan_City_Plaza.jpg"
          >
            <source
              src="/dapitan-tourism.mp4"
              type="video/mp4"
            />
          </video>

          <div className="video-overlay">

            <p className="section-label">
              Dapit na sa 
            </p>

            <h1>
              Dapitan
              <br />
              City
            </h1>

            <p>
              Dapitan Always Inviting!
            </p>

          </div>

        </section>
      ) : (
        <section className="destination-hero offline-main-hero">

          <img
            src="/Dapitan_City_Plaza.jpg"
            alt="Dapitan City Plaza"
          />

          <div className="destination-hero-overlay">

            <p className="section-label">
              OFFLINE EXPERIENCE
            </p>

            <h1>
              Discover
              <br />
              Dapitan
            </h1>

            <p>
              Explore the heritage, landmarks,
              and stories of Dapitan City.
            </p>

          </div>

        </section>
      )}

     
{/* =================================================
    VIDEO PRESENTATION
================================================= */}

{mode === "online" && (
  <section className="video-presentation-section">

    <div className="video-presentation-content">

      <div className="video-presentation-player">

        <video
          controls
          playsInline
          preload="metadata"
          poster="/Dapitan_City_Plaza.jpg"
        >
          <source
            src="/DiscoverDapitan_Video.mp4"
            type="video/mp4"
          />

          Your browser does not support the video tag.

        </video>

      </div>

    </div>

  </section>
)}

{/* =================================================
    ABOUT DAPITAN CITY
================================================= */}

<section className="content-section about-dapitan-section">

  <div className="about-dapitan-content">

    <p className="section-label">
      ABOUT DAPITAN CITY
    </p>

    <h2>
      The Shrine City
      <br />
      of the Philippines
    </h2>

    <p className="large-text">
      Dapitan City, officially the City of Dapitan
      (Cebuano: Dakbayan/Bagbenwa sa Dapitan;
      Filipino: Lungsod ng Dapitan), is a component
      city in the province of Zamboanga del Norte,
      Philippines.
    </p>

    <p>
      Dapitan is historically significant as the place
      where José Rizal, the Philippines' national hero,
      was exiled by the Spanish colonial authorities.
      During his exile, Rizal lived and worked in Dapitan,
      leaving an important legacy that remains part of
      the city's cultural and historical identity.
    </p>

    <p>
      Because of its deep connection to Rizal and its
      preserved historical heritage, Dapitan is widely
      known as the "Shrine City of the Philippines."
    </p>

  </div>

</section>

      {/* =================================================
          DESTINATION SELECTION
      ================================================= */}

      <section
        className="content-section"
        id="destination-selection"
      >

        <CassavaShowcase />

    
        <div className="cassava-destination-intro">

  <h2>A CITY OF HERITAGE</h2>

  <p className="video-presentation-description">
    Explore the rich heritage and diverse culture of Dapitan City.
    Take a walk down memory lane and uncover the colorful history
    of our national hero Dr. Jose Rizal and his works.
  </p>

</div>

        <DestinationSelector
          selectedDestination={
            selectedDestination
          }
          onSelect={
            handleDestinationSelect
          }
        />

        {/* =================================================
            BEFORE SELECTION
        ================================================= */}

        {!selectedDestination && (
          <div className="challenge-hint">

            <strong>
              STEP 01
            </strong>

            <span>
              Select a destination to explore its story.
            </span>

          </div>
        )}

       
{/* =================================================
    SELECTED DESTINATION
================================================= */}

{selectedDestination && showDestinationModal && (
  <DestinationDetailModal
    destination={selectedDestination}
    onClose={() => setShowDestinationModal(false)}
  />
)}

        {/* =================================================
            SURVEY CTA
        ================================================= */}

        {challengeComplete &&
          !showSurvey && (
            <SurveyCallout
              title="Challenge Complete"
              description="Your destination challenge has been completed. Continue to the tourism survey."
              label="FINAL STEP"
              onClick={() => {

                setShowSurvey(true);

                setTimeout(() => {

                  document
                    .getElementById(
                      "survey-modal"
                    )
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });

                }, 150);

              }}
            />
          )}

      </section>

      {/* =================================================
          SURVEY
      ================================================= */}

      {showSurvey && (
        <Survey
          survey={survey}
          surveyLoading={
            surveyLoading
          }
          surveyError={
            surveyError
          }
          mode={mode}
          onClose={() =>
            setShowSurvey(false)
          }
        />
      )}

    </main>
  );
}

/* =========================================================
   CASSAVA CHIPS PRODUCT SHOWCASE
   Self-contained promotional feature; no Firebase changes.
========================================================= */

const CASSAVA_PROCESS = [
  { title: "Selection of Cassava", detail: "Choose fresh, good-quality cassava roots to ensure the chips have good texture and taste.", label: "THE BEGINNING", visual: "01" },
  { title: "Peeling and Washing", detail: "Remove the brown outer skin and the inner peel, then wash the cassava thoroughly.", label: "FRESHLY PREPARED", visual: "02" },
  { title: "Slicing", detail: "Slice the cassava into thin and even pieces to help them cook uniformly.", label: "PRECISION IN EVERY SLICE", visual: "03" },
  { title: "Proper Preparation", detail: "Prepare the slices through an appropriate soaking or blanching process to help ensure safe processing.", label: "PREPARED WITH CARE", visual: "04" },
  { title: "Seasoning", detail: "Add seasonings such as salt, cheese powder, barbecue flavor, or other desired flavors.", label: "A TOUCH OF FLAVOR", visual: "05" },
  { title: "Cooking", detail: "Fry or bake the cassava slices until they become golden and crispy.", label: "GOLDEN & CRISPY", visual: "06" },
  { title: "Cooling", detail: "Allow the cooked chips to cool before packaging to maintain their crispiness.", label: "THE PERFECT CRUNCH", visual: "07" },
  { title: "Packaging", detail: "Place the cassava chips in clean, food-grade, moisture-resistant packaging to preserve their quality and freshness.", label: "READY TO ENJOY", visual: "08" },
  {
  title: "Benefits of Cassava Chips",
  eyebrow: "MORE THAN A LOCAL SNACK",
  
detail:
    "Cassava provides energy because it is rich in carbohydrates, " +
    "which serve as the body's primary source of energy. It also " +
    "supports digestive health because it contains dietary fiber " +
    "that helps promote healthy digestion and bowel movement. " +
    "Additionally, cassava provides essential minerals such as " +
    "potassium, magnesium, and calcium that contribute to normal " +
    "body functions. Since cassava does not naturally contain " +
    "gluten, it serves as an alternative carbohydrate source for " +
    "people who need to avoid gluten. Its carbohydrates and " +
    "minerals help the body perform everyday activities, while " +
    "its dietary fiber supports digestive health and contributes " +
    "to feelings of fullness.",

},
  {
    title: "Background of CAGAPA",
    detail: "The Cassava Growers and Processors Association (CAGAPA), also known as Zamboanga del Norte Cassava Growers and Processors Association, Inc. (ZN-CAGAPA, Inc.), was established on June 9, 2014, in Barangay Aseniero, Dapitan City, Zamboanga del Norte. Founded by 14 farmers, housewives, and unemployed individuals, it developed cassava processing into a community livelihood enterprise with support from local government and other agencies.",
    label: "OUR COMMUNITY ROOTS",
    visual: "09",
  },
  {
    title: "Cassava as a Food Souvenir",
    detail: "Cassava chips can be a memorable souvenir for tourists. They represent Dapitan City's local food products and allow visitors to share a piece of the city's culture with family and friends.",
    label: "A TASTE TO TAKE HOME",
    visual: "10",
  },
];

function CassavaShowcase() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const current = CASSAVA_PROCESS[step];

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowRight") setStep((value) => Math.min(value + 1, CASSAVA_PROCESS.length - 1));
      if (event.key === "ArrowLeft") setStep((value) => Math.max(value - 1, 0));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <section className="cassava-showcase" aria-label="Dapitan cassava chips product feature">
      <div className="cassava-showcase-heading">
        <span className="cassava-eyebrow">LOCALLY CRAFTED · DAPITAN CITY</span>
        <h3>From local roots to <em>golden crunch.</em></h3>
        <p>Discover the story behind every crispy bite. Explore eight production steps, the people behind CAGAPA, and a local souvenir worth sharing.</p>
      </div>

      <button
        ref={triggerRef}
        type="button"
        className="cassava-feature"
        onClick={() => { setStep(0); setIsOpen(true); }}
        aria-label="Explore the ten-part cassava chips story"
      >
        <div className="cassava-feature-image">
          <img src="/cassava-product.png" alt="Dapitan's locally made original flavor cassava chips displayed with cassava roots and a bowl of chips" loading="lazy" />
          <span className="cassava-image-stamp">MADE IN<br />DAPITAN</span>
        </div>
        <div className="cassava-feature-content">
          <span className="cassava-eyebrow">THE CASSAVA STORY / 01—10</span>
          <span className="cassava-feature-title">A little taste of <em>Dapitan.</em></span>
          <span className="cassava-feature-copy">Simple ingredients. Thoughtful preparation. A delicious local favorite worth discovering.</span>
          <span className="cassava-feature-action">EXPLORE HOW IT'S MADE <span aria-hidden="true">↗</span></span>
          <span className="cassava-feature-footnote"> SHOW EXPERIENCE · CLICK TO DISCOVER</span>
        </div>
      </button>

      {isOpen && (
        <div className="cassava-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}>
          <div className="cassava-tablet" role="dialog" aria-modal="true" aria-label="Dapitan cassava chips story">
            <div className="cassava-tablet-top">
              <span className="cassava-tablet-brand">DAPITAN'S <strong>CASSAVA CHIPS</strong></span>
              <span className="cassava-tablet-center">THE MAKING OF A LOCAL FAVORITE</span>
              <button ref={closeButtonRef} className="cassava-modal-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close product experience">×</button>
            </div>
            <div className="cassava-tablet-body">
              <div className="cassava-tablet-visual">
                <img src="/cassava-product.png" alt="Packaged Dapitan cassava chips with fresh cassava and chips" />
                <span className="cassava-visual-caption">CRAFTED WITH CARE · DAPITAN, PHILIPPINES</span>
                <span className="cassava-visual-number" aria-hidden="true">{current.visual}</span>
              </div>
              <div className="cassava-tablet-info" key={step}>
                <span className="cassava-eyebrow">{current.label}</span>
                <div className="cassava-step-count">STEP {String(step + 1).padStart(2, "0")} <span>/ {String(CASSAVA_PROCESS.length).padStart(2, "0")}</span></div>
                <h3>{current.title}</h3>
                <p>{current.detail || current.description}</p>
                <div className="cassava-progress" aria-label={`Step ${step + 1} of ${CASSAVA_PROCESS.length}`}>
                  {CASSAVA_PROCESS.map((item, index) => (
                    <button key={item.visual} type="button" className={index === step ? "active" : ""} onClick={() => setStep(index)} aria-label={`Go to step ${index + 1}: ${item.title}`} aria-current={index === step ? "step" : undefined} />
                  ))}
                </div>
                <div className="cassava-modal-navigation">
                  <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>← PREVIOUS</button>
                  <button type="button" className="cassava-next" onClick={() => { if (step === CASSAVA_PROCESS.length - 1) setIsOpen(false); else setStep((value) => value + 1); }}>
                    {step === CASSAVA_PROCESS.length - 1 ? "FINISH EXPERIENCE ✓" : "NEXT STEP →"}
                  </button>
                </div>
              </div>
            </div>
            <div className="cassava-tablet-bottom"><span>DISCOVER DAPITAN</span><span>ROOTED IN LOCAL PRIDE</span></div>
          </div>
        </div>
      )}
    </section>
  );
}

/* =========================================================
   ONLINE EXPERIENCE
========================================================= */

function OnlineExperience(props) {
  return (
    <ExperiencePage
      {...props}
      mode="online"
    />
  );
}

/* =========================================================
   OFFLINE EXPERIENCE
========================================================= */

function OfflineExperience(props) {
  return (
    <ExperiencePage
      {...props}
      mode="offline"
    />
  );
}

/* =========================================================
   HEADER
========================================================= */

function TourismHeader({
  onBack,
  status,
  onOpenAnalytics,
}) {
  return (
    <header className="tourism-header">

      <button
        type="button"
        onClick={onBack}
        className="back-button"
        aria-label="Go back"
      >
        ←
      </button>

      <div className="header-brand">
        Discover
        <span>
          Dapitan
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >

        {status === "ONLINE" && (
          <button
            type="button"
            onClick={
              onOpenAnalytics
            }
            title="Analytics"
            aria-label="Open analytics"
            style={{
              border: "0",
              background: "transparent",
              cursor: "pointer",
              fontSize: "18px",
              lineHeight: "1",
              padding: "6px",
              color: "#201b16",
            }}
          >
            📊
          </button>
        )}

        <span
          className={
            status === "ONLINE"
              ? "online-badge"
              : "offline-badge"
          }
        >
          {status}
        </span>

      </div>

    </header>
  );
}

/* =========================================================
   ANALYTICS DASHBOARD
========================================================= */

function AnalyticsDashboard({
  onBack,
}) {
  const [visits, setVisits] =
    useState([]);

  const [uniqueVisitors, setUniqueVisitors] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  /* =======================================================
     LOAD ANALYTICS
  ======================================================= */

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        visitData,
        uniqueData,
      ] = await Promise.all([
        getAnalyticsVisits(),
        getUniqueVisitors(),
      ]);

      console.log(
        "Analytics visits:",
        visitData
      );

      console.log(
        "Unique visitors:",
        uniqueData
      );

      setVisits(
        Array.isArray(visitData)
          ? visitData
          : []
      );

      setUniqueVisitors(
        Number(uniqueData) || 0
      );
    } catch (analyticsError) {
      console.error(
        "Analytics failed:",
        analyticsError
      );

      setError(
        analyticsError?.message ||
          "Unable to load analytics."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =======================================================
     NORMALIZE VISIT DATA
  ======================================================= */

  const normalizedVisits =
    visits
      .map((visit) => {

        let date = null;

        if (
          visit?.date instanceof Date
        ) {
          date = visit.date;
        } else if (
          visit?.timestamp?.toDate
        ) {
          date =
            visit.timestamp.toDate();
        } else if (
          visit?.createdAt?.toDate
        ) {
          date =
            visit.createdAt.toDate();
        } else if (
          visit?.timestamp
        ) {
          date = new Date(
            visit.timestamp
          );
        } else if (
          visit?.createdAt
        ) {
          date = new Date(
            visit.createdAt
          );
        } else if (
          visit?.date
        ) {
          date = new Date(
            visit.date
          );
        }

        return {
          ...visit,
          parsedDate:
            date &&
            !Number.isNaN(
              date.getTime()
            )
              ? date
              : null,
        };
      })
      .filter(
        (visit) =>
          visit.parsedDate
      )
      .sort(
        (a, b) =>
          a.parsedDate -
          b.parsedDate
      );

  /* =======================================================
     GROUP VISITS BY DATE
  ======================================================= */

  const visitsByDate = {};

  normalizedVisits.forEach(
    (visit) => {

      const key =
        visit.parsedDate
          .toISOString()
          .slice(0, 10);

      visitsByDate[key] =
        (visitsByDate[key] || 0) + 1;
    }
  );

  const graphData =
    Object.entries(
      visitsByDate
    ).slice(-14);

  const graphMax =
    Math.max(
      1,
      ...graphData.map(
        ([, value]) =>
          value
      )
    );

  /* =======================================================
     SUBMISSION COUNT

     Your response documents are the submitted
     survey responses. We count successful analytics
     records only from the data returned by the
     analytics module when it exposes a submission
     count.

     Otherwise, use survey submissions if the
     analytics.js result contains them.
  ======================================================= */

  const submissionCount =
    visits.reduce(
      (count, visit) => {

        if (
          visit?.type ===
            "survey" ||
          visit?.event ===
            "survey_submission" ||
          visit?.eventType ===
            "survey_submission"
        ) {
          return count + 1;
        }

        return count;
      },
      0
    );

  return (
    <main className="app">

      <section
        className="mechanics-screen"
        style={{
          maxWidth: "1000px",
          width: "100%",
        }}
      >

        {/* =================================================
            HEADER
        ================================================= */}

        <div
          style={{
            width: "100%",
          }}
        >

          <button
            type="button"
            className="secondary-button"
            onClick={onBack}
            style={{
              width: "auto",
              minWidth: "120px",
              padding:
                "0 18px",
              marginBottom:
                "30px",
            }}
          >
            ← BACK
          </button>

          <p className="section-label">
            ANALYTICS
          </p>

          <h1>
            Tourism
            <br />
            Dashboard
          </h1>

          <p className="intro-text">
            Overview of visitors,
            app usage, and survey
            activity.
          </p>

        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading && (
          <div
            className="mode-preview"
            style={{
              width: "100%",
            }}
          >
            <strong>
              LOADING ANALYTICS...
            </strong>
          </div>
        )}

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div
            className="warning-message"
            style={{
              width: "100%",
            }}
          >

            <strong>
              ⚠ Analytics unavailable
            </strong>

            <p>
              {error}
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={
                loadAnalytics
              }
              style={{
                marginTop: "15px",
              }}
            >
              TRY AGAIN
            </button>

          </div>
        )}

        {!loading &&
          !error && (
            <>
              {/* =========================================
                  STAT CARDS
              ========================================= */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px",
                  width: "100%",
                  margin:
                    "20px 0 30px",
                }}
              >

                {/* CARD 1 */}

                <div
                  style={{
                    padding: "24px",
                    background:
                      "#201b16",
                    color: "#fff",
                    minHeight:
                      "150px",
                  }}
                >

                  <p
                    className="section-label"
                    style={{
                      marginBottom:
                        "12px",
                    }}
                  >
                    SURVEY
                  </p>

                  <strong
                    style={{
                      display:
                        "block",
                      fontFamily:
                        "Georgia, serif",
                      fontSize:
                        "48px",
                      fontWeight:
                        "500",
                    }}
                  >
                    {submissionCount}
                  </strong>

                  <p
                    style={{
                      color:
                        "#aaa39a",
                      margin:
                        "8px 0 0",
                    }}
                  >
                    People submitted
                  </p>

                </div>

                {/* CARD 2 */}

                <div
                  style={{
                    padding: "24px",
                    background:
                      "#201b16",
                    color: "#fff",
                    minHeight:
                      "150px",
                  }}
                >

                  <p
                    className="section-label"
                    style={{
                      marginBottom:
                        "12px",
                    }}
                  >
                    APP USAGE
                  </p>

                  <strong
                    style={{
                      display:
                        "block",
                      fontFamily:
                        "Georgia, serif",
                      fontSize:
                        "48px",
                      fontWeight:
                        "500",
                    }}
                  >
                    {visits.length}
                  </strong>

                  <p
                    style={{
                      color:
                        "#aaa39a",
                      margin:
                        "8px 0 0",
                    }}
                  >
                    Scans / URL visits
                  </p>

                </div>

                {/* CARD 3 */}

                <div
                  style={{
                    padding: "24px",
                    background:
                      "#b8975a",
                    color:
                      "#17130f",
                    minHeight:
                      "150px",
                  }}
                >

                  <p
                    style={{
                      margin:
                        "0 0 12px",
                      fontSize:
                        "10px",
                      fontWeight:
                        "800",
                      letterSpacing:
                        "3px",
                    }}
                  >
                    UNIQUE
                  </p>

                  <strong
                    style={{
                      display:
                        "block",
                      fontFamily:
                        "Georgia, serif",
                      fontSize:
                        "48px",
                      fontWeight:
                        "500",
                    }}
                  >
                    {
                      uniqueVisitors
                    }
                  </strong>

                  <p
                    style={{
                      margin:
                        "8px 0 0",
                      opacity:
                        "0.7",
                    }}
                  >
                    Unique visitors
                  </p>

                </div>

              </div>

              {/* =========================================
                  VISIT GRAPH
              ========================================= */}

              <div
                style={{
                  width: "100%",
                  padding: "24px",
                  background:
                    "#fff",
                  border:
                    "1px solid #d3cabc",
                }}
              >

                <p className="section-label">
                  VISITS
                </p>

                <h2
                  style={{
                    margin:
                      "0 0 8px",
                    fontFamily:
                      "Georgia, serif",
                    fontSize:
                      "32px",
                    fontWeight:
                      "500",
                  }}
                >
                  People Visiting
                  the App
                </h2>

                <p
                  style={{
                    color:
                      "#71695f",
                    fontSize:
                      "13px",
                    margin:
                      "0 0 30px",
                  }}
                >
                  Daily app visits from
                  the latest recorded
                  activity.
                </p>

                {graphData.length ===
                0 ? (
                  <div
                    style={{
                      minHeight:
                        "250px",
                      display:
                        "flex",
                      alignItems:
                        "center",
                      justifyContent:
                        "center",
                      border:
                        "1px dashed #d3cabc",
                      color:
                        "#81796e",
                      textAlign:
                        "center",
                      padding:
                        "20px",
                    }}
                  >
                    No visit data
                    available yet.
                  </div>
                ) : (
                  <div
                    style={{
                      display:
                        "flex",
                      alignItems:
                        "flex-end",
                      gap: "10px",
                      height:
                        "260px",
                      width:
                        "100%",
                      overflowX:
                        "auto",
                      padding:
                        "20px 5px 0",
                      borderBottom:
                        "1px solid #d3cabc",
                    }}
                  >

                    {graphData.map(
                      (
                        [
                          date,
                          value,
                        ]
                      ) => {

                        const height =
                          Math.max(
                            8,
                            (
                              value /
                              graphMax
                            ) *
                              200
                          );

                        const label =
                          new Date(
                            `${date}T00:00:00`
                          ).toLocaleDateString(
                            undefined,
                            {
                              month:
                                "short",
                              day:
                                "numeric",
                            }
                          );

                        return (
                          <div
                            key={date}
                            style={{
                              minWidth:
                                "44px",
                              height:
                                "220px",
                              display:
                                "flex",
                              flexDirection:
                                "column",
                              alignItems:
                                "center",
                              justifyContent:
                                "flex-end",
                              gap:
                                "7px",
                            }}
                          >

                            <span
                              style={{
                                fontSize:
                                  "10px",
                                fontWeight:
                                  "800",
                                color:
                                  "#8d6d37",
                              }}
                            >
                              {value}
                            </span>

                            <div
                              style={{
                                width:
                                  "24px",
                                height:
                                  `${height}px`,
                                background:
                                  "#b8975a",
                                minHeight:
                                  "8px",
                              }}
                              title={`${value} visit${
                                value === 1
                                  ? ""
                                  : "s"
                              }`}
                            />

                            <span
                              style={{
                                fontSize:
                                  "8px",
                                color:
                                  "#81796e",
                                whiteSpace:
                                  "nowrap",
                                transform:
                                  "rotate(-45deg)",
                                transformOrigin:
                                  "center",
                                marginTop:
                                  "8px",
                              }}
                            >
                              {label}
                            </span>

                          </div>
                        );
                      }
                    )}

                  </div>
                )}

              </div>

              {/* =========================================
                  SUMMARY
              ========================================= */}

              <div
                className="mode-preview"
                style={{
                  width: "100%",
                  marginTop:
                    "20px",
                }}
              >

                <span className="status-dot online" />

                <div>

                  <strong>
                    LIVE ANALYTICS
                  </strong>

                  <p>
                    Analytics data is
                    loaded directly from
                    your Firebase
                    analytics records.
                  </p>

                </div>

              </div>

            </>
          )}

      </section>

    </main>
  );
}

/* =========================================================
   DESTINATION INFORMATION MODAL
   Opens when a destination card is selected.
   This is informational only; it does not start a challenge.
========================================================= */

function DestinationDetailModal({ destination, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!destination) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <>
      <style>{`
        .destination-detail-backdrop {
          position: fixed; inset: 0; z-index: 3000;
          display: flex; align-items: center; justify-content: center;
          padding: 24px; background: rgba(18, 15, 12, .78);
          backdrop-filter: blur(8px); overflow-y: auto;
        }
        .destination-detail-modal {
          width: min(100%, 1080px); max-height: min(86vh, 780px);
          display: flex; flex-direction: column; overflow: hidden;
          color: #211d17; background: #f7f3e9;
          border: 1px solid rgba(184, 151, 90, .55);
          border-radius: 18px; box-shadow: 0 28px 90px rgba(0,0,0,.38);
          animation: destinationModalIn .22s ease-out;
        }
        @keyframes destinationModalIn {
          from { opacity: 0; transform: translateY(12px) scale(.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .destination-detail-header, .destination-detail-footer {
          min-height: 58px; display: flex; align-items: center;
          justify-content: space-between; gap: 16px; padding: 12px 24px;
        }
        .destination-detail-header { border-bottom: 1px solid #e3dccd; }
        .destination-detail-brand { font-family: Georgia, serif; font-size: 13px; letter-spacing: .04em; }
        .destination-detail-kicker, .destination-detail-footer {
          color: #9a7b46; font-size: 9px; font-weight: 800; letter-spacing: .2em;
        }
        .destination-detail-close {
          width: 38px; height: 38px; flex: 0 0 38px; border: 1px solid #d8cfbd;
          border-radius: 50%; background: transparent; color: #211d17;
          font-size: 25px; line-height: 1; cursor: pointer;
        }
        .destination-detail-body {
          min-height: 0; display: grid; grid-template-columns: 1fr 1fr; overflow: auto;
        }
        .destination-detail-image-wrap { position: relative; min-height: 420px; background: #ddd3c1; overflow: hidden; }
        .destination-detail-image { width: 100%; height: 100%; min-height: 420px; display: block; object-fit: cover; }
        .destination-detail-image-wrap::after { content: ""; position: absolute; inset: 45% 0 0; background: linear-gradient(transparent, rgba(0,0,0,.55)); pointer-events: none; }
        .destination-detail-image-number {
          position: absolute; top: 24px; right: 26px; z-index: 1;
          color: rgba(255,255,255,.94); font-family: "Roboto Mono", monospace;
          font-size: clamp(56px, 9vw, 104px); font-weight: 300; line-height: 1;
        }
        .destination-detail-image-caption {
          position: absolute; bottom: 22px; left: 24px; z-index: 1;
          color: #fff; font-size: 9px; font-weight: 800; letter-spacing: .16em;
        }
        .destination-detail-copy { display: flex; flex-direction: column; justify-content: center; padding: clamp(26px, 4vw, 54px); }
        .destination-detail-eyebrow { margin: 0 0 18px; color: #a27e43; font-size: 10px; font-weight: 800; letter-spacing: .2em; font-family: "Roboto Mono", monospace; }
        .destination-detail-copy h2 { margin: 0 0 22px; font-family: Georgia, serif; font-size: clamp(30px, 4vw, 48px); font-weight: 500; line-height: 1.06; }
        .destination-detail-description { margin: 0; color: #6e675e; font-size: 14px; line-height: 1.85; }
        .destination-detail-note { display: flex; align-items: flex-start; gap: 12px; margin: 28px 0; padding: 16px; background: #eee7d9; color: #6d6253; font-size: 12px; line-height: 1.6; }
        .destination-detail-note-mark { color: #a78345; font-size: 18px; }
        .destination-detail-done { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; min-height: 52px; padding: 0 18px; border: 0; background: #211d17; color: #f7f3e9; font-size: 10px; font-weight: 800; letter-spacing: .12em; cursor: pointer; }
        .destination-detail-done:hover { background: #9a793f; }
        .destination-detail-footer { border-top: 1px solid #e3dccd; }
        @media (max-width: 700px) {
          .destination-detail-backdrop { align-items: flex-end; padding: 10px; }
          .destination-detail-modal { width: 100%; max-height: 92dvh; border-radius: 15px; }
          .destination-detail-header { min-height: 52px; padding: 8px 14px; }
          .destination-detail-kicker { display: none; }
          .destination-detail-body { grid-template-columns: 1fr; }
          .destination-detail-image-wrap, .destination-detail-image { min-height: 220px; height: 30vh; max-height: 300px; }
          .destination-detail-image-number { top: 14px; right: 18px; font-size: 64px; }
          .destination-detail-image-caption { left: 16px; bottom: 14px; font-size: 8px; }
          .destination-detail-copy { padding: 24px 20px 20px; }
          .destination-detail-eyebrow { margin-bottom: 10px; }
          .destination-detail-copy h2 { margin-bottom: 14px; font-size: 32px; }
          .destination-detail-description { font-size: 13px; line-height: 1.7; }
          .destination-detail-note { margin: 18px 0; padding: 12px; }
          .destination-detail-footer { min-height: 42px; padding: 8px 14px; font-size: 8px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .destination-detail-modal { animation: none; }
        }
      `}</style>
      <div
      className="destination-detail-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="destination-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="destination-detail-title"
      >
        <header className="destination-detail-header">
          <span className="destination-detail-brand">DISCOVER <strong>DAPITAN</strong></span>
          <span className="destination-detail-kicker">A PLACE WORTH DISCOVERING</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="destination-detail-close"
            onClick={onClose}
            aria-label="Close destination information"
          >
            ×
          </button>
        </header>

        <div className="destination-detail-body">
          <div className="destination-detail-image-wrap">
            <img
              className="destination-detail-image"
              src={destination.image}
              alt={destination.title}
              onError={(event) => {
                event.currentTarget.style.visibility = "hidden";
              }}
            />
            <span className="destination-detail-image-number">
              {destination.number}
            </span>
            <span className="destination-detail-image-caption">
              DISCOVER DAPITAN · ZAMBOANGA DEL NORTE
            </span>
          </div>

          <div className="destination-detail-copy">
            <p className="destination-detail-eyebrow">
              DESTINATION {destination.number}
            </p>
            <h2 id="destination-detail-title">{destination.title}</h2>
            <p className="destination-detail-description">
              {destination.description}
            </p>
            <div className="destination-detail-note">
              <span className="destination-detail-note-mark">✳</span>
              <span>Explore the place, learn its story, and discover a part of Dapitan's heritage.</span>
            </div>
            <button
              type="button"
              className="destination-detail-done"
              onClick={onClose}
            >
              CONTINUE EXPLORING <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <footer className="destination-detail-footer">
          <span>DESTINATION {destination.number}</span>
          <span>ROOTED IN LOCAL HERITAGE</span>
        </footer>
      </section>
      </div>
    </>
  );
}

/* =========================================================
   DESTINATION SELECTOR
========================================================= */

function DestinationSelector({
  selectedDestination,
  onSelect,
}) {
  return (
    <div className="destination-selector">

      {DESTINATIONS.map(
        (destination) => {

          const selected =
            selectedDestination?.id ===
            destination.id;

          return (
            <button
              key={
                destination.id
              }
              type="button"
              className={[
                "destination-card",
                "destination-card-selectable",
                selected
                  ? "selected"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() =>
                onSelect(
                  destination
                )
              }
              aria-pressed={
                selected
              }
            >

              <div className="destination-image">

                <img
                  src={
                    destination.image
                  }
                  alt={
                    destination.title
                  }
                  loading="lazy"
                  onError={(
                    event
                  ) => {

                    console.error(
                      "Image failed to load:",
                      destination.image
                    );

                    event
                      .currentTarget
                      .parentElement
                      .classList.add(
                        "image-error"
                      );
                  }}
                />

                <span className="destination-number">
                  {
                    destination.number
                  }
                </span>

                {selected && (
                  <span className="destination-selected">
                    ✓ SELECTED
                  </span>
                )}

              </div>

              <div className="destination-content">

                <p className="card-number">
                  DESTINATION{" "}
                  {
                    destination.number
                  }
                </p>

                <h3>
                  {
                    destination.title
                  }
                </h3>

                <p>
                  {
                    destination.description
                  }
                </p>

                <span className="choose-destination">

                  {selected
                    ? "VIEWING DESTINATION ✓"
                    : "DISCOVER THIS PLACE →"}

                </span>

              </div>

            </button>
          );
        }
      )}

    </div>
  );
}

/* =========================================================
   CHALLENGE FLOW
========================================================= */

function ChallengeFlow({
  destination,
  selfies,
  setSelfies,
  facebookProof,
  setFacebookProof,
  challengeComplete,
  setChallengeComplete,
  onChangeDestination,
  canUseFacebook,
}) {
  const [activeStep, setActiveStep] =
    useState(1);

  /* =======================================================
     ONLY 1 SELFIE IS REQUIRED
  ======================================================= */

  const selfieComplete =
    selfies.length === 1;

  const facebookComplete =
    Boolean(facebookProof);

  /* =======================================================
     SELFIE UPLOAD
  ======================================================= */

  const handleSelfieUpload =
    (event) => {

      const files =
        Array.from(
          event.target.files ||
            []
        );

      if (!files.length) {
        return;
      }

      const imageFiles =
        files.filter(
          (file) =>
            file.type &&
            file.type.startsWith(
              "image/"
            )
        );

      if (!imageFiles.length) {

        alert(
          "Please select an image file only."
        );

        event.target.value =
          "";

        return;
      }

      const nextSelfie =
        imageFiles[0];

      setSelfies([
        nextSelfie,
      ]);

      event.target.value =
        "";

      setActiveStep(2);

      setTimeout(() => {

        document
          .getElementById(
            "facebook-proof"
          )
          ?.scrollIntoView({
            behavior:
              "smooth",
            block:
              "start",
          });

      }, 180);
    };

  /* =======================================================
     REMOVE SELFIE
  ======================================================= */

  const removeSelfie =
    (index) => {

      setSelfies(
        (previous) =>
          previous.filter(
            (
              _,
              currentIndex
            ) =>
              currentIndex !==
              index
          )
      );

      setActiveStep(1);
      setChallengeComplete(
        false
      );
    };

  /* =======================================================
     FACEBOOK SCREENSHOT
  ======================================================= */

  const handleFacebookProofUpload =
    (event) => {

      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      if (
        !file.type ||
        !file.type.startsWith(
          "image/"
        )
      ) {

        alert(
          "Please upload a screenshot image."
        );

        event.target.value =
          "";

        return;
      }

      setFacebookProof(
        file
      );

      event.target.value =
        "";

      setActiveStep(3);

      setTimeout(() => {

        document
          .getElementById(
            "facebook-final-check"
          )
          ?.scrollIntoView({
            behavior:
              "smooth",
            block:
              "center",
          });

      }, 180);
    };

  /* =======================================================
     FINISH CHALLENGE
  ======================================================= */

  const finishChallenge =
    () => {

      if (!selfieComplete) {

        alert(
          "Please upload 1 selfie proof."
        );

        setActiveStep(1);

        setTimeout(() => {

          document
            .getElementById(
              "challenge"
            )
            ?.scrollIntoView({
              behavior:
                "smooth",
              block:
                "start",
            });

        }, 100);

        return;
      }

      if (!facebookComplete) {

        alert(
          `Please upload a screenshot showing your Facebook proof and ${REQUIRED_HASHTAG}.`
        );

        setActiveStep(2);

        setTimeout(() => {

          document
            .getElementById(
              "facebook-proof"
            )
            ?.scrollIntoView({
              behavior:
                "smooth",
              block:
                "start",
            });

        }, 100);

        return;
      }

      setChallengeComplete(
        true
      );

      setTimeout(() => {

        document
          .getElementById(
            "challenge-complete"
          )
          ?.scrollIntoView({
            behavior:
              "smooth",
            block:
              "center",
          });

      }, 180);
    };

  /* =======================================================
     STEP NAVIGATION
  ======================================================= */

  const openStep =
    (step) => {

      if (step === 1) {

        setActiveStep(1);

        setTimeout(() => {

          document
            .getElementById(
              "challenge-selfies"
            )
            ?.scrollIntoView({
              behavior:
                "smooth",
              block:
                "start",
            });

        }, 100);

        return;
      }

      if (
        step === 2 &&
        selfieComplete
      ) {

        setActiveStep(2);

        setTimeout(() => {

          document
            .getElementById(
              "facebook-proof"
            )
            ?.scrollIntoView({
              behavior:
                "smooth",
              block:
                "start",
            });

        }, 100);

        return;
      }

      if (
        step === 3 &&
        selfieComplete &&
        facebookComplete
      ) {

        setActiveStep(3);

        setTimeout(() => {

          document
            .getElementById(
              "facebook-final-check"
            )
            ?.scrollIntoView({
              behavior:
                "smooth",
              block:
                "center",
            });

        }, 100);
      }
    };

  return (
    <section
      className="challenge-flow"
      id="challenge"
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="challenge-header">

        <p className="section-label">
          YOUR CHALLENGE
        </p>

        <h2>
          {destination.title}
        </h2>

        <p>
          Complete every requirement
          below before proceeding to
          the survey.
        </p>

        <button
          type="button"
          className="change-destination-button"
          onClick={
            onChangeDestination
          }
        >
          ← CHANGE DESTINATION
        </button>

      </div>

      {/* =================================================
          STEP INDICATOR
      ================================================= */}

      <div className="challenge-steps">

        <ChallengeStep
          number="01"
          title="Selfie"
          active={
            activeStep === 1
          }
          complete={
            selfieComplete
          }
          onClick={() =>
            openStep(1)
          }
        />

        <ChallengeStep
          number="02"
          title="Facebook"
          active={
            activeStep === 2
          }
          complete={
            facebookComplete
          }
          onClick={() =>
            openStep(2)
          }
          locked={
            !selfieComplete
          }
        />

        <ChallengeStep
          number="03"
          title="Submit"
          active={
            activeStep === 3
          }
          complete={
            challengeComplete
          }
          onClick={() =>
            openStep(3)
          }
          locked={
            !selfieComplete ||
            !facebookComplete
          }
        />

      </div>

      {/* =================================================
          STEP 1
      ================================================= */}

      <div
        className="challenge-panel"
        id="challenge-selfies"
      >

        <div className="challenge-panel-number">
          STEP 01
        </div>

        <h3>
          Take 1 Selfie
        </h3>

        <p className="challenge-panel-intro">
          Upload one clear selfie taken
          at your selected destination.
        </p>

        <div className="required-notice">

          <strong>
            📸 REQUIRED: 1 SELFIE
          </strong>

          <span>
            Your photo must be taken
            within:
          </span>

          <b>
            {destination.title}
          </b>

        </div>

        <div className="rules-box">

          <div className="rules-title">
            SELFIE ACCEPTANCE RULES
          </div>

          <div className="rule accepted">

            <span>
              ✓
            </span>

            <div>

              <strong>
                ACCEPTED
              </strong>

              <p>
                Your face must be
                clearly visible.
              </p>

              <p>
                The selected tourist
                attraction or recognizable
                background must also be
                clearly visible.
              </p>

            </div>

          </div>

          <div className="rule rejected">

            <span>
              ×
            </span>

            <div>

              <strong>
                STRICTLY NOT ACCEPTED
              </strong>

              <p>
                Edited, manipulated,
                filtered, or altered
                selfies.
              </p>

              <p>
                Duplicate or identical
                selfies.
              </p>

              <p>
                Unclear or blurry
                selfies.
              </p>

              <p>
                Photos where the
                participant's face cannot
                clearly be seen.
              </p>

              <p>
                Photos that do not clearly
                show the selected destination
                or recognizable background.
              </p>

            </div>

          </div>

        </div>

        {!selfieComplete && (
          <label
            className="upload-zone"
            htmlFor="selfie-upload"
          >

            <span className="upload-icon">
              +
            </span>

            <strong>
              ADD SELFIE PROOF
            </strong>

            <small>
              Select 1 image file
            </small>

            <input
              id="selfie-upload"
              type="file"
              accept="image/*"
              onChange={
                handleSelfieUpload
              }
            />

          </label>
        )}

        {selfies.length > 0 && (
          <div className="selfie-preview-grid">

            {selfies.map(
              (
                file,
                index
              ) => (
                <SelfiePreview
                  key={`${file.name}-${file.lastModified}-${index}`}
                  file={file}
                  index={
                    index
                  }
                  onRemove={() =>
                    removeSelfie(
                      index
                    )
                  }
                />
              )
            )}

          </div>
        )}

        <div
          className={
            selfieComplete
              ? "upload-status complete"
              : "upload-status"
          }
        >

          <span>
            {selfieComplete
              ? "✓"
              : selfies.length}
          </span>

          <strong>
            {selfieComplete
              ? "1 OF 1 SELFIE UPLOADED"
              : "0 OF 1 SELFIE UPLOADED"}
          </strong>

        </div>

        {selfieComplete && (
          <button
            type="button"
            className="primary-button"
            onClick={() => {

              setActiveStep(
                2
              );

              setTimeout(() => {

                document
                  .getElementById(
                    "facebook-proof"
                  )
                  ?.scrollIntoView({
                    behavior:
                      "smooth",
                    block:
                      "start",
                  });

              }, 150);

            }}
          >
            CONTINUE TO FACEBOOK
            PROOF →
          </button>
        )}

      </div>

      {/* =================================================
          STEP 2
      ================================================= */}

      {activeStep >= 2 && (
        <div
          className="challenge-panel facebook-proof-panel"
          id="facebook-proof"
        >

          <div className="challenge-panel-number">
            STEP 02
          </div>

          <h3>
            Facebook Proof
          </h3>

          <p className="challenge-panel-intro">
            Publish your challenge proof
            according to the Facebook
            instructions, then upload a
            screenshot showing your proof
            and required hashtag.
          </p>

          <div className="facebook-action-card">

            <div className="facebook-icon">
              f
            </div>

            <div className="facebook-action-content">

              <strong>
                OPEN FACEBOOK CHALLENGE
              </strong>

              <p>
                Visit the Facebook page or
                challenge post for the
                required posting instructions.
              </p>

              <a
                href={
                  FACEBOOK_PAGE_URL
                }
                target="_blank"
                rel="noopener noreferrer"
                className="facebook-link"
              >
                OPEN FACEBOOK PAGE ↗
              </a>

            </div>

          </div>

          <div className="hashtag-box">

            <span>
              REQUIRED HASHTAG
            </span>

            <strong>
              {REQUIRED_HASHTAG}
            </strong>

            <p>
              This hashtag must be clearly
              visible in the screenshot you
              submit.
            </p>

          </div>

          <div className="proof-checklist">

            <div>
              <span>
                01
              </span>

              <p>
                Open the Facebook challenge
                page.
              </p>
            </div>

            <div>
              <span>
                02
              </span>

              <p>
                Follow the required Facebook
                posting instructions.
              </p>
            </div>

            <div>
              <span>
                03
              </span>

              <p>
                Make sure {REQUIRED_HASHTAG}
                is visible in your Facebook
                proof.
              </p>
            </div>

            <div>
              <span>
                04
              </span>

              <p>
                Take a clear screenshot
                showing the Facebook proof
                and required hashtag.
              </p>
            </div>

            <div>
              <span>
                05
              </span>

              <p>
                Upload that screenshot below.
              </p>
            </div>

          </div>

          {!canUseFacebook && (
            <div className="offline-proof-warning">

              <strong>
                ⚠ FACEBOOK REQUIRES INTERNET
              </strong>

              <p>
                You are currently using offline
                mode. Your selfie information can
                be prepared, but Facebook posting
                and proof verification require an
                internet connection.
              </p>

            </div>
          )}

          <label
            className="upload-zone facebook-upload"
            htmlFor="facebook-proof-upload"
          >

            <span className="upload-icon">
              ↑
            </span>

            <strong>
              UPLOAD FACEBOOK SCREENSHOT
            </strong>

            <small>
              Screenshot must clearly show{" "}
              {REQUIRED_HASHTAG}
            </small>

            <input
              id="facebook-proof-upload"
              type="file"
              accept="image/*"
              onChange={
                handleFacebookProofUpload
              }
            />

          </label>

          {facebookProof && (
            <ProofPreview
              file={
                facebookProof
              }
              onRemove={() => {

                setFacebookProof(
                  null
                );

                setChallengeComplete(
                  false
                );

                setActiveStep(
                  2
                );

              }}
            />
          )}

          {facebookComplete && (
            <div className="proof-success">

              <span>
                ✓
              </span>

              <div>

                <strong>
                  FACEBOOK PROOF UPLOADED
                </strong>

                <p>
                  Make sure the screenshot
                  clearly shows{" "}
                  {REQUIRED_HASHTAG}.
                </p>

              </div>

            </div>
          )}

          <div
            className="final-proof-check"
            id="facebook-final-check"
          >

            <p className="section-label">
              FINAL VERIFICATION
            </p>

            <h4>
              Before you submit
            </h4>

            <label>

              <input
                type="checkbox"
                checked={
                  selfieComplete
                }
                readOnly
              />

              <span>
                I uploaded exactly 1
                selfie proof.
              </span>

            </label>

            <label>

              <input
                type="checkbox"
                checked={
                  facebookComplete
                }
                readOnly
              />

              <span>
                I uploaded a Facebook
                screenshot showing the
                required hashtag.
              </span>

            </label>

            <label>

              <input
                type="checkbox"
                checked={
                  selfieComplete &&
                  facebookComplete
                }
                readOnly
              />

              <span>
                I understand that unclear,
                duplicated, edited, or
                invalid proof may be rejected
                during verification.
              </span>

            </label>

          </div>

          <button
            type="button"
            className="primary-button"
            disabled={
              !selfieComplete ||
              !facebookComplete
            }
            onClick={
              finishChallenge
            }
          >
            SUBMIT CHALLENGE PROOF →
          </button>

          {!selfieComplete && (
            <p className="locked-message">
              🔒 Upload your 1 selfie first.
            </p>
          )}

          {selfieComplete &&
            !facebookComplete && (
              <p className="locked-message">
                🔒 Upload your Facebook proof
                screenshot first.
              </p>
            )}

        </div>
      )}

      {/* =================================================
          COMPLETED
      ================================================= */}

      {challengeComplete && (
        <div
          className="challenge-complete"
          id="challenge-complete"
        >

          <div className="complete-icon">
            ✓
          </div>

          <p className="section-label">
            CHALLENGE COMPLETED
          </p>

          <h3>
            You're Ready for the Survey
          </h3>

          <p>
            Your selfie proof and Facebook
            screenshot have been uploaded
            for this session. Submitted
            materials may still be reviewed
            for compliance.
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={() => {

              document
                .getElementById(
                  "survey-callout"
                )
                ?.scrollIntoView({
                  behavior:
                    "smooth",
                  block:
                    "center",
                });

            }}
          >
            CONTINUE TO SURVEY →
          </button>

        </div>
      )}

    </section>
  );
}

/* =========================================================
   CHALLENGE STEP
========================================================= */

function ChallengeStep({
  number,
  title,
  active,
  complete,
  locked,
  onClick,
}) {
  return (
    <button
      type="button"
      className={[
        "challenge-step",
        active
          ? "active"
          : "",
        complete
          ? "complete"
          : "",
        locked
          ? "locked"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={
        onClick
      }
      disabled={
        locked
      }
    >

      <span className="challenge-step-number">

        {complete
          ? "✓"
          : locked
          ? "🔒"
          : number}

      </span>

      <span>
        {title}
      </span>

    </button>
  );
}

/* =========================================================
   SELFIE PREVIEW
========================================================= */

function SelfiePreview({
  file,
  index,
  onRemove,
}) {
  const [preview, setPreview] =
    useState("");

  useEffect(() => {

    if (!file) {
      return;
    }

    const url =
      URL.createObjectURL(
        file
      );

    setPreview(url);

    return () => {

      URL.revokeObjectURL(
        url
      );

    };

  }, [file]);

  return (
    <div className="selfie-preview">

      {preview && (
        <img
          src={preview}
          alt={`Selfie proof ${
            index + 1
          }`}
        />
      )}

      <span className="selfie-label">
        SELFIE {index + 1}
      </span>

      <button
        type="button"
        onClick={
          onRemove
        }
        aria-label={`Remove selfie ${
          index + 1
        }`}
      >
        ×
      </button>

    </div>
  );
}

/* =========================================================
   FACEBOOK PROOF PREVIEW
========================================================= */

function ProofPreview({
  file,
  onRemove,
}) {
  const [preview, setPreview] =
    useState("");

  useEffect(() => {

    if (!file) {
      return;
    }

    const url =
      URL.createObjectURL(
        file
      );

    setPreview(url);

    return () => {

      URL.revokeObjectURL(
        url
      );

    };

  }, [file]);

  return (
    <div className="facebook-proof-preview">

      <div className="proof-image-wrapper">

        {preview && (
          <img
            src={preview}
            alt="Facebook proof screenshot"
          />
        )}

      </div>

      <div className="proof-preview-info">

        <span className="proof-file-icon">
          ✓
        </span>

        <div>

          <strong>
            Screenshot ready
          </strong>

          <p>
            {file.name}
          </p>

        </div>

        <button
          type="button"
          onClick={
            onRemove
          }
        >
          REMOVE
        </button>

      </div>

    </div>
  );
}

/* =========================================================
   SURVEY CALLOUT
========================================================= */

function SurveyCallout({
  title,
  description,
  label,
  onClick,
}) {
  return (
    <div
      className="survey-callout"
      id="survey-callout"
    >

      <p className="section-label">
        {label}
      </p>

      <h2>
        {title}
      </h2>

      <p>
        {description}
      </p>

      <button
        type="button"
        className="primary-button"
        onClick={
          onClick
        }
      >
        TAKE SURVEY →
      </button>

    </div>
  );
}

/* =========================================================
   SURVEY
========================================================= */

function Survey({
  survey,
  surveyLoading,
  surveyError,
  mode,
  onClose,
}) {
  const [answers, setAnswers] =
    useState({});

  const [submitting, setSubmitting] =
    useState(false);

  const [submitted, setSubmitted] =
    useState(false);

  const [error, setError] =
    useState("");

  /* =======================================================
     LOADING
  ======================================================= */

  if (surveyLoading) {
    return (
      <div
        className="modal"
        id="survey-modal"
      >

        <div className="survey-modal">

          <button
            type="button"
            className="close-button"
            onClick={
              onClose
            }
          >
            ×
          </button>

          <p className="section-label">
            SURVEY
          </p>

          <h2>
            Loading survey...
          </h2>

          <p>
            Please wait while we prepare
            the questions.
          </p>

        </div>

      </div>
    );
  }

  /* =======================================================
     ERROR
  ======================================================= */

  if (
    surveyError ||
    !survey
  ) {
    return (
      <div
        className="modal"
        id="survey-modal"
      >

        <div className="survey-modal">

          <button
            type="button"
            className="close-button"
            onClick={
              onClose
            }
          >
            ×
          </button>

          <p className="section-label">
            SURVEY
          </p>

          <h2>
            Survey unavailable
          </h2>

          <p>
            We couldn't load the survey
            right now.
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={
              onClose
            }
          >
            CLOSE
          </button>

        </div>

      </div>
    );
  }

  /* =======================================================
     QUESTIONS
  ======================================================= */

  const questions =
    Array.isArray(
      survey.questions
    )
      ? [
          ...survey.questions,
        ].sort(
          (a, b) =>
            Number(
              a.order || 0
            ) -
            Number(
              b.order || 0
            )
        )
      : [];

  /* =======================================================
     ANSWER HANDLER
  ======================================================= */

  const handleAnswer = (
    questionId,
    value
  ) => {

    setAnswers(
      (
        previousAnswers
      ) => ({
        ...previousAnswers,
        [questionId]:
          value,
      })
    );
  };

  /* =======================================================
     REQUIRED
  ======================================================= */

  const allRequiredAnswered =
    questions
      .filter(
        (question) =>
          question.required ===
            true ||
          question.required ===
            "true"
      )
      .every(
        (question) =>
          answers[
            question.id
          ] !==
            undefined &&
          answers[
            question.id
          ] !==
            null &&
          answers[
            question.id
          ] !== ""
      );

  /* =======================================================
     SUBMIT
  ======================================================= */

  const handleSubmit =
    async () => {

      if (
        !allRequiredAnswered ||
        submitting
      ) {
        return;
      }

      setSubmitting(
        true
      );

      setError("");

      try {

        console.log(
          "Submitting ALL answers:",
          answers
        );

        await submitSurvey({
          surveyId:
            survey.id,
          answers,
          mode,
        });

        setSubmitted(
          true
        );

      } catch (
        submitError
      ) {

        console.error(
          "Survey submission failed:",
          submitError
        );

        setError(
          "We couldn't save your response right now. Please try again."
        );

      } finally {

        setSubmitting(
          false
        );

      }
    };

  /* =======================================================
     SUCCESS
  ======================================================= */

  if (submitted) {
    return (
      <div
        className="modal"
        id="survey-modal"
      >

        <div className="survey-modal survey-success">

          <div className="success-icon">
            ✓
          </div>

          <p className="section-label">
            SURVEY COMPLETE
          </p>

          <h2>
            Thank You!
          </h2>

          <p>
            Your response has been recorded.
            Thank you for participating in
            the Discover Dapitan City
            experience.
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={
              onClose
            }
          >
            CLOSE
          </button>

        </div>

      </div>
    );
  }

  /* =======================================================
     SURVEY MODAL
  ======================================================= */

  return (
    <div
      className="modal"
      id="survey-modal"
    >

      <div className="survey-modal">

        <button
          type="button"
          className="close-button"
          onClick={
            onClose
          }
          aria-label="Close survey"
        >
          ×
        </button>

        <div className="survey-scroll">

          <p className="section-label">
            {survey.title ||
              "SURVEY"}
          </p>

          <h2>
            Share Your Experience
          </h2>

          <p>
            Answer all required questions
            before submitting your response.
          </p>

          <div className="survey-progress">
            {questions.length} QUESTIONS
          </div>

          {/* =================================================
              QUESTIONS
          ================================================= */}

          <div className="survey-questions">

            {questions.map(
              (
                question,
                index
              ) => {

                const type =
                  String(
                    question.type ||
                      "choice"
                  )
                    .toLowerCase()
                    .replace(
                      /[_-]/g,
                      ""
                    );

                const required =
                  question.required ===
                    true ||
                  question.required ===
                    "true";

                return (
                  <div
                    className="survey-question"
                    key={
                      question.id ||
                      index
                    }
                  >

                    <div className="question-number">
                      QUESTION{" "}
                      {index + 1}
                    </div>

                    <h3>
                      {
                        question.question
                      }
                    </h3>

                    {required && (
                      <span className="required-label">
                        REQUIRED
                      </span>
                    )}

                    {/* =======================================
                        RATING 1–5
                    ======================================= */}

                    {type ===
                      "rating" && (
                      <div className="rating-options">

                        {[
                          1,
                          2,
                          3,
                          4,
                          5,
                        ].map(
                          (
                            rating
                          ) => (

                            <button
                              key={
                                rating
                              }
                              type="button"
                              className={
                                answers[
                                  question
                                    .id
                                ] ===
                                rating
                                  ? "rating-button selected"
                                  : "rating-button"
                              }
                              onClick={() =>
                                handleAnswer(
                                  question.id,
                                  rating
                                )
                              }
                            >

                              <span>
                                {
                                  rating
                                }
                              </span>

                              <small>
                                {rating ===
                                1
                                  ? "Poor"
                                  : rating ===
                                    2
                                  ? "Fair"
                                  : rating ===
                                    3
                                  ? "Average"
                                  : rating ===
                                    4
                                  ? "Good"
                                  : "Excellent"}
                              </small>

                            </button>

                          )
                        )}

                      </div>
                    )}

                    {/* =======================================
                        YES / NO
                    ======================================= */}

                    {(
                      type ===
                        "yesno" ||
                      type ===
                        "boolean"
                    ) && (
                      <div className="poll-options">

                        {[
                          "Yes",
                          "No",
                        ].map(
                          (
                            option
                          ) => (

                            <button
                              key={
                                option
                              }
                              type="button"
                              className={
                                answers[
                                  question
                                    .id
                                ] ===
                                option
                                  ? "poll-option selected"
                                  : "poll-option"
                              }
                              onClick={() =>
                                handleAnswer(
                                  question.id,
                                  option
                                )
                              }
                            >

                              <span>
                                {answers[
                                  question
                                    .id
                                ] ===
                                option
                                  ? "●"
                                  : "○"}
                              </span>

                              {
                                option
                              }

                            </button>

                          )
                        )}

                      </div>
                    )}

                    {/* =======================================
                        CHOICE
                    ======================================= */}

                    {(
                      type ===
                        "choice" ||
                      type ===
                        "multiplechoice" ||
                      type ===
                        "select"
                    ) && (
                      <div className="poll-options">

                        {(
                          question.options ||
                          []
                        ).map(
                          (
                            option
                          ) => (

                            <button
                              key={
                                option
                              }
                              type="button"
                              className={
                                answers[
                                  question
                                    .id
                                ] ===
                                option
                                  ? "poll-option selected"
                                  : "poll-option"
                              }
                              onClick={() =>
                                handleAnswer(
                                  question.id,
                                  option
                                )
                              }
                            >

                              <span>
                                {answers[
                                  question
                                    .id
                                ] ===
                                option
                                  ? "●"
                                  : "○"}
                              </span>

                              {
                                option
                              }

                            </button>

                          )
                        )}

                      </div>
                    )}

                    {/* =======================================
                        TEXT
                    ======================================= */}

                    {(
                      type ===
                        "text" ||
                      type ===
                        "textarea" ||
                      type ===
                        "shorttext"
                    ) && (
                      <textarea
                        className="survey-textarea"
                        value={
                          answers[
                            question
                              .id
                          ] || ""
                        }
                        onChange={(
                          event
                        ) =>
                          handleAnswer(
                            question.id,
                            event
                              .target
                              .value
                          )
                        }
                        placeholder="Type your answer..."
                        rows="4"
                      />
                    )}

                  </div>
                );
              }
            )}

          </div>

          {/* =================================================
              ANSWER STATUS
          ================================================= */}

          <div className="survey-answer-status">

            {
              Object.keys(
                answers
              ).length
            }{" "}
            of{" "}
            {
              questions.length
            }{" "}
            answered

          </div>

          {/* =================================================
              ERROR
          ================================================= */}

          {error && (
            <div className="survey-error">
              {error}
            </div>
          )}

          {/* =================================================
              SUBMIT
          ================================================= */}

          <button
            type="button"
            className="primary-button submit-survey-button"
            disabled={
              !allRequiredAnswered ||
              submitting ||
              questions.length ===
                0
            }
            onClick={
              handleSubmit
            }
          >
            {submitting
              ? "SUBMITTING..."
              : "SUBMIT ALL RESPONSES →"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;