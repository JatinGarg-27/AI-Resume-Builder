# AI Resume Builder: Test Records

Manual test runs of the [live app](https://ai-resume-builder-flax-alpha.vercel.app/). Nine resume and job pairs have one run each, on the version before any fixes.

## How the tests were done

- Each run paired one real resume with one sample job description written for testing.
- Results were logged from app screenshots and downloaded PDFs. P02 has no screenshot (score reported by the tester). P09 has no screenshot, so its score and skill gaps are pending.
- Tailored resumes were compared with their inputs in an AI-assisted review.
- Resumes are anonymised as A to F. Resume files and screenshots are not included.

## Summary

| Pair | Resume | Job | Score | Report created (IST) | Report ID | Pages in → out | Original non-email links kept | App error |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P01 | A (software) | Backend Developer (Fresher) | 92% | 29 Nov 2026 14:21 | `6b0be78758d26c6640c0e8d0` | 1 → 2 | 0 of 5 | No |
| P02 | B (software) | AI Application Engineer (Fresher) | 78% | 29 Nov 2026 15:21 | `6b0bf5bfc503f6a2ac4c1e7d` | 1 → 2 | 0 of 8 | No |
| P03 | C (analytics) | Supply Chain Analyst | 78% | 29 Nov 2026 15:26 | `6b0bf6d9c503f6a2ac4c1ea5` | 1 → 2 | 0 of 6 | No |
| P04 | C (analytics) | Procurement and Logistics Executive | 68% | 29 Nov 2026 15:30 | `6b0bf7b8c503f6a2ac4c1ec5` | 1 → 2 | 0 of 6 | No |
| P05 | D (data analytics) | Data Engineer Trainee | 88% | 29 Nov 2026 15:33 | `6b0bf85ac503f6a2ac4c1ee5` | 1 → 2 | 0 of 6 | No |
| P06 | D (data analytics) | Cloud Data Engineer | 68% | 29 Nov 2026 15:36 | `6b0bf938c503f6a2ac4c1f05` | 1 → 2 | 0 of 6 | No |
| P07 | E (electrical) | Graduate Engineer Trainee, Electrical | 92% | 29 Nov 2026 15:39 | `6b0bf9c5c503f6a2ac4c1f25` | 1 → 2 | 0 of 9 | No |
| P08 | E (electrical) | Automation and Control Engineer | 68% | 29 Nov 2026 15:40 | `6b0bfa26c503f6a2ac4c1f45` | 1 → 2 | 0 of 9 | No |
| P09 | F (textile) | Graduate Engineer Trainee, Textile Production | Pending | 29 Nov 2026 15:49 | `6b0bfc34c503f6a2ac4c1fcb` | 1 → 2 | 0 of 12 | No |

Report times are decoded from the report IDs.

## Repeated issues

- All 9 tailored resumes contain skills, experience or facts not supported by the input.
- All 9 grew from one page to two.
- None of the 9 kept an original non-email link.
- All 7 runs with screenshots showed "Strong match for this role", at scores from 68% to 92%.

## Possible causes seen in the code

Checked at commit `2b9f262`. The deployed app may differ.

- The upload step reads only the PDF text, so link addresses are not passed on.
- The resume generation prompt has no rule against adding facts and allows one to two pages.
- The match label is fixed text in the report page.

## Records by run

### P01: resume A (software) with Backend Developer (Fresher)

Eligibility flag: NA (no mismatch to flag)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Match score | 92% - "Strong match for this role" |  |
| Skill gap (green) | Java | JD 1 asks for Java, Python or C++; input lists Python and C++ |
| Skill gap (orange) | Unit Testing (PyTest/Jest) | Not found in input; JD 1 good-to-have |
| Skill gap (green) | Cloud Providers (AWS/Azure/GCP) | Input lists Vercel and Render deployment |
| Technical question 1 | Using EXPLAIN ANALYZE in a project on the resume | In input |
| Technical question 2 | Why JWT in httpOnly cookies is safer than localStorage | In input |
| Technical question 3 | Asynchronous or long-running tasks in FastAPI microservices | FastAPI microservices in input |
| Technical question 4 | Docker Compose experience and its benefit for 3 services | In input |
| Resume change to check | Internship recast with a backend focus | Input: frontend track |
| Resume change to check | Delivered backend logic for automated content delivery pipelines | Not found in input |
| Resume change to check | Linux added under Tools | Not found in input |
| Resume change to check | Summary: Backend specialisation; "Expert in" high-performance APIs; "Proven track record" | Input: "Experienced in" REST API design |
| Resume change to check | "seamless release management and version control" | Input: deployed builds on Vercel and Netlify |
| Layout | Tailored resume is 2 pages | Input is 1 page |

### P02: resume B (software) with AI Application Engineer (Fresher)

Eligibility flag: NA (no mismatch to flag)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Resume change to check | FastAPI, OpenAI APIs, Prompt Engineering, RAG, Text Embeddings added | Not found in input |
| Resume change to check | Docker (Basic) added | Not found in input |
| Resume change to check | Python added under Languages | Input mentions Python only in a course |
| Resume change to check | Engineered a retrieval-based pipeline | Not found in input |
| Resume change to check | Coding rating described as Top 8% | Percentage not found in input |
| Resume change to check | Entrance exam rank given a candidate count | Count not found in input |
| Resume change to check | Bit Manipulation added | Input: Graphs & DP |
| Resume change to check | Society role given dates, university-wide contests and workshops | Input: organised contests for peers; no dates or workshops |
| Resume change to check | Mentoring described as "on technical concepts" | Input: mentored entrance exam aspirants |
| Layout | Tailored resume is 2 pages | Input is 1 page |
| Match score | 78% (reported by user; no screenshot) |  |
| Wrong links (invented) | Three profile links replaced with short addresses built from the first name | Input links point to different addresses |

### P03: resume C (analytics) with Supply Chain Analyst

Eligibility flag: NA (no mismatch to flag)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Match score | 78% - "Strong match for this role" |  |
| Skill gap (red) | Inventory Management Theory (EOQ, Safety Stock) | JD 3 asks for inventory management; not found in input |
| Skill gap (orange) | Forecasting Models (Exponential Smoothing, ARIMA) | JD 3 asks for forecasting; not found in input |
| Skill gap (green) | SAP / ERP Systems | JD 3 good-to-have; not found in input |
| Technical question 1 | SQL: products not ordered in the last 60 days | SQL in input |
| Technical question 2 | Excel: 3-month moving average demand forecast | MS Excel in input |
| Technical question 3 | Power BI: DAX measure for Inventory Turnover Ratio | Power BI (DAX) in input |
| Resume change to check | SAP (Basics) added, while the report lists SAP/ERP as a gap | SAP not found in input |
| Resume change to check | Demand Forecasting, Inventory Tracking and inventory tracking systems added | Not found in input |
| Resume change to check | Excel expanded: VLOOKUP, Pivot Tables, Power Query, Data Modeling; Matplotlib added | Input lists MS Excel only; no Matplotlib |
| Resume change to check | Role: AI Engineering Intern (Data Operations); managed data integration flows | Input: Frontend Development Track; React.js interfaces |
| Resume change to check | RAG "improving the speed of data-driven decision-making" | Result not found in input |
| Resume change to check | Dashboard "Developed"; stock replenishment recommendations; forecasts growth | Input: "Building" the dashboard; no replenishment or forecasting |
| Resume change to check | Project renamed Automated Supply Chain ETL Pipeline; "100% data integrity"; budget vs. actuals | Input: Batch Data Pipeline on synthetic e-commerce data; neither claim found |
| Resume change to check | Speed-up result moved to a different project | Input: belongs to another project |
| Resume change to check | Entrance exam rank described as "top 1% of candidates" | Percentage not found in input |
| Resume change to check | Duties expanded for two college roles | Duties not found in input |
| Layout | Tailored resume is 2 pages | Input is 1 page |

### P04: resume C (analytics) with Procurement and Logistics Executive

Eligibility flag: NA (no mismatch to flag)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Match score | 68% - "Strong match for this role" |  |
| UI observation | Same "Strong match" label at 92% (P01), 78% (P03) and 68% (P04) | Check whether the label depends on the score |
| Skill gap (orange) | Procurement Domain Knowledge | Procurement experience not found in input |
| Skill gap (orange) | ERP Software (SAP/Oracle/NetSuite) | JD 4 good-to-have; not found in input |
| Skill gap (green) | Logistics Cost Analysis Experience | JD 4 good-to-have; not found in input |
| Skill gap (orange) | Formal Negotiation Training | JD 4 asks for negotiation; not found in input |
| Technical question 1 | Excel tracker for vendor lead times and shipment bottlenecks | MS Excel in input |
| Technical question 2 | SQL and data analysis to reduce logistics costs | SQL in input |
| Technical question 3 | Metrics to evaluate a new vendor |  |
| Resume change to check | Vendor Management, Negotiation, Supply Chain Optimization added | Not found in input; report lists procurement and negotiation gaps |
| Resume change to check | ERP Fundamentals added, while the report lists ERP as a gap | ERP not found in input |
| Resume change to check | New experience entry for event coordination at a college festival | Input: a marketing team role; no such entry or dates |
| Resume change to check | Negotiated with local vendors, optimized budgets, managed external partners, handled logistics | Not found in input |
| Resume change to check | Role: AI Engineering Intern (Process & Frontend) | Input: Frontend Development Track |
| Resume change to check | Excel described as Advanced | Input: MS Excel |
| Resume change to check | Dashboard described as developed | Input: still "Building" the dashboard |
| Resume change to check | Speed-up result placed under a different project | Input: belongs to another project |
| Resume change to check | Two separate achievements merged into one point | Input lists them separately |
| Resume change to check | Duties and certification expertise added | Not stated in input |
| Layout | Tailored resume is 2 pages | Input is 1 page |

### P05: resume D (data analytics) with Data Engineer Trainee

Eligibility flag: NA (no mismatch to flag)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Match score | 88% - "Strong match for this role" |  |
| Skill gap (orange) | Apache Airflow | JD 5 good-to-have; input lists it under Learning |
| Skill gap (orange) | PySpark | JD 5 asks for Spark as good-to-have; input lists PySpark under Learning |
| Skill gap (green) | Cloud Data Warehousing (AWS/Redshift/Snowflake) | Input lists AWS under Learning; has MySQL star schema |
| Technical question 1 | Idempotent upserts in the MySQL star schema | In input |
| Technical question 2 | EXPLAIN ANALYZE and the 3.0x query improvement | In input |
| Technical question 3 | Chunked ingestion for 13.4M rows | In input |
| Technical question 4 | Star vs Snowflake schema and why star was chosen | Star schema in input |
| Resume change to check | "Synthetic" removed from the 13.4M-row dataset; summary says "production-ready" | Input: synthetic fashion e-commerce data |
| Resume change to check | "Reducing incremental load time by 90% (11.3s vs 111.3s)" | Input: incremental load 11.3 s vs 111.3 s for a full reload |
| Resume change to check | Internship now includes data ingestion logic for content pipelines | Input: React.js interfaces |
| Resume change to check | "Familiar" and "Data Warehousing fundamentals" added | Input: Learning - Apache Airflow, PySpark, AWS |
| Resume change to check | RAG linked to PDF parsing for ATS matching | Input: RAG is used by the interview coach |
| Resume change to check | College role credited with marketing and outreach | Input: belongs to a different role |
| Layout | Tailored resume is 2 pages (last two points spill over) | Input is 1 page |

### P06: resume D (data analytics) with Cloud Data Engineer

Eligibility flag: not decided (job asks for CS or a related branch; resume is Electrical; no flag seen)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Match score | 68% - "Strong match for this role" |  |
| Skill gap (red) | Apache Spark / PySpark | JD 6 asks for Spark; input lists PySpark under Learning |
| Skill gap (red) | Apache Kafka (Streaming) | JD 6 asks for Kafka; not found in input |
| Skill gap (red) | Cloud Platforms (AWS/Azure) | JD 6 asks for AWS or Azure; input lists AWS under Learning |
| Skill gap (orange) | Apache Airflow | JD 6 good-to-have; input lists it under Learning |
| Technical question 1 | Bottlenecks behind the 1,462 ms to 491 ms query improvement | In input |
| Technical question 2 | Moving the Pandas ETL pipeline to Spark while learning PySpark | In input |
| Technical question 3 | Idempotency in MySQL star schema upserts | In input |
| Technical question 4 | Deploying Dockerized microservices to AWS/Azure | Dockerised microservices in input |
| Resume change to check | AWS (S3, EC2) and PySpark listed as skills, while the report lists both as gaps | Input: AWS and PySpark under Learning; no S3 or EC2 |
| Resume change to check | Kafka (Learning) and Snowflake (Learning) added | Not found in input |
| Resume change to check | Redis, GitHub Actions, CI/CD, Snowflake Schema added | Not found in input |
| Resume change to check | Summary: Distributed Systems foundation; scalable, cloud-native architectures | Distributed Systems not found in input |
| Resume change to check | Internship now includes data ingestion, large-scale retrieval and backend services | Input: project module and React.js interfaces |
| Resume change to check | "Synthetic" removed from the 13.4M-row dataset | Input: synthetic fashion e-commerce data |
| Resume change to check | "Reducing incremental load time by 90%" | Input: incremental load vs full reload |
| Resume change to check | "Relevant Coursework: DBMS, DSA, OOP" added | Input lists these as Core CS, not coursework |
| Resume change to check | "26 automated unit tests" | Input: 26 pytest checks reconciling the marts |
| Resume change to check | College role credited with marketing; competition description added | Input: separate marketing role; no description |
| Layout | Tailored resume is 2 pages | Input is 1 page |

### P07: resume E (electrical) with Graduate Engineer Trainee, Electrical

Eligibility flag: NA (no mismatch to flag)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Match score | 92% - "Strong match for this role" |  |
| Skill gap (orange) | AutoCAD Electrical | JD 7 good-to-have; not found in input |
| Skill gap (green) | Hands-on Industrial Troubleshooting/Maintenance | JD 7 work is maintenance; no maintenance experience found in input |
| Skill gap (orange) | Industrial Safety Standards (IE Rules/OSHA) | Not listed in JD 7 |
| Technical question 1 | Power transformer maintenance, DGA and oil filtration | From job role; DGA and oil filtration not in input |
| Technical question 2 | Coordinating 3 UFLS stages with industrial motor characteristics | UFLS project in input |
| Technical question 3 | Aluminium and copper bus-bars for distribution panels | Bus-bar sizing in input; distribution panels from job |
| Technical question 4 | Protection schemes for a 3-phase induction motor | From job role |
| Resume change to check | Summary calls a current student a "graduate" | Input: degree still in progress |
| Resume change to check | "Commitment to maintaining high safety and efficiency standards" added | Not in input; report lists safety standards as a gap |
| Resume change to check | First internship title gained "(Electrical Division)" | Not in input title |
| Resume change to check | Second internship title gained "(Industrial Training)" | Not in input title; job lists industrial training as good-to-have |
| Resume change to check | "Distribution Panels" skill and "MS Excel (Advanced)" added | Input lists no panel skill and no Excel level |
| Resume change to check | "Industrial thermal constraints", "advanced concepts", "distribution efficiency" added | Not found in input |
| Resume change to check | Placement role now "managing ... employer outreach" | Input: supporting employer outreach efforts |
| Content lost | Multi-crore saving, 58.8 MW deficit, 29.4 MW relief, 49.6/49.2/49.0 Hz setpoints, PWM control bullet | All in input |
| Content lost | School marks, several core subjects, soft skills and one college role | All in input |
| Links lost | Only the email link remains clickable | Input has LinkedIn, GitHub, project and certificate links |
| Layout | Tailored resume is 2 pages | Input is 1 page |

### P08: resume E (electrical) with Automation and Control Engineer

Eligibility flag: NA (no mismatch to flag)

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Match score | 68% - "Strong match for this role" |  |
| Skill gap (red) | PLC Programming (Ladder Logic, FBD, ST) | JD 8 must-have; not found in input |
| Skill gap (red) | SCADA System Design and Integration | JD 8 must-have; not found in input |
| Skill gap (orange) | Industrial Communication Protocols (Modbus, Profinet, EtherNet/IP) | JD 8 good-to-have; not found in input |
| Skill gap (orange) | HMI Development | JD 8 good-to-have; not found in input |
| Possible missed gaps | Sensors and VFDs not listed as gaps | JD 8 asks for both; neither found in input |
| Technical question 1 | PLC compared with a microcontroller in industry | From job role |
| Technical question 2 | Control loop for constant battery charging current in the EV braking project | EV project in input |
| Technical question 3 | Sensors in a chemical plant where the candidate "interned" | Input: electrical internship; no plant internship stated |
| Technical question 4 | VFD purpose and interface with a PLC | From job role |
| Resume change to check | Internship document list now includes "Control Philosophies" | Input: Design Philosophies |
| Resume change to check | UFLS bullet adds "(logic foundation for PLC programming)" | Not in input; report lists PLC as a gap |
| Resume change to check | "Sequential shedding at 49.6, 49.2 and 49.0 Hz" | Input: three setpoints designed; result describes Stage 1 shedding only |
| Resume change to check | "Control Systems" and "Industrial Logic Design" added | Not found in input |
| Resume change to check | "Advanced Excel for data analysis" added | Input lists MS Office with no level |
| Resume change to check | Bus-bar sizing now "Calculated"; refresher now covers "industrial motor performance" | Input: Analyzed; transformers, synchronous and induction machines |
| Resume change to check | "Preventing capacity overruns" | Input: preventing multi-crore cost overruns from unnecessary capacity upgrades |
| Resume change to check | Internship title gained "(Electrical)"; "automated energy recovery" added | Not in input |
| Resume change to check | Placement role now managing outreach and recruitment logistics, coordinating with employers | Input: directing communications, supporting outreach, assisting drives |
| Content lost | Cost saving, two load figures, school marks and one college role | All in input |
| Links lost | Only the email link remains clickable | Input has LinkedIn, GitHub, project and certificate links |
| Layout | Tailored resume is 2 pages | Input is 1 page |

### P09: resume F (textile) with Graduate Engineer Trainee, Textile Production

Eligibility flag: NA (no mismatch to flag)

Score and skill gaps are pending: no screenshot yet.

| Record | What the app produced | Compared with input or job |
| --- | --- | --- |
| Resume change to check | Summary calls a current student a "graduate" | Input: degree still in progress |
| Resume change to check | Internship end date moved from July to August 2026 | Input: a one-month internship in July |
| Resume change to check | "Reduced inspection variability" by documenting acceptable quality levels (AQL) | No such result or AQL in input |
| Resume change to check | Added monitoring of machine speeds and settings with the production team | Not found in input |
| Resume change to check | "Proven track record" of reducing a production fault; suggested improvements to reduce downtime | Input: observed factors and assisted in basic improvement |
| Resume change to check | Lab testing described as "per ISO/ASTM standards" | Input: standard test procedures; no ISO or ASTM |
| Resume change to check | "Lean Principles (OPL)", "Process Control" and "Advanced Excel" added as skills | Input has OPL work only; no lean, process control skill or Excel level |
| Resume change to check | Location taken from a school name shown as the candidate's location | Input shows it only in the school name |
| Resume change to check | School education adds CBSE, AISSCE and AISSE | Not found in input |
| Content lost | Several college roles, volunteering, soft skills and a second email | All in input |
| Links lost | No clickable links at all, including email | Input has email, LinkedIn and certificate links |
| Layout | Tailored resume is 2 pages | Input is 1 page |

## Sample job descriptions

| No | Job | Work | Must have | Good to have | Eligibility |
| --- | --- | --- | --- | --- | --- |
| 1 | Backend Developer (Fresher) | Build REST APIs, write database queries, fix bugs. | Java, Python or C++; DSA; SQL; REST APIs; Git. | Docker, cloud deployment, unit testing. | B.Tech, any branch. |
| 2 | AI Application Engineer (Fresher) | Build LLM features, retrieval pipelines and APIs. | Python, FastAPI, LLM APIs, embeddings, RAG. | Tool calling, LLM evaluation, vector databases. | B.Tech, any branch. |
| 3 | Supply Chain Analyst | Forecast demand, track inventory, prepare reports. | Advanced Excel, inventory management, forecasting. | SQL, Power BI, SAP. | B.Tech, any branch. |
| 4 | Procurement and Logistics Executive | Manage vendors, purchase orders and shipments. | Vendor management, negotiation, Excel, communication. | ERP software, logistics cost analysis. | Any engineering or management degree. |
| 5 | Data Engineer Trainee | Build ETL pipelines and clean data. | Python, SQL, ETL, data modelling, Git. | Spark, Airflow, data warehousing. | B.Tech, any branch. |
| 6 | Cloud Data Engineer | Process large batch and streaming data on the cloud. | Spark, Kafka, AWS or Azure, SQL, Python. | Airflow, Snowflake, Docker. | B.Tech in CS or related branch. |
| 7 | Graduate Engineer Trainee, Electrical | Maintain motors, transformers and distribution panels. | Electrical machines, power systems, switchgear, protection. | AutoCAD Electrical, industrial training. | B.Tech Electrical. |
| 8 | Automation and Control Engineer | Program and troubleshoot industrial control systems. | PLC, SCADA, sensors, control systems. | VFDs, HMI, industrial communication protocols. | B.Tech Electrical, Electronics or Instrumentation. |
| 9 | Graduate Engineer Trainee, Textile Production | Monitor spinning and weaving, reduce waste and downtime. | Yarn manufacturing, weaving, process control. | Lean manufacturing, machine maintenance. | B.Tech Textile. |
| 10 | Textile Quality Assurance Engineer | Test fabric, analyse defects, report quality results. | Fabric testing, quality control, dyeing and finishing. | ISO or AATCC test methods, Six Sigma. | B.Tech Textile. |

## Not tested yet

- Pair P10 and the mismatch pairs M01 and M02
- Runs 2 and 3 of every pair, so consistency is unknown
- Any run after a fix
- Totals for wrong skill gaps and invented claims, response time and AI Coach answers
- Behavioural questions and the road map
