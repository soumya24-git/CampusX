
import { useCallback, useMemo, useState } from "react";
import { buildings } from "./data/buildings";
import type { CampusBuilding } from "./types/campus";
import "./App.css";
import "./styles/campus-theme.css";
import CampusScene from "./components/3d/CampusScene";
import IntroScreen from "./components/ui/IntroScreen";

const categories = [
  "All",
  "Academic",
  "Events",
  "Student Facilities",
] as const;

type CategoryFilter = (typeof categories)[number];

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilter>("All");

  const [selectedBuilding, setSelectedBuilding] =
    useState<CampusBuilding | null>(null);

  const filteredBuildings = useMemo(() => {
    return buildings.filter((building) => {
      const matchesSearch = building.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesCategory =
        categoryFilter === "All" ||
        building.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [search, categoryFilter]);

  if (!introFinished) {
    return <IntroScreen onComplete={handleIntroComplete} />;
  }

  return (
    <main className="campus-app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">CX</div>
          <div>
            <h1>CampusX</h1>
            <span>DSATM Campus Explorer</span>
          </div>
        </div>

        <nav className="top-nav">
          <a href="#explore">Explore</a>
          <a href="#directory">Buildings</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="welcome-section" id="explore">
        <div className="welcome-copy">
          <p
            className="eyebrow"
            style={{
              fontSize: "clamp(15px, 1.35vw, 20px)",
              fontWeight: 800,
              lineHeight: 1.5,
              letterSpacing: "2px",
              marginBottom: "28px",
              color: "#D8754E",
            }}
          >
            DAYANANDA SAGAR ACADEMY OF
            <br />
            TECHNOLOGY & MANAGEMENT
          </p>

          <h2
            style={{
              fontSize: "clamp(36px, 4vw, 54px)",
              lineHeight: 1.12,
              fontWeight: 700,
            }}
          >
            Explore your campus
            <br />
            in 3D.
          </h2>

          <p className="welcome-text">
            Discover campus buildings, facilities and important locations
            through an interactive campus experience.
          </p>

          <a className="explore-button" href="#directory">
            Explore buildings <span>→</span>
          </a>
        </div>

        {/* DSATM Campus Entrance Photograph */}
        <div
          className="welcome-art"
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "22px",
            minHeight: "320px",
            aspectRatio: "1.35 / 1",
            background: "#3985A8",
            border: "2px solid rgba(244, 241, 233, 0.65)",
            boxShadow:
              "0 18px 45px rgba(0,0,0,0.25), 0 0 22px rgba(57,133,168,0.25)",
          }}
        >
          <img
            src="/campus-entrance.png"
            alt="Main entrance of Dayananda Sagar Academy of Technology and Management, Bengaluru"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              minHeight: "320px",
              objectFit: "cover",
              objectPosition: "center",
              filter: "saturate(1.08) contrast(1.04)",
              transition: "transform 0.5s ease",
            }}
            onMouseOver={(event) => {
              event.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseOut={(event) => {
              event.currentTarget.style.transform = "scale(1)";
            }}
          />

          <div
            className="art-label"
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              padding: "18px 22px",
              background: "#D6B89A",
              color: "#153D56",
              fontWeight: 800,
              letterSpacing: "0.5px",
              borderTopLeftRadius: "14px",
            }}
          >
            DSATM · BENGALURU
          </div>
        </div>
      </section>

      <section className="campus-view-section">
        <div className="campus-view-heading">
          <p className="eyebrow">INTERACTIVE 3D EXPERIENCE</p>
          <h2>Explore DSATM Campus</h2>
          <p>Rotate, zoom and select campus buildings.</p>
        </div>

        <CampusScene
          selectedId={selectedBuilding?.id ?? null}
          onBuildingSelect={(id) => {
            const building = buildings.find((item) => item.id === id);
            if (building) setSelectedBuilding(building);
          }}
        />
      </section>

      <section className="workspace" id="directory">
        <div className="directory-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CAMPUS DIRECTORY</p>
              <h2>Explore locations</h2>
            </div>

            <span className="building-count">
              {filteredBuildings.length}{" "}
              {filteredBuildings.length === 1 ? "location" : "locations"}
            </span>
          </div>

          <input
            className="search-input"
            type="search"
            placeholder="Search buildings..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              margin: "16px 0",
            }}
          >
            {categories.map((category) => {
              const isActive = categoryFilter === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategoryFilter(category)}
                  aria-pressed={isActive}
                  style={{
                    padding: "9px 15px",
                    borderRadius: "20px",
                    border: isActive
                      ? "1px solid #153D56"
                      : "1px solid #D6B89A",
                    background: isActive ? "#153D56" : "#FFFFFF",
                    color: isActive ? "#FFFFFF" : "#536773",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="building-list">
            {filteredBuildings.map((building) => (
              <button
                className={`building-item ${
                  selectedBuilding?.id === building.id ? "selected" : ""
                }`}
                key={building.id}
                onClick={() => setSelectedBuilding(building)}
                type="button"
              >
                <span className="building-symbol">⌂</span>

                <span className="building-item-text">
                  <strong>{building.name}</strong>
                  <small>{building.category}</small>
                </span>

                <span className="building-arrow">→</span>
              </button>
            ))}

            {filteredBuildings.length === 0 && (
              <p className="empty-message">
                No matching locations found.
              </p>
            )}
          </div>
        </div>

        <div className="details-panel">
          {selectedBuilding ? (
            <>
              <p className="eyebrow">LOCATION INFORMATION</p>

              <span className="detail-symbol">⌂</span>

              <h2>{selectedBuilding.name}</h2>

              <span className="category-tag">
                {selectedBuilding.category}
              </span>

              <p className="detail-description">
                {selectedBuilding.description}
              </p>

              <div className="detail-section">
                <h3>Departments</h3>
                <p>
                  {selectedBuilding.departments.length > 0
                    ? selectedBuilding.departments.join(", ")
                    : "Information to be added"}
                </p>
              </div>

              <div className="detail-section">
                <h3>Facilities</h3>

                <div className="facility-list">
                  {selectedBuilding.facilities.map((facility) => (
                    <span className="facility-tag" key={facility}>
                      {facility}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h3>Number of floors</h3>
                <p>
                  {selectedBuilding.floors ?? "Information to be added"}
                </p>
              </div>

              <button
                className="clear-button"
                onClick={() => setSelectedBuilding(null)}
                type="button"
              >
                Clear selection
              </button>
            </>
          ) : (
            <div className="empty-details">
              <span className="empty-icon">⌖</span>
              <h2>Select a location</h2>
              <p>
                Choose a building from the directory to view its information.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer id="about">
        <span>CampusX</span>
        <span>
          Interactive 3D Campus Visualization · DSATM Bengaluru
        </span>
      </footer>
    </main>
  );
}

export default App;
