{
const LB=0.45359237;
const CA=[['BC','British Columbia',18],['AB','Alberta',346],['SK','Saskatchewan',581],['MB','Manitoba',3.0],['ON','Ontario',73],['QC','Quebec',2.6],['NB','New Brunswick',375],['NS','Nova Scotia',628],['PE','Prince Edward Island',265],['NL','Newfoundland and Labrador',17],['YT','Yukon',134],['NT','Northwest Territories',490],['NU','Nunavut',760]];
const US=[['US','US average',770.884],['CAMX','California (CAMX)',429.983],['NWPP','Northwest (NWPP)',635.267],['AZNM','Southwest (AZNM)',706.189],['RMPA','Rockies / Colorado (RMPA)',1042.539],['ERCT','Texas (ERCOT)',736.629],['SPNO','Kansas–Missouri (SPNO)',867.740],['SPSO','Oklahoma–Arkansas (SPSO)',875.567],['MROW','Upper Midwest (MROW)',926.552],['MROE','Wisconsin East (MROE)',1404.963],['SRMW','Mississippi Valley / Illinois–Missouri (SRMW)',1248.582],['SRMV','Lower Mississippi (SRMV)',741.741],['SRTV','Tennessee Valley (SRTV)',903.306],['SRSO','Southeast (SRSO)',846.007],['SRVC','Virginia–Carolinas (SRVC)',596.326],['FRCC','Florida (FRCC)',784.785],['RFCW','Ohio Valley (RFCW)',916.054],['RFCM','Michigan (RFCM)',975.978],['RFCE','Mid-Atlantic (RFCE)',599.170],['NEWE','New England (NEWE)',543.178],['NYUP','Upstate New York (NYUP)',242.776],['NYCW','NYC–Westchester (NYCW)',865.744],['NYLI','Long Island (NYLI)',1189.333],['AKGD','Alaska grid (AKGD)',905.109],['AKMS','Alaska other (AKMS)',522.400],['HIOA','Hawaii – Oahu (HIOA)',1498.947],['HIMS','Hawaii – other (HIMS)',1133.294],['PRMS','Puerto Rico (PRMS)',1548.530]];
const REG={};
CA.forEach(r=>REG['CA-'+r[0]]={name:r[1],c:'Canada',g:r[2],us:0});
US.forEach(r=>REG['US-'+r[0]]={name:r[1],c:'United States',g:r[2]*LB,us:1});

const MODEL_VERSION='1.3',DATA_VERSION='2026-11b';
// Every default value is tagged with its source (see SOURCES) or 'A' = assumption (author estimate, user-editable).
const SOURCES={
 eccc_ef:{short:'ECCC',name:'Environment and Climate Change Canada — Emission Factors and Reference Values (federal GHG offset system): Table 5.4 grid electricity consumption intensity; Table 4.4 refined petroleum product combustion factors',year:'2024–2025',url:'https://www.canada.ca/en/environment-climate-change/services/climate-change/pricing-pollution-how-it-will-work/output-based-pricing-system/federal-greenhouse-gas-offset-system/emission-factors-reference-values.html',lic:'Open Government Licence – Canada 2.0',att:'Contains information licensed under the Open Government Licence – Canada.'},
 cfr:{short:'CFR',name:'Clean Fuel Regulations (SOR/2022-140): Schedule 2 energy densities (gasoline 34.69 MJ/L, diesel 38.65 MJ/L) and 2016 baseline carbon intensities (gasoline 95, diesel 93 g CO₂e/MJ)',year:'2022, current to 2026',url:'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-140/',lic:'Federal law of Canada — reproduction permitted (Reproduction of Federal Law Order)',att:'Source: Justice Laws Website, Government of Canada.'},
 egrid:{short:'EPA eGRID',name:'U.S. EPA — Emissions & Generation Resource Integrated Database (eGRID2023, rev. 2): subregion total output CO₂e emission rates',year:'2025',url:'https://www.epa.gov/egrid/summary-data',lic:'U.S. Government work (public domain); EPA states eGRID may be used commercially and non-commercially',att:'U.S. EPA (2025). Emissions & Generation Resource Integrated Database (eGRID), 2023.'},
 epa_pp:{short:'EPA',name:'U.S. EPA — Power Profiler: Terms, Calculations and Data Sources (grid gross loss 5.0%)',year:'2025',url:'https://www.epa.gov/system/files/documents/2024-04/power-profiler-terms-calculations-and-data-sources.pdf',lic:'U.S. Government work (public domain)',att:'U.S. EPA, Power Profiler documentation.'},
 doe_ldv:{short:'DOE',name:'U.S. DOE Vehicle Technologies Office — Program Record: Details for the Light Duty Vehicle GHG Life Cycle Assessment Fact Sheet (small SUVs: 26.5 mpg gasoline; 114 MPGe, 90 kWh EV; 183,363 lifetime miles). Values produced by DOE with Argonne National Laboratory’s R&D GREET 2023',year:'2024',url:'https://www.energy.gov/sites/default/files/2025-01/EERE_DAS-T_Record_GREET_LDV_Fact_Sheet_FINAL.pdf',lic:'U.S. Government work (public domain)',att:'U.S. Department of Energy (2024); underlying model: R&D GREET 2023, Argonne National Laboratory.'},
 doe_fotw:{short:'DOE',name:'U.S. DOE — Fact of the Week #1357: small electric SUV life-cycle GHG (battery production ≈ 30 g CO₂e/mile over 183,363 miles). Values from R&D GREET 2023',year:'2024',url:'https://www.energy.gov/node/4844141',lic:'U.S. Government work (public domain)',att:'U.S. Department of Energy (2024); underlying model: R&D GREET 2023, Argonne National Laboratory.'},
 afdc:{short:'DOE AFDC',name:'U.S. DOE Alternative Fuels Data Center — Average Fuel Economy by Major Vehicle Category (FHWA Highway Statistics 2024 and others; in gasoline-gallon equivalents)',year:'2026',url:'https://afdc.energy.gov/data/10310',lic:'U.S. Government work (public domain)',att:'U.S. DOE Alternative Fuels Data Center.'},
 hirz:{short:'Hirz & Nguyen 2022',name:'Hirz, M.; Nguyen, T.T. Life-Cycle CO₂-Equivalent Emissions of Cars Driven by Conventional and Electric Propulsion Systems. World Electric Vehicle Journal 13(4):61 (C-segment cars: ICE ≈ 7.5 t, HEV 9.0 t, BEV 14.0 t incl. 7.0 t battery)',year:'2022',url:'https://doi.org/10.3390/wevj13040061',lic:'CC BY 4.0',att:'© 2022 the authors, licensed under CC BY 4.0.'},
 tuhh:{short:'Future Transp. 2025',name:'CO₂e Life-Cycle Assessment: Twin Comparison of Battery–Electric and Diesel Heavy-Duty Tractor Units with Real-World Data. Future Transportation 5(1):12, Hamburg University of Technology (diesel tractor 21.1 t; BEV tractor 60.6 t incl. 34.1 t for a 540 kWh battery; 25.08 L vs 113.91 kWh/100 km; 1,000,000 km; 130,000 km/yr)',year:'2025',url:'https://doi.org/10.3390/futuretransp5010012',lic:'CC BY 4.0',att:'© 2025 the authors, licensed under CC BY 4.0.'},
 bus25:{short:'Energies 2025',name:'Life Cycle Assessment of Different Powertrain Alternatives for a Clean Urban Bus Across Diverse Weather Conditions. Energies 18:4522, Politecnico di Torino (12 m bus, 700,000 km, 336 kWh battery with two replacements, maintenance 32 g CO₂/km)',year:'2025',url:'https://doi.org/10.3390/en18174522',lic:'CC BY 4.0',att:'© 2025 the authors, licensed under CC BY 4.0.'},
 doe_pem:{short:'DOE HFTO',name:'U.S. DOE Hydrogen and Fuel Cell Technologies Office — Technical Targets for PEM Electrolysis (system energy use 55 kWh/kg H₂, 2022 status)',year:'2024',url:'https://www.energy.gov/eere/fuelcells/technical-targets-proton-exchange-membrane-electrolysis',lic:'U.S. Government work (public domain)',att:'U.S. Department of Energy.'},
 nrcan:{short:'NRCan',name:'Natural Resources Canada — Fuel Consumption Ratings: model years 2025 and 2026 (conventional and hybrid), and battery-electric and plug-in hybrid vehicles 2012–2026 (5-cycle combined ratings, files dated 2026-07-24 to 2026-10-06)',year:'2026',url:'https://open.canada.ca/data/en/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64',lic:'Open Government Licence – Canada 2.0',att:'Contains information licensed under the Open Government Licence – Canada.'},
 fr_h2:{short:'Front. Energy Res. 2024',name:'Life-cycle GHG emissions of hydrogen production and delivery. Frontiers in Energy Research (2024), doi:10.3389/fenrg.2024.1473383 (SMR without capture 9.3 kg CO₂e/kg H₂ well-to-gate; pipeline delivery 0.3 + station pressurization 1.2 kg CO₂e/kg)',year:'2024',url:'https://doi.org/10.3389/fenrg.2024.1473383',lic:'Open access (Frontiers, Creative Commons Attribution licence)',att:'© the authors, open access under a Creative Commons Attribution licence.'}
};
const PRESETS=[
 {id:'gas_car',seg:'passenger',label:'Gasoline car / small SUV',pt:'ice',fuel:'gasoline',cons:8.9,veh:7.5,bat:0,L:295000,A:20000,occ:1.5,maint:5},
 {id:'hev',seg:'passenger',label:'Hybrid (HEV)',pt:'hev',fuel:'gasoline',cons:6.7,veh:8.9,bat:1.3,L:295000,A:20000,occ:1.5,maint:5},
 {id:'phev',seg:'passenger',label:'Plug-in hybrid (PHEV)',pt:'phev',fuel:'gasoline',cons:6.7,elec:20,uf:50,veh:8.9,bat:17,L:295000,A:20000,occ:1.5,maint:5},
 {id:'bev',seg:'passenger',label:'Battery-electric car / small SUV',pt:'bev',cons:18.4,veh:7.0,bat:90,L:295000,A:20000,occ:1.5,maint:4},
 {id:'gas_pickup',seg:'passenger',label:'Gasoline pickup truck',pt:'ice',fuel:'gasoline',cons:12.7,veh:11.8,bat:0,L:295000,A:20000,occ:1.3,maint:6},
 {id:'e_pickup',seg:'passenger',label:'Electric pickup truck',pt:'bev',cons:30,veh:11.0,bat:120,L:295000,A:20000,occ:1.3,maint:5},
 {id:'fcev_car',seg:'passenger',label:'Hydrogen fuel-cell car',pt:'fcev',cons:0.95,veh:9.5,bat:1.6,L:295000,A:20000,occ:1.5,maint:5},
 {id:'d_bus',seg:'passenger',label:'Diesel transit bus',pt:'ice',fuel:'diesel',cons:58,veh:55,bat:0,L:700000,A:60000,occ:14,maint:32},
 {id:'e_bus',seg:'passenger',label:'Battery-electric transit bus',pt:'bev',cons:130,veh:50,bat:336,repl:2,L:700000,A:60000,occ:14,maint:32},
 {id:'coach',seg:'passenger',label:'Diesel intercity coach',pt:'ice',fuel:'diesel',cons:36,veh:60,bat:0,L:1500000,A:120000,occ:30,maint:32},
 {id:'gas_van',seg:'freight',label:'Gasoline cargo van',pt:'ice',fuel:'gasoline',cons:12.7,veh:12.9,bat:0,L:300000,A:30000,occ:0.8,maint:6},
 {id:'e_van',seg:'freight',label:'Electric cargo van',pt:'bev',cons:32,veh:12.0,bat:90,L:300000,A:30000,occ:0.8,maint:5},
 {id:'d_box',seg:'freight',label:'Diesel box truck (Class 6)',pt:'ice',fuel:'diesel',cons:29.3,veh:20,bat:0,L:600000,A:40000,occ:3.5,maint:10},
 {id:'e_box',seg:'freight',label:'Electric box truck (Class 6)',pt:'bev',cons:90,veh:18,bat:250,L:600000,A:40000,occ:3.5,maint:8},
 {id:'d_c8',seg:'freight',label:'Diesel Class 8 truck (tractor)',pt:'ice',fuel:'diesel',cons:33.5,veh:21.1,bat:0,L:1000000,A:130000,occ:15,maint:20},
 {id:'e_c8',seg:'freight',label:'Battery-electric Class 8 truck (tractor)',pt:'bev',cons:152,veh:26.5,bat:540,L:1000000,A:130000,occ:14,maint:16},
 {id:'h_c8',seg:'freight',label:'Hydrogen fuel-cell Class 8 truck (tractor)',pt:'fcev',cons:8.5,veh:50,bat:50,L:1000000,A:130000,occ:14.5,maint:18}
];
const PSRC={
 gas_car:{cons:'doe_ldv',veh:'hirz',L:'doe_ldv',A:'A',occ:'A',maint:'A'},
 hev:{cons:'hirz',veh:'hirz',bat:'hirz',L:'doe_ldv',A:'A',occ:'A',maint:'A'},
 phev:{cons:'hirz',elec:'hirz',uf:'A',veh:'hirz',bat:'A',L:'doe_ldv',A:'A',occ:'A',maint:'A'},
 bev:{cons:'doe_ldv',veh:'hirz',bat:'doe_ldv',L:'doe_ldv',A:'A',occ:'A',maint:'A'},
 gas_pickup:{cons:'afdc',veh:'hirz',L:'A',A:'A',occ:'A',maint:'A'},
 e_pickup:{cons:'A',veh:'hirz',bat:'A',L:'A',A:'A',occ:'A',maint:'A'},
 fcev_car:{cons:'A',veh:'A',bat:'A',L:'A',A:'A',occ:'A',maint:'A'},
 d_bus:{cons:'afdc',veh:'A',L:'bus25',A:'A',occ:'A',maint:'bus25'},
 e_bus:{cons:'A',veh:'A',bat:'bus25',repl:'bus25',L:'bus25',A:'A',occ:'A',maint:'bus25'},
 coach:{cons:'A',veh:'A',L:'A',A:'A',occ:'A',maint:'bus25'},
 gas_van:{cons:'afdc',veh:'hirz',L:'A',A:'A',occ:'A',maint:'A'},
 e_van:{cons:'A',veh:'hirz',bat:'A',L:'A',A:'A',occ:'A',maint:'A'},
 d_box:{cons:'afdc',veh:'A',L:'A',A:'A',occ:'A',maint:'A'},
 e_box:{cons:'A',veh:'A',bat:'A',L:'A',A:'A',occ:'A',maint:'A'},
 d_c8:{cons:'afdc',veh:'tuhh',L:'tuhh',A:'tuhh',occ:'A',maint:'A'},
 e_c8:{cons:'tuhh',veh:'tuhh',bat:'tuhh',L:'tuhh',A:'tuhh',occ:'A',maint:'A'},
 h_c8:{cons:'A',veh:'A',bat:'A',L:'tuhh',A:'tuhh',occ:'A',maint:'A'}
};
const NOTES={
 'gas_car.cons':'26.5 mpg (E10 small SUV, 2024) = 8.9 L/100 km','gas_car.veh':'Compact ICE car; implied by HEV 9.0 t being 20% higher','gas_car.L':'183,363 miles ≈ 295,000 km',
 'hev.cons':'Derived: 8.9 L/100 km × 0.75 (HEV/ICE ratio 4.5/6.0 L/100 km in the source)','hev.veh':'9.0 t HEV total minus its 1.3 kWh battery','hev.L':'Same lifetime as small SUV (DOE)',
 'phev.cons':'Charge-sustaining mode assumed equal to HEV','phev.elec':'BEV consumption incl. charging losses in the source','phev.veh':'HEV value from the source','phev.L':'Same lifetime as small SUV (DOE)','phev.uf':'Real-world PHEV electric shares are often lower than official ratings',
 'bev.cons':'114 MPGe = 18.4 kWh/100 km','bev.veh':'14.0 t BEV total minus 7.0 t battery','bev.bat':'2024 small electric SUV, 300-mile range','bev.L':'183,363 miles ≈ 295,000 km',
 'gas_pickup.cons':'Light truck/van on-road average 18.5 mpg = 12.7 L/100 km','gas_pickup.veh':'Derived: 7.5 t × 2,200 kg ÷ 1,400 kg (curb-mass scaling; pickup mass assumed)',
 'e_pickup.veh':'Derived: 7.0 t × 2,200 kg ÷ 1,400 kg (curb-mass scaling; mass assumed)',
 'd_bus.cons':'Transit bus 3.64 mpg (gasoline-gallon equivalent) = 58 L diesel/100 km using CFR energy densities','d_bus.L':'12 m urban bus lifetime','d_bus.maint':'Same value used for all powertrains in the source',
 'e_bus.cons':'Consistent with the ≤1.3 kWh/km battery-sizing threshold in Energies 2025','e_bus.bat':'Baseline NMC battery','e_bus.repl':'Two pack replacements over 700,000 km','e_bus.L':'12 m urban bus lifetime','e_bus.maint':'Same value for all powertrains in the source',
 'coach.maint':'Urban bus value applied to coaches',
 'gas_van.cons':'Light truck/van on-road average 18.5 mpg = 12.7 L/100 km','gas_van.veh':'Derived: 7.5 t × 2,400 kg ÷ 1,400 kg (curb-mass scaling; van mass assumed)',
 'e_van.veh':'Derived: 7.0 t × 2,400 kg ÷ 1,400 kg (curb-mass scaling; van mass assumed)',
 'd_box.cons':'Delivery truck 7.19 mpg (gasoline-gallon equivalent) = 29.3 L diesel/100 km using CFR energy densities',
 'd_c8.cons':'Class 8 truck 6.30 mpg (gasoline-gallon equivalent) = 33.5 L diesel/100 km using CFR energy densities','d_c8.veh':'Tractor unit cradle-to-gate; trailer not included','d_c8.L':'1,000,000 km over 7 years','d_c8.A':'130,000 km per year',
 'e_c8.cons':'Derived: 33.5 L/100 km × 4.54 kWh/L, the electric-to-diesel energy ratio measured in the twin study (113.91 kWh vs 25.08 L per 100 km)','e_c8.veh':'60.6 t total minus 34.1 t battery; trailer not included','e_c8.bat':'540 kWh pack (≈63 kg CO₂e/kWh in the source)','e_c8.L':'1,000,000 km over 7 years','e_c8.A':'130,000 km per year',
 'h_c8.L':'Same as Class 8 trucks in the twin study','h_c8.A':'Same as Class 8 trucks in the twin study'
};
const GDEF={gTTW:2.32,gWTT:0.98,dTTW:2.69,dWTT:0.91,h2smr:9.3,h2del:1.5,h2kwh:55,up:10,usloss:5,bioRed:60,bkg:61};
const GLAB={gTTW:'Gasoline tailpipe (kg CO₂e/L)',gWTT:'Gasoline upstream (kg CO₂e/L)',dTTW:'Diesel tailpipe (kg CO₂e/L)',dWTT:'Diesel upstream (kg CO₂e/L)',h2smr:'Hydrogen SMR, well-to-gate (kg CO₂e/kg H₂)',h2del:'Hydrogen delivery & dispensing (kg CO₂e/kg H₂)',h2kwh:'Electrolysis (kWh/kg H₂)',up:'Electricity upstream adder (%)',usloss:'US grid loss factor (%)',bioRed:'Low-carbon fuel life-cycle cut (%)',bkg:'Default battery (kg CO₂e/kWh)'};
const GSRC={gTTW:'eccc_ef',gWTT:'cfr',dTTW:'eccc_ef',dWTT:'cfr',h2smr:'fr_h2',h2del:'fr_h2',h2kwh:'doe_pem',up:'A',usloss:'epa_pp',bioRed:'A',bkg:'doe_fotw'};
const GNOTES={gTTW:'Motor gasoline: 2,307 g CO₂ + 0.1 g CH₄ + 0.02 g N₂O per L (AR5 GWPs)',gWTT:'Derived: 95 g/MJ × 34.69 MJ/L − tailpipe = 0.98 kg/L',dTTW:'Diesel: 2,681 g CO₂ + 0.078 g CH₄ + 0.022 g N₂O per L (AR5 GWPs)',dWTT:'Derived: 93 g/MJ × 38.65 MJ/L − tailpipe = 0.91 kg/L',h2smr:'SMR without carbon capture, R&D GREET result reported in the source',h2del:'Pipeline delivery 0.3 + station pressurization 1.2',h2kwh:'PEM system, 2022 status',up:'Fuel extraction and grid infrastructure upstream of power plants; no single open source — adjust as needed',usloss:'Applied to US generation-based rates; Canadian values are already consumption-based',bioRed:'Generic; real pathways vary widely',bkg:'Derived: 30 g/mile × 183,363 miles ÷ 90 kWh ≈ 61; corroborated by ≈63 in Future Transp. 2025'};
const PBY=Object.fromEntries(PRESETS.map(p=>[p.id,p]));
const COLORS=['#2e6f8e','#e3120b','#d89b00','#7b5ea7','#5aa0c0','#8a5a44','#3d9970','#c2185b'];
const STAGES=[['veh','Vehicle manufacturing','#2e6f8e'],['bat','Battery manufacturing','#8fb8cc'],['wtt','Fuel & electricity production','#d89b00'],['ttw','Tailpipe','#e3120b'],['mnt','Maintenance & end-of-life','#a7a7a7']];

let uid=1;
function mk(pid,region,name,extra){const p=PBY[pid];return Object.assign({id:uid++,preset:pid,name:name||p.label,region:region,gridOv:'',decl:0,bio:0,h2:'smr',bkg:GDEF.bkg,repl:0},JSON.parse(JSON.stringify(p)),{id:uid-1,name:name||p.label},extra||{})}
function examples(){return{passenger:[mk('gas_car','CA-BC','Gasoline SUV · BC'),mk('bev','CA-BC','Battery EV · BC'),mk('bev','CA-AB','Battery EV · Alberta'),mk('bev','US-US','Battery EV · US average'),mk('d_bus','CA-ON','Diesel bus · Ontario')],
 freight:[mk('d_c8','CA-ON','Diesel Class 8 · Ontario'),mk('e_c8','CA-ON','Electric Class 8 · Ontario'),mk('e_c8','US-ERCT','Electric Class 8 · Texas'),mk('h_c8','CA-AB','Hydrogen Class 8 (SMR) · Alberta')]}}

let S={seg:'passenger',unit:'km',fu:'pu',G:Object.assign({},GDEF),scen:examples()};
try{const s=JSON.parse(localStorage.getItem('tlca-v2'));if(s&&s.scen){S=Object.assign(S,s);S.G=Object.assign({},GDEF,s.G);uid=1+Math.max(0,...[...S.scen.passenger,...S.scen.freight].map(x=>x.id||0))}}catch(e){}
function save(){try{localStorage.setItem('tlca-v2',JSON.stringify(S))}catch(e){}}

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=parseFloat(v);return isFinite(n)?n:0};
const fmt=(v,d)=>v.toLocaleString('en-CA',{maximumFractionDigits:d==null?(Math.abs(v)<10?1:0):d,minimumFractionDigits:0});

function usesElec(s){return s.pt==='bev'||s.pt==='phev'||(s.pt==='fcev'&&s.h2==='elec')}
function usesFuel(s){return s.pt==='ice'||s.pt==='hev'||s.pt==='phev'}
function gridOf(s,ov){const r=REG[s.region]||REG['US-US'];const G=S.G;const g=ov!=null?ov:(s.gridOv!==''&&s.gridOv!=null?num(s.gridOv):r.g);return g*(r.us&&ov==null&&(s.gridOv===''||s.gridOv==null)?1+G.usloss/100:1)*(1+G.up/100)}
// integral of (1-d)^t dt from 0..t
function I(t,d){return d>0?(1-Math.pow(1-d,t))/(-Math.log(1-d)):t}

function calc(s,ov){
 const G=S.G,L=Math.max(1,num(s.L)),A=Math.max(1,num(s.A)),d=Math.min(0.99,Math.max(0,num(s.decl)/100));
 const grid=gridOf(s,ov);
 let fTTW=0,fWTT=0,kwh=0,h2=0;
 if(usesFuel(s)){const lpk=num(s.cons)/100*(s.pt==='phev'?1-num(s.uf)/100:1);
  const ttw=s.fuel==='diesel'?G.dTTW:G.gTTW,wtt=s.fuel==='diesel'?G.dWTT:G.gWTT,b=Math.min(1,num(s.bio)/100),wtw=(ttw+wtt)*(1-b*G.bioRed/100);
  fTTW=lpk*ttw*(1-b)*1000;fWTT=lpk*wtw*1000-fTTW}
 if(s.pt==='bev')kwh=num(s.cons)/100;
 if(s.pt==='phev')kwh=num(s.elec)/100*num(s.uf)/100;
 if(s.pt==='fcev'){const kg=num(s.cons)/100;if(s.h2==='elec'){kwh=kg*G.h2kwh;h2=kg*G.h2del*1000}else h2=kg*(G.h2smr+G.h2del)*1000}
 const veh=num(s.veh)*1e6,bat=num(s.bat)*num(s.bkg)*1000*(1+num(s.repl));
 const mnt=num(s.maint);
 const elecCum=x=>kwh*grid*A*I(x/A,d);
 const cum=x=>veh+bat+(fTTW+fWTT+h2+mnt)*x+elecCum(x);
 const st={veh:veh/L,bat:bat/L,wtt:fWTT+h2+elecCum(L)/L,ttw:fTTW,mnt:mnt};
 const tot=st.veh+st.bat+st.wtt+st.ttw+st.mnt;
 return{st,tot,cum,L,A,grid,life:tot*L/1e6};
}
function fuDiv(s,u){ // divisor turning g/vkm into chosen unit
 const mi=S.unit==='mi'?1.609344:1;
 if(S.fu==='pu')return 1/(Math.max(0.01,num(s.occ)))*mi;
 if(S.fu==='vk')return mi;return null}
function fuLabel(){const d=S.unit==='mi'?'mile':'km';if(S.fu==='pu')return S.seg==='passenger'?'g CO₂e per passenger-'+d:'g CO₂e per tonne-'+d;if(S.fu==='vk')return 'g CO₂e per vehicle-'+d;return 'Lifetime tonnes CO₂e per vehicle'}
function val(s,r,g){const k=fuDiv(s);return k==null?g*r.L/1e6:g*k}

function renderBar(){
 $('segBtns').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.seg));
 $('unitBtns').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.unit));
 const o=[['pu',S.seg==='passenger'?'Per passenger-distance':'Per tonne-distance'],['vk','Per vehicle-distance'],['lt','Lifetime total per vehicle']];
 $('fu').innerHTML=o.map(x=>`<option value="${x[0]}"${S.fu===x[0]?' selected':''}>${x[1]}</option>`).join('');
 $('addPreset').innerHTML=PRESETS.filter(p=>p.seg===S.seg).map(p=>`<option value="${p.id}">${esc(p.label)}</option>`).join('');
}
function regionOpts(sel){let h='';['Canada','United States'].forEach(c=>{h+=`<optgroup label="${c}">`+Object.entries(REG).filter(e=>e[1].c===c).map(([k,r])=>`<option value="${k}"${k===sel?' selected':''}>${esc(r.name)} — ${fmt(r.g,0)} g/kWh</option>`).join('')+'</optgroup>'});return h}
function tagHtml(id,note){if(id==='U')return '<span class="sv">Your input</span>';if(!id||id==='A')return `<span class="sv a"${note?` title="${esc(note)}"`:''}>Assumption${note?' · '+esc(note):''} — edit to fit your case</span>`;const so=SOURCES[id];return `<span class="sv"${note?` title="${esc(note)}"`:''}>Source: <a href="#src-${id}">${esc(so.short)}</a>${note?' · '+esc(note):''}</span>`}
function fieldTag(s,key){const o=s.srcOv&&s.srcOv[key];if(o&&Math.abs(num(s[key])-o.v)<1e-9)return tagHtml(o.id,o.n);const p=PBY[s.preset];if(key==='bkg')return Math.abs(num(s.bkg)-S.G.bkg)<1e-9?tagHtml(GSRC.bkg,GNOTES.bkg):tagHtml('U');if(!p||p[key]==null)return key==='repl'&&num(s.repl)===0?'':tagHtml('U');if(Math.abs(num(s[key])-num(p[key]))>1e-9)return tagHtml('U');return tagHtml((PSRC[p.id]||{})[key]||'A',NOTES[p.id+'.'+key])}
function F(id,key,label,v,attrs,cls,s){return `<div class="${cls||''}"><label for="f${id}_${key}">${label}</label><input id="f${id}_${key}" data-k="${key}" type="number" step="any" value="${esc(v)}" ${attrs||''}>${s?fieldTag(s,key):''}</div>`}
let openId=null;

// ---- Real vehicle picker (NRCan Fuel Consumption Ratings) ----
let VDB=null;
function loadVDB(){if(VDB!==null)return;VDB='loading';fetch('vehicles.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{VDB=j;document.querySelectorAll('.vq').forEach(q=>{if(q.value)vSearch(q)})}).catch(()=>{VDB=false})}
const PTN={ice:'Gasoline/diesel',hev:'Hybrid',bev:'Electric',phev:'Plug-in hybrid'};
function vRow(r){return{y:r[0],mk:VDB.makes[r[1]],md:r[2],cl:VDB.classes[r[3]],tr:r[4],pt:r[5],fu:r[6],c:r[7],e:r[8],r:r[9],cdl:r[10]}}
function vLabel(v){return `${v.y} ${v.mk} ${v.md}`}
function vDesc(v){if(v.pt==='bev')return `${PTN.bev} · ${fmt(v.c,1)} kWh/100 km${v.r?` · ${fmt(v.r,0)} km range`:''}`;if(v.pt==='phev')return `${PTN.phev} · ${fmt(v.e,1)} kWh/100 km electric, ${fmt(v.c,1)} L/100 km on fuel${v.r?` · ${fmt(v.r,0)} km electric range`:''}`;return `${v.pt==='hev'?PTN.hev:(v.fu==='diesel'?'Diesel':'Gasoline')} · ${fmt(v.c,1)} L/100 km`}
function vSearch(q){const box=q.parentElement.querySelector('.vres');const t=q.value.trim().toLowerCase();
 if(t.length<2){box.innerHTML='';return}
 if(VDB==='loading'||VDB===null){box.innerHTML='<p class="vmsg">Loading vehicle list…</p>';loadVDB();return}
 if(VDB===false){box.innerHTML='<p class="vmsg">Vehicle list unavailable. Open the website over https (not as a local file).</p>';return}
 const toks=t.split(/[^a-z0-9.+]+/).filter(Boolean);if(!toks.length){box.innerHTML='';return}const hits=[];
 for(let i=0;i<VDB.rows.length&&hits.length<15;i++){const r=VDB.rows[i];const words=(r[0]+' '+VDB.makes[r[1]]+' '+r[2]+' '+VDB.classes[r[3]]+' '+PTN[r[5]]).toLowerCase().split(/[^a-z0-9.+]+/);if(toks.every(k=>words.some(w=>w.startsWith(k))))hits.push(i)}
 box.innerHTML=hits.length?hits.map(i=>{const v=vRow(VDB.rows[i]);return `<button type="button" data-vi="${i}"><span>${esc(vLabel(v))}</span><small>${esc(vDesc(v))} · ${esc(v.cl)} · ${esc(v.tr)}</small></button>`}).join(''):'<p class="vmsg">No match. Try fewer words, e.g. just the model name.</p>'}
function vApply(s,i){const v=vRow(VDB.rows[i]);const pick=v.pt==='bev'?(/pickup/i.test(v.cl)?'e_pickup':'bev'):v.pt==='phev'?'phev':v.pt==='hev'?'hev':(/pickup/i.test(v.cl)?'gas_pickup':'gas_car');
 if(s.preset!==pick){const p=PBY[pick];['pt','fuel','cons','elec','uf','veh','bat','maint'].forEach(k=>{if(p[k]!=null)s[k]=p[k];else delete s[k]});s.repl=p.repl||0;s.preset=pick}
 const nm=vLabel(v),src='official rating for '+nm;s.srcOv={};s.vname=nm+' ('+v.tr+')';
 if(v.fu)s.fuel=v.fu;
 s.cons=v.c;s.srcOv.cons={id:'nrcan',v:v.c,n:src+' (combined'+(v.pt==='phev'?', charge-sustaining':'')+')'};
 if(v.pt==='phev'){s.elec=v.e;s.srcOv.elec={id:'nrcan',v:v.e,n:src+' (charge-depleting)'}}
 if((v.pt==='bev'||v.pt==='phev')&&v.r>0){const kwh=v.pt==='bev'?v.c:v.e;const b=Math.round(v.r*kwh/100*0.9);s.bat=b;s.srcOv.bat={id:'nrcan',v:b,n:'Derived: '+fmt(v.r,0)+' km range × '+fmt(kwh,1)+' kWh/100 km × 0.9 (charging-loss assumption)'}}
 const reg=REG[s.region];s.name=nm+(reg?' · '+reg.name:'');
}
function renderCards(){
 const list=S.scen[S.seg];
 $('cards').innerHTML=list.map((s,i)=>{
  const occL=S.seg==='passenger'?'Average occupancy (people)':'Average payload (tonnes)';
  const consL=s.pt==='bev'?'Electricity (kWh/100 km, at plug)':s.pt==='fcev'?'Hydrogen (kg/100 km)':s.pt==='phev'?'Fuel when battery empty (L/100 km)':'Fuel use (L/100 km)';
  let f=`<div class="full"><label for="f${s.id}_name">Name</label><input id="f${s.id}_name" data-k="name" type="text" value="${esc(s.name)}"></div>`;
  if(S.seg==='passenger'&&['ice','hev','bev','phev'].includes(s.pt))f+=`<div class="full vpick"><label for="vq${s.id}">Choose a real vehicle (NRCan ratings, 2012–2026)</label><input id="vq${s.id}" class="vq" type="search" autocomplete="off" placeholder="Type make or model, e.g. RAV4, Model Y, F-150"><div class="vres"></div><span class="sv">${s.vname?'Selected: '+esc(s.vname)+' — fuel/electricity values from NRCan':'Optional: fills in official fuel or electricity use for that vehicle'}</span></div>`;
  f+=`<div class="full"><label for="f${s.id}_region">Region / electricity grid</label><select id="f${s.id}_region" data-k="region">${regionOpts(s.region)}</select>${tagHtml((REG[s.region]||{}).us?'egrid':'eccc_ef',(REG[s.region]||{}).us?'Generation-based rate; US grid loss factor added':'Consumption intensity')}</div>`;
  f+=F(s.id,'occ',occL,s.occ,'min="0"','',s)+F(s.id,'cons',consL,s.cons,'min="0"','',s);
  if(s.pt==='phev')f+=F(s.id,'elec','Electricity in EV mode (kWh/100 km)',s.elec,'','',s)+F(s.id,'uf','Share of km on electricity (%)',s.uf,'min="0" max="100"','',s);
  if(s.pt==='fcev')f+=`<div class="full"><label for="f${s.id}_h2">Hydrogen pathway</label><select id="f${s.id}_h2" data-k="h2"><option value="smr"${s.h2==='smr'?' selected':''}>Natural gas reforming (SMR)</option><option value="elec"${s.h2==='elec'?' selected':''}>Grid electrolysis (uses region grid)</option></select></div>`;
  f+=F(s.id,'L','Lifetime distance (km)',s.L,'min="1"','',s)+F(s.id,'A','Distance per year (km)',s.A,'min="1"','',s);
  f+=F(s.id,'veh','Vehicle manufacturing, excl. battery (t CO₂e)',s.veh,'min="0"','',s)+F(s.id,'maint','Maintenance & end-of-life (g/km)',s.maint,'min="0"','',s);
  if(s.pt!=='ice')f+=F(s.id,'bat','Battery size (kWh)',s.bat,'min="0"','',s)+F(s.id,'bkg','Battery footprint (kg CO₂e/kWh)',s.bkg,'min="0"','',s)+F(s.id,'repl','Battery replacements',s.repl,'min="0" step="1"','full',s);
  if(usesFuel(s))f+=F(s.id,'bio','Low-carbon fuel blend (% energy)',s.bio,'min="0" max="100"','full');
  if(usesElec(s))f+=`<div><label for="f${s.id}_gridOv">Custom grid (g CO₂e/kWh)</label><input id="f${s.id}_gridOv" data-k="gridOv" type="number" step="any" placeholder="Use region" value="${esc(s.gridOv)}"></div>`+F(s.id,'decl','Grid decline per year (%)',s.decl,'min="0" max="30"');
  f+=`<div class="acts"><button class="btn ghost sm" data-a="dup">Duplicate</button>${i>0?'<button class="btn ghost sm" data-a="up">Make baseline</button>':''}<button class="btn ghost sm" data-a="del">Delete</button></div>`;
  return `<details class="card" data-id="${s.id}" style="--c:${COLORS[i%COLORS.length]}"${openId===s.id?' open':''}><summary><span class="nm">${i===0?'Baseline · ':''}${esc(s.name)}</span><span class="rs" id="rs${s.id}"></span></summary><div class="fields">${f}</div></details>`}).join('')||'<p class="note">No scenarios yet. Add one above.</p>';
}

function colors(){const q=c=>getComputedStyle(document.querySelector(c)).color;return{ink:q('.pr1'),rule:q('.pr2'),mute:q('.pr3')}}
function baseLayout(c,extra){return Object.assign({paper_bgcolor:'rgba(0,0,0,0)',plot_bgcolor:'rgba(0,0,0,0)',font:{family:'Inter, system-ui, sans-serif',size:13,color:c.ink},margin:{l:10,r:16,t:10,b:44},hoverlabel:{font:{family:'Inter'}},legend:{orientation:'h',x:0,y:1.02,yanchor:'bottom',font:{size:12}},xaxis:{gridcolor:c.rule,zerolinecolor:c.rule,automargin:true},yaxis:{gridcolor:c.rule,zerolinecolor:c.rule,automargin:true}},extra)}
const CFG={responsive:true,displaylogo:false,modeBarButtonsToRemove:['lasso2d','select2d']};

function render(){
 save();
 const list=S.scen[S.seg],res=list.map(s=>calc(s)),c=colors(),narrow=innerWidth<600,lab=fuLabel();
 list.forEach((s,i)=>{const e=$('rs'+s.id);if(e)e.textContent=fmt(val(s,res[i],res[i].tot))+(S.fu==='lt'?' t':' g')});
 // headline
 if(list.length>=2){const v=list.map((s,i)=>({n:s.name,v:val(s,res[i],res[i].tot)}));const lo=v.reduce((a,b)=>b.v<a.v?b:a),hi=v.reduce((a,b)=>b.v>a.v?b:a);
  $('headline').textContent=`${lo.n} emits ${fmt((1-lo.v/hi.v)*100,0)}% less over its life than ${hi.n}`;
  $('subline').textContent=`${fmt(lo.v)} vs ${fmt(hi.v)} ${lab}, cradle to grave. Open any scenario card to edit it; every figure recalculates.`}
 else if(list.length===1){$('headline').textContent=`${list[0].name}: ${fmt(val(list[0],res[0],res[0].tot))} ${lab}`}
 else $('headline').textContent='Add a scenario to begin';
 $('t1').textContent='Life-cycle emissions by stage';$('n1').textContent=lab+'. Hover a segment for its value.';
 if(!window.Plotly){$('c1').innerHTML='<p class="note">Charts could not load (Plotly blocked or offline). The table below still works.</p>';}
 else{
 // chart 1
 const names=list.map(s=>s.name);
 const t1=STAGES.map(([k,n,col])=>({type:'bar',orientation:'h',name:n,y:names,x:list.map((s,i)=>val(s,res[i],res[i].st[k])),marker:{color:col},hovertemplate:'%{y}<br>'+n+': %{x:,.1f}<extra></extra>'}));
 $('c1').style.height=Math.max(300,130+58*list.length)+'px';
 Plotly.react('c1',t1,baseLayout(c,{barmode:'stack',yaxis:{autorange:'reversed',automargin:true,gridcolor:c.rule},xaxis:{title:{text:narrow?'':lab},gridcolor:c.rule,automargin:true},margin:{l:10,r:16,t:narrow?90:60,b:50}}),CFG);
 // chart 2 cumulative
 const mi=S.unit==='mi'?1.609344:1,per=s=>S.fu==='pu'?Math.max(0.01,num(s.occ)):1,cu=S.fu==='pu'?(S.seg==='passenger'?'per passenger':'per tonne of payload'):'per vehicle';
 const t2=list.map((s,i)=>{const r=res[i],xs=[],ys=[];for(let j=0;j<=120;j++){const x=r.L*j/120;xs.push(x/mi);ys.push(r.cum(x)/1e6/per(s))}return{type:'scatter',mode:'lines',name:s.name,x:xs,y:ys,line:{color:COLORS[i%COLORS.length],width:i===0?3:2.2,dash:i===0?'solid':undefined},hovertemplate:s.name+'<br>%{x:,.0f} '+S.unit+': %{y:,.1f} t<extra></extra>'}});
 const ann=[];list.forEach((s,i)=>{if(!i)return;const be=breakEven(res[0],res[i],per(list[0]),per(s));if(be){ann.push({type:'scatter',mode:'markers',showlegend:false,x:[be/mi],y:[res[i].cum(be)/1e6/per(s)],marker:{symbol:'diamond',size:11,color:COLORS[i%COLORS.length],line:{width:1.5,color:c.ink}},hovertemplate:s.name+' break-even vs baseline<br>%{x:,.0f} '+S.unit+'<extra></extra>'})}});
 Plotly.react('c2',t2.concat(ann),baseLayout(c,{xaxis:{title:{text:'Distance driven ('+S.unit+')'},gridcolor:c.rule,automargin:true},yaxis:{title:{text:'Cumulative t CO₂e '+cu},gridcolor:c.rule,automargin:true,rangemode:'tozero'},margin:{l:10,r:16,t:narrow?90:60,b:56},height:420}),CFG);
 // chart 3 grid sensitivity
 const gx=[];for(let g=0;g<=900;g+=25)gx.push(g);
 const t3=[];list.forEach((s,i)=>{const r=res[i];t3.push({type:'scatter',mode:'lines',name:s.name,x:gx,y:gx.map(g=>{const q=calc(s,g);return val(s,q,q.tot)}),line:{color:COLORS[i%COLORS.length],width:2.2},hovertemplate:s.name+'<br>%{x} g/kWh → %{y:,.1f}<extra></extra>'});
  const g0=gridOf(s)/(1+S.G.up/100);t3.push({type:'scatter',mode:'markers',showlegend:false,x:[g0],y:[val(s,r,r.tot)],marker:{size:10,color:COLORS[i%COLORS.length],line:{width:2,color:c.ink}},hovertemplate:s.name+' (own grid '+fmt(g0,0)+' g/kWh)<br>%{y:,.1f}<extra></extra>'})});
 Plotly.react('c3',t3,baseLayout(c,{xaxis:{title:{text:'Grid intensity at the plug, before upstream adder (g CO₂e/kWh)'},gridcolor:c.rule,automargin:true,range:[0,900]},yaxis:{title:{text:narrow?'':lab},gridcolor:c.rule,automargin:true,rangemode:'tozero'},margin:{l:10,r:16,t:narrow?90:60,b:56},height:420}),CFG);
 }
 // table
 const hd=['Scenario','Grid g/kWh',...STAGES.map(s=>s[1]),'Total','Lifetime t','Break-even vs baseline'];
 const rows=list.map((s,i)=>{const r=res[i],be=i?breakEven(res[0],r,S.fu==='pu'?Math.max(0.01,num(list[0].occ)):1,S.fu==='pu'?Math.max(0.01,num(s.occ)):1):null;return[s.name,usesElec(s)?fmt(r.grid,0):'—',...STAGES.map(([k])=>fmt(val(s,r,r.st[k]))),fmt(val(s,r,r.tot)),fmt(r.life,1),i===0?'baseline':be?fmt(be/(S.unit==='mi'?1.609344:1),0)+' '+S.unit+' (~'+fmt(be/r.A,1)+' yr)':(r.cum(0)/(S.fu==='pu'?Math.max(0.01,num(s.occ)):1)<=res[0].cum(0)/(S.fu==='pu'?Math.max(0.01,num(list[0].occ)):1)&&val(s,r,r.tot)<=val(list[0],res[0],res[0].tot)?'from start':'never')]});
 $('tbl').innerHTML='<thead><tr>'+hd.map(h=>`<th>${esc(h)}</th>`).join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>`<td>${esc(x)}</td>`).join('')+'</tr>').join('')+'</tbody>';
 $('tbl').dataset.csv=[hd.concat(['Units: '+lab]),...rows].map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');
 $('json').value=JSON.stringify({seg:S.seg,G:S.G,scen:S.scen},null,1);
}
function breakEven(b,r,pb,pr){ // distance where r's cumulative (per FU) drops below baseline b, within the shorter life
 pb=pb||1;pr=pr||1;const D=x=>r.cum(x)/pr-b.cum(x)/pb,L=Math.min(b.L,r.L);if(D(0)<=0)return null;
 for(let j=1;j<=400;j++){const x=L*j/400;if(D(x)<=0){let lo=L*(j-1)/400,hi=x;for(let k=0;k<30;k++){const m=(lo+hi)/2;D(m)>0?lo=m:hi=m}return hi}}return null}


function renderSources(){
 const use={};const add=(id,txt)=>{if(!id||id==='A')return;(use[id]=use[id]||new Set()).add(txt)};
 PRESETS.forEach(p=>Object.entries(PSRC[p.id]||{}).forEach(([k,id])=>add(id,p.label)));
 Object.entries(GSRC).forEach(([k,id])=>add(id,GLAB[k].replace(/ \(.*\)$/,'')));
 add('eccc_ef','Canadian provincial and territorial grids');add('egrid','US grid subregions');add('cfr','Fuel upstream calculation and diesel conversion of AFDC data');
 $('srcList').innerHTML=Object.entries(SOURCES).map(([id,so])=>`<li id="src-${id}"><b>${esc(so.short)}</b> — ${esc(so.name)} (${esc(so.year)}). <a href="${esc(so.url)}">${esc(so.url.replace(/^https?:\/\//,'').slice(0,60))}</a><br><span class="lic">Licence: ${esc(so.lic)}. ${esc(so.att)}</span>${use[id]?`<br><span class="lic">Used for: ${esc([...use[id]].join('; '))}</span>`:''}</li>`).join('');
 const nA=PRESETS.reduce((n,p)=>n+Object.values(PSRC[p.id]||{}).filter(v=>v==='A').length,0)+Object.values(GSRC).filter(v=>v==='A').length;
 $('assumeCount').textContent=nA;$('verStamp').textContent='Model v'+MODEL_VERSION+' · Data '+DATA_VERSION;
}
function renderG(){$('gf').innerHTML=Object.keys(GDEF).map(k=>`<div><label for="g_${k}">${GLAB[k]}</label><input id="g_${k}" data-g="${k}" type="number" step="any" value="${S.G[k]}">${S.G[k]===GDEF[k]?tagHtml(GSRC[k],GNOTES[k]):tagHtml('U')}</div>`).join('')+'<div style="align-self:end"><button class="btn ghost sm" id="gReset">Restore defaults</button></div>'}
function toast(t){$('toast').textContent=t;setTimeout(()=>{if($('toast').textContent===t)$('toast').textContent=''},2500)}
function findS(el){const card=el.closest('.card');if(!card)return null;return S.scen[S.seg].find(x=>x.id==card.dataset.id)}

$('cards').addEventListener('input',e=>{if(e.target.classList.contains('vq')){vSearch(e.target);return}const s=findS(e.target),k=e.target.dataset.k;if(!s||!k)return;{const t=e.target.nextElementSibling;if(t&&t.classList.contains('sv')&&e.target.type==='number'){s[k]=e.target.value;const h=fieldTag(s,k);if(h){const w=document.createElement('span');w.innerHTML=h;t.replaceWith(w.firstChild)}}}s[k]=e.target.type==='number'&&k!=='gridOv'?e.target.value:e.target.value;
 if(k==='name'){const n=e.target.closest('.card').querySelector('.nm');n.textContent=(S.scen[S.seg][0]===s?'Baseline · ':'')+s.name}
 if(k==='h2'||k==='region'){}render()});
$('cards').addEventListener('change',e=>{const k=e.target.dataset.k;if(k==='h2'){const s=findS(e.target);openId=s.id;renderCards();render()}});
$('cards').addEventListener('toggle',e=>{if(e.target.open){openId=+e.target.dataset.id;loadVDB()}},true);
$('cards').addEventListener('click',e=>{const vb=e.target.closest('[data-vi]');if(vb){const s=findS(vb);if(s&&VDB&&VDB.rows){vApply(s,+vb.dataset.vi);openId=s.id;renderCards();render();toast('Vehicle applied: '+s.vname)}return}const a=e.target.dataset.a;if(!a)return;e.preventDefault();const s=findS(e.target),L=S.scen[S.seg],i=L.indexOf(s);
 if(a==='del'){L.splice(i,1);toast('Scenario deleted')}
 if(a==='dup'){const c=Object.assign({},s,{id:uid++,name:s.name+' (copy)'});L.splice(i+1,0,c);openId=c.id}
 if(a==='up'){L.splice(i,1);L.unshift(s)}
 renderCards();render()});
$('addBtn').onclick=()=>{const p=$('addPreset').value,L=S.scen[S.seg];const reg=L.length?L[L.length-1].region:'CA-BC';const s=mk(p,reg,PBY[p].label+' · '+REG[reg].name);L.push(s);openId=s.id;renderCards();render();toast('Scenario added — open its card to edit')};
$('segBtns').onclick=e=>{const v=e.target.dataset.v;if(!v)return;S.seg=v;openId=null;renderBar();renderCards();render()};
$('unitBtns').onclick=e=>{const v=e.target.dataset.v;if(!v)return;S.unit=v;renderBar();render()};
$('fu').onchange=e=>{S.fu=e.target.value;render()};
$('resetBtn').onclick=()=>{S.scen[S.seg]=examples()[S.seg];openId=null;renderCards();render();toast('Examples restored')};
$('gf').addEventListener('input',e=>{const k=e.target.dataset.g;if(!k)return;S.G[k]=num(e.target.value);{const t=e.target.nextElementSibling;if(t&&t.classList.contains('sv')){const w=document.createElement('span');w.innerHTML=S.G[k]===GDEF[k]?tagHtml(GSRC[k],GNOTES[k]):tagHtml('U');t.replaceWith(w.firstChild)}}render()});
$('gf').addEventListener('click',e=>{if(e.target.id==='gReset'){S.G=Object.assign({},GDEF);renderG();render()}});
async function copy(t,msg){try{await navigator.clipboard.writeText(t);toast(msg)}catch(e){toast('Copy was blocked — select the text and copy it manually')}}
$('csvBtn').onclick=()=>copy($('tbl').dataset.csv,'Table copied as CSV');
$('copyJson').onclick=()=>copy($('json').value,'Scenario JSON copied');
$('loadJson').onclick=()=>{try{const j=JSON.parse($('json').value);if(!j.scen||!Array.isArray(j.scen.passenger)||!Array.isArray(j.scen.freight))throw 0;S.scen=j.scen;S.G=Object.assign({},GDEF,j.G||{});if(j.seg)S.seg=j.seg==='freight'?'freight':'passenger';uid=1+Math.max(0,...[...S.scen.passenger,...S.scen.freight].map(x=>+x.id||0));renderBar();renderG();renderCards();render();toast('Scenarios loaded')}catch(e){toast('That JSON could not be read')}};
const rerender=()=>render();
const themeObs=new MutationObserver(rerender);themeObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',rerender)}catch(e){}
renderBar();renderG();renderCards();renderSources();render();
}

// ---- Guided tutorial ----
{
const STEPS=[
 {t:'Welcome to the Transportation LCA Simulator',x:'This tool estimates cradle-to-grave greenhouse gas emissions for vehicles in Canada and the US: manufacturing, battery, fuel and electricity production, tailpipe, and maintenance. This 1-minute tour shows you around.'},
 {s:'#segBtns',t:'1. Choose a segment',x:'Passenger compares cars, pickups and buses. Freight compares vans and trucks. Each segment keeps its own set of scenarios.'},
 {s:'#fu',t:'2. Pick the functional unit',x:'Per passenger-km (or tonne-km) is the fairest comparison between vehicles of different sizes. You can also show per vehicle-km or lifetime totals, in km or miles.'},
 {s:'.add',t:'3. Add a scenario',x:'Choose a vehicle type and click Add. A scenario is one vehicle, in one region, with its own assumptions. Try comparing the same EV in different provinces or states.'},
 {s:'#cards .card',open:true,t:'4. Edit any scenario',x:'Open a card to search for a real vehicle (official NRCan ratings, 2012–2026) or change the electricity grid region, occupancy or payload, energy use, lifetime distance, battery size, low-carbon fuel share, or yearly grid decarbonization. Every chart updates instantly.'},
 {s:'#cards .card',t:'5. The baseline',x:'The first card is the baseline for comparisons and break-even. Use "Make baseline" on any other card to change it, or Duplicate to test a variation.'},
 {s:'#c1',t:'6. Emissions by life-cycle stage',x:'Each bar splits emissions into stages. Hover a segment for its exact value. Tailpipe (red) dominates fossil vehicles; electricity production (amber) depends on the grid.'},
 {s:'#c2',t:'7. Cumulative emissions and break-even',x:'Lines start at manufacturing emissions and rise with distance. A diamond marks where a cleaner vehicle catches up with the baseline: its carbon break-even.'},
 {s:'#c3',t:'8. Grid sensitivity',x:'This shows how each vehicle performs on grids from 0 to 900 g CO₂e/kWh. Dots mark each scenario’s actual grid. Drag to zoom and double-click to reset.'},
 {s:'#tbl',t:'9. Results table',x:'All the numbers in one place, including lifetime tonnes and break-even distance. Use "Copy table as CSV" to paste into Excel.'},
 {s:'#guide',t:'10. Guide, factors and sharing',x:'Below the charts you can read the how-to guide and glossary, edit any emission factor, save or share your scenarios, and check the methods and sources.'},
 {t:'You’re ready',x:'Start by editing a scenario or adding your own. You can replay this tour any time with the Tutorial button at the top.'}
];
const tour=document.getElementById('tour'),hl=document.getElementById('tourHl'),card=document.getElementById('tourCard');
const T=document.getElementById('tourTitle'),X=document.getElementById('tourText'),N=document.getElementById('tourN');
const back=document.getElementById('tourBack'),next=document.getElementById('tourNext');
let i=0,target=null;
function place(){
 if(!target){hl.classList.add('none');return}
 hl.classList.remove('none');const r=target.getBoundingClientRect(),p=6;
 hl.style.left=(r.left+scrollX-p)+'px';hl.style.top=(r.top+scrollY-p)+'px';hl.style.width=(r.width+2*p)+'px';hl.style.height=(r.height+2*p)+'px';
}
function show(k){
 i=Math.max(0,Math.min(STEPS.length-1,k));const s=STEPS[i];
 T.textContent=s.t;X.textContent=s.x;N.textContent=(i+1)+' of '+STEPS.length;
 back.disabled=i===0;next.textContent=i===STEPS.length-1?'Finish':'Next';
 target=s.s?document.querySelector(s.s):null;
 if(target&&target.tagName==='DETAILS'&&s.s==='#guide')target.open=true;
 if(target&&s.open&&target.tagName==='DETAILS')target.open=true;
 if(target){const r=target.getBoundingClientRect();const tall=r.height>innerHeight*0.55;target.scrollIntoView({block:tall?'start':'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 place();setTimeout(place,350);setTimeout(place,800);
}
function open(){tour.hidden=false;show(0);card.focus();try{localStorage.setItem('tlca-tour-seen','1')}catch(e){}}
function close(){tour.hidden=true;target=null}
next.addEventListener('click',()=>{i===STEPS.length-1?close():show(i+1)});
back.addEventListener('click',()=>show(i-1));
document.getElementById('tourSkip').addEventListener('click',close);
document.getElementById('tourBtn').addEventListener('click',open);
document.addEventListener('keydown',e=>{if(tour.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')next.click();else if(e.key==='ArrowLeft'&&i>0)show(i-1)});
const tourRO=new ResizeObserver(()=>{if(!tour.hidden)place()});tourRO.observe(document.body);
addEventListener('scroll',()=>{if(!tour.hidden)place()},{passive:true});
let seen=false;try{seen=localStorage.getItem('tlca-tour-seen')==='1'}catch(e){seen=true}
if(!seen)setTimeout(open,700);
}
