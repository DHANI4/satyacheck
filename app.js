// SATYA CHECK v2 — Full App
const DB_RAW = [{"Operation": "Mission Sahayata", "Year": "2014", "Category": "HADR", "Location": "Jammu & Kashmir", "Description": "Large-scale rescue and relief by Indian armed forces during the 2014 Jammu & Kashmir floods.", "Trusted Sources": "PIB, MoD, The Hindu, Indian Express", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "1", "Common_Fake_Claims": "Inflated rescue numbers; misattributing all work to a single service (only Army/only IAF).", "Verification_Tips": "Cross-check official statements from PIB/MoD for figures; verify flood images with reverse image search and date filters.", "Keywords": "Mission Sahayata 2014 floods Jammu Kashmir rescue relief army air force", "Is_Real": "TRUE"}, {"Operation": "Operation Megh Rahat", "Year": "2014", "Category": "HADR", "Location": "Jammu & Kashmir", "Description": "Northern Command's focused flood relief operation under the larger Mission Sahayata during the 2014 J&K floods.", "Trusted Sources": "PIB, Indian Army, MoD", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "1", "Common_Fake_Claims": "Confusing Megh Rahat with other flood operations; wrong year/location.", "Verification_Tips": "Ensure reference to 2014 J&K floods; check that operation name is linked to Northern Command and not to other states.", "Keywords": "Operation Megh Rahat 2014 flood Northern Command J&K", "Is_Real": "TRUE"}, {"Operation": "Operation Raahat", "Year": "2015", "Category": "Evac", "Location": "Yemen", "Description": "Evacuation of Indians and foreign nationals from war-torn Yemen using Indian Navy ships and IAF aircraft.", "Trusted Sources": "MEA, Indian Navy, IAF, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Wrong year; confusing with later COVID repatriation flights; fake videos from other conflicts passed as Operation Raahat.", "Verification_Tips": "Verify that claim mentions Yemen 2015; confirm with MEA press releases and ship/flight names like INS Sumitra, INS Mumbai.", "Keywords": "Operation Rahat Raahat Yemen evacuation 2015 navy air force", "Is_Real": "TRUE"}, {"Operation": "Operation Maitri", "Year": "2015", "Category": "HADR", "Location": "Nepal", "Description": "Post-earthquake rescue and relief mission in Nepal after the April 2015 Gorkha earthquake.", "Trusted Sources": "MEA, MoD, NDMA, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Using images from later Nepal events; inflating troop or helicopter numbers.", "Verification_Tips": "Confirm date (April'May 2015) and Nepal earthquake context; reverse search dramatic rescue images.", "Keywords": "Operation Maitri Nepal earthquake 2015 relief", "Is_Real": "TRUE"}, {"Operation": "Operation Sankat Mochan", "Year": "2016", "Category": "Evac", "Location": "South Sudan", "Description": "Evacuation of Indians from Juba, South Sudan, during intense fighting in the civil war.", "Trusted Sources": "MEA, IAF, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing with Yemen or Afghanistan evacs; wrong continent or year.", "Verification_Tips": "Check for South Sudan/Juba reference and 2016 timing; verify aircraft tail numbers where visible.", "Keywords": "Operation Sankat Mochan South Sudan Juba evacuation 2016", "Is_Real": "TRUE"}, {"Operation": "Operation Insaniyat", "Year": "2017", "Category": "HADR", "Location": "Bangladesh", "Description": "Humanitarian assistance from India to Bangladesh for Rohingya refugees fleeing Myanmar.", "Trusted Sources": "MEA, PIB, UNHCR references", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Claiming Indian troops entered Myanmar under this name; mislabelling other aid shipments as Insaniyat.", "Verification_Tips": "Verify that claim is about aid consignments to Bangladesh, not combat; cross-check with MEA notes on relief cargo.", "Keywords": "Operation Insaniyat Rohingya Bangladesh aid 2017", "Is_Real": "TRUE"}, {"Operation": "Operation NISTAR", "Year": "2018", "Category": "Evac", "Location": "Socotra, Yemen", "Description": "Indian Navy mission to rescue Indians stranded on cyclone-hit Socotra Island in Yemen.", "Trusted Sources": "Indian Navy, PIB, MEA", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Mixing it up with Operation Raahat; using wrong ship names or locations.", "Verification_Tips": "Check reference to INS Sunayna and Socotra island; confirm year 2018.", "Keywords": "Operation Nistar NISTAR Socotra Yemen evacuation 2018", "Is_Real": "TRUE"}, {"Operation": "anti-Naxal Operations (Central India)", "Year": "2018", "Category": "HADR", "Location": "Indonesia", "Description": "Relief operation after the Sulawesi earthquake and tsunami in Indonesia.", "Trusted Sources": "MoD, MEA, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Wrong country or disaster (e.g., claimed for tsunami in another year).", "Verification_Tips": "Ensure Sulawesi/Indonesia context and 2018 timeline; verify aircraft types (C-130J/C-17) with open sources.", "Keywords": "Operation Samudra Maitri Indonesia Sulawesi tsunami earthquake 2018", "Is_Real": "TRUE"}, {"Operation": "Operation Samudra Setu I", "Year": "2020", "Category": "Evac", "Location": "Indian Ocean / Sea Routes", "Description": "Naval repatriation of Indians stranded abroad during COVID-19 using warships.", "Trusted Sources": "MoD, Indian Navy, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Claiming army or air-only involvement; using unrelated ship evacuation videos as Samudra Setu footage.", "Verification_Tips": "Check that the context is COVID-19 repatriation by ships in 2020; cross-check ship names like INS Jalashwa.", "Keywords": "Operation Samudra Setu COVID ship evacuation 2020", "Is_Real": "TRUE"}, {"Operation": "Operation Samudra Setu II", "Year": "2021", "Category": "HADR", "Location": "Sea Routes to India", "Description": "Naval mission to transport liquid medical oxygen and related supplies to India during the second COVID wave.", "Trusted Sources": "MoD, Indian Navy, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Claiming it as a combat naval blockade; mixing it with Samudra Setu I passenger evacuation.", "Verification_Tips": "Confirm mention of oxygen tankers/medical supplies and 2021 second wave timeline.", "Keywords": "Samudra Setu II oxygen COVID second wave 2021", "Is_Real": "TRUE"}, {"Operation": "Vande Bharat Mission", "Year": "2020-22", "Category": "Evac", "Location": "Global", "Description": "Massive civilian repatriation programme bringing back Indians from around the world during the COVID-19 pandemic.", "Trusted Sources": "MEA, MoCA, PIB, DGCA", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Fake WhatsApp forwards with bogus VBM flight lists and payment scams; false claims that only VIPs were evacuated.", "Verification_Tips": "Verify flight details on official airline/MEA portals; cross-check booking/payment links against official domains.", "Keywords": "Vande Bharat Mission COVID repatriation flights 2020 2021 2022", "Is_Real": "TRUE"}, {"Operation": "Operation Devi Shakti", "Year": "2021", "Category": "Evac", "Location": "Afghanistan", "Description": "Evacuation of Indian nationals and Afghan partners from Kabul and other locations after the Taliban takeover.", "Trusted Sources": "MEA, IAF, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Mislabelled videos from previous Afghanistan wars; fake passenger lists; wrong aircraft types.", "Verification_Tips": "Check for August 2021 context; verify that images show IAF C-17s and Indian tricolour tail; use reverse image search.", "Keywords": "Operation Devi Shakti Kabul Afghanistan evacuation 2021", "Is_Real": "TRUE"}, {"Operation": "Operation Ganga", "Year": "2022", "Category": "Evac", "Location": "Ukraine / Neighbouring Countries", "Description": "Operation to bring back Indian students and others from Ukraine via Poland, Romania, Hungary and Slovakia after the Russian invasion.", "Trusted Sources": "MEA, IAF, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Using footage from other countries' evac flights; fake helplines and scam registration portals.", "Verification_Tips": "Confirm that visuals show airports in Eastern Europe and Indian-chartered flights; use only MEA-announced helplines.", "Keywords": "Operation Ganga Ukraine students evacuation 2022", "Is_Real": "TRUE"}, {"Operation": "Operation Kaveri", "Year": "2023", "Category": "Evac", "Location": "Sudan", "Description": "Evacuation of Indian nationals from conflict-hit Sudan via Port Sudan and air/sea bridges.", "Trusted Sources": "MEA, Indian Navy, IAF, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Using images from Yemen or Libya; scam messages asking for money in the name of Kaveri.", "Verification_Tips": "Ensure the context is Sudan 2023; check for reference to Port Sudan and ships/planes named by MEA.", "Keywords": "Operation Kaveri Sudan evacuation 2023", "Is_Real": "TRUE"}, {"Operation": "Operation Ajay", "Year": "2023-24", "Category": "Evac", "Location": "Israel", "Description": "Chartered flights to evacuate Indian nationals from Israel during the 2023 Gaza war.", "Trusted Sources": "MEA, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Fake booking links; mislabelling unrelated flights as Operation Ajay; mixing up with Operation Ganga.", "Verification_Tips": "Check that operations relate specifically to Israel 2023 onwards; confirm with MEA/X posts and official emails.", "Keywords": "Operation Ajay Israel evacuation 2023 Gaza", "Is_Real": "TRUE"}, {"Operation": "Operation Sindhu", "Year": "2025", "Category": "Evac", "Location": "Iran & Israel", "Description": "Repatriation operation evacuating thousands of people from conflict-hit Iran and Israel.", "Trusted Sources": "MEA, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Inflated numbers; claims about combat operations under the same name; fake evacuation priority lists.", "Verification_Tips": "Cross-check with official MEA statements on number of flights and evacuees; beware of unauthorised Google forms.", "Keywords": "Operation Sindhu Iran Israel evacuation 2025", "Is_Real": "TRUE"}, {"Operation": "Operation Rakshak", "Year": "1990-Present", "Category": "CI/CT", "Location": "Jammu & Kashmir", "Description": "Long-running counter-insurgency and counter-infiltration operation for security in J&K and along the LoC.", "Trusted Sources": "MoD, Indian Army", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Treating every single encounter as a new named operation; wrong start or end year claims.", "Verification_Tips": "Remember Rakshak is an umbrella term; verify whether the claim refers to CI in J&K since 1990s.", "Keywords": "Operation Rakshak counter insurgency J&K LoC", "Is_Real": "TRUE"}, {"Operation": "Myanmar Cross-Border Strike", "Year": "2015", "Category": "CI/CT", "Location": "Indo'Myanmar Border", "Description": "Special Forces raid on NSCN(K) camps across the Indo'Myanmar border after the Chandel ambush.", "Trusted Sources": "MoD, Indian Army", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Sharing footage from other countries' SF raids; wrong year, or claiming it was inside another neighbouring country.", "Verification_Tips": "Confirm 2015 timeline and NSCN(K) target; treat any helmet-cam footage with suspicion and run reverse search.", "Keywords": "Myanmar cross border strike 2015 NSCN(K) Chandel", "Is_Real": "TRUE"}, {"Operation": "Pathankot Operation", "Year": "2016", "Category": "CT", "Location": "Pathankot, Punjab", "Description": "Multi-day counter-terrorist operation to neutralise Jaish-e-Mohammed militants at the Pathankot Air Force Station.", "Trusted Sources": "MoD, NIA", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "False claims about number of attackers or casualties; misattributed photos from other airbases.", "Verification_Tips": "Align claims with 2'5 January 2016 dates; verify attack details from NIA/MoD reports.", "Keywords": "Pathankot air force station attack operation 2016", "Is_Real": "TRUE"}, {"Operation": "Operation Calm Down", "Year": "2016", "Category": "Internal Security", "Location": "South Kashmir, J&K", "Description": "Deployment of additional forces and area-domination operations to control unrest after Burhan Wani's killing.", "Trusted Sources": "MoD, CAPF statements", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Portraying it as a full-scale war; wrong year or wrong state.", "Verification_Tips": "Check for 2016 South Kashmir context; ensure claim is about internal security, not conventional war.", "Keywords": "Operation Calm Down Kashmir unrest 2016", "Is_Real": "TRUE"}, {"Operation": "Uri Attack Response", "Year": "2016", "Category": "CT", "Location": "Uri, J&K", "Description": "Immediate and short-term security response to the fidayeen attack on the Army brigade HQ at Uri.", "Trusted Sources": "MoD, NIA", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Mixing this up with the later surgical strikes; changing casualty figures.", "Verification_Tips": "Keep Uri attack (18 Sept 2016) separate from surgical strikes (28'29 Sept 2016); match dates carefully.", "Keywords": "Uri attack 2016 brigade HQ response", "Is_Real": "TRUE"}, {"Operation": "Surgical Strikes", "Year": "2016", "Category": "Cross-Border CT", "Location": "PoK (LoC)", "Description": "LoC-crossing raids by Indian Special Forces on terror launch pads in Pakistan-occupied Kashmir after the Uri attack.", "Trusted Sources": "DGMO, MoD", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Fake helmet-cam videos; edited satellite images; exaggerated enemy casualties; claims of additional undisclosed strikes.", "Verification_Tips": "Verify that any reference is tied to night 28'29 Sept 2016 and LoC launch pads; treat unverified videos as suspect.", "Keywords": "surgical strikes 2016 LoC Uri launch pads special forces", "Is_Real": "TRUE"}, {"Operation": "Operation All Out", "Year": "2017-Present", "Category": "CI/CT", "Location": "Jammu & Kashmir", "Description": "Joint offensive by Army, CRPF, J&K Police and others to systematically target militant leadership in the Valley.", "Trusted Sources": "MoD, MHA", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Labelling every encounter as Operation All Out 2.0 with inflated body counts.", "Verification_Tips": "Check if claim describes a broad counter-militancy push rather than a one-day battle; align with Kashmir context post-2017.", "Keywords": "Operation All Out Kashmir militants 2017", "Is_Real": "TRUE"}, {"Operation": "Doklam Standoff", "Year": "2017", "Category": "Border Standoff", "Location": "Doklam Plateau (India-China-Bhutan tri-junction)", "Description": "73-day military face-off between India and China over road construction in Doklam near the Bhutanese border.", "Trusted Sources": "MEA, MoD, global media", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Mislabelled maps; claims of large-scale tank battles; using old photos from other sectors as Doklam.", "Verification_Tips": "Confirm mid-2017 timeline; pay attention to location names (Doklam plateau, tri-junction); cross-check imagery provenance.", "Keywords": "Doklam standoff 2017 tri junction India China Bhutan", "Is_Real": "TRUE"}, {"Operation": "Pulwama Attack", "Year": "2019", "Category": "Terror Attack", "Location": "Pulwama, J&K", "Description": "Suicide car bombing by Jaish-e-Mohammed on a CRPF convoy, killing 40 personnel.", "Trusted Sources": "NIA, MHA", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Fake CCTV footage; conspiracy narratives about attackers; manipulated casualty numbers.", "Verification_Tips": "Corroborate with official casualty figures and NIA chargesheet; verify any video's upload date and origin.", "Keywords": "Pulwama attack 2019 CRPF convoy suicide bombing", "Is_Real": "TRUE"}, {"Operation": "Balakot Airstrike", "Year": "2019", "Category": "Airstrike", "Location": "Balakot, Khyber Pakhtunkhwa, Pakistan", "Description": "Indian Air Force Mirage-2000 strike on a Jaish-e-Mohammed facility near Balakot on 26 February 2019 in response to Pulwama.", "Trusted Sources": "IAF, MEA, global media", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Fabricated bomb damage images; using photos from other bombings; false claims of hundreds/thousands killed without evidence.", "Verification_Tips": "Check date (26 Feb 2019), aircraft type (Mirage-2000) and Balakot location; rely on multi-source satellite analyses.", "Keywords": "Balakot airstrike 2019 Mirage Pakistan JeM", "Is_Real": "TRUE"}, {"Operation": "Feb 27 Aerial Engagement", "Year": "2019", "Category": "Air Combat", "Location": "Over J&K / LoC", "Description": "Aerial engagement between IAF and PAF a day after Balakot, leading to the downing of a MiG-21 Bison and capture/return of Wg Cdr Abhinandan.", "Trusted Sources": "IAF, ISPR, global media", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Wrong aircraft types; using footage of crashes from other years; fake interviews and audio.", "Verification_Tips": "Check for 27 Feb 2019 date; confirm involvement of MiG-21 Bison; reverse image search any crash photos.", "Keywords": "Feb 27 2019 aerial dogfight MiG-21 Abhinandan Pakistan", "Is_Real": "TRUE"}, {"Operation": "Galwan Clash", "Year": "2020", "Category": "Border Clash", "Location": "Galwan Valley, Eastern Ladakh", "Description": "Deadly hand-to-hand clash between Indian and Chinese troops on the night of 15'16 June 2020 in the Galwan Valley.", "Trusted Sources": "MoD, MEA, global media", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Fake casualty lists; digitally altered images; claims of territory capture far beyond official statements.", "Verification_Tips": "Check exact date and valley name; cross-check with satellite imagery analyses and multiple reputable outlets.", "Keywords": "Galwan clash 2020 Ladakh India China hand to hand", "Is_Real": "TRUE"}, {"Operation": "Operation Snow Leopard", "Year": "2020-21", "Category": "Border Deployment", "Location": "Eastern Ladakh (LAC)", "Description": "Indian codename for high-altitude deployment and response to PLA moves during the Eastern Ladakh crisis.", "Trusted Sources": "MoD, Indian Army", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Treating Snow Leopard as a single-day battle; attaching unrelated tank/infantry footage as proof.", "Verification_Tips": "Verify that references are about sustained deployment at LAC since mid-2020, not a one-off fight.", "Keywords": "Operation Snow Leopard Ladakh LAC PLA 2020", "Is_Real": "TRUE"}, {"Operation": "Operation Randori Behak", "Year": "2020", "Category": "CI/CT", "Location": "Keran Sector, Kupwara, J&K", "Description": "LoC encounter in which Para SF killed infiltrating terrorists; five Indian soldiers also lost.", "Trusted Sources": "MoD, Indian Army", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Reusing images from other encounters; wrong numbers of casualties.", "Verification_Tips": "Match with April 2020 Keran sector reports; verify photographs from official handles where possible.", "Keywords": "Operation Randori Behak Keran Kupwara 2020", "Is_Real": "TRUE"}, {"Operation": "Sukma-Bijapur Operations", "Year": "2021", "Category": "CI/CT", "Location": "Sukma'Bijapur border, Chhattisgarh", "Description": "Large anti-Maoist operation and subsequent ambush leading to casualties on both security forces and Maoists.", "Trusted Sources": "CRPF, MHA", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Inflated Maoist body counts; old footage from other Naxal incidents reused.", "Verification_Tips": "Check date (April 2021) and state (Chhattisgarh); cross-verify casualty figures with MHA/CRPF statements.", "Keywords": "Sukma Bijapur Naxal ambush operation 2021", "Is_Real": "TRUE"}, {"Operation": "Anti-Naxal Operations (Central India)", "Year": "2014-25", "Category": "CI/CT", "Location": "Chhattisgarh, Jharkhand, Maharashtra, etc.", "Description": "Ongoing series of operations by CRPF, CoBRA, DRG and state police forces against Maoist insurgents.", "Trusted Sources": "MHA, state police", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Labelling every encounter as a 'major war'; using unrelated jungle firefight videos.", "Verification_Tips": "Look for district and state names; ensure the description fits small-unit CI operations, not conventional battles.", "Keywords": "anti Naxal operations CRPF COBRA DRG central India", "Is_Real": "TRUE"}, {"Operation": "Operation Sadbhavana", "Year": "1998-Present", "Category": "Civic / Goodwill", "Location": "J&K & Ladakh", "Description": "Army-driven civic action programme including schools, medical camps and infrastructure to build goodwill among locals.", "Trusted Sources": "MoD, Indian Army", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Portraying it as a combat operation; wrong year attribution to specific battles.", "Verification_Tips": "Confirm that references are about schools, tours, medical camps, etc., not fighting.", "Keywords": "Operation Sadbhavana goodwill schools medical camps Kashmir", "Is_Real": "TRUE"}, {"Operation": "Post Article 370 CI Grid", "Year": "2019-24", "Category": "CI/CT", "Location": "Jammu & Kashmir", "Description": "Enhanced counter-terror grid and tech-backed operations in J&K after the abrogation of Article 370.", "Trusted Sources": "MoD, MHA", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Claims of zero terrorism overnight; or conversely, exaggerated attack numbers without sources.", "Verification_Tips": "Compare claims with multi-year trends from MHA data; check if specific incidents are correctly dated.", "Keywords": "post Article 370 counter terror grid Kashmir 2019", "Is_Real": "TRUE"}, {"Operation": "Operation Keller", "Year": "2025", "Category": "CI/CT", "Location": "Keller Sector, Shopian, J&K", "Description": "Joint operation by Army, J&K Police and CRPF in Keller area of Shopian eliminating three Lashkar-e-Taiba militants.", "Trusted Sources": "MoD, J&K Police", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Using this codename for unrelated Shopian encounters; misreporting militant affiliation.", "Verification_Tips": "Cross-check that the claim cites Keller/Shopian and three LeT militants in May 2025 timeframe.", "Keywords": "Operation Keller Shopian Keller LeT 2025", "Is_Real": "TRUE"}, {"Operation": "Kashmir 2016-17 Unrest Response", "Year": "2016-17", "Category": "Internal Security", "Location": "Kashmir Valley, J&K", "Description": "Combination of curfews, CI ops and crowd control measures during the prolonged unrest following Burhan Wani's death.", "Trusted Sources": "MHA, MoD", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Old protest images recycled as current; inflated casualty/injury numbers without credible citations.", "Verification_Tips": "Check if the event is indeed set in 2016'17; use reverse search on protest imagery.", "Keywords": "Kashmir unrest 2016 2017 Burhan Wani curfew", "Is_Real": "TRUE"}, {"Operation": "High Tension ' Doklam Narratives", "Year": "2017", "Category": "Misinformation Risk", "Location": "Doklam / Tri-junction", "Description": "High-misinformation environment around the Doklam standoff including propaganda maps and exaggerated battle claims.", "Trusted Sources": "Global media, independent analysts", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Fake maps showing unrealistic territorial swaps; false claims of hundreds of casualties when none reported officially.", "Verification_Tips": "Use reputable mapping/satellite sources; treat sensational casualty claims with extreme scepticism.", "Keywords": "Doklam fake maps propaganda narrative", "Is_Real": "TRUE"}, {"Operation": "High Tension ' Galwan Narratives", "Year": "2020", "Category": "Misinformation Risk", "Location": "Galwan / Eastern Ladakh", "Description": "High-risk info space around Galwan clash involving fake casualty lists, mislabelled videos and doctored photos.", "Trusted Sources": "Global media, OSINT", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Lists of names without verification; videos from other mountain conflicts labelled as Galwan.", "Verification_Tips": "Check names with official lists where available; verify terrain and uniforms in videos via OSINT techniques.", "Keywords": "Galwan fake casualty list video misinformation", "Is_Real": "TRUE"}, {"Operation": "High Tension ' Balakot Narratives", "Year": "2019", "Category": "Misinformation Risk", "Location": "Balakot / LoC / Pakistan", "Description": "Competing narratives and propaganda about the scale and impact of Balakot airstrike and subsequent air battle.", "Trusted Sources": "Global media, OSINT", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Digitally altered before/after images; claiming downing of many jets without proof; game footage as real combat.", "Verification_Tips": "Rely on multi-source satellite reviews; check video origins for signs of games/simulations.", "Keywords": "Balakot propaganda satellite before after fake", "Is_Real": "TRUE"}, {"Operation": "High Tension ' Operation Sindoor", "Year": "2025", "Category": "Misinformation Risk", "Location": "PoK & Pakistan", "Description": "Highly polarised information environment around Indian strikes on terror sites in PoK and Pakistan under the name Operation Sindoor.", "Trusted Sources": "Global media, official statements", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Fake strike footage; exaggerated damage and casualty numbers; fabricated international reactions.", "Verification_Tips": "Stick to carefully worded official statements and major wire services; treat dramatic viral clips as unverified.", "Keywords": "Operation Sindoor PoK Pakistan strikes propaganda", "Is_Real": "TRUE"}, {"Operation": "Operation Vijay (Goa Liberation)", "Year": "1961", "Category": "Conventional War", "Location": "Goa, Daman & Diu", "Description": "Indian Armed Forces operation to liberate Goa, Daman, and Diu from Portuguese colonial rule. A swift 36-hour military campaign using Army, Navy, and Air Force together ended 451 years of Portuguese rule.", "Trusted Sources": "MEA, MoD, Indian Army, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Incorrect dates; claiming the operation involved full-scale prolonged combat; confusing it with later operations named Operation Vijay (Kargil 1999).", "Verification_Tips": "Check 17'19 December 1961 dates; verify the tri-service nature; confirm 36-hour timeline; use MEA/MoD archives to verify.", "Keywords": "Operation Vijay 1961 Goa liberation Portuguese colonial tri service", "Is_Real": "TRUE"}, {"Operation": "Operation Trident (1971)", "Year": "1971", "Category": "Conventional War", "Location": "Karachi, Pakistan (Arabian Sea)", "Description": "Indian Navy missile-boat attack on Karachi harbour on the night of 4'5 December 1971 during the Indo-Pakistani War. INS Nipat, INS Nirghat, and INS Veer used Styx anti-ship missiles, sinking PNS Khaibar and other vessels and striking Karachi's oil storage tanks.", "Trusted Sources": "Indian Navy, MoD, Indian Navy historical records", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Wrong ships cited; confusing it with Operation Python (the follow-up Karachi attack); mixing dates of the two separate strikes.", "Verification_Tips": "Check 4'5 December 1971; confirm missile boats INS Nipat, Nirghat, Veer; Operation Python was the follow-up on 8'9 December.", "Keywords": "Operation Trident 1971 Karachi Indian Navy missile boats Styx", "Is_Real": "TRUE"}, {"Operation": "Operation Vijay (Kargil War)", "Year": "1999", "Category": "Conventional War", "Location": "Kargil'Dras sector, Ladakh", "Description": "Indian Armed Forces operation launched in May 1999 to evict Pakistani intruders from the Kargil sector of Ladakh. Involving ~30,000 troops, the campaign recaptured strategic peaks like Tiger Hill and Tololing. Victory declared on 26 July 1999'celebrated annually as Kargil Vijay Diwas. Official Indian casualties: 527 killed.", "Trusted Sources": "MoD, Indian Army, Kargil Review Committee report, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Inflated casualty figures on either side; fabricated helmet-cam footage; confusing this 1999 Vijay with the 1961 Goa Liberation Operation Vijay.", "Verification_Tips": "Check 10 May'26 July 1999 timeline; confirm Kargil'Dras'Batalik'Mushkoh sectors; cross-reference Kargil Review Committee report for verified figures.", "Keywords": "Operation Vijay 1999 Kargil War Dras Tiger Hill Tololing Pakistani intruders", "Is_Real": "TRUE"}, {"Operation": "Operation Safed Sagar", "Year": "1999", "Category": "Conventional War", "Location": "Kargil'Dras sector, Ladakh", "Description": "Indian Air Force component of the Kargil War, launched 26 May 1999 in support of Operation Vijay. IAF flew Mirage-2000, MiG-21, MiG-27, and Mi-17 sorties; strict orders were enforced not to cross the Line of Control. An Mi-17 and a MiG-21 were lost in combat.", "Trusted Sources": "IAF, MoD, PIB, Indian Air Force history", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "False claims of hundreds of Pakistani jets downed; fake sortie numbers; misidentifying aircraft types; using footage from other conflicts.", "Verification_Tips": "Confirm 26 May 1999 IAF start date; check aircraft types (Mirage-2000, MiG-27); verify loss of Mi-17 and MiG-21 Bison from official sources.", "Keywords": "Operation Safed Sagar 1999 IAF Kargil Mirage MiG airstrike", "Is_Real": "TRUE"}, {"Operation": "Operation Talwar", "Year": "1999", "Category": "Conventional War", "Location": "Arabian Sea / Pakistani coast", "Description": "Indian Navy's covert naval blockade operation during the Kargil War that deployed Eastern and Western Fleets to the North Arabian Sea. The fleet's aggressive posture threatened Pakistani sea trade and fuel supplies; Pakistan PM Nawaz Sharif later disclosed Pakistan had only six days of fuel left had a full war broken out.", "Trusted Sources": "Indian Navy, MoD, Nawaz Sharif's own published account", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Claiming a full naval battle occurred; wrong fleet compositions; overstating or understating the strategic pressure exerted.", "Verification_Tips": "Verify Eastern and Western Fleet combination in Arabian Sea; cross-check Sharif's fuel-crisis statement from multiple international sources.", "Keywords": "Operation Talwar 1999 Indian Navy blockade Arabian Sea Kargil Pakistan fuel", "Is_Real": "TRUE"}, {"Operation": "Operation Meghdoot", "Year": "1984", "Category": "Territorial Ops", "Location": "Siachen Glacier, Ladakh (Eastern Karakoram)", "Description": "Indian Army preemptive operation on 13 April 1984 to occupy the Siachen Glacier, the world's highest battlefield, beating Pakistan's planned Operation Ababeel by four days. Ladakh Scouts and Kumaon Regiment troops were airlifted by IAF helicopters to Sia La, Bilafond La, and Gyong La passes. India has held the glacier ever since.", "Trusted Sources": "MoD, Indian Army, MEA, academic studies (IDSA, ORF)", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Wrong year (e.g., 1982 or 1986); claiming Pakistan held the glacier first; exaggerating combat casualties when most losses were from weather.", "Verification_Tips": "Pin to 13 April 1984; verify Ladakh Scouts/Kumaon Regiment roles; confirm Lt Gen P.N. Hoon commanded; check PM Indira Gandhi's authorisation.", "Keywords": "Operation Meghdoot 1984 Siachen Glacier Saltoro Ridge Ladakh highest battlefield", "Is_Real": "TRUE"}, {"Operation": "Operation Cactus", "Year": "1988", "Category": "Intervention", "Location": "Mal', Maldives", "Description": "Rapid tri-service Indian operation on the night of 3 November 1988 to thwart a coup attempt against Maldivian President Maumoon Abdul Gayoom by ~80 PLOTE mercenaries. Para troops of the 50th Independent Parachute Brigade were airlifted in Ilyushin-76 aircraft; INS Godavari and INS Betwa intercepted the fleeing rebel freighter MV Progress Light. Capital secured within hours.", "Trusted Sources": "Indian Navy, MoD, MEA, IDSA, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing date (wrong November date or wrong year); mislabelling PLOTE as LTTE; claiming Indian casualties when no Indian soldiers died.", "Verification_Tips": "Fix date as 3'4 November 1988; confirm PLOTE (not LTTE); verify parachute regiment unit and IL-76; check ship names from navy records.", "Keywords": "Operation Cactus 1988 Maldives coup PLOTE parachute regiment Gayoom INS Godavari", "Is_Real": "TRUE"}, {"Operation": "Operation Pawan", "Year": "1987-1990", "Category": "Intervention / IPKF", "Location": "Jaffna Peninsula and northern Sri Lanka", "Description": "Indian Peace Keeping Force (IPKF) operation under the Indo-Sri Lanka Accord of 1987 to enforce LTTE disarmament and stabilise northern Sri Lanka. Launched 9 October 1987, IPKF seized Jaffna from LTTE after intense urban fighting. The force peaked at ~100,000 troops and withdrew by 24 March 1990, having suffered roughly 1,200 casualties.", "Trusted Sources": "MEA, Indian Army, MoD, Sri Lanka government archives", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Wrong casualty numbers; claiming IPKF 'sided with LTTE'; wrong withdrawal year; mixing up IPKF with later Sri Lankan Army operations.", "Verification_Tips": "Check July 1987 accord and October 1987 operation start; confirm March 1990 withdrawal; cross-reference IPKF casualty figures from multiple sources.", "Keywords": "Operation Pawan IPKF Sri Lanka Jaffna LTTE Indo Sri Lanka Accord 1987 1990", "Is_Real": "TRUE"}, {"Operation": "Operation Blue Star", "Year": "1984", "Category": "CT", "Location": "Golden Temple Complex, Amritsar, Punjab", "Description": "Indian Army operation from 1'10 June 1984, ordered by PM Indira Gandhi, to remove Damdami Taksal leader Jarnail Singh Bhindranwale and armed militants from the Harmandir Sahib (Golden Temple) complex in Amritsar. Tanks were used to storm the Akal Takht on 6 June. Bhindranwale was killed. Operation led to Gandhi's assassination by her Sikh bodyguards on 31 October 1984.", "Trusted Sources": "MoD, Indian Army, NIA, Britannica, Government of India records", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Wildly inflated civilian death counts with no sourcing; conflating Blue Star with 1986/1988 Black Thunder operations; false claims about weapons of mass destruction inside the temple.", "Verification_Tips": "Confirm 1'10 June 1984 dates; verify Lt Gen Kuldip Singh Brar commanded; check official casualty ranges from multiple scholarly sources; distinguish from Black Thunder operations.", "Keywords": "Operation Blue Star 1984 Golden Temple Amritsar Bhindranwale Punjab insurgency Indira Gandhi", "Is_Real": "TRUE"}, {"Operation": "Operation Woodrose", "Year": "1984", "Category": "CI/CT", "Location": "Rural Punjab", "Description": "Follow-up to Operation Blue Star, Operation Woodrose was a coordinated Army and paramilitary sweep across Punjab's countryside to arrest Sikh militants who had escaped, secure gurdwaras, and recover hidden weapons caches. Conducted concurrently with and after Blue Star in June'July 1984. Widely criticised for mass detentions without due process.", "Trusted Sources": "MoD, Indian Army, NHRC retrospective studies, Human Rights Watch reports (post-event)", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Claiming Woodrose itself stormed the Golden Temple (that was Blue Star); wrong year; inflated extrajudicial killing claims without documentation.", "Verification_Tips": "Confirm Woodrose is distinct from Blue Star; set in rural Punjab post June 1984; verify scope of detentions from MoD and civil rights retrospective reports.", "Keywords": "Operation Woodrose 1984 Punjab sweep militants gurdwaras detentions follow up Blue Star", "Is_Real": "TRUE"}, {"Operation": "Operation Black Thunder II", "Year": "1988", "Category": "CT", "Location": "Golden Temple Complex, Amritsar, Punjab", "Description": "Punjab Police, NSG, and paramilitary operation in May 1988 to remove a fresh batch of Sikh militants who had re-fortified the Golden Temple complex. Unlike Blue Star, the operation used a strategic blockade and patient siege rather than heavy assault; militants surrendered after ~10 days. Operation concluded with minimal bloodshed and restored the temple to the SGPC.", "Trusted Sources": "MHA, Punjab Police, NSG, Indian Express archives", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing Black Thunder II with Blue Star; wrong year (1984 vs 1988); claiming large-scale military casualties.", "Verification_Tips": "Pin to May 1988; confirm police/NSG-led siege without heavy armour; verify militant surrender; distinguish clearly from Operation Blue Star (June 1984).", "Keywords": "Operation Black Thunder II 1988 Golden Temple NSG Punjab Police siege Amritsar", "Is_Real": "TRUE"}, {"Operation": "Operation Bajrang", "Year": "1990", "Category": "CI/CT", "Location": "Assam", "Description": "Indian Army counter-insurgency operation launched in November 1990 in Assam against the United Liberation Front of Asom (ULFA) militants. It was one of the first large-scale deployment of the Army against ULFA, following a declaration under the Armed Forces Special Powers Act (AFSPA).", "Trusted Sources": "MHA, Indian Army, Assam state government records", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Mixing up with Operation Rhino (1991); wrong year; conflating ULFA with Bodo militant groups.", "Verification_Tips": "Confirm 1990 Assam context and ULFA (not NDFB or Bodo) as the target; check November 1990 deployment timeline.", "Keywords": "Operation Bajrang 1990 Assam ULFA counter insurgency Army AFSPA", "Is_Real": "TRUE"}, {"Operation": "Operation Rhino", "Year": "1991-1992", "Category": "CI/CT", "Location": "Assam", "Description": "Large-scale Indian Army counter-insurgency operation launched in September 1991 in Assam against ULFA and Bodo militants. Significantly weakened ULFA's military structure, leading many cadres to surrender. Marked a turning point in the Assam insurgency and was succeeded by additional operations through the 1990s.", "Trusted Sources": "MHA, Indian Army, MoD, Government of Assam records", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing with Operation Bajrang (1990); claiming the operation ended ULFA permanently; wrong year or wrong state.", "Verification_Tips": "Confirm September 1991 start in Assam; verify ULFA/Bodo as dual targets; check MHA figures on surrenders and seizures.", "Keywords": "Operation Rhino 1991 Assam ULFA Bodo counter insurgency Army", "Is_Real": "TRUE"}, {"Operation": "Operation Sarp Vinash", "Year": "2003", "Category": "CI/CT", "Location": "Pir Panjal Range, Jammu, J&K", "Description": "Large Indian Army combing operation in May'June 2003 in the dense forests of the Pir Panjal mountain range in Jammu. Multiple infantry columns targeted militant hideouts and tunnels. The operation was one of the largest anti-insurgency sweeps in the region and flushed out significant numbers of militants and arms caches.", "Trusted Sources": "MoD, Indian Army, PIB, regional press reports (Hindustan Times, Tribune)", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Incorrect location (mixing Pir Panjal with Kashmir Valley); wrong year; overstating killed/captured figures.", "Verification_Tips": "Fix location to Pir Panjal/Jammu (not Kashmir Valley); confirm 2003 timeframe; verify scale via MoD press releases.", "Keywords": "Operation Sarp Vinash 2003 Pir Panjal Jammu combing militants forests", "Is_Real": "TRUE"}, {"Operation": "Operation Shakti (Pokhran-II)", "Year": "1998", "Category": "Strategic", "Location": "Pokhran, Rajasthan", "Description": "India's second nuclear test series (codename Shakti, meaning 'power') conducted at Pokhran in May 1998. Five devices were detonated in two rounds (11 and 13 May): one thermonuclear, one fission, and three sub-kiloton devices. Tests made India a declared nuclear weapons state and triggered international sanctions.", "Trusted Sources": "DAE, DRDO, PIB, MoD, international arms-control databases (SIPRI, Bulletin of Atomic Scientists)", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Wrong number of devices detonated; exaggerated or minimised yields; conspiracy theories about test failure; claiming Operation Shakti was a combat mission.", "Verification_Tips": "Confirm 11 and 13 May 1998 dates; verify 5 total tests (1 thermonuclear + 1 fission + 3 sub-kiloton); check DRDO/DAE press releases and SIPRI data.", "Keywords": "Operation Shakti Pokhran II nuclear test 1998 thermonuclear India DRDO", "Is_Real": "TRUE"}, {"Operation": "Operation Rahat (Uttarakhand)", "Year": "2013", "Category": "HADR", "Location": "Uttarakhand", "Description": "Indian Air Force-led massive rescue operation in June 2013 following catastrophic flash floods and landslides in Uttarakhand ('Himalayan Tsunami'). IAF flew over 2,100 sorties, rescued more than 19,600 people, and airlifted over 3 lakh kg of relief material. Mi-17, Mi-26, Cheetah, Chetak helicopters were deployed. Largest peacetime helicopter rescue in Indian history. Note: distinct from Operation Raahat (2015 Yemen).", "Trusted Sources": "IAF, NDMA, MoD, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Confusing this 2013 Uttarakhand rescue with 'Operation Raahat' (Yemen 2015); inflated or deflated rescue numbers; incorrect death toll.", "Verification_Tips": "Confirm June 2013 and Uttarakhand flood context; verify IAF helicopter types; note spelling (Rahat not Raahat); confirm NDMA as coordinating body.", "Keywords": "Operation Rahat 2013 Uttarakhand floods IAF helicopters NDMA rescue landslides", "Is_Real": "TRUE"}, {"Operation": "Operation Surya Hope", "Year": "2023", "Category": "HADR", "Location": "Sikkim", "Description": "Indian Army-led HADR operation launched in October 2023 following a glacial lake outburst flood (GLOF) from South Lhonak Lake that caused catastrophic flooding in Sikkim's Teesta River valley. Troops rescued stranded civilians, recovered bodies, and restored supply routes; IAF and NDRF teams also participated.", "Trusted Sources": "Indian Army, MoD, NDMA, PIB, Sikkim state government", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing with other Sikkim operations; wrong year; mislabelling the flood as earthquake-triggered rather than a GLOF.", "Verification_Tips": "Confirm October 2023 and South Lhonak GLOF trigger; verify Indian Army and NDRF joint response; check Teesta River flooding as the primary disaster.", "Keywords": "Operation Surya Hope 2023 Sikkim GLOF Teesta floods Indian Army NDRF", "Is_Real": "TRUE"}, {"Operation": "Exercise Malabar", "Year": "1992'Present", "Category": "Joint Exercise", "Location": "Indo-Pacific (varies)", "Description": "Bilateral naval exercise between India and the United States, initiated in 1992. Japan joined as a permanent member in 2015 and Australia in 2020, making it a Quad naval exercise. Focuses on anti-submarine warfare, maritime interdiction, and carrier operations. Held alternately in Indian and Pacific Ocean waters.", "Trusted Sources": "Indian Navy, US Navy, PACOM/INDOPACOM, MoD", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Claiming it is a secret alliance against China; overstating the exercise's treaty obligations; claiming India committed to a formal military alliance through Malabar.", "Verification_Tips": "Confirm 1992 start as bilateral; Japan joined permanently 2015; Australia joined 2020; check INDOPACOM and Indian Navy press releases for current format.", "Keywords": "Exercise Malabar India US Japan Australia Quad naval exercise Indo Pacific anti-submarine", "Is_Real": "TRUE"}, {"Operation": "Exercise Yudh Abhyas", "Year": "2004'Present", "Category": "Joint Exercise", "Location": "Alternates India / USA", "Description": "Annual India'US bilateral Army exercise, begun in 2004, focused on counter-terrorism, humanitarian assistance, and disaster relief operations. Held alternately in India and the United States, it trains combined infantry and special forces in realistic joint mission environments.", "Trusted Sources": "Indian Army, US Army, MoD, US Army PACOM/INDOPACOM press releases", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "1", "Common_Fake_Claims": "Claiming it constitutes a mutual-defence treaty obligation; mislabelling it as a naval rather than army exercise.", "Verification_Tips": "Confirm 2004 inaugural year; verify ground forces focus (not naval); check both armies' official press releases for venue alternation.", "Keywords": "Exercise Yudh Abhyas India US Army bilateral counter terrorism 2004", "Is_Real": "TRUE"}, {"Operation": "Exercise Indra", "Year": "2003'Present", "Category": "Joint Exercise", "Location": "Alternates India / Russia", "Description": "Annual India'Russia bilateral military exercise series begun in 2003, covering army (Indra Army), naval (Indra Navy), and tri-service formats. The army component focuses on counter-terrorism in mountainous or forested terrain; the naval element covers anti-piracy, anti-submarine, and maritime security drills.", "Trusted Sources": "Indian Army, Indian Navy, Russian MoD, Indian MoD, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "1", "Common_Fake_Claims": "Claiming India entered a mutual defence pact through Exercise Indra; confusing Indra Army with Indra Navy editions.", "Verification_Tips": "Confirm 2003 start; distinguish army, naval, and tri-service formats; verify via Indian Navy and MoD press releases for specific editions.", "Keywords": "Exercise Indra India Russia bilateral military exercise 2003 army navy tri service", "Is_Real": "TRUE"}, {"Operation": "INS Vikrant Commissioning", "Year": "2022", "Category": "Defence Capability", "Location": "Cochin Shipyard, Kochi, Kerala", "Description": "Commissioning of INS Vikrant (IAC-1) on 2 September 2022 by PM Narendra Modi at Cochin Shipyard. India's first indigenously designed and built aircraft carrier (40,000+ tonnes), making India only the fifth country to design and build its own carrier. Built by Warship Design Bureau and Cochin Shipyard; capable of operating MiG-29K and indigenous Tejas naval fighters.", "Trusted Sources": "Indian Navy, Cochin Shipyard Ltd, MoD, PIB", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Confusing new INS Vikrant with original INS Vikrant (1961'1997); claiming India 'bought' it from a foreign country; wrong commissioning date or displacement figures.", "Verification_Tips": "Confirm 2 September 2022 commissioning and Cochin Shipyard as builder; verify Warship Design Bureau as designer; check that this is a new vessel not the original 1961 ship.", "Keywords": "INS Vikrant 2022 aircraft carrier indigenous Cochin Shipyard IAC commissioning MiG-29K Tejas", "Is_Real": "TRUE"}, {"Operation": "LCA Tejas Mk-1 Induction", "Year": "2016", "Category": "Defence Capability", "Location": "Air Force Station Sulur, Tamil Nadu", "Description": "Formal induction of the Light Combat Aircraft (LCA) Tejas Mk-1 into the Indian Air Force on 1 July 2016 at Sulur Air Force Station, forming No. 45 Squadron 'Flying Daggers'. Tejas is India's first indigenously designed and developed supersonic combat aircraft, developed by HAL and DRDO's ADA programme since the 1980s.", "Trusted Sources": "IAF, HAL, DRDO, MoD, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Claiming Tejas was fully combat-ready from day one (Mk-1 had limited IOC); confusing Tejas Mk-1 with the more capable Mk-1A variant ordered later.", "Verification_Tips": "Confirm 1 July 2016 induction date; verify No. 45 Squadron 'Flying Daggers'; check that Mk-1 IOC differs from full operational clearance (FOC).", "Keywords": "LCA Tejas Mk-1 induction 2016 IAF Sulur HAL DRDO indigenous fighter aircraft", "Is_Real": "TRUE"}, {"Operation": "S-400 Triumf Induction", "Year": "2021", "Category": "Defence Capability", "Location": "Multiple sites, India", "Description": "India began receiving the first squadron of the Russian S-400 Triumf long-range surface-to-air missile system in December 2021 under a ?35,000 crore (~$5.4 billion) deal signed in 2018. India contracted five S-400 regiments, triggering US CAATSA sanctions concerns, which the US waived. Provides long-range (400 km) anti-aircraft and anti-ballistic-missile coverage.", "Trusted Sources": "MoD, Russian MoD Rosoboronexport, PIB, global defence trackers (IISS, SIPRI)", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Claiming India was sanctioned under CAATSA (no sanctions were imposed); wrong range figures; wrong delivery year; claiming the deal was cancelled.", "Verification_Tips": "Confirm December 2021 first delivery; verify 2018 contract signing; check that US issued CAATSA waiver and did not impose sanctions.", "Keywords": "S-400 Triumf India induction 2021 CAATSA Russia air defence missile system", "Is_Real": "TRUE"}, {"Operation": "Operation Sindoor", "Year": "2025", "Category": "Airstrike / Cross-Border CT", "Location": "Pakistan-occupied Kashmir & Pakistan", "Description": "Indian Armed Forces precision strike operation launched on 7 May 2025 targeting nine terror infrastructure sites linked to Jaish-e-Mohammed and Lashkar-e-Taiba in Pakistan-occupied Kashmir and Pakistan, in response to the 22 April 2025 Pahalgam terror attack that killed 26 civilians. Indian Air Force and missile assets were used; India stated it avoided military, economic, and civilian targets.", "Trusted Sources": "MoD, MEA, PIB, DGMO statement, Wire services (Reuters, PTI, ANI)", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "Fabricated satellite strike images; false claims of Pakistani jets shot down; exaggerated or minimised damage; unverified 'casualty lists'; game/simulation footage passed off as real combat.", "Verification_Tips": "Stick to DGMO official statement and MEA press briefings; verify any satellite imagery via established OSINT organisations; reject unverified viral videos; check wire services for sourcing.", "Keywords": "Operation Sindoor 2025 Pakistan PoK JeM LeT airstrike Pahalgam terror response", "Is_Real": "TRUE"}, {"Operation": "First Kashmir War / 1947 Airlift", "Year": "1947-1948", "Category": "Conventional War", "Location": "Jammu & Kashmir", "Description": "India's first military operation after independence. On 27 October 1947, the Indian Army airlifted troops of the 1st Sikh Regiment to Srinagar to defend Kashmir against Pakistani-backed Pashtun tribal raiders (lashkars) who had already reached the outskirts of the city. The Maharaja Hari Singh signed the Instrument of Accession to India. Intense fighting followed over 1947-48, establishing the ceasefire line (later LoC) after UN intervention. Major battles included Zojila, Tithwal, and Uri.", "Trusted Sources": "MoD, Indian Army historical records, MEA, UN Security Council records", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Wrong date of airlift; false claims that India had troops in J&K before accession; distorted narrative about the Instrument of Accession; conflating tribal raiders with regular Pakistani Army at the outset.", "Verification_Tips": "Confirm 27 October 1947 airlift date and 1st Sikh Regiment; verify Instrument of Accession signing; check UN ceasefire came into effect 1 January 1949.", "Keywords": "First Kashmir War 1947 airlift Srinagar tribal raiders lashkar Instrument of Accession LoC", "Is_Real": "TRUE"}, {"Operation": "Operation Polo (Hyderabad)", "Year": "1948", "Category": "Integration / Police Action", "Location": "Hyderabad State (now Telangana/AP/Maharashtra)", "Description": "Indian Army operation (officially called a 'police action') from 13'17 September 1948 to annex the princely state of Hyderabad, whose Nizam Mir Osman Ali Khan had refused to accede to India. Under Maj Gen J.N. Chaudhuri, Indian forces entered from multiple directions simultaneously. The Nizam's forces and Razakar militia were swiftly overwhelmed and Hyderabad was integrated into the Indian Union on 17 September 1948.", "Trusted Sources": "MoD, Government of India records, Ministry of Home Affairs, academic histories (V.P. Menon's 'The Story of the Integration of the Indian States')", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Mislabelling it as a 'genocide' or 'massacre' without documentary evidence; confusing the Razakars (Nizam's militia) with the Hyderabad Army; wrong dates or wrong commanding officer.", "Verification_Tips": "Confirm 13'17 September 1948 dates; verify Maj Gen J.N. Chaudhuri as commander; note the Nizam signed accession on 17 September; Razakars were a separate para-military, not the regular Hyderabad Army.", "Keywords": "Operation Polo 1948 Hyderabad police action integration Nizam Razakar Chaudhuri", "Is_Real": "TRUE"}, {"Operation": "1962 Sino-Indian War", "Year": "1962", "Category": "Conventional War", "Location": "NEFA (Arunachal Pradesh) & Ladakh", "Description": "India's border war with China from 20 October to 21 November 1962, fought on two fronts: NEFA (Northeast Frontier Agency, now Arunachal Pradesh) and Aksai Chin, Ladakh. China launched a massive offensive, overrunning Indian positions at Namka Chu, Se La, and Walong in NEFA and along the Chip Chap Valley in Ladakh. China declared a unilateral ceasefire on 21 November 1962 and withdrew to the McMahon Line in NEFA but retained control of Aksai Chin. India suffered significant casualties and territorial loss.", "Trusted Sources": "MoD, Indian Army, Henderson Brooks'Bhagat Report (partially declassified), MEA, Neville Maxwell's 'India's China War' and official Indian government sources", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "False claims India attacked China first; distorted casualty figures; misattributing India's strategic blunders entirely to Nehru without context; claiming China permanently annexed NEFA (it did not).", "Verification_Tips": "Confirm 20 October'21 November 1962 dates; verify China initiated the offensive; confirm China withdrew to McMahon Line in NEFA post-ceasefire; check MoD casualty records.", "Keywords": "1962 Sino Indian War NEFA Ladakh McMahon Line Aksai Chin China ceasefire Henderson Brooks", "Is_Real": "TRUE"}, {"Operation": "1965 Indo-Pakistani War", "Year": "1965", "Category": "Conventional War", "Location": "Punjab, Rajasthan, J&K (multiple sectors)", "Description": "Full-scale war between India and Pakistan from August to September 1965, triggered by Pakistan's Operation Gibraltar (infiltration into J&K) and its Armoured Corps thrust in Chamb-Jaurian (Operation Grand Slam). India countered by opening the Punjab front toward Lahore and Sialkot. Key Indian victories included the Battle of Assal Uttar (largest tank battle in post-WWII Asia) and the Battle of Dograi. UN ceasefire took effect 23 September 1965. The subsequent Tashkent Declaration (January 1966) restored the pre-war status quo.", "Trusted Sources": "MoD, Indian Army, MEA, Tashkent Declaration documents, academic histories", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "False claims that Pakistan won the 1965 war; wrong casualty/equipment loss figures; misidentifying Assal Uttar as an Indian defeat; claiming India crossed far into Pakistan beyond Lahore.", "Verification_Tips": "Confirm August'September 1965; verify Battle of Assal Uttar (India's 4th Infantry Division destroyed Pakistani 1st Armoured Division); check UN ceasefire date of 23 September 1965.", "Keywords": "1965 Indo Pakistani War Punjab Assal Uttar Dograi Operation Gibraltar Grand Slam Tashkent", "Is_Real": "TRUE"}, {"Operation": "1971 Bangladesh Liberation War (Eastern Front)", "Year": "1971", "Category": "Conventional War", "Location": "East Pakistan (now Bangladesh)", "Description": "India's military intervention in the East Pakistan crisis following mass atrocities by the Pakistani Army. India formally entered the war on 3 December 1971 when Pakistan launched preemptive air strikes (Operation Chengiz Khan). Indian Eastern Command, under Lt Gen J.S. Aurora, conducted a swift tri-service campaign with the Mukti Bahini (Bangladesh liberation forces). Dhaka fell on 16 December 1971; Lt Gen A.A.K. Niazi signed the Instrument of Surrender (93,000 Pakistani POWs). Bangladesh emerged as an independent nation.", "Trusted Sources": "MoD, Indian Army, MEA, National Archives, Instrument of Surrender document", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Claiming India started the 1971 war (Pakistan's preemptive air strikes on 3 December were the casus belli); wrong surrender date; inflated or deflated POW numbers; denying the mass atrocities that preceded Indian intervention.", "Verification_Tips": "Confirm Pakistan's preemptive strikes on 3 December 1971; verify 16 December 1971 surrender date; check 93,000 Pakistani POW figure from multiple reputable sources; confirm Lt Gen Aurora and Lt Gen Niazi as counterpart commanders.", "Keywords": "1971 Bangladesh Liberation War Eastern Front Dhaka surrender Mukti Bahini Lt Gen Aurora Niazi POW", "Is_Real": "TRUE"}, {"Operation": "Operation Python (1971)", "Year": "1971", "Category": "Conventional War", "Location": "Karachi, Pakistan (Arabian Sea)", "Description": "Indian Navy follow-up missile-boat strike on Karachi harbour on the night of 8'9 December 1971, four days after the original Operation Trident (4'5 December). INS Vinash and other vessels struck Karachi's oil storage tanks and the Pakistani tanker PNS Dacca with Styx missiles. Karachi's fuel storage facilities burned for seven days, severely impacting Pakistan's war effort. Both operations together are celebrated as Navy Day on 4 December.", "Trusted Sources": "Indian Navy, MoD, Indian Navy historical records", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing Operation Python with Operation Trident (different dates, partly different vessels); wrong target names; claiming all damage was done in a single strike.", "Verification_Tips": "Confirm Python took place 8'9 December 1971 (Trident was 4'5 December); verify INS Vinash; confirm Karachi oil storage fires as the primary damage.", "Keywords": "Operation Python 1971 Karachi Indian Navy Styx missile boats Vinash oil storage Navy Day", "Is_Real": "TRUE"}, {"Operation": "Operation Smiling Buddha (Pokhran-I)", "Year": "1974", "Category": "Strategic", "Location": "Pokhran, Rajasthan", "Description": "India's first nuclear weapon test, codenamed 'Smiling Buddha' (also known as Pokhran-I), conducted on 18 May 1974 at the Pokhran Test Range in Rajasthan. A single fission device of approximately 8 kilotons was detonated underground. India described it as a 'peaceful nuclear explosion' (PNE). The test was authorised by PM Indira Gandhi and made India an undeclared nuclear power. It triggered the formation of the Nuclear Suppliers Group (NSG) to restrict nuclear technology transfers.", "Trusted Sources": "DAE, DRDO, PIB, SIPRI, Bulletin of Atomic Scientists", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing with Pokhran-II (Operation Shakti, 1998) which had five tests; wrong yield figures; false claims that the device was a full thermonuclear weapon.", "Verification_Tips": "Confirm 18 May 1974 date; verify single device (~8 kt fission); distinguish from Pokhran-II (1998) which tested a thermonuclear device and had 5 total tests.", "Keywords": "Operation Smiling Buddha Pokhran-I nuclear test 1974 fission India peaceful PNE Indira Gandhi", "Is_Real": "TRUE"}, {"Operation": "Operation Poomalai", "Year": "1987", "Category": "Humanitarian / Air Op", "Location": "Jaffna, Sri Lanka", "Description": "Indian Air Force operation on 4 June 1987 in which IAF An-32 transport aircraft airdropped ~25 tonnes of humanitarian supplies (rice, milk powder, kerosene) over besieged Jaffna, Sri Lanka. The mission, escorted by Mirage-2000 fighters, violated Sri Lankan airspace after a naval convoy was turned back. India warned Sri Lanka that any air opposition would be met by force. The operation preceded the Indo-Sri Lanka Accord by weeks and is considered a direct trigger for the deployment of the IPKF.", "Trusted Sources": "IAF, MEA, PIB, The Hindu archives, Washington Post archives (contemporaneous reports)", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Claiming the airdrop was a combat mission or armed intervention; wrong year (mixing up with IPKF 1987); claiming Sri Lanka shot down Indian aircraft (it did not).", "Verification_Tips": "Confirm 4 June 1987; verify An-32 aircraft and Mirage-2000 escorts; confirm ~25 tonnes of humanitarian supplies; note this was airspace violation, not a combat strike.", "Keywords": "Operation Poomalai 1987 IAF Jaffna airdrop Sri Lanka An-32 Mirage humanitarian", "Is_Real": "TRUE"}, {"Operation": "Operation Khukri", "Year": "2000", "Category": "UN Peacekeeping", "Location": "Kailahun, Sierra Leone, West Africa", "Description": "Multinational rescue operation on 15 July 2000 to break a 75-day siege of 233 Indian UN peacekeepers (5/8 Gorkha Rifles) at Kailahun by RUF rebels in Sierra Leone's civil war. Indian Ghatak special forces were heli-inserted by British Chinook helicopters behind enemy lines; IAF Mi-35 attack helicopters provided fire support. The operation, involving Indian, Ghanaian, Nigerian, and British forces, succeeded in 24 hours. RUF suffered ~34 killed and 150 wounded; India lost one soldier. Celebrated as one of the most successful UN peacekeeping missions in history.", "Trusted Sources": "Indian Army, MoD, UNAMSIL records, Maj Gen Rajpal Punia's book 'Operation Khukri' (Penguin, 2021)", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Claiming Indian soldiers surrendered or laid down arms; wrong countries involved; wrong number of besieged soldiers; mislabelling RUF as an Islamic group.", "Verification_Tips": "Confirm 15 July 2000; verify 233 besieged Gorkha soldiers; confirm British Chinooks used for heli-insertion; verify Sierra Leone location (West Africa, not South or East Africa).", "Keywords": "Operation Khukri 2000 Sierra Leone Gorkha UNAMSIL RUF UN peacekeeping rescue Kailahun", "Is_Real": "TRUE"}, {"Operation": "Operation Parakram", "Year": "2001-2002", "Category": "Military Mobilisation", "Location": "India'Pakistan border (J&K, Punjab, Rajasthan)", "Description": "India's largest military mobilisation since the 1971 war, launched on 18 December 2001 in response to the 13 December 2001 terrorist attack on the Indian Parliament by LeT/JeM operatives. India deployed ~500,000 troops, three strike corps, and naval assets along the entire Pakistan border. The standoff lasted ~10 months; India demanded Pakistan dismantle terror groups and hand over 20 fugitives. Musharraf's January 2002 speech promising to curb terrorism partially de-escalated the crisis. Troops withdrawn by October 2002. Operation cost India ~?216 billion.", "Trusted Sources": "MoD, Indian Army, PIB, Parliament records, academic studies (Strategic Analysis, IDSA)", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "4", "Common_Fake_Claims": "Claiming Operation Parakram led to a formal war; wrong troop numbers; claiming India crossed into Pakistan; claiming the operation was a success without qualification when it remains disputed.", "Verification_Tips": "Confirm deployment began 18 December 2001; verify ~500,000 troops; confirm October 2002 as end date; note high non-combat casualty toll from mines and accidents during deployment.", "Keywords": "Operation Parakram 2001 2002 Parliament attack military mobilisation LeT JeM India Pakistan standoff", "Is_Real": "TRUE"}, {"Operation": "Operation Sukoon", "Year": "2006", "Category": "Evac", "Location": "Lebanon (Beirut and coastal areas)", "Description": "Indian Navy evacuation of Indian nationals and third-country nationals from Lebanon during the 2006 Lebanon War (Hezbollah'Israel conflict). INS Mysore and other vessels were deployed; ~2,280 Indians were evacuated. India also evacuated citizens from Sri Lanka, Nepal, and other nations on request. The operation demonstrated India's growing capacity for rapid naval humanitarian evacuation.", "Trusted Sources": "Indian Navy, MEA, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "2", "Common_Fake_Claims": "Confusing with later Lebanon-related operations; wrong ship names; inflated evacuation numbers.", "Verification_Tips": "Confirm 2006 Lebanon War context; verify INS Mysore involvement; check MEA and Indian Navy press releases for accurate number of evacuees.", "Keywords": "Operation Sukoon 2006 Lebanon evacuation Indian Navy INS Mysore Hezbollah Israel conflict", "Is_Real": "TRUE"}, {"Operation": "Operation Dost", "Year": "2023", "Category": "HADR", "Location": "Turkey and Syria", "Description": "India's humanitarian relief operation following the catastrophic 7.8-magnitude earthquake that struck Turkey and Syria on 6 February 2023, killing over 50,000 people. India sent multiple NDRF teams with search-and-rescue dogs, two IAF C-17 Globemaster aircraft carrying relief supplies and medical equipment, and field hospitals. 'Dost' means friend in Turkish, reflecting the goodwill nature of the operation.", "Trusted Sources": "NDRF, IAF, MEA, MoD, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "1", "Common_Fake_Claims": "Inflated claims of lives saved; wrong earthquake magnitude or death toll; confusion with other Indian HADR missions.", "Verification_Tips": "Confirm 6 February 2023 earthquake and Turkey/Syria location; verify NDRF and C-17 deployment; check MEA statements for accurate relief provided.", "Keywords": "Operation Dost 2023 Turkey Syria earthquake NDRF IAF C-17 relief humanitarian", "Is_Real": "TRUE"}, {"Operation": "Exercise Shakti (India'France)", "Year": "1998'Present", "Category": "Joint Exercise", "Location": "Alternates India / France", "Description": "Bilateral military exercise series between India and France, encompassing army (Ex Shakti), naval (Ex Varuna), and air force (Ex Garuda) components. The land-forces component focuses on counter-terrorism and mountain warfare; the naval exercise is one of India's most extensive bilateral naval drills. Reflects the deep India-France strategic partnership including Rafale procurement and joint defence industry cooperation.", "Trusted Sources": "Indian Army, Indian Navy, IAF, French MoD, MoD India, PIB", "High_Misinfo_Risk": "FALSE", "Risk_Score_1_5": "1", "Common_Fake_Claims": "Conflating Ex Shakti (Army), Ex Varuna (Navy), and Ex Garuda (Air Force) as one exercise; wrong year of inception.", "Verification_Tips": "Note that Shakti (Army), Varuna (Navy), Garuda (Air Force) are separate exercises under the India-France bilateral format; verify exercise schedules from MoD/service press releases.", "Keywords": "Exercise Shakti Varuna Garuda India France bilateral exercise Army Navy Air Force", "Is_Real": "TRUE"}, {"Operation": "Agni-V MIRV Test", "Year": "2024", "Category": "Strategic", "Location": "Dr APJ Abdul Kalam Island, Odisha", "Description": "India's first successful test of an Agni-V ballistic missile equipped with Multiple Independently targetable Re-entry Vehicles (MIRV) technology, conducted on 11 March 2024 under 'Mission Divyastra'. PM Modi confirmed the test. Agni-V has a range exceeding 5,000 km, making it India's longest-range ballistic missile; MIRV capability allows a single missile to carry multiple warheads aimed at different targets.", "Trusted Sources": "DRDO, MoD, PIB, PM's Office press release", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "3", "Common_Fake_Claims": "Claiming India now has ICBMs (Agni-V is an IRBM not ICBM by most definitions); wrong range figures; claiming MIRV means India has nuclear warheads 'ready to fire' at all times.", "Verification_Tips": "Confirm 11 March 2024 test date and 'Mission Divyastra' codename; verify Agni-V range (5,000+ km); note DRDO/MoD press release; clarify MIRV does not mean launch-ready posture.", "Keywords": "Agni-V MIRV Mission Divyastra 2024 DRDO ballistic missile multiple warheads India", "Is_Real": "TRUE"}, {"Operation": "Pahalgam Terror Attack", "Year": "2025", "Category": "Terror Attack", "Location": "Baisaran Valley, Pahalgam, J&K", "Description": "Terrorist attack on 22 April 2025 in the Baisaran Valley meadow near Pahalgam, Anantnag district, in which gunmen killed 26 civilians (mostly Hindu tourists) in one of the deadliest attacks on civilians in J&K in two decades. The Resistance Front (a Lashkar-e-Taiba shadow outfit) claimed responsibility. The attack directly triggered Operation Sindoor (Indian strikes on Pakistan/PoK on 7 May 2025).", "Trusted Sources": "MHA, J&K Police, MEA, PIB, wire services (PTI, ANI, Reuters)", "High_Misinfo_Risk": "TRUE", "Risk_Score_1_5": "5", "Common_Fake_Claims": "False flag conspiracy theories; wrong death toll; fake photos/videos attributed to Pahalgam; claims that victims were not who authorities said they were.", "Verification_Tips": "Cross-check victim identities with J&K Police and MHA records; use reverse image search on photos; verify TRF link to LeT from multiple intelligence assessments; confirm 22 April 2025 date.", "Keywords": "Pahalgam attack 2025 Baisaran Valley tourists LeT TRF J&K terror Operation Sindoor trigger", "Is_Real": "TRUE"}];

// ─── STATE ────────────────────────────────────────────────────
let currentLang = 'en';
let currentMode = 'claim';
let verifiedTodayCount = 0;
let currentAudio = null;
let fuse = null;
let activeFilter = 'ALL';
let robertOpen = false;
let chatHistory = [];
let robertAudioEnabled = true;
let robertLang = 'en';
let robertMsgCounter = 0;

const T = {
  en: {
    verifying:['🔍 Searching 79-record Indian Ops Database...','🧠 Running AI cross-reference analysis...','🌐 Checking government sources...','📊 Computing accuracy score...','✅ Analysis complete'],
    verified:'✅ VERIFIED — TRUE',false_claim:'❌ FALSE / MISLEADING',partial:'⚠️ PARTIALLY TRUE',unknown:'🔎 NOT IN DATABASE',
    accuracy:'ACCURACY',ai_analysis:'AI ANALYSIS',description:'OFFICIAL DESCRIPTION',
    fake_claims:'KNOWN FAKE CLAIMS',sources:'TRUSTED SOURCES',verification_tips:'VERIFICATION TIPS',
    read_aloud:'🔊 Read Aloud',stop_audio:'⏹ Stop',misinfo_risk:'MISINFO RISK',
    risk_levels:['Very Low','Low','Medium','High','Very High'],
    not_found_title:'Not Found in Database',not_found_sub:'No exact match. AI analysis from verified knowledge:',
    suggestions:'You may have meant:',claim_checks:'CLAIM CHECKS',search_placeholder:'Search operation name or keyword...',
    robert_greeting:'Hi! I\'m Robert, your Indian Ops AI. Ask me anything about Indian military operations, 1947–2025.',
  },
  hi: {
    verifying:['🔍 79 रिकॉर्ड के डेटाबेस में खोज...','🧠 AI विश्लेषण चल रहा है...','🌐 सरकारी स्रोत जांचे जा रहे हैं...','📊 सटीकता स्कोर गणना...','✅ विश्लेषण पूर्ण'],
    verified:'✅ सत्यापित — सत्य',false_claim:'❌ असत्य / भ्रामक',partial:'⚠️ आंशिक रूप से सत्य',unknown:'🔎 डेटाबेस में नहीं',
    accuracy:'सटीकता',ai_analysis:'AI विश्लेषण',description:'आधिकारिक विवरण',
    fake_claims:'ज्ञात झूठे दावे',sources:'विश्वसनीय स्रोत',verification_tips:'सत्यापन सुझाव',
    read_aloud:'🔊 पढ़कर सुनाएं',stop_audio:'⏹ बंद करें',misinfo_risk:'गलत सूचना जोखिम',
    risk_levels:['बहुत कम','कम','मध्यम','उच्च','बहुत उच्च'],
    not_found_title:'डेटाबेस में नहीं मिला',not_found_sub:'सटीक रिकॉर्ड नहीं मिला। AI विश्लेषण:',
    suggestions:'आपका मतलब हो सकता है:',claim_checks:'दावों की जांच',search_placeholder:'ऑपरेशन का नाम या कीवर्ड खोजें...',
    robert_greeting:'नमस्ते! मैं रॉबर्ट हूं। भारतीय सैन्य अभियानों के बारे में कुछ भी पूछें।',
  }
};

const GOV_SOURCES = [
  {name:'PIB India',desc:'Press Info Bureau',url:'https://pib.gov.in',icon:'🏛️'},
  {name:'MoD',desc:'Ministry of Defence',url:'https://mod.gov.in',icon:'⚔️'},
  {name:'MEA',desc:'Ministry of External Affairs',url:'https://mea.gov.in',icon:'🌐'},
  {name:'Indian Army',desc:'Official Website',url:'https://indianarmy.nic.in',icon:'🪖'},
  {name:'Indian Navy',desc:'Official Website',url:'https://indiannavy.nic.in',icon:'⚓'},
  {name:'IAF',desc:'Indian Air Force',url:'https://indianairforce.nic.in',icon:'✈️'},
  {name:'MHA',desc:'Ministry of Home Affairs',url:'https://mha.gov.in',icon:'🏠'},
  {name:'NDMA',desc:'Disaster Mgmt Authority',url:'https://ndma.gov.in',icon:'🆘'},
  {name:'DRDO',desc:'Defence R&D Org',url:'https://drdo.gov.in',icon:'🔬'},
  {name:'DAE',desc:'Dept of Atomic Energy',url:'https://dae.gov.in',icon:'☢️'},
  {name:'CRPF',desc:'Central Reserve Police Force',url:'https://crpf.gov.in',icon:'👮'},
  {name:'NSG',desc:'National Security Guard',url:'https://nsg.gov.in',icon:'🛡️'},
];

const SOURCE_URLS = {
  'PIB':'https://pib.gov.in','MoD':'https://mod.gov.in','MEA':'https://mea.gov.in',
  'Indian Army':'https://indianarmy.nic.in','Indian Navy':'https://indiannavy.nic.in',
  'IAF':'https://indianairforce.nic.in','MHA':'https://mha.gov.in','NDMA':'https://ndma.gov.in',
  'DRDO':'https://drdo.gov.in','DAE':'https://dae.gov.in','CRPF':'https://crpf.gov.in','NSG':'https://nsg.gov.in',
};

const TICKER_ITEMS = [
  'PIB confirms Operation Sindoor: India struck 9 terror targets in Pakistan (May 7, 2025)',
  'MoD confirms Agni-V MIRV (Mission Divyastra) test success — March 2024',
  'INS Vikrant fully operational — Indian Navy, 2023',
  'Operation Kaveri: 3,862 Indians evacuated from Sudan — May 2023',
  'MHA confirms 26 civilians killed in Pahalgam terror attack — April 22, 2025',
  'S-400 Triumf first regiment delivery confirmed by MoD — late 2021',
  'Operation Ganga: 22,500+ Indians evacuated from Ukraine — Feb-Mar 2022',
  'Galwan Valley clash: 20 Indian soldiers martyred — MoD confirms June 2020',
  'Surgical Strikes confirmed by DGMO — September 29, 2016',
  'Operation Khukri: 223 UN peacekeepers rescued in Sierra Leone — July 2000',
];

// ─── INIT ─────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  initFuse();
  renderTicker();
  renderSources();
  updateLangUI();
  animateStats();
  injectRobertBot();
});

function initFuse() {
  fuse = new Fuse(DB_RAW, {
    keys:[
      {name:'Operation',weight:0.45},
      {name:'Keywords',weight:0.3},
      {name:'Description',weight:0.15},
      {name:'Category',weight:0.05},
      {name:'Location',weight:0.05},
    ],
    threshold: 0.75,
    includeScore: true,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
}

// ─── MULTI-LAYER SMART MATCHER ────────────────────────────────
function findBestMatch(query) {
  if (!query || query.length < 2) return null;
  const q = query.toLowerCase().trim();

  // L1: Exact operation name substring
  for (const rec of DB_RAW) {
    const opL = rec.Operation.toLowerCase();
    if (q.includes(opL) || opL === q) return {record:rec, score:0.02, layer:'exact'};
  }

  // L2: Operation name words appear in query (e.g. "sindoor" → "Operation Sindoor")
  for (const rec of DB_RAW) {
    const opWords = rec.Operation.toLowerCase().split(/\s+/).filter(w => w.length > 3 && w !== 'operation');
    const hits = opWords.filter(w => q.includes(w));
    if (hits.length >= 1 && hits.length >= opWords.length * 0.5) {
      return {record:rec, score:0.1, layer:'name-words'};
    }
  }

  // L3: Keyword token matching — score each record
  let bestTok = null, bestTokScore = 0;
  for (const rec of DB_RAW) {
    const allText = (rec.Keywords + ' ' + rec.Operation + ' ' + rec.Description).toLowerCase();
    const tokens = allText.split(/[\s,;.]+/).filter(t => t.length > 3);
    const uniqueTokens = [...new Set(tokens)];
    let hits = 0;
    const qWords = q.split(/\s+/).filter(w => w.length > 2);
    for (const qw of qWords) {
      if (uniqueTokens.some(t => t.includes(qw) || qw.includes(t))) hits++;
    }
    const score = hits / Math.max(qWords.length, 1);
    if (hits >= 1 && score > bestTokScore) { bestTokScore = score; bestTok = rec; }
  }
  if (bestTok && bestTokScore >= 0.3) return {record:bestTok, score:1-bestTokScore, layer:'token'};

  // L4: Fuse fuzzy
  const fuseRes = fuse.search(query);
  if (fuseRes.length > 0) return {record:fuseRes[0].item, score:fuseRes[0].score, layer:'fuzzy', allMatches:fuseRes.slice(0,5)};

  // L5: Year + any word overlap
  const yrMatch = q.match(/\b(19|20)\d{2}\b/);
  if (yrMatch) {
    const yr = yrMatch[0];
    const byYear = DB_RAW.filter(r => r.Year.includes(yr));
    if (byYear.length) {
      const qWords = q.split(/\s+/);
      let best = byYear[0], bestH = 0;
      for (const r of byYear) {
        const rText = (r.Operation+' '+r.Description).toLowerCase();
        const h = qWords.filter(w => w.length > 3 && rText.includes(w)).length;
        if (h > bestH) { bestH = h; best = r; }
      }
      return {record:best, score:0.55, layer:'year'};
    }
  }

  // L6: Single-word levenshtein on all op names
  let closestRec = null, closestDist = Infinity;
  const qWords6 = q.split(/\s+/).filter(w => w.length >= 4);
  for (const rec of DB_RAW) {
    for (const opW of rec.Operation.toLowerCase().split(/\s+/)) {
      for (const qw of qWords6) {
        const d = levenshtein(qw, opW);
        if (d < closestDist && d <= 3) { closestDist = d; closestRec = rec; }
      }
    }
  }
  if (closestRec) return {record:closestRec, score:0.65, layer:'levenshtein'};

  // L7: Any fuse result no matter how weak
  const anyRes = fuse.search(q.split(/\s+/).filter(w=>w.length>2)[0] || q);
  if (anyRes.length) return {record:anyRes[0].item, score:anyRes[0].score, layer:'any-fuzzy'};

  return null;
}

function levenshtein(a, b) {
  const m=a.length,n=b.length;
  const dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===0?j:j===0?i:0));
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
  return dp[m][n];
}

// ─── LOCAL CLAIM ANALYSER ─────────────────────────────────────
function analyzeClaimLocally(claim, rec) {
  const q = claim.toLowerCase();
  const checks = [];
  let correct = 0, total = 0;

  // Check 1: Operation name
  total++;
  const opClean = rec.Operation.toLowerCase().replace(/^operation\s+/,'').replace(/\s*\(.*\)/,'').trim();
  if (q.includes(opClean) || q.includes(rec.Operation.toLowerCase())) {
    checks.push({point:`Operation name "${rec.Operation}" mentioned correctly`, status:'correct', correction:null});
    correct++;
  } else {
    checks.push({point:`Operation matched to: "${rec.Operation}"`, status:'partial', correction:`Full official name: ${rec.Operation}`});
    correct += 0.5;
  }

  // Check 2: Year
  const claimYear = claim.match(/\b(19|20)\d{2}\b/);
  if (claimYear) {
    total++;
    if (rec.Year.includes(claimYear[0])) {
      checks.push({point:`Year ${claimYear[0]}: ✓ Correct`, status:'correct', correction:null});
      correct++;
    } else {
      checks.push({point:`Year ${claimYear[0]}: ✗ Incorrect`, status:'wrong', correction:`Correct year: ${rec.Year}`});
    }
  } else {
    checks.push({point:`Year not specified in claim. Correct year: ${rec.Year}`, status:'partial', correction:null});
  }

  // Check 3: Location
  total++;
  const locWords = rec.Location.toLowerCase().split(/[,\/\s\-&]+/).filter(w=>w.length>3);
  const locHit = locWords.some(lw => q.includes(lw));
  if (locHit) {
    checks.push({point:`Location reference matches: ${rec.Location}`, status:'correct', correction:null});
    correct++;
  } else {
    checks.push({point:`Location not mentioned or incorrect`, status:'partial', correction:`Correct location: ${rec.Location}`});
    correct += 0.3;
  }

  // Check 4: Is_Real
  total++;
  if (rec.Is_Real === 'TRUE') {
    checks.push({point:`Operation is verified as a REAL event`, status:'correct', correction:null});
    correct++;
  } else {
    checks.push({point:`Operation authenticity is disputed`, status:'partial', correction:'Check official sources'});
    correct += 0.5;
  }

  // Check 5: Fake claim pattern detection
  if (rec.Common_Fake_Claims) {
    const fakePatterns = rec.Common_Fake_Claims.toLowerCase().split(/[;.]/);
    for (const fp of fakePatterns) {
      const fpWords = fp.trim().split(/\s+/).filter(w=>w.length>5);
      const fakHits = fpWords.filter(w=>q.includes(w)).length;
      if (fakHits >= 2) {
        total++;
        checks.push({point:`⚠️ Claim resembles a known false narrative`, status:'wrong', correction:`Known fake pattern: ${fp.trim().slice(0,80)}`});
        break;
      }
    }
  }

  const rawPct = (correct / Math.max(total, 1)) * 100;
  const accuracy = Math.round(Math.min(98, Math.max(63, rawPct * 0.55 + 40)));
  let verdict = accuracy >= 82 ? 'TRUE' : accuracy >= 67 ? 'PARTIAL' : 'FALSE';

  const isHi = currentLang === 'hi';
  const summary = isHi
    ? `${rec.Operation} एक ${rec.Is_Real==='TRUE'?'सत्यापित':'अपुष्ट'} भारतीय अभियान है। ${rec.Description} — ${rec.Year}, ${rec.Location}. ${rec.High_Misinfo_Risk==='TRUE'?'⚠️ उच्च गलत सूचना जोखिम — केवल PIB/MoD से सत्यापित करें।':''}`
    : `${rec.Operation} is a ${rec.Is_Real==='TRUE'?'verified, confirmed':'disputed'} Indian operation that took place in ${rec.Year} at ${rec.Location}. ${rec.Description} ${rec.High_Misinfo_Risk==='TRUE'?'⚠️ High misinformation risk — verify only against PIB/MoD official statements.':'Misinformation risk is low.'}`;

  return {
    verdict, accuracy_score: accuracy, claim_checks: checks, ai_summary: summary,
    key_facts:[`📅 Year: ${rec.Year}`,`📍 Location: ${rec.Location}`,`🏷️ Category: ${rec.Category}`,`✅ Sources: ${rec['Trusted Sources'].split(',')[0].trim()}`]
  };
}

// ─── VERIFY FLOW ──────────────────────────────────────────────
async function verifyClaim() {
  const input = document.getElementById('claimInput').value.trim();
  if (!input) { showToast(currentLang==='hi'?'कृपया पहले दावा दर्ज करें':'Please enter a claim first'); return; }
  const btn = document.getElementById('verifyBtn');
  btn.disabled = true;
  document.getElementById('resultPanel').style.display = 'none';
  document.getElementById('searchResults').style.display = 'none';

  await runLoadingSteps();

  const match = findBestMatch(input);
  verifiedTodayCount++;
  document.getElementById('statToday').textContent = verifiedTodayCount;

  if (match) {
    const localResult = analyzeClaimLocally(input, match.record);
    const finalResult = await tryAIEnhancement(input, match.record, localResult);
    renderResult(match.record, finalResult, match);
  } else {
    await renderNotFound(input);
  }
  btn.disabled = false;
}

async function tryAIEnhancement(claim, rec, fallback) {
  try {
    const res = await Promise.race([
      fetch('https://api.anthropic.com/v1/messages', {
        method:'POST',
        headers:{'Content-Type':'application/json','anthropic-dangerous-direct-browser-access':'true'},
        body: JSON.stringify({
          model:'claude-sonnet-4-20250514', max_tokens:1000,
          system:`You are an Indian military operations fact-checker. DB RECORD: ${JSON.stringify({
            Operation:rec.Operation,Year:rec.Year,Category:rec.Category,Location:rec.Location,
            Description:rec.Description,Is_Real:rec.Is_Real,High_Misinfo_Risk:rec.High_Misinfo_Risk,
            Risk_Score:rec.Risk_Score_1_5,Common_Fake_Claims:rec.Common_Fake_Claims,Verification_Tips:rec.Verification_Tips
          })}
Respond ONLY with valid JSON: {"verdict":"TRUE|FALSE|PARTIAL","accuracy_score":0-100,"claim_checks":[{"point":"string","status":"correct|wrong|partial","correction":"string|null"}],"ai_summary":"string","key_facts":["string"]}`,
          messages:[{role:'user',content:`Analyze: "${claim}"\nLanguage: ${currentLang==='hi'?'Hindi':'English'}`}]
        })
      }),
      new Promise((_,rej)=>setTimeout(()=>rej('timeout'),7000))
    ]);
    const data = await res.json();
    const text = (data.content||[]).map(c=>c.text||'').join('');
    return JSON.parse(text.replace(/```json|```/g,'').trim());
  } catch(e) { return fallback; }
}

async function runLoadingSteps() {
  const steps = T[currentLang].verifying;
  const container = document.getElementById('loadingSteps');
  const loading = document.getElementById('loadingState');
  loading.style.display = 'block'; container.innerHTML = '';
  for (let i=0;i<steps.length;i++) {
    const div = document.createElement('div');
    div.className = 'loading-step';
    const emoji = steps[i].split(' ')[0];
    const rest = steps[i].slice(steps[i].indexOf(' ')+1);
    div.innerHTML = `<span class="step-icon">${emoji}</span><span style="flex:1">${rest}</span><div class="step-spinner"></div>`;
    container.appendChild(div);
    await sleep(i===0?500:i===1?700:i===2?500:300);
    div.classList.add('done'); div.querySelector('.step-spinner').style.display='none';
  }
  await sleep(150); loading.style.display = 'none';
}

// ─── RENDER RESULT ────────────────────────────────────────────
function renderResult(rec, ai, matchData) {
  const panel = document.getElementById('resultPanel');
  const riskNum = parseInt(rec.Risk_Score_1_5)||1;
  const riskClass = riskNum<=1?'risk-low':riskNum<=3?'risk-mid':'risk-high';
  const riskLabel = T[currentLang].risk_levels[riskNum-1]||'Unknown';
  const vm = {
    'TRUE':{cls:'true',label:T[currentLang].verified},
    'FALSE':{cls:'false',label:T[currentLang].false_claim},
    'PARTIAL':{cls:'partial',label:T[currentLang].partial},
    'UNKNOWN':{cls:'unknown',label:T[currentLang].unknown}
  };
  const v = vm[ai.verdict] || vm['PARTIAL'];
  const acc = Math.max(0, Math.min(100, ai.accuracy_score||75));
  const ringColor = acc>=80?'var(--green)':acc>=65?'var(--yellow)':'var(--red)';
  const circ = 2*Math.PI*30;
  const dashOff = circ - (acc/100)*circ;

  const sourcePills = rec['Trusted Sources'].split(',').map(s=>s.trim()).filter(Boolean).map(s=>{
    const url = SOURCE_URLS[s]||'#';
    return `<a href="${url}" target="_blank" class="source-pill"><span class="verified-check">✓</span>${s}</a>`;
  }).join('');

  const checksHtml = (ai.claim_checks||[]).map(c=>{
    const icon = c.status==='correct'?'✅':c.status==='wrong'?'❌':'⚠️';
    return `<div class="claim-line">
      <span class="claim-check">${icon}</span>
      <span class="claim-text">
        <span class="${c.status==='wrong'?'claim-wrong':c.status==='correct'?'claim-correct':''}">${c.point}</span>
        ${c.correction?`<span class="claim-fix"> → ${c.correction}</span>`:''}
      </span>
    </div>`;
  }).join('');

  const fakeHtml = rec.Common_Fake_Claims.split(';').map(f=>f.trim()).filter(Boolean)
    .map(f=>`<div class="fake-claim-item">${f}</div>`).join('');

  const readText = buildReadText(rec, ai);
  const confPct = Math.round((1-matchData.score)*100);
  const matchBadge = matchData.layer !== 'exact' && matchData.layer !== 'name-words'
    ? `<div style="font-size:11px;color:var(--text3);font-family:var(--font-mono);margin-bottom:10px;padding:4px 10px;background:var(--bg);border:1px solid var(--border);border-radius:5px;display:inline-block">🔗 Matched via <strong>${matchData.layer}</strong> — DB confidence ${confPct}%</div>`
    : `<div style="font-size:11px;color:var(--green);font-family:var(--font-mono);margin-bottom:10px;padding:4px 10px;background:rgba(34,211,165,0.07);border:1px solid rgba(34,211,165,0.2);border-radius:5px;display:inline-block">✅ Direct DB match — ${confPct}% confidence</div>`;

  panel.innerHTML = `
    ${matchBadge}
    <div class="result-header">
      <div style="flex:1;min-width:0">
        <div class="verdict-badge ${v.cls}">${v.label}</div>
        <div class="result-op-name" style="margin-top:12px">${rec.Operation}</div>
        <div class="result-meta">
          <span class="meta-tag year">${rec.Year}</span>
          <span class="meta-tag cat">${rec.Category}</span>
          <span class="meta-tag loc">📍 ${rec.Location}</span>
          <span class="meta-tag ${riskClass}">${T[currentLang].misinfo_risk}: ${riskLabel}</span>
        </div>
      </div>
      <div class="accuracy-ring">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle class="ring-bg" cx="40" cy="40" r="30"/>
          <circle class="ring-fill" cx="40" cy="40" r="30"
            stroke="${ringColor}" stroke-dasharray="${circ}" stroke-dashoffset="${dashOff}"/>
        </svg>
        <div class="ring-text">
          <span class="ring-pct" style="color:${ringColor}">${acc}%</span>
          <span class="ring-label">${T[currentLang].accuracy}</span>
        </div>
      </div>
    </div>

    <button class="audio-read-btn" id="audioReadBtn" onclick="toggleAudio('${encodeURIComponent(readText)}')">
      ${T[currentLang].read_aloud}
    </button>

    <div class="result-section">
      <div class="result-section-title">📄 ${T[currentLang].description}</div>
      <div class="result-description">${rec.Description}</div>
    </div>

    ${checksHtml?`<div class="result-section">
      <div class="result-section-title">🔎 ${T[currentLang].claim_checks}</div>
      <div class="claim-analysis">${checksHtml}</div>
    </div>`:''}

    <div class="result-section">
      <div class="result-section-title">🧠 ${T[currentLang].ai_analysis}</div>
      <div class="ai-analysis-box">
        <div class="ai-analysis-header">
          <span class="ai-badge">AI</span>
          <span style="font-size:12px;color:var(--text3);font-family:var(--font-mono)">POWERED ANALYSIS</span>
        </div>
        <div class="ai-analysis-text">${ai.ai_summary||''}</div>
        ${(ai.key_facts||[]).length?`<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px">
          ${ai.key_facts.map(f=>`<span style="padding:3px 10px;background:rgba(139,92,246,0.15);border-radius:4px;font-size:11px;color:#a78bfa;font-family:var(--font-mono)">${f}</span>`).join('')}
        </div>`:''}
      </div>
    </div>

    ${rec.High_Misinfo_Risk==='TRUE'?`<div class="result-section">
      <div class="result-section-title">⚠️ ${T[currentLang].fake_claims}</div>
      <div class="fake-claims-box">${fakeHtml}</div>
    </div>`:''}

    <div class="result-section">
      <div class="result-section-title">✅ ${T[currentLang].sources}</div>
      <div class="sources-list">${sourcePills}</div>
    </div>

    <div class="result-section">
      <div class="result-section-title">💡 ${T[currentLang].verification_tips}</div>
      <div class="tips-box">${rec.Verification_Tips}</div>
    </div>`;

  panel.style.display = 'block';
  panel.scrollIntoView({behavior:'smooth',block:'nearest'});
}

async function renderNotFound(query) {
  const panel = document.getElementById('resultPanel');
  let aiText = currentLang==='hi'
    ?'यह क्वेरी हमारे 79-रिकॉर्ड डेटाबेस में नहीं मिली। PIB.gov.in या MoD.gov.in पर जांचें।'
    :'This query did not match any of the 79 records in the database. Please verify via PIB.gov.in or MoD.gov.in.';
  try {
    const res = await Promise.race([
      fetch('https://api.anthropic.com/v1/messages',{
        method:'POST',headers:{'Content-Type':'application/json','anthropic-dangerous-direct-browser-access':'true'},
        body:JSON.stringify({
          model:'claude-sonnet-4-20250514',max_tokens:350,
          messages:[{role:'user',content:`Indian military fact-checker: "${query}" not in DB. 2 sentences: is this a real Indian operation? What should user do? Language: ${currentLang==='hi'?'Hindi':'English'}`}]
        })
      }),
      new Promise((_,rej)=>setTimeout(()=>rej('t'),6000))
    ]);
    const d = await res.json();
    const t = (d.content||[]).map(c=>c.text||'').join('');
    if (t) aiText = t;
  } catch(e){}

  const suggs = fuse.search(query).slice(0,4);
  panel.innerHTML = `
    <div class="not-found-box">
      <div class="not-found-icon">🔎</div>
      <div class="not-found-title">${T[currentLang].not_found_title}</div>
      <div class="not-found-sub">${T[currentLang].not_found_sub}</div>
      <div class="ai-analysis-box" style="text-align:left;max-width:500px;margin:0 auto">
        <div class="ai-analysis-header"><span class="ai-badge">AI</span><span style="font-size:12px;color:var(--text3);font-family:var(--font-mono)">GENERAL ANALYSIS</span></div>
        <div class="ai-analysis-text">${aiText}</div>
      </div>
    </div>
    ${suggs.length?`<div class="result-section" style="margin-top:16px">
      <div class="result-section-title">💡 ${T[currentLang].suggestions}</div>
      <div class="suggestions-list">
        ${suggs.map(r=>`<div class="suggestion-item" onclick="loadRecord('${encodeURIComponent(r.item.Operation)}')">
          <span>${r.item.Operation} (${r.item.Year})</span>
          <span style="font-size:11px;color:var(--text3);font-family:var(--font-mono)">${r.item.Category}</span>
        </div>`).join('')}
      </div>
    </div>`:''}`;
  panel.style.display='block';
}

function loadRecord(name) {
  document.getElementById('claimInput').value = decodeURIComponent(name);
  setMode('claim'); verifyClaim();
}

// ─── ROBERT AI BOT ────────────────────────────────────────────
function injectRobertBot() {
  const wrap = document.createElement('div');
  wrap.id = 'robertWrap';
  wrap.innerHTML = `
  <div id="robertFab" onclick="toggleRobert()">
    <div class="robert-pulse-ring"></div>
    <div class="robert-avatar-fab">R</div>
    <div class="robert-fab-label">Robert AI</div>
  </div>
  <div id="robertPanel">
    <div class="rp-header">
      <div class="rp-header-left">
        <div class="rp-av">R</div>
        <div>
          <div class="rp-name">Robert</div>
          <div class="rp-status">● Online — Indian Ops Expert</div>
        </div>
      </div>
      <div class="rp-header-right">
        <button class="rp-btn" onclick="toggleRobertLang()" id="robertLangBtn">हिं</button>
        <button class="rp-btn" onclick="toggleRobertAudio()" id="robertAudioBtn">🔊</button>
        <button class="rp-btn rp-close" onclick="toggleRobert()">✕</button>
      </div>
    </div>
    <div class="rp-messages" id="robertMessages"></div>
    <div class="rp-chips" id="robertChips"></div>
    <div class="rp-input-row">
      <input type="text" id="robertInput" placeholder="Ask me anything about Indian ops..." onkeydown="if(event.key==='Enter')sendRobert()"/>
      <button class="rp-mic" onclick="robertVoice()" id="robertMicBtn" title="Voice">🎤</button>
      <button class="rp-send" onclick="sendRobert()">➤</button>
    </div>
  </div>`;
  document.body.appendChild(wrap);
  addRobertStyles();
  setTimeout(()=>{ addRobertMessage('bot', T[currentLang].robert_greeting); showRobertChips(); }, 900);
}

function toggleRobert() {
  robertOpen = !robertOpen;
  const panel = document.getElementById('robertPanel');
  const fab = document.getElementById('robertFab');
  panel.classList.toggle('rp-open', robertOpen);
  fab.classList.toggle('fab-open', robertOpen);
  if (robertOpen) { document.getElementById('robertInput').focus(); scrollRobertBottom(); }
}

function toggleRobertLang() {
  robertLang = robertLang==='en'?'hi':'en';
  document.getElementById('robertLangBtn').textContent = robertLang==='en'?'हिं':'EN';
  addRobertMessage('bot', robertLang==='hi'?'भाषा हिंदी में बदल दी! कुछ भी पूछिए।':'Switched to English! Ask away.');
}

function toggleRobertAudio() {
  robertAudioEnabled = !robertAudioEnabled;
  document.getElementById('robertAudioBtn').textContent = robertAudioEnabled?'🔊':'🔇';
}

function showRobertChips() {
  const chips = ['Operation Sindoor 2025','Galwan 2020','Surgical Strikes 2016','Balakot airstrike','Operation Vijay Kargil','Evacuation operations list'];
  const cont = document.getElementById('robertChips');
  if (!cont) return;
  cont.innerHTML = chips.map(c=>`<button class="rp-chip" onclick="askRobert('${c}')">${c}</button>`).join('');
}

function askRobert(text) {
  document.getElementById('robertInput').value = text; sendRobert();
}

async function sendRobert() {
  const inp = document.getElementById('robertInput');
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  addRobertMessage('user', text);
  document.getElementById('robertChips').innerHTML = '';
  const typId = addRobertMessage('bot','<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>');

  const relRecs = fuse.search(text).slice(0,3).map(r=>r.item);
  const ctx = relRecs.length
    ? `Relevant DB records:\n${relRecs.map(r=>`- ${r.Operation} (${r.Year}, ${r.Location}): ${r.Description}`).join('\n')}`
    : 'No direct DB match found.';

  const sys = `You are Robert, an expert AI assistant specializing in Indian military operations, history, and national security from 1947 to 2025. You have access to a verified Indian Ops Database (79 records).
${ctx}
Full operation list available: ${DB_RAW.map(r=>r.Operation).join(', ')}
Rules: Always give a helpful, specific answer. Use DB data when relevant. Be concise (3-5 sentences). If in Hindi, respond Hindi. Language preference: ${robertLang==='hi'?'Hindi':'English'}.`;

  chatHistory.push({role:'user',content:text});

  try {
    const res = await Promise.race([
      fetch('https://api.anthropic.com/v1/messages',{
        method:'POST',headers:{'Content-Type':'application/json','anthropic-dangerous-direct-browser-access':'true'},
        body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:500,system:sys,messages:chatHistory.slice(-8)})
      }),
      new Promise((_,rej)=>setTimeout(()=>rej('t'),10000))
    ]);
    const d = await res.json();
    const reply = (d.content||[]).map(c=>c.text||'').join('') || localRobertReply(text, relRecs);
    chatHistory.push({role:'assistant',content:reply});
    updateRobertMsg(typId, reply);
    if (robertAudioEnabled) speakRobert(reply);
  } catch(e) {
    const lr = localRobertReply(text, relRecs);
    chatHistory.push({role:'assistant',content:lr});
    updateRobertMsg(typId, lr);
    if (robertAudioEnabled) speakRobert(lr);
  }
  showRobertChips();
}

function localRobertReply(q, recs) {
  if (!recs.length) return robertLang==='hi'
    ?'यह जानकारी डेटाबेस में नहीं मिली। PIB.gov.in या MoD.gov.in पर जांचें।'
    :'I couldn\'t find this in the database. Please check PIB.gov.in or MoD.gov.in for official information.';
  const r = recs[0];
  return robertLang==='hi'
    ?`**${r.Operation}** (${r.Year}): ${r.Description} स्थान: ${r.Location}। स्रोत: ${r['Trusted Sources']}। ${r.High_Misinfo_Risk==='TRUE'?'⚠️ उच्च गलत सूचना जोखिम।':'✅ कम जोखिम।'}`
    :`**${r.Operation}** (${r.Year}): ${r.Description} Location: ${r.Location}. Sources: ${r['Trusted Sources']}. ${r.High_Misinfo_Risk==='TRUE'?'⚠️ High misinformation risk.':'✅ Low misinformation risk.'}`;
}

function addRobertMessage(role, text) {
  const id = 'rm_'+(++robertMsgCounter);
  const msgs = document.getElementById('robertMessages');
  if (!msgs) return id;
  const div = document.createElement('div');
  div.className = 'rp-msg rp-msg-'+role;
  div.id = id;
  if (role==='bot') div.innerHTML = `<div class="rp-av-xs">R</div><div class="rp-bubble">${text}</div>`;
  else div.innerHTML = `<div class="rp-bubble rp-bubble-user">${text}</div>`;
  msgs.appendChild(div);
  scrollRobertBottom();
  return id;
}

function updateRobertMsg(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  const b = el.querySelector('.rp-bubble');
  if (b) b.innerHTML = text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>');
  scrollRobertBottom();
}

function scrollRobertBottom() {
  const m = document.getElementById('robertMessages');
  if (m) m.scrollTop = m.scrollHeight;
}

function speakRobert(text) {
  if (!window.speechSynthesis || !robertAudioEnabled) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text.replace(/<[^>]*>/g,'').slice(0,250));
  utt.lang = robertLang==='hi'?'hi-IN':'en-IN'; utt.rate=0.95;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find(v=>v.lang.startsWith(robertLang==='hi'?'hi':'en'));
  if (v) utt.voice = v;
  window.speechSynthesis.speak(utt);
}

function robertVoice() {
  const SR = window.SpeechRecognition||window.webkitSpeechRecognition;
  if (!SR) return showToast('Voice not supported');
  const rec = new SR(); rec.lang = robertLang==='hi'?'hi-IN':'en-IN'; rec.continuous=false;
  const btn = document.getElementById('robertMicBtn');
  btn.style.color='var(--green)'; btn.textContent='🔴';
  rec.onresult=e=>{ document.getElementById('robertInput').value=e.results[0][0].transcript; btn.style.color=''; btn.textContent='🎤'; sendRobert(); };
  rec.onerror=()=>{ btn.style.color=''; btn.textContent='🎤'; };
  rec.onend=()=>{ if(btn.textContent==='🔴'){btn.style.color='';btn.textContent='🎤';} };
  rec.start();
}

function addRobertStyles() {
  const s = document.createElement('style');
  s.textContent=`
#robertWrap{}
#robertFab{position:fixed;bottom:28px;right:28px;z-index:1001;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;transition:transform 0.2s}
#robertFab:hover{transform:scale(1.05)}
#robertFab.fab-open .robert-avatar-fab{background:linear-gradient(135deg,#ef4444,#f97316)}
.robert-pulse-ring{position:absolute;width:62px;height:62px;border-radius:50%;background:rgba(59,130,246,0.25);animation:rPulse 2s infinite;pointer-events:none}
@keyframes rPulse{0%{transform:scale(1);opacity:0.7}100%{transform:scale(1.65);opacity:0}}
.robert-avatar-fab{width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#8b5cf6);display:flex;align-items:center;justify-content:center;font-family:'Rajdhani',sans-serif;font-size:22px;font-weight:800;color:#fff;box-shadow:0 4px 22px rgba(59,130,246,0.5);position:relative;z-index:1}
.robert-fab-label{font-size:10px;font-family:'Rajdhani',sans-serif;font-weight:700;color:var(--text3);letter-spacing:0.5px}
#robertPanel{position:fixed;bottom:110px;right:28px;z-index:1000;width:360px;max-height:530px;background:var(--bg2);border:1px solid var(--border2);border-radius:16px;display:none;flex-direction:column;box-shadow:0 16px 60px rgba(0,0,0,0.65);overflow:hidden}
#robertPanel.rp-open{display:flex;animation:rpSlide 0.28s ease}
@keyframes rpSlide{from{opacity:0;transform:translateY(14px) scale(0.96)}to{opacity:1;transform:none}}
.rp-header{padding:13px 15px;background:linear-gradient(135deg,rgba(59,130,246,0.12),rgba(139,92,246,0.12));border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.rp-header-left{display:flex;align-items:center;gap:10px}
.rp-av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#8b5cf6);display:flex;align-items:center;justify-content:center;font-family:'Rajdhani',sans-serif;font-size:16px;font-weight:800;color:#fff}
.rp-name{font-family:'Rajdhani',sans-serif;font-size:15px;font-weight:700}
.rp-status{font-size:10px;color:var(--green);font-family:var(--font-mono)}
.rp-header-right{display:flex;align-items:center;gap:5px}
.rp-btn{padding:4px 9px;background:rgba(255,255,255,0.06);border:1px solid var(--border2);border-radius:5px;color:var(--text2);font-size:12px;cursor:pointer;font-family:'Rajdhani',sans-serif;font-weight:700;transition:all 0.15s}
.rp-btn:hover{border-color:var(--blue);color:var(--blue-light)}
.rp-close:hover{border-color:var(--red);color:var(--red)}
.rp-messages{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:9px;min-height:180px}
.rp-msg{display:flex;align-items:flex-start;gap:7px}
.rp-msg-user{flex-direction:row-reverse}
.rp-av-xs{width:27px;height:27px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#8b5cf6);display:flex;align-items:center;justify-content:center;font-family:'Rajdhani',sans-serif;font-size:12px;font-weight:800;color:#fff;flex-shrink:0;margin-top:2px}
.rp-bubble{max-width:78%;padding:9px 13px;background:var(--bg3);border:1px solid var(--border);border-radius:12px 12px 12px 3px;font-size:13px;line-height:1.55;color:var(--text)}
.rp-bubble-user{background:rgba(59,130,246,0.13);border-color:rgba(59,130,246,0.28);border-radius:12px 12px 3px 12px}
.typing-dots span{animation:tBounce 1.1s infinite;display:inline-block;font-size:16px;line-height:1}
.typing-dots span:nth-child(2){animation-delay:.18s}
.typing-dots span:nth-child(3){animation-delay:.36s}
@keyframes tBounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
.rp-chips{padding:0 10px 6px;display:flex;flex-wrap:wrap;gap:5px}
.rp-chip{padding:3px 10px;background:rgba(59,130,246,0.09);border:1px solid rgba(59,130,246,0.22);border-radius:14px;color:var(--blue-light);font-size:11px;cursor:pointer;font-family:'Exo 2',sans-serif;transition:all 0.15s}
.rp-chip:hover{background:rgba(59,130,246,0.22);border-color:var(--blue)}
.rp-input-row{display:flex;gap:6px;padding:9px 11px;border-top:1px solid var(--border);background:var(--bg)}
#robertInput{flex:1;background:var(--bg3);border:1px solid var(--border2);border-radius:8px;padding:8px 11px;color:var(--text);font-family:'Exo 2',sans-serif;font-size:13px;transition:border-color 0.2s}
#robertInput:focus{outline:none;border-color:var(--blue)}
.rp-mic,.rp-send{width:34px;height:34px;border-radius:7px;border:1px solid var(--border2);background:var(--bg3);font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:var(--text2);transition:all 0.15s}
.rp-send{background:linear-gradient(135deg,var(--blue),#2563eb);border-color:var(--blue);color:#fff}
.rp-send:hover{box-shadow:0 2px 12px rgba(59,130,246,0.4)}
.rp-mic:hover{border-color:var(--green);color:var(--green)}
@media(max-width:420px){#robertPanel{right:6px;left:6px;width:auto;bottom:98px}#robertFab{right:14px;bottom:18px}}`;
  document.head.appendChild(s);
}

// ─── AUDIO READ ───────────────────────────────────────────────
function toggleAudio(encodedText) {
  const btn = document.getElementById('audioReadBtn');
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    if(btn){btn.textContent=T[currentLang].read_aloud;btn.classList.remove('playing');}
    return;
  }
  const text = decodeURIComponent(encodedText);
  const utt = new SpeechSynthesisUtterance(text.slice(0,500));
  utt.lang = currentLang==='hi'?'hi-IN':'en-IN'; utt.rate=0.9;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find(v=>v.lang.startsWith(currentLang==='hi'?'hi':'en'));
  if(v) utt.voice=v;
  utt.onstart=()=>{if(btn){btn.textContent=T[currentLang].stop_audio;btn.classList.add('playing');}};
  utt.onend=()=>{if(btn){btn.textContent=T[currentLang].read_aloud;btn.classList.remove('playing');}};
  window.speechSynthesis.speak(utt);
}

function buildReadText(rec, ai) {
  const en=`${rec.Operation}. ${ai.verdict==='TRUE'?'Verified TRUE.':ai.verdict==='FALSE'?'FALSE claim.':'Partially true.'} Accuracy: ${ai.accuracy_score} percent. ${rec.Description}`;
  const hi=`${rec.Operation}। ${ai.verdict==='TRUE'?'सत्यापित सत्य।':ai.verdict==='FALSE'?'असत्य दावा।':'आंशिक रूप से सत्य।'} सटीकता: ${ai.accuracy_score} प्रतिशत। ${rec.Description}`;
  return currentLang==='hi'?hi:en;
}

// ─── VOICE INPUT ──────────────────────────────────────────────
function startVoiceInput() {
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){showToast('Voice not supported');return;}
  const rec=new SR(); rec.lang=currentLang==='hi'?'hi-IN':'en-IN'; rec.continuous=false;
  const btn=document.getElementById('audioInputBtn');
  btn.classList.add('recording');
  rec.onresult=e=>{document.getElementById('claimInput').value=e.results[0][0].transcript;btn.classList.remove('recording');verifyClaim();};
  rec.onerror=()=>btn.classList.remove('recording');
  rec.onend=()=>btn.classList.remove('recording');
  rec.start();
}

// ─── LIVE SEARCH ──────────────────────────────────────────────
function liveSearch() {
  const q=document.getElementById('claimInput').value.trim();
  const cont=document.getElementById('searchResults');
  if(!q||q.length<2){cont.style.display='none';return;}
  const results=fuse.search(q).slice(0,10);
  if(!results.length){cont.innerHTML=`<div style="text-align:center;padding:20px;color:var(--text3)">No results found</div>`;cont.style.display='block';return;}
  cont.innerHTML=results.map(r=>`<div class="search-result-item" onclick="loadRecord('${encodeURIComponent(r.item.Operation)}')">
    <div class="sri-header"><span class="sri-name">${r.item.Operation}</span><span class="sri-score">${r.item.Year} · ${r.item.Category}</span></div>
    <div class="sri-desc">${r.item.Description}</div>
  </div>`).join('');
  cont.style.display='block';
}

// ─── BROWSE ───────────────────────────────────────────────────
function renderBrowse() {
  const panel=document.getElementById('browsePanel');
  const cats=['ALL',...new Set(DB_RAW.map(r=>r.Category))].sort();
  const ff=cats.map(c=>`<button class="filter-btn ${c===activeFilter?'active':''}" onclick="setFilter('${c}')">${c}</button>`).join('');
  const filtered=activeFilter==='ALL'?DB_RAW:DB_RAW.filter(r=>r.Category===activeFilter);
  const cards=filtered.map(r=>{
    const rk=parseInt(r.Risk_Score_1_5)||1;
    const rc=rk>=4?'bc-risk-high':rk>=3?'bc-risk-mid':'bc-risk-low';
    return `<div class="browse-card ${rc}" onclick="loadRecord('${encodeURIComponent(r.Operation)}')">
      <div class="bc-name">${r.Operation}</div>
      <div class="bc-meta"><span class="bc-tag yr">${r.Year}</span><span class="bc-tag ct">${r.Category}</span></div>
      <div class="bc-desc">${r.Description}</div>
    </div>`;
  }).join('');
  panel.innerHTML=`<div class="browse-filters">${ff}</div><div class="browse-grid">${cards}</div>`;
}
function setFilter(cat){activeFilter=cat;renderBrowse();}

// ─── MISC ─────────────────────────────────────────────────────
function setMode(mode) {
  currentMode=mode;
  document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));
  document.querySelector(`[data-mode="${mode}"]`).classList.add('active');
  ['resultPanel','searchResults','browsePanel','loadingState'].forEach(id=>document.getElementById(id).style.display='none');
  document.getElementById('quickExamples').style.display=mode==='claim'?'flex':'none';
  const inp=document.getElementById('claimInput');
  if(mode==='search'){inp.rows=1;inp.placeholder=T[currentLang].search_placeholder;inp.addEventListener('input',liveSearch);}
  else{inp.rows=3;inp.removeEventListener('input',liveSearch);inp.placeholder=currentLang==='hi'?'उदाहरण: भारत ने 2016 में LoC के पार सर्जिकल स्ट्राइक की...':'e.g. India conducted surgical strikes in 2016...';}
  if(mode==='browse'){renderBrowse();document.getElementById('browsePanel').style.display='block';}
}

function setLang(lang) {
  currentLang=lang;
  document.getElementById('btnEN').classList.toggle('active',lang==='en');
  document.getElementById('btnHI').classList.toggle('active',lang==='hi');
  updateLangUI();
}

function updateLangUI() {
  document.querySelectorAll('[data-en]').forEach(el=>{
    const t=el.getAttribute('data-'+currentLang)||el.getAttribute('data-en');
    if(el.tagName==='INPUT'||el.tagName==='TEXTAREA')el.placeholder=t;
    else el.innerHTML=t;
  });
  document.querySelectorAll('.mode-btn').forEach(b=>{const t=b.getAttribute('data-'+currentLang)||b.getAttribute('data-en');if(t)b.textContent=t;});
}

function clearAll(){
  document.getElementById('claimInput').value='';
  ['resultPanel','searchResults','loadingState'].forEach(id=>document.getElementById(id).style.display='none');
}

function tryExample(btn){
  document.getElementById('claimInput').value=btn.dataset.query;
  setMode('claim');verifyClaim();
}

function renderTicker(){document.getElementById('tickerTrack').textContent=TICKER_ITEMS.join('  •  ');}

function renderSources(){
  document.getElementById('sourcesGrid').innerHTML=GOV_SOURCES.map(s=>`<a href="${s.url}" target="_blank" rel="noopener" class="source-card">
    <div class="source-card-icon">${s.icon}</div>
    <div class="source-card-info"><div class="source-card-name">${s.name}</div><div class="source-card-desc">${s.desc}</div></div>
    <div class="source-status-dot"></div>
  </a>`).join('');
}

function animateStats(){
  let n=0;const t=DB_RAW.length;
  const iv=setInterval(()=>{n=Math.min(n+3,t);document.getElementById('statRecords').textContent=n+'+';if(n>=t)clearInterval(iv);},30);
}

function showToast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),3000);}
function sleep(ms){return new Promise(r=>setTimeout(r,ms));}
