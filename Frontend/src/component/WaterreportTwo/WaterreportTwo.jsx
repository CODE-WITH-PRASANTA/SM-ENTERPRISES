import React, { useMemo, useState } from "react";
import {
  Search,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Filter,
  RefreshCw,
} from "lucide-react";
import "./WaterreportTwo.css";

const districts = [
  {
    name: "Angul",
    samples: 42,
    hard: 1,
    hardPercent: 2.38,
    region: "Central Odisha",
    source: "Mahanadi basin groundwater, local borewells and surface-water supply.",
    tdsNote: "High electrical conductivity recorded at Barhabahal, Bhogabereni and Purnakot.",
    chloride: "265–392 mg/L at the listed high-chloride locations.",
    hotspot: "Barhabahal, Bhogabereni, Purnakot",
    needs: "Water testing; consider RO only if TDS or dissolved contaminants exceed limits.",
    risk: "Check",
  },
  {
    name: "Balangir",
    samples: 65,
    hard: 0,
    hardPercent: 0,
    region: "Western Odisha",
    source: "Groundwater from weathered and fractured hard-rock aquifers.",
    tdsNote: "High electrical conductivity recorded at Randa, Puintala.",
    chloride: "264–420 mg/L at listed high-chloride locations.",
    hotspot: "Randa, Burda",
    needs: "Test TDS, chloride and fluoride before selecting treatment.",
    risk: "Check",
  },
  {
    name: "Baleshwar",
    samples: 37,
    hard: 1,
    hardPercent: 2.7,
    region: "Coastal Odisha",
    source: "Coastal alluvial groundwater, borewells and piped supply.",
    tdsNote: "High electrical conductivity recorded at Basta and Jamadeipur.",
    chloride: "316–657 mg/L at listed high-chloride locations.",
    hotspot: "Basta, Jamadeipur, Bankisial, Kansa",
    needs: "Test for salinity and chloride; RO may be appropriate for high-TDS sources.",
    risk: "High",
  },
  {
    name: "Bargarh",
    samples: 63,
    hard: 5,
    hardPercent: 7.94,
    region: "Western Odisha",
    source: "Groundwater from hard-rock formations and Mahanadi basin areas.",
    tdsNote: "High electrical conductivity recorded at Baghapalli and Gaisilet.",
    chloride: "264–473 mg/L at listed high-chloride locations.",
    hotspot: "Baghapalli, Gaisilet, Remenda, Shukutapali",
    needs: "Check TDS, hardness and chloride; consider RO or softening based on test results.",
    risk: "High",
  },
  {
    name: "Boudh",
    samples: 50,
    hard: 0,
    hardPercent: 0,
    region: "Central Odisha",
    source: "Mahanadi basin and inland groundwater sources.",
    tdsNote: "High electrical conductivity recorded at Badhigaon.",
    chloride: "251–313 mg/L at listed high-chloride locations.",
    hotspot: "Badhigaon, Ghantapada-I, Kamira",
    needs: "Check TDS and chloride; choose UV/UF or RO according to laboratory results.",
    risk: "Check",
  },
  {
    name: "Bhadrak",
    samples: 20,
    hard: 5,
    hardPercent: 25,
    region: "Coastal Odisha",
    source: "Coastal alluvial aquifers, borewells and piped supply.",
    tdsNote: "High electrical conductivity recorded at Kenduapada and Tihidi.",
    chloride: "283–460 mg/L at listed high-chloride locations.",
    hotspot: "Kenduapada, Tihidi, Dhamnagar",
    needs: "Test hardness and salinity; RO or softening may be needed depending on results.",
    risk: "High",
  },
  {
    name: "Cuttack",
    samples: 54,
    hard: 0,
    hardPercent: 0,
    region: "Central Coastal Odisha",
    source: "Mahanadi and Kathajodi river systems, piped supply and local borewells.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Cuttack urban and peri-urban groundwater should be tested by source.",
    needs: "UV/UF for microbiological protection where needed; RO only after TDS testing.",
    risk: "Normal",
  },
  {
    name: "Deogarh",
    samples: 11,
    hard: 0,
    hardPercent: 0,
    region: "Northern Odisha",
    source: "Inland hard-rock groundwater and local surface-water sources.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "Kondal recorded 280 mg/L chloride.",
    hotspot: "Kondal",
    needs: "Test TDS, hardness and microbial quality before selecting a purifier.",
    risk: "Check",
  },
  {
    name: "Dhenkanal",
    samples: 34,
    hard: 2,
    hardPercent: 5.88,
    region: "Central Odisha",
    source: "Borewells and groundwater in Mahanadi basin and inland formations.",
    tdsNote: "High electrical conductivity recorded at Bhuban.",
    chloride: "420–475 mg/L at listed high-chloride locations.",
    hotspot: "Bhuban, Kamakyanagar",
    needs: "Check TDS, hardness and chloride; RO may be suitable for high-TDS sources.",
    risk: "High",
  },
  {
    name: "Gajapati",
    samples: 34,
    hard: 0,
    hardPercent: 0,
    region: "Southern Odisha",
    source: "Hilly terrain, fractured-rock groundwater and local springs.",
    tdsNote: "High electrical conductivity recorded at K Sitapur.",
    chloride: "254–278 mg/L at listed high-chloride locations.",
    hotspot: "K Sitapur, Garabandh, Kantragada",
    needs: "Test source-specific water quality; UV/UF or RO depending on results.",
    risk: "Check",
  },
  {
    name: "Ganjam",
    samples: 85,
    hard: 15,
    hardPercent: 17.65,
    region: "Southern Coastal Odisha",
    source: "Coastal aquifers, borewells, river systems and municipal supply.",
    tdsNote: "Tanganapally recorded the highest TDS in the state report; high EC also at Gopalpur, Haldiapadar and Rambha.",
    chloride: "251–451 mg/L at listed high-chloride locations.",
    hotspot: "Tanganapally, Gopalpur, Haldiapadar, Rambha, Surlaroad",
    needs: "Test TDS, hardness and salinity. RO may be required for high-TDS borewell sources.",
    risk: "High",
  },
  {
    name: "Jagatsinghpur",
    samples: 7,
    hard: 0,
    hardPercent: 0,
    region: "Coastal Odisha",
    source: "Coastal alluvial groundwater, river-influenced sources and piped supply.",
    tdsNote: "High electrical conductivity recorded at Bhutamundai.",
    chloride: "442 mg/L at Bhutamundai.",
    hotspot: "Bhutamundai",
    needs: "Check salinity, TDS and chloride, particularly for coastal borewells.",
    risk: "High",
  },
  {
    name: "Jajpur",
    samples: 30,
    hard: 0,
    hardPercent: 0,
    region: "Northern Coastal Odisha",
    source: "Brahmani and Baitarani basin groundwater and local borewells.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "277 mg/L at Kalamatia.",
    hotspot: "Kalamatia",
    needs: "Test borewell water for TDS, iron, hardness and microbial contamination.",
    risk: "Check",
  },
  {
    name: "Jharsuguda",
    samples: 13,
    hard: 0,
    hardPercent: 0,
    region: "Western Odisha",
    source: "Inland groundwater in an industrial and mining-influenced region.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Test individual sources around industrial and mining areas.",
    needs: "Test iron, TDS and relevant chemical parameters before treatment selection.",
    risk: "Check",
  },
  {
    name: "Kalahandi",
    samples: 31,
    hard: 1,
    hardPercent: 3.23,
    region: "Western Odisha",
    source: "Hard-rock groundwater, local rivers and borewell sources.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "250–280 mg/L at listed high-chloride locations.",
    hotspot: "Bijamara, Mahichala",
    needs: "Test TDS, hardness and fluoride before selecting UV/UF or RO.",
    risk: "Check",
  },
  {
    name: "Kandhamal",
    samples: 29,
    hard: 0,
    hardPercent: 0,
    region: "Southern Inland Odisha",
    source: "Hilly hard-rock aquifers, springs and local groundwater.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Test local spring and borewell sources individually.",
    needs: "Microbial testing is important for spring and untreated surface sources.",
    risk: "Normal",
  },
  {
    name: "Kendrapara",
    samples: 25,
    hard: 4,
    hardPercent: 16,
    region: "Coastal Odisha",
    source: "Coastal alluvial groundwater, river-influenced sources and borewells.",
    tdsNote: "High electrical conductivity recorded at Barua, Chadeiguan and Mahakalpara.",
    chloride: "279–304 mg/L at listed high-chloride locations.",
    hotspot: "Barua, Chadeiguan, Mahakalpara",
    needs: "Test TDS, chloride and hardness; RO may be appropriate for saline sources.",
    risk: "High",
  },
  {
    name: "Kendujhar",
    samples: 63,
    hard: 0,
    hardPercent: 0,
    region: "Northern Odisha",
    source: "Hard-rock aquifers and groundwater in mineral-rich geological formations.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Test iron and other source-specific minerals in borewell water.",
    needs: "Iron removal may be needed after testing; UV/UF depends on microbial quality.",
    risk: "Check",
  },
  {
    name: "Khordha",
    samples: 67,
    hard: 1,
    hardPercent: 1.49,
    region: "Central Coastal Odisha",
    source: "Urban piped supply, borewells and groundwater in coastal alluvial and inland formations.",
    tdsNote: "Kuha recorded EC of 3250 µS/cm; Odakhanda-DW recorded 2267 µS/cm.",
    chloride: "Kuha recorded 610 mg/L chloride; other listed locations include Bandha Square and Odakhanda.",
    hotspot: "Kuha, Odakhanda, Bandha Square",
    needs: "Test individual borewells for TDS, chloride and hardness. RO may be required for high-TDS sources.",
    risk: "High",
  },
  {
    name: "Koraput",
    samples: 45,
    hard: 0,
    hardPercent: 0,
    region: "Southern Odisha",
    source: "Eastern Ghats hard-rock aquifers, springs and local groundwater.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Test local sources for fluoride and other mineral parameters.",
    needs: "UV/UF for microbial risks where applicable; chemical treatment based on test results.",
    risk: "Normal",
  },
  {
    name: "Malkangiri",
    samples: 13,
    hard: 0,
    hardPercent: 0,
    region: "Southern Odisha",
    source: "Inland groundwater, fractured-rock aquifers and local surface sources.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Test individual sources, especially untreated surface and spring water.",
    needs: "Microbial testing and disinfection where required.",
    risk: "Normal",
  },
  {
    name: "Mayurbhanj",
    samples: 98,
    hard: 1,
    hardPercent: 1.02,
    region: "Northern Odisha",
    source: "Hard-rock aquifers, river systems and local borewell sources.",
    tdsNote: "High electrical conductivity recorded at Gambharia.",
    chloride: "254–337 mg/L at listed high-chloride locations.",
    hotspot: "Gambharia, Satkosia",
    needs: "Test TDS, iron and hardness before selecting a purifier.",
    risk: "Check",
  },
  {
    name: "Nabarangpur",
    samples: 23,
    hard: 0,
    hardPercent: 0,
    region: "Southern Inland Odisha",
    source: "Inland hard-rock groundwater and local river-fed sources.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Test local borewell and spring sources individually.",
    needs: "UV/UF for microbial concerns; RO only if chemical testing supports it.",
    risk: "Normal",
  },
  {
    name: "Nayagarh",
    samples: 43,
    hard: 1,
    hardPercent: 2.33,
    region: "Central Odisha",
    source: "Inland groundwater, local river systems and borewells.",
    tdsNote: "High electrical conductivity recorded at Mahipur.",
    chloride: "252–352 mg/L at listed high-chloride locations.",
    hotspot: "Mahipur, Andapali",
    needs: "Test TDS and hardness; choose RO or UV/UF according to the source.",
    risk: "Check",
  },
  {
    name: "Nuapada",
    samples: 23,
    hard: 0,
    hardPercent: 0,
    region: "Western Odisha",
    source: "Hard-rock groundwater and inland borewell sources.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Fluoride above 1 mg/L recorded at several locations including Dharambandah, Kurumpuri, Loharpalli, Potora, Ranipur, Sahipala, Somarsingh and Tarbod.",
    needs: "Test fluoride before choosing treatment; use a certified fluoride-removal system if required.",
    risk: "High",
  },
  {
    name: "Puri",
    samples: 74,
    hard: 2,
    hardPercent: 2.7,
    region: "Coastal Odisha",
    source: "Coastal alluvial groundwater, piped supply and borewells.",
    tdsNote: "High electrical conductivity recorded at Tulasichoura-Malatipatapur and other Puri Sadar sites.",
    chloride: "257–495 mg/L at listed high-chloride locations.",
    hotspot: "Astaranga, Budhiabar, Chandanpur, Tulasichoura, Kashi Jagannathpur",
    needs: "Test coastal borewells for TDS and chloride; RO may be suitable for saline sources.",
    risk: "High",
  },
  {
    name: "Rayagada",
    samples: 16,
    hard: 0,
    hardPercent: 0,
    region: "Southern Odisha",
    source: "Eastern Ghats hard-rock aquifers and fractured-rock groundwater.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Test source-specific mineral quality in borewells and springs.",
    needs: "Test fluoride, iron and microbial quality before selecting treatment.",
    risk: "Normal",
  },
  {
    name: "Sambalpur",
    samples: 66,
    hard: 0,
    hardPercent: 0,
    region: "Western Odisha",
    source: "Mahanadi basin, Hirakud reservoir-influenced supply and borewells.",
    tdsNote: "High electrical conductivity recorded at Bausenmura.",
    chloride: "275–322 mg/L at listed high-chloride locations.",
    hotspot: "Bausenmura, Bad Sahir, Bamra, Jhargulanda",
    needs: "Test TDS, fluoride and hardness. Fluoride removal may be needed at affected sources.",
    risk: "High",
  },
  {
    name: "Subarnapur",
    samples: 49,
    hard: 3,
    hardPercent: 6.12,
    region: "Western Odisha",
    source: "Mahanadi basin groundwater and inland borewell sources.",
    tdsNote: "High electrical conductivity recorded at Chandajhuri and Phulmuthi.",
    chloride: "282–562 mg/L at listed high-chloride locations.",
    hotspot: "Chandajhuri, Phulmuthi, Baghahandi, Karlajuri, Tebhapadar",
    needs: "Test chloride, TDS and hardness before selecting RO or other treatment.",
    risk: "High",
  },
  {
    name: "Sundargarh",
    samples: 73,
    hard: 0,
    hardPercent: 0,
    region: "Northern Western Odisha",
    source: "Hard-rock groundwater, mineral-bearing formations and local surface supply.",
    tdsNote: "No high-EC location listed in CGWB Table 3 for this district.",
    chloride: "No location above the listed chloride threshold in the report table.",
    hotspot: "Fluoride above 1 mg/L recorded at Balijori and Basanti Colony.",
    needs: "Test fluoride and iron in local sources; choose certified treatment based on results.",
    risk: "Check",
  },
];

const regions = [...new Set(districts.map((item) => item.region))].sort();

const totalSamples = districts.reduce((sum, item) => sum + item.samples, 0);
const totalHardSamples = districts.reduce((sum, item) => sum + item.hard, 0);

const formatNumber = (value) => value.toLocaleString("en-IN");

const riskInfo = {
  High: { label: "Higher concern", className: "wr-risk-high" },
  Check: { label: "Test source", className: "wr-risk-check" },
  Normal: { label: "No listed hotspot", className: "wr-risk-normal" },
};

const treatments = [
  {
    band: "wr-band-green",
    title: "UV Purifier",
    subtitle: "Microbial disinfection",
    text: "Helps inactivate microorganisms. It does not remove dissolved salts, TDS, hardness or chemical contaminants.",
  },
  {
    band: "wr-band-blue",
    title: "UF Purifier",
    subtitle: "Physical filtration",
    text: "Helps remove suspended particles and certain microorganisms. It does not remove dissolved salts or reduce TDS.",
  },
  {
    band: "wr-band-yellow",
    title: "RO Purifier",
    subtitle: "Dissolved contaminants",
    text: "Can reduce dissolved salts and several chemical contaminants. Consider it when water testing indicates a need.",
  },
  {
    band: "wr-band-red",
    title: "Iron / Fluoride Treatment",
    subtitle: "Targeted filtration",
    text: "Requires suitable certified media or treatment technology selected for the contaminant and its measured concentration.",
  },
];

function DistrictCard({ district, isExpanded, onToggle }) {
  const risk = riskInfo[district.risk];
  const panelId = `wr-panel-${district.name}`;

  return (
    <article className="wr-district-card">
      <div className="wr-district-card-top">
        <div>
          <span className="wr-district-region">{district.region}</span>
          <h3>{district.name}</h3>
        </div>
        <span className={`wr-risk-badge ${risk.className}`}>{risk.label}</span>
      </div>

      <div className="wr-district-stats">
        <div>
          <span>CGWB samples</span>
          <strong>{district.samples}</strong>
        </div>
        <div>
          <span>Hardness above 600</span>
          <strong>
            {district.hard} ({district.hardPercent}%)
          </strong>
        </div>
      </div>

      <div className="wr-district-short-info">
        <p>
          <strong>Water source:</strong> {district.source}
        </p>
        <p>
          <strong>Water quality:</strong> {district.tdsNote}
        </p>
      </div>

      <button
        type="button"
        className="wr-district-expand"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={panelId}
      >
        {isExpanded ? "Hide full details" : "View full water details"}
        {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {isExpanded && (
        <div className="wr-district-details" id={panelId}>
          <div>
            <span>Documented locations</span>
            <p>{district.hotspot}</p>
          </div>
          <div>
            <span>Chloride information</span>
            <p>{district.chloride}</p>
          </div>
          <div>
            <span>Recommended testing and treatment</span>
            <p>{district.needs}</p>
          </div>
          <div>
            <span>Hardness result</span>
            <p>
              {district.hard} out of {district.samples} samples exceeded 600
              mg/L hardness. This is a sample result, not a statement about
              every household in the district.
            </p>
          </div>
        </div>
      )}
    </article>
  );
}

function WaterreportTwo() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All Regions");
  const [riskFilter, setRiskFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [sortBy, setSortBy] = useState("name");

  const filteredDistricts = useMemo(() => {
    const term = search.trim().toLowerCase();

    const result = districts.filter((district) => {
      const matchesSearch = [
        district.name,
        district.region,
        district.hotspot,
        district.tdsNote,
        district.chloride,
      ].some((value) => value.toLowerCase().includes(term));

      const matchesRegion =
        region === "All Regions" || district.region === region;

      const matchesRisk = riskFilter === "All" || district.risk === riskFilter;

      return matchesSearch && matchesRegion && matchesRisk;
    });

    return result.sort((a, b) => {
      if (sortBy === "samples") return b.samples - a.samples;
      if (sortBy === "hardness") return b.hardPercent - a.hardPercent;
      return a.name.localeCompare(b.name);
    });
  }, [search, region, riskFilter, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setRegion("All Regions");
    setRiskFilter("All");
    setSortBy("name");
    setExpanded(null);
  };

  return (
    <main className="wr-page wr-odisha-page">
      {/* HERO */}
      <section className="wr-hero">
        <div className="wr-container">
          <span className="wr-eyebrow">ODISHA WATER REPORT</span>
          <h1>Know Your Water Before You Choose a Purifier</h1>
          <p>
            Explore district-wise groundwater results from the CGWB 2022–2023
            report and find out what to test at your own water source.
          </p>
          <div className="wr-hero-stats">
            <span>{districts.length} districts</span>
            <span>{formatNumber(totalSamples)} samples</span>
            <span>{totalHardSamples} above hardness limit</span>
          </div>
        </div>
      </section>

      {/* DISTRICT DATA */}
      <section className="wr-summary-section wr-district-section">
        <div className="wr-container">
          <div className="wr-section-heading">
            <span className="wr-eyebrow">
              {districts.length} DISTRICTS • DISTRICT-WISE DATA
            </span>
            <h2>Explore Water Quality by District</h2>
            <p>
              Search any Odisha district to view its groundwater sample count,
              measured hardness exceedances, documented water-quality locations
              and practical treatment considerations.
            </p>
          </div>

          <div className="wr-district-filters">
            <div className="wr-search-box">
              <Search size={19} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search district, region or locality..."
                aria-label="Search districts"
              />
            </div>

            <div className="wr-filter-control">
              <Filter size={17} />
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                aria-label="Filter by region"
              >
                <option value="All Regions">All Regions</option>
                {regions.map((item) => (
                  <option value={item} key={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="wr-filter-control">
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                aria-label="Filter by water concern"
              >
                <option value="All">All water profiles</option>
                <option value="High">Higher concern locations</option>
                <option value="Check">Testing recommended</option>
                <option value="Normal">No listed hotspot</option>
              </select>
            </div>

            <div className="wr-filter-control">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort districts"
              >
                <option value="name">Sort: District name</option>
                <option value="samples">Sort: Sample count</option>
                <option value="hardness">Sort: Hardness percentage</option>
              </select>
            </div>

            <button
              type="button"
              className="wr-reset-button"
              onClick={resetFilters}
            >
              <RefreshCw size={15} />
              Reset
            </button>
          </div>

          <div className="wr-results-count" role="status">
            Showing <strong>{filteredDistricts.length}</strong> of{" "}
            {districts.length} districts
          </div>

          <div className="wr-district-grid">
            {filteredDistricts.map((district) => (
              <DistrictCard
                key={district.name}
                district={district}
                isExpanded={expanded === district.name}
                onToggle={() =>
                  setExpanded(
                    expanded === district.name ? null : district.name
                  )
                }
              />
            ))}
          </div>

          {filteredDistricts.length === 0 && (
            <div className="wr-empty-results">
              <Search size={30} />
              <h3>No matching district found</h3>
              <p>Try another district name or change your filters.</p>
              <button type="button" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PURIFIER GUIDANCE */}
      <section className="wr-tds-section">
        <div className="wr-container">
          <div className="wr-section-heading">
            <span className="wr-eyebrow">WATER TREATMENT GUIDE</span>
            <h2>Which Water Purifier May Be Suitable?</h2>
            <p>
              Treatment should be selected using a laboratory test of the
              actual household water source. District names alone cannot
              determine the correct purifier.
            </p>
          </div>

          <div className="wr-tds-grid">
            {treatments.map((item) => (
              <article
                className={`wr-tds-card ${item.band}`}
                key={item.title}
              >
                <h3>{item.title}</h3>
                <h4>{item.subtitle}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="wr-note">
            <ShieldCheck size={21} />
            <p>
              Always test TDS, hardness, pH, iron, fluoride, nitrate and
              microbiological quality as appropriate. A water purifier is not a
              substitute for testing or safe water storage.
            </p>
          </div>
        </div>
      </section>

      {/* SOURCE AND METHODOLOGY */}
      <section className="wr-summary-section">
        <div className="wr-container">
          <div className="wr-section-heading">
            <span className="wr-eyebrow">DATA SOURCE & METHODOLOGY</span>
            <h2>Where This Information Comes From</h2>
          </div>

          <div className="wr-source-card">
            <h3>Central Ground Water Board (CGWB)</h3>
            <p>
              Groundwater Quality Year Book of the Odisha State, 2022–2023.
              The report records 1,283 groundwater samples collected in April
              2022 across 30 districts.
            </p>

            <ul>
              <li>District sample counts: CGWB Table 1.</li>
              <li>Statewide TDS and hardness ranges: CGWB Table 2.</li>
              <li>High electrical conductivity locations: CGWB Table 3.</li>
              <li>High chloride locations: CGWB Table 5.</li>
              <li>District-wise hardness exceedances: CGWB Table 11.</li>
              <li>
                Drinking-water comparison: BIS IS 10500:2012, as referenced by
                the CGWB report.
              </li>
            </ul>

            <p className="wr-source-warning">
              <strong>Data limitation:</strong> District-wise TDS averages and
              residual chlorine readings are not presented in this component as
              measured district values. The TDS range and median are statewide
              results. A location listed as a hotspot does not mean the entire
              district has the same water quality. These historical monitoring
              results should not be treated as a live water test or a current
              municipal supply guarantee.
            </p>

            <a
              href="https://www.cgwb.gov.in/cgwbpnm/public/uploads/documents/1708002328801055551file.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="wr-source-link"
            >
              Read Official CGWB Odisha Groundwater Quality Report
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="wr-cta-section">
        <div className="wr-container">
          <div className="wr-cta-box">
            <div className="wr-cta-content">
              <span>NEED HELP WITH YOUR WATER?</span>
              <h2>Get Your Water Tested Before Choosing a Purifier</h2>
              <p>
                Water quality can vary between two borewells in the same
                locality. Get your source tested to identify the right
                treatment solution.
              </p>
            </div>

            <a
              className="wr-cta-button"
              href="https://wa.me/919668738265?text=Hello%2C%20I%20need%20help%20with%20water%20testing%20and%20purifier%20selection."
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact SM Enterprises
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default WaterreportTwo;