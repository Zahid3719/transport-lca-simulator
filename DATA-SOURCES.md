# Data sources and licences

Model v1.3 · Data 2026-11b

This tool relies only on openly licensed data: Canadian **Open Government Licence**, **U.S. Government public-domain** works, and **Creative Commons** research. Values with no open source are marked **Assumption** and can be edited in the tool.

> Contains information licensed under the Open Government Licence – Canada.

## Sources

- **ECCC** — Environment and Climate Change Canada — Emission Factors and Reference Values (federal GHG offset system): Table 5.4 grid electricity consumption intensity; Table 4.4 refined petroleum product combustion factors (2024–2025). https://www.canada.ca/en/environment-climate-change/services/climate-change/pricing-pollution-how-it-will-work/output-based-pricing-system/federal-greenhouse-gas-offset-system/emission-factors-reference-values.html  
  Licence: Open Government Licence – Canada 2.0. Contains information licensed under the Open Government Licence – Canada.
- **CFR** — Clean Fuel Regulations (SOR/2022-140): Schedule 2 energy densities (gasoline 34.69 MJ/L, diesel 38.65 MJ/L) and 2016 baseline carbon intensities (gasoline 95, diesel 93 g CO₂e/MJ) (2022, current to 2026). https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-140/  
  Licence: Federal law of Canada — reproduction permitted (Reproduction of Federal Law Order). Source: Justice Laws Website, Government of Canada.
- **EPA eGRID** — U.S. EPA — Emissions & Generation Resource Integrated Database (eGRID2023, rev. 2): subregion total output CO₂e emission rates (2025). https://www.epa.gov/egrid/summary-data  
  Licence: U.S. Government work (public domain); EPA states eGRID may be used commercially and non-commercially. U.S. EPA (2025). Emissions & Generation Resource Integrated Database (eGRID), 2023.
- **EPA** — U.S. EPA — Power Profiler: Terms, Calculations and Data Sources (grid gross loss 5.0%) (2025). https://www.epa.gov/system/files/documents/2024-04/power-profiler-terms-calculations-and-data-sources.pdf  
  Licence: U.S. Government work (public domain). U.S. EPA, Power Profiler documentation.
- **DOE** — U.S. DOE Vehicle Technologies Office — Program Record: Details for the Light Duty Vehicle GHG Life Cycle Assessment Fact Sheet (small SUVs: 26.5 mpg gasoline; 114 MPGe, 90 kWh EV; 183,363 lifetime miles). Values produced by DOE with Argonne National Laboratory’s R&D GREET 2023 (2024). https://www.energy.gov/sites/default/files/2025-01/EERE_DAS-T_Record_GREET_LDV_Fact_Sheet_FINAL.pdf  
  Licence: U.S. Government work (public domain). U.S. Department of Energy (2024); underlying model: R&D GREET 2023, Argonne National Laboratory.
- **DOE** — U.S. DOE — Fact of the Week #1357: small electric SUV life-cycle GHG (battery production ≈ 30 g CO₂e/mile over 183,363 miles). Values from R&D GREET 2023 (2024). https://www.energy.gov/node/4844141  
  Licence: U.S. Government work (public domain). U.S. Department of Energy (2024); underlying model: R&D GREET 2023, Argonne National Laboratory.
- **DOE AFDC** — U.S. DOE Alternative Fuels Data Center — Average Fuel Economy by Major Vehicle Category (FHWA Highway Statistics 2024 and others; in gasoline-gallon equivalents) (2026). https://afdc.energy.gov/data/10310  
  Licence: U.S. Government work (public domain). U.S. DOE Alternative Fuels Data Center.
- **Hirz & Nguyen 2022** — Hirz, M.; Nguyen, T.T. Life-Cycle CO₂-Equivalent Emissions of Cars Driven by Conventional and Electric Propulsion Systems. World Electric Vehicle Journal 13(4):61 (C-segment cars: ICE ≈ 7.5 t, HEV 9.0 t, BEV 14.0 t incl. 7.0 t battery) (2022). https://doi.org/10.3390/wevj13040061  
  Licence: CC BY 4.0. © 2022 the authors, licensed under CC BY 4.0.
- **Future Transp. 2025** — CO₂e Life-Cycle Assessment: Twin Comparison of Battery–Electric and Diesel Heavy-Duty Tractor Units with Real-World Data. Future Transportation 5(1):12, Hamburg University of Technology (diesel tractor 21.1 t; BEV tractor 60.6 t incl. 34.1 t for a 540 kWh battery; 25.08 L vs 113.91 kWh/100 km; 1,000,000 km; 130,000 km/yr) (2025). https://doi.org/10.3390/futuretransp5010012  
  Licence: CC BY 4.0. © 2025 the authors, licensed under CC BY 4.0.
- **Energies 2025** — Life Cycle Assessment of Different Powertrain Alternatives for a Clean Urban Bus Across Diverse Weather Conditions. Energies 18:4522, Politecnico di Torino (12 m bus, 700,000 km, 336 kWh battery with two replacements, maintenance 32 g CO₂/km) (2025). https://doi.org/10.3390/en18174522  
  Licence: CC BY 4.0. © 2025 the authors, licensed under CC BY 4.0.
- **DOE HFTO** — U.S. DOE Hydrogen and Fuel Cell Technologies Office — Technical Targets for PEM Electrolysis (system energy use 55 kWh/kg H₂, 2022 status) (2024). https://www.energy.gov/eere/fuelcells/technical-targets-proton-exchange-membrane-electrolysis  
  Licence: U.S. Government work (public domain). U.S. Department of Energy.
- **NRCan** — Natural Resources Canada — Fuel Consumption Ratings: model years 2025 and 2026 (conventional and hybrid), and battery-electric and plug-in hybrid vehicles 2012–2026 (5-cycle combined ratings, files dated 2026-07-24 to 2026-10-06) (2026). https://open.canada.ca/data/en/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64  
  Licence: Open Government Licence – Canada 2.0. Contains information licensed under the Open Government Licence – Canada.
- **Front. Energy Res. 2024** — Life-cycle GHG emissions of hydrogen production and delivery. Frontiers in Energy Research (2024), doi:10.3389/fenrg.2024.1473383 (SMR without capture 9.3 kg CO₂e/kg H₂ well-to-gate; pipeline delivery 0.3 + station pressurization 1.2 kg CO₂e/kg) (2024). https://doi.org/10.3389/fenrg.2024.1473383  
  Licence: Open access (Frontiers, Creative Commons Attribution licence). © the authors, open access under a Creative Commons Attribution licence.

## Global emission factors

| Factor | Default | Source | Note |
|---|---|---|---|
| Gasoline tailpipe (kg CO₂e/L) | 2.32 | ECCC | Motor gasoline: 2,307 g CO₂ + 0.1 g CH₄ + 0.02 g N₂O per L (AR5 GWPs) |
| Gasoline upstream (kg CO₂e/L) | 0.98 | CFR | Derived: 95 g/MJ × 34.69 MJ/L − tailpipe = 0.98 kg/L |
| Diesel tailpipe (kg CO₂e/L) | 2.69 | ECCC | Diesel: 2,681 g CO₂ + 0.078 g CH₄ + 0.022 g N₂O per L (AR5 GWPs) |
| Diesel upstream (kg CO₂e/L) | 0.91 | CFR | Derived: 93 g/MJ × 38.65 MJ/L − tailpipe = 0.91 kg/L |
| Hydrogen SMR, well-to-gate (kg CO₂e/kg H₂) | 9.3 | Front. Energy Res. 2024 | SMR without carbon capture, R&D GREET result reported in the source |
| Hydrogen delivery & dispensing (kg CO₂e/kg H₂) | 1.5 | Front. Energy Res. 2024 | Pipeline delivery 0.3 + station pressurization 1.2 |
| Electrolysis (kWh/kg H₂) | 55 | DOE HFTO | PEM system, 2022 status |
| Electricity upstream adder (%) | 10 | **Assumption** | Fuel extraction and grid infrastructure upstream of power plants; no single open source — adjust as needed |
| US grid loss factor (%) | 5 | EPA | Applied to US generation-based rates; Canadian values are already consumption-based |
| Low-carbon fuel life-cycle cut (%) | 60 | **Assumption** | Generic; real pathways vary widely |
| Default battery (kg CO₂e/kWh) | 61 | DOE | Derived: 30 g/mile × 183,363 miles ÷ 90 kWh ≈ 61; corroborated by ≈63 in Future Transp. 2025 |

Electricity grids: Canadian provinces and territories from ECCC (consumption intensity); US eGRID2023 subregions from EPA (generation rates, plus EPA's 5% grid gross loss).

## Vehicle defaults

### Gasoline car / small SUV

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 8.9 | DOE | 26.5 mpg (E10 small SUV, 2024) = 8.9 L/100 km |
| Vehicle manufacturing excl. battery (t CO₂e) | 7.5 | Hirz & Nguyen 2022 | Compact ICE car; implied by HEV 9.0 t being 20% higher |
| Lifetime (km) | 295000 | DOE | 183,363 miles ≈ 295,000 km |
| km per year | 20000 | **Assumption** |  |
| Occupancy / payload | 1.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 5 | **Assumption** |  |

### Hybrid (HEV)

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 6.7 | Hirz & Nguyen 2022 | Derived: 8.9 L/100 km × 0.75 (HEV/ICE ratio 4.5/6.0 L/100 km in the source) |
| Vehicle manufacturing excl. battery (t CO₂e) | 8.9 | Hirz & Nguyen 2022 | 9.0 t HEV total minus its 1.3 kWh battery |
| Battery (kWh) | 1.3 | Hirz & Nguyen 2022 |  |
| Lifetime (km) | 295000 | DOE | Same lifetime as small SUV (DOE) |
| km per year | 20000 | **Assumption** |  |
| Occupancy / payload | 1.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 5 | **Assumption** |  |

### Plug-in hybrid (PHEV)

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 6.7 | Hirz & Nguyen 2022 | Charge-sustaining mode assumed equal to HEV |
| EV-mode electricity (kWh/100 km) | 20 | Hirz & Nguyen 2022 | BEV consumption incl. charging losses in the source |
| Electric share (%) | 50 | **Assumption** | Real-world PHEV electric shares are often lower than official ratings |
| Vehicle manufacturing excl. battery (t CO₂e) | 8.9 | Hirz & Nguyen 2022 | HEV value from the source |
| Battery (kWh) | 17 | **Assumption** |  |
| Lifetime (km) | 295000 | DOE | Same lifetime as small SUV (DOE) |
| km per year | 20000 | **Assumption** |  |
| Occupancy / payload | 1.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 5 | **Assumption** |  |

### Battery-electric car / small SUV

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 18.4 | DOE | 114 MPGe = 18.4 kWh/100 km |
| Vehicle manufacturing excl. battery (t CO₂e) | 7 | Hirz & Nguyen 2022 | 14.0 t BEV total minus 7.0 t battery |
| Battery (kWh) | 90 | DOE | 2024 small electric SUV, 300-mile range |
| Lifetime (km) | 295000 | DOE | 183,363 miles ≈ 295,000 km |
| km per year | 20000 | **Assumption** |  |
| Occupancy / payload | 1.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 4 | **Assumption** |  |

### Gasoline pickup truck

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 12.7 | DOE AFDC | Light truck/van on-road average 18.5 mpg = 12.7 L/100 km |
| Vehicle manufacturing excl. battery (t CO₂e) | 11.8 | Hirz & Nguyen 2022 | Derived: 7.5 t × 2,200 kg ÷ 1,400 kg (curb-mass scaling; pickup mass assumed) |
| Lifetime (km) | 295000 | **Assumption** |  |
| km per year | 20000 | **Assumption** |  |
| Occupancy / payload | 1.3 | **Assumption** |  |
| Maintenance & EOL (g/km) | 6 | **Assumption** |  |

### Electric pickup truck

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 30 | **Assumption** |  |
| Vehicle manufacturing excl. battery (t CO₂e) | 11 | Hirz & Nguyen 2022 | Derived: 7.0 t × 2,200 kg ÷ 1,400 kg (curb-mass scaling; mass assumed) |
| Battery (kWh) | 120 | **Assumption** |  |
| Lifetime (km) | 295000 | **Assumption** |  |
| km per year | 20000 | **Assumption** |  |
| Occupancy / payload | 1.3 | **Assumption** |  |
| Maintenance & EOL (g/km) | 5 | **Assumption** |  |

### Hydrogen fuel-cell car

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 0.95 | **Assumption** |  |
| Vehicle manufacturing excl. battery (t CO₂e) | 9.5 | **Assumption** |  |
| Battery (kWh) | 1.6 | **Assumption** |  |
| Lifetime (km) | 295000 | **Assumption** |  |
| km per year | 20000 | **Assumption** |  |
| Occupancy / payload | 1.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 5 | **Assumption** |  |

### Diesel transit bus

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 58 | DOE AFDC | Transit bus 3.64 mpg (gasoline-gallon equivalent) = 58 L diesel/100 km using CFR energy densities |
| Vehicle manufacturing excl. battery (t CO₂e) | 55 | **Assumption** |  |
| Lifetime (km) | 700000 | Energies 2025 | 12 m urban bus lifetime |
| km per year | 60000 | **Assumption** |  |
| Occupancy / payload | 14 | **Assumption** |  |
| Maintenance & EOL (g/km) | 32 | Energies 2025 | Same value used for all powertrains in the source |

### Battery-electric transit bus

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 130 | **Assumption** | Consistent with the ≤1.3 kWh/km battery-sizing threshold in Energies 2025 |
| Vehicle manufacturing excl. battery (t CO₂e) | 50 | **Assumption** |  |
| Battery (kWh) | 336 | Energies 2025 | Baseline NMC battery |
| Battery replacements | 2 | Energies 2025 | Two pack replacements over 700,000 km |
| Lifetime (km) | 700000 | Energies 2025 | 12 m urban bus lifetime |
| km per year | 60000 | **Assumption** |  |
| Occupancy / payload | 14 | **Assumption** |  |
| Maintenance & EOL (g/km) | 32 | Energies 2025 | Same value for all powertrains in the source |

### Diesel intercity coach

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 36 | **Assumption** |  |
| Vehicle manufacturing excl. battery (t CO₂e) | 60 | **Assumption** |  |
| Lifetime (km) | 1500000 | **Assumption** |  |
| km per year | 120000 | **Assumption** |  |
| Occupancy / payload | 30 | **Assumption** |  |
| Maintenance & EOL (g/km) | 32 | Energies 2025 | Urban bus value applied to coaches |

### Gasoline cargo van

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 12.7 | DOE AFDC | Light truck/van on-road average 18.5 mpg = 12.7 L/100 km |
| Vehicle manufacturing excl. battery (t CO₂e) | 12.9 | Hirz & Nguyen 2022 | Derived: 7.5 t × 2,400 kg ÷ 1,400 kg (curb-mass scaling; van mass assumed) |
| Lifetime (km) | 300000 | **Assumption** |  |
| km per year | 30000 | **Assumption** |  |
| Occupancy / payload | 0.8 | **Assumption** |  |
| Maintenance & EOL (g/km) | 6 | **Assumption** |  |

### Electric cargo van

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 32 | **Assumption** |  |
| Vehicle manufacturing excl. battery (t CO₂e) | 12 | Hirz & Nguyen 2022 | Derived: 7.0 t × 2,400 kg ÷ 1,400 kg (curb-mass scaling; van mass assumed) |
| Battery (kWh) | 90 | **Assumption** |  |
| Lifetime (km) | 300000 | **Assumption** |  |
| km per year | 30000 | **Assumption** |  |
| Occupancy / payload | 0.8 | **Assumption** |  |
| Maintenance & EOL (g/km) | 5 | **Assumption** |  |

### Diesel box truck (Class 6)

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 29.3 | DOE AFDC | Delivery truck 7.19 mpg (gasoline-gallon equivalent) = 29.3 L diesel/100 km using CFR energy densities |
| Vehicle manufacturing excl. battery (t CO₂e) | 20 | **Assumption** |  |
| Lifetime (km) | 600000 | **Assumption** |  |
| km per year | 40000 | **Assumption** |  |
| Occupancy / payload | 3.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 10 | **Assumption** |  |

### Electric box truck (Class 6)

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 90 | **Assumption** |  |
| Vehicle manufacturing excl. battery (t CO₂e) | 18 | **Assumption** |  |
| Battery (kWh) | 250 | **Assumption** |  |
| Lifetime (km) | 600000 | **Assumption** |  |
| km per year | 40000 | **Assumption** |  |
| Occupancy / payload | 3.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 8 | **Assumption** |  |

### Diesel Class 8 truck (tractor)

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 33.5 | DOE AFDC | Class 8 truck 6.30 mpg (gasoline-gallon equivalent) = 33.5 L diesel/100 km using CFR energy densities |
| Vehicle manufacturing excl. battery (t CO₂e) | 21.1 | Future Transp. 2025 | Tractor unit cradle-to-gate; trailer not included |
| Lifetime (km) | 1000000 | Future Transp. 2025 | 1,000,000 km over 7 years |
| km per year | 130000 | Future Transp. 2025 | 130,000 km per year |
| Occupancy / payload | 15 | **Assumption** |  |
| Maintenance & EOL (g/km) | 20 | **Assumption** |  |

### Battery-electric Class 8 truck (tractor)

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 152 | Future Transp. 2025 | Derived: 33.5 L/100 km × 4.54 kWh/L, the electric-to-diesel energy ratio measured in the twin study (113.91 kWh vs 25.08 L per 100 km) |
| Vehicle manufacturing excl. battery (t CO₂e) | 26.5 | Future Transp. 2025 | 60.6 t total minus 34.1 t battery; trailer not included |
| Battery (kWh) | 540 | Future Transp. 2025 | 540 kWh pack (≈63 kg CO₂e/kWh in the source) |
| Lifetime (km) | 1000000 | Future Transp. 2025 | 1,000,000 km over 7 years |
| km per year | 130000 | Future Transp. 2025 | 130,000 km per year |
| Occupancy / payload | 14 | **Assumption** |  |
| Maintenance & EOL (g/km) | 16 | **Assumption** |  |

### Hydrogen fuel-cell Class 8 truck (tractor)

| Field | Default | Source | Note |
|---|---|---|---|
| Energy use | 8.5 | **Assumption** |  |
| Vehicle manufacturing excl. battery (t CO₂e) | 50 | **Assumption** |  |
| Battery (kWh) | 50 | **Assumption** |  |
| Lifetime (km) | 1000000 | Future Transp. 2025 | Same as Class 8 trucks in the twin study |
| km per year | 130000 | Future Transp. 2025 | Same as Class 8 trucks in the twin study |
| Occupancy / payload | 14.5 | **Assumption** |  |
| Maintenance & EOL (g/km) | 18 | **Assumption** |  |

## Real vehicle search (vehicles.json)

2,967 vehicles from **NRCan Fuel Consumption Ratings** (Open Government Licence – Canada): model years 2025–2026 conventional and hybrid; battery-electric and plug-in hybrid 2012–2026. Combined 5-cycle ratings are used. Hybrids are identified by "Hybrid" in the model name, or by city ≤ highway consumption with a combined rating under 8 L/100 km (NRCan does not flag hybrids). E85 rows are excluded. Battery size is derived as electric range × consumption × 0.9 (the 0.9 charging-loss factor is an assumption). Lab ratings are usually lower than real-world use, especially in cold weather.

## Acknowledgments and disclaimer

Several U.S. DOE values were produced by DOE using Argonne National Laboratory's R&D GREET model. This tool uses only those published values and does not include or redistribute GREET software.

This is an independent tool. It is not affiliated with or endorsed by Environment and Climate Change Canada, the U.S. EPA, the U.S. Department of Energy, Argonne National Laboratory, or any cited author. Results are screening-level estimates.
