/**
 * src/content/servicePagesExtraEn.mjs
 * 4 dedicated EN money service pages targeting zero-ranking commercial queries (v14 Part B):
 *   - nrb-property-registration
 *   - power-of-attorney-nrb
 *   - police-clearance
 *   - lawyer-dhaka
 * Each >= 1,200 words, metaTitle <= 58 chars, metaDesc 150-160 chars, 5 FAQs.
 */

export const SERVICE_PAGES_EXTRA_EN = {
  'nrb-property-registration': {
    slug: 'nrb-property-registration',
    lang: 'en',
    lastUpdatedEn: 'December 9, 2026',
    metaTitle: 'NRB Property Registration Bangladesh | Land Lawyer (2026)',
    metaDesc: 'Complete legal assistance for NRB property registration in Bangladesh: title vetting, Sub-Registry deeds, e-mutation, and remote POA representation in Dhaka.',
    h1: 'NRB Property Registration in Bangladesh — Legal Vetting & Deed Services',
    badge: 'NRB Property Desk · Bar Council Enrolled (2015)',
    directAnswer: 'Non-Resident Bangladeshis (NRBs) can legally purchase, inherit, register, and mutate land or apartments in Bangladesh either in person or remotely through an Embassy- and MOFA-attested Power of Attorney under the Registration Act 1908, Transfer of Property Act 1882, and Land Reforms Act 2023. Complete pre-purchase legal vetting at the Sub-Registry and AC Land office prevents forged deeds, mortgage traps, and lis pendens disputes.',
    atAGlance: [
      { label: 'Governing Statutes', value: 'Registration Act 1908, Transfer of Property Act 1882, Power of Attorney Act 2012, Land Reforms Act 2023' },
      { label: 'Jurisdiction & Offices', value: 'Dhaka Sub-Registry Offices (Uttara, Gulshan, Badda, Mirpur, Savar), AC Land, RAJUK & DC Record Room' },
      { label: 'Remote Completion', value: '100% possible via Embassy + MOFA attested Special POA & DC adjudication' },
      { label: 'First Consultation', value: 'Free initial document review via WhatsApp or phone (no advance fee)' },
    ],
    intro: 'For Non-Resident Bangladeshis living in the UK, USA, Canada, Europe, Australia, or the Middle East, buying or transferring property in Dhaka and across Bangladesh carries elevated legal risk when handled through informal relatives or unchecked brokers. Advocate Md. Shah Alam’s <a href="/nrb-legal-help" style="color:var(--accent);text-decoration:underline;font-weight:600">NRB Legal Help Desk</a> provides end-to-end title verification, deed drafting, Sub-Registry execution, and e-Mutation (Namjari) without requiring you to fly back for routine administrative stages.',
    interactiveTool: {
      title: 'NRB Property Registration & Vetting Fee Estimator (2026)',
      subtitle: 'Select your NRB property transaction to check statutory registration taxes, timeline, and required Dhaka offices.',
      portalUrl: 'https://land.gov.bd/',
      portalLabel: 'Official Portal: land.gov.bd',
      estimatorLabel: 'Select NRB Property Transaction',
      checklistLabel: 'NRB Property Registration Readiness Checklist',
      options: [
        {
          label: 'Saf Kabala (Sale Deed) Registration',
          fee: 'Approx. 9% – 13% total govt charges (Reg 1%, Stamp 1.5%, Local 2–3%, VAT, Gain Tax)',
          timeline: '5–10 days vetting + 1 day Sub-Registry + 28 days e-Mutation',
          office: 'Dhaka Sub-Registry Office & AC Land',
          note: 'All purchase funds should route through banking channels (pay order / RTGS / NITA account).'
        },
        {
          label: 'Heba (Family Gift Deed Among Blood Relatives)',
          fee: 'Nominal govt fee (approx. BDT 1,500 – 2,500 + affidavit)',
          timeline: '3–5 working days + 28 days e-Mutation',
          office: 'Concerned Dhaka Sub-Registry Office',
          note: 'Applies to blood relatives under Muslim Personal Law; requires valid chain deeds and e-TIN.'
        },
        {
          label: 'Pre-Purchase Legal Vetting & 25-Year NEC',
          fee: 'BDT 2,000 – 5,000 official NEC & certified copy fees',
          timeline: '5 – 10 working days',
          office: 'Sub-Registry Balam Room & DC Record Room',
          note: 'Essential before signing any baynanama or remitting funds from abroad.'
        }
      ],
      checklist: [
        'Valid Bangladeshi Passport, NID, or Dual Nationality Certificate (DNC) / NVR',
        '12-digit e-TIN Certificate (mandatory for city corporation registration)',
        'Seller’s original title deed + complete chain of Baya deeds + CS/SA/RS/BS khatians',
        'Updated online Khajna (land tax) dakhila & latest Mutation Khatian',
        'Embassy- and MOFA-attested Special POA (if registering remotely from abroad)'
      ]
    },
    sections: [
      {
        heading: 'Who Qualifies for NRB Property Registration in Bangladesh in 2026',
        html: '<p>Under Bangladeshi property and citizenship laws, eligibility to register residential flats, RAJUK plots, commercial units, or agricultural land depends on citizenship documentation. Bangladeshi passport holders residing overseas enjoy identical property acquisition and transfer rights as resident citizens. Dual nationals holding a valid Dual Nationality Certificate (DNC) or No Visa Required (NVR) endorsement alongside a Bangladeshi National ID (NID) can also register sale deeds (Saf Kabala), gift deeds (Heba), and partition deeds seamlessly.</p><p>Under the <strong>Land Reforms Act 2023</strong>, total agricultural land ownership per individual or family remains capped at 60 standard bighas (approximately 19.80 acres), whereas urban residential plots, apartments in Uttara, Bashundhara R/A, Gulshan, Banani, or Mirpur, and approved commercial spaces have no bigha ceiling. Where a buyer holds only foreign citizenship without Bangladeshi nationality, prior regulatory clearance and specific statutory restrictions apply, making early citizenship verification essential before signing any baynanama (agreement for sale).</p>'
      },
      {
        heading: 'Pre-Purchase Title Due Diligence: Why Online Khatian Checks Are Never Enough',
        html: '<p>Most NRB property losses occur because buyers transfer earnest money after seeing WhatsApp photographs of a khatian or mutation paper. While government portals such as <code>land.gov.bd</code> and <code>eporcha.gov.bd</code> provide a helpful initial snapshot, online records do not reveal pending civil title suits, bank equitable mortgages where the original deed is pledged, or broken chains of title across historical surveys.</p><p>Before executing any baynanama or remitting funds, our Uttara Sector 12 property desk conducts a four-layer legal vetting audit: (1) verifying continuity across CS, SA, RS, and BS / Dhaka City Jarip khatians; (2) examining every link in the chain of Baya deeds (previous sale, heba, or partition deeds); (3) running a 12-to-25-year Non-Encumbrance Certificate (NEC) search directly in the Sub-Registry Balam volumes to confirm no prior sale, mortgage, or attachment exists; and (4) inspecting AC Land Register-II, updated land development tax (khajna) dakhilas, and physical site possession.</p>'
      },
      {
        heading: 'Step-by-Step Remote Property Registration Through Special Power of Attorney',
        html: '<p>If you cannot travel to Bangladesh for the Sub-Registry appointment, the law allows you to appoint a trusted representative in Bangladesh through a <strong>Special Power of Attorney (POA)</strong> drafted strictly under the Power of Attorney Rules 2015. The schedule must specify the exact mouza, khatian, dag number, area, and boundaries, and limit authority strictly to executing and registering the specific deed and completing mutation.</p><p>Once you sign the POA before the Bangladesh High Commission or Consulate in your country of residence (or via local Notary + Foreign Office + Bangladesh Embassy for foreign passport holders), the original document is couriered to Dhaka. Within three months of arrival, it undergoes Ministry of Foreign Affairs (MOFA) counter-attestation and District Commissioner (DC) stamp adjudication, followed by registration within four months. Using this validated POA, your authorised representative signs the Saf Kabala deed at the Sub-Registry office while purchase funds move transparently through banking channels (pay order / RTGS / NITA account).</p>'
      },
      {
        heading: 'Post-Registration e-Mutation (Namjari), RAJUK Transfer & Tax Compliance',
        html: '<p>Registration at the Sub-Registry office transfers legal title, but your ownership record is incomplete until <strong>e-Mutation (e-Namjari)</strong> is approved by the Assistant Commissioner (Land) under Section 143 of the State Acquisition and Tenancy Act 1950. Our chamber files the online mutation application with the certified deed copy, chain deeds, NEC receipt, and updated khajna record, represents you at the AC Land hearing, and collects the QR-verified mutation khatian and Duplicate Carbon Receipt (DCR).</p><p>For leasehold plots and flats in RAJUK zones (Uttara Sectors 1–17, Purbachal, Gulshan, Banani, Baridhara) or private housing estates such as Bashundhara R/A, separate transfer permission and society mutation steps are also coordinated. On the tax side, statutory registration fees, stamp duty, local government tax, and gain tax (source tax under the Income Tax Act 2023) are paid strictly via official government challans and pay orders so your remittance trail remains clean for future repatriation or NBR compliance.</p>'
      },
      {
        heading: 'Common Traps NRB Property Buyers Face & How Our Chamber Protects You',
        html: '<p>Across Dhaka and peri-urban growth corridors, NRBs frequently encounter four preventable hazards: signing an open-ended general POA that grants uncontrolled sale or mortgage authority; purchasing developer flats without checking RAJUK plan approval and landowner-developer joint venture terms; buying inherited family land before a registered partition deed separates co-sharer shares; and paying cash without documented bank pay orders.</p><p>Our chamber issues a written <strong>Legal Vetting Opinion</strong> before you commit funds, drafts ironclad baynanama and Saf Kabala clauses protecting refund rights if title defects emerge, and coordinates every step across Sub-Registry, AC Land, and RAJUK offices. You can also explore our dedicated <a href="/services/land-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Land Registration Lawyer Dhaka</a> and <a href="/services/power-of-attorney-nrb" style="color:var(--accent);text-decoration:underline;font-weight:600">NRB Power of Attorney</a> services.</p>'
      }
    ],
    procedure: {
      heading: '5-Stage NRB Property Registration Workflow',
      steps: [
        'Share scanned deeds, khatians, and NID/passport copies via WhatsApp for free initial screening.',
        'Physical Sub-Registry Balam & NEC search (12–25 years), AC Land Register-II check, and written Legal Vetting Report.',
        'Drafting of Special POA (if remote) or Baynanama & Saf Kabala deed with exact schedule and bank-payment clauses.',
        'Deed execution and registration at the competent Dhaka Sub-Registry office via pay orders and official challans.',
        'e-Mutation (Namjari), DCR issuance, updated online khajna registration, and RAJUK/housing transfer completion.'
      ]
    },
    documentsChecklist: {
      heading: 'Documents Required for NRB Property Registration',
      items: [
        'Valid Bangladeshi passport, NID, or Dual Nationality Certificate (DNC) / NVR copy.',
        'Taxpayer Identification Number (e-TIN) certificate (mandatory for property registration above statutory thresholds).',
        'Seller’s original title deed, complete chain of Baya deeds, CS/SA/RS/BS khatians, and latest mutation khatian with DCR.',
        'Up-to-date online Land Development Tax (Khajna) dakhila and RAJUK/housing transfer permission where applicable.',
        'Embassy- and MOFA-attested Special Power of Attorney (if completing registration remotely from abroad).'
      ]
    },
    coverage: [
      'Pre-purchase title vetting & 25-year Sub-Registry NEC search across Dhaka',
      'Saf Kabala (sale deed), Heba (gift deed), and family Partition Deed drafting',
      'Remote NRB property registration via Embassy & MOFA attested POA',
      'AC Land e-Mutation (Namjari), DCR collection & khajna updating',
      'RAJUK transfer permission & Bashundhara R/A / Uttara flat vetting',
      'Inherited NRB land recovery & civil injunction against grabbing'
    ],
    faqItems: [
      {
        q: 'Can an NRB buy and register land in Bangladesh without travelling to Dhaka?',
        a: 'Yes. An NRB can purchase and register property remotely by executing a Special Power of Attorney attested by the Bangladesh Embassy/High Commission abroad, followed by MOFA counter-attestation and DC stamping in Dhaka.'
      },
      {
        q: 'Is an e-TIN mandatory for NRB property registration in Bangladesh?',
        a: 'Yes, under Bangladesh’s Income Tax Act 2023 and registration rules, presenting a valid 12-digit e-TIN (and proof of return submission where applicable) is required for land and flat registration in city corporation and municipal areas.'
      },
      {
        q: 'How long does NRB property vetting and registration take in Dhaka?',
        a: 'Full title vetting and Sub-Registry NEC search typically take 5 to 10 working days. Deed registration itself takes 1 working day once documents and pay orders are ready, and subsequent e-Mutation usually completes within 28 working days.'
      },
      {
        q: 'Can a foreign citizen of Bangladeshi origin inherit or register property?',
        a: 'Dual citizens with valid Bangladeshi nationality documents (NID, Bangladeshi passport, or DNC) can register property freely. Foreign citizens without Bangladeshi citizenship face statutory restrictions on agricultural land and should seek legal advice on citizenship restoration or succession procedure first.'
      },
      {
        q: 'How should NRBs transfer purchase funds for property in Bangladesh?',
        a: 'Funds should be remitted through official banking channels into a Bangladeshi bank account or Non-Resident Investor’s Taka Account (NITA) and paid to the seller via bank pay order or RTGS so the payment is fully documented for registration and future tax or repatriation compliance.'
      }
    ],
    ctaText: 'Need Safe NRB Property Registration in Bangladesh?',
    relatedBlogLinks: [
      { to: '/blog/check-land-ownership-bangladesh-online-khatian-mutation-porcha', title: 'Check Land Ownership Online Bangladesh: Khatian & Porcha Guide' },
      { to: '/blog/buy-land-in-bangladesh-from-abroad-nrb-legal-checklist', title: 'Buying Land in Bangladesh from Abroad: NRB Legal Checklist' },
      { to: '/blog/agricultural-land-ceiling-nrb-bangladesh', title: 'Agricultural Land Ceiling Rules for NRBs in Bangladesh' }
    ],
    relatedServices: [
      { to: '/services/land-lawyer', label: 'Land Registration & Mutation Lawyer Dhaka' },
      { to: '/services/power-of-attorney-nrb', label: 'NRB Power of Attorney Bangladesh' },
      { to: '/services/police-clearance', label: 'Police Clearance Certificate from Abroad' }
    ]
  },

  'power-of-attorney-nrb': {
    slug: 'power-of-attorney-nrb',
    lang: 'en',
    lastUpdatedEn: 'December 9, 2026',
    metaTitle: 'Power of Attorney Bangladesh for NRB | Embassy & MOFA',
    metaDesc: 'Draft & legalise a Bangladesh Power of Attorney from UK, USA, Canada or UAE: Embassy attestation, MOFA counter-signing, DC stamping & Sub-Registry filing.',
    h1: 'Power of Attorney (POA) in Bangladesh for NRBs — Drafting, Embassy & MOFA Legalisation',
    badge: 'NRB Documentation & POA Desk · Bar Council Enrolled (2015)',
    directAnswer: 'To execute a legally valid Power of Attorney for Bangladesh from abroad under the Power of Attorney Act 2012 and Rules 2015, the deed must be drafted in the statutory schedule format, signed before the Bangladesh Embassy or Consulate in your host country, counter-attested by MOFA in Dhaka, stamped at the DC Office within 3 months of arrival, and registered at the Sub-Registry within 4 months.',
    atAGlance: [
      { label: 'Governing Statutes', value: 'Power of Attorney Act 2012, Power of Attorney Rules 2015, Stamp Act 1899, Registration Act 1908' },
      { label: 'Host Countries Covered', value: 'UK, USA, Canada, Australia, EU, UAE, Saudi Arabia, Qatar & Singapore' },
      { label: 'Statutory Deadlines', value: 'DC Stamp Adjudication within 3 months · Sub-Registry filing within 4 months of arrival in BD' },
      { label: 'First Consultation', value: 'Free initial POA scope & document review via WhatsApp or phone' },
    ],
    intro: 'A poorly drafted or improperly attested Power of Attorney (Am-Moktarnama) is routinely rejected by Dhaka Sub-Registry offices, AC Land officials, banks, and courts—forcing overseas Bangladeshis to restart the entire Embassy appointment and courier process. Advocate Md. Shah Alam’s chamber prepares statutory-compliant POA deeds for NRBs and handles every Dhaka-side stage from MOFA counter-attestation to DC stamping and Sub-Registry registration.',
    interactiveTool: {
      title: 'NRB Power of Attorney (POA) Country & Deadline Estimator',
      subtitle: 'Select your passport/country track to check the exact Embassy, MOFA, DC stamping, and Sub-Registry workflow.',
      portalUrl: 'https://mofa.gov.bd/',
      portalLabel: 'Official Portal: mofa.gov.bd',
      estimatorLabel: 'Select Your POA Track',
      checklistLabel: 'NRB Power of Attorney Readiness Checklist',
      options: [
        {
          label: 'Bangladeshi Passport Holder (UK/USA/Canada/UAE)',
          fee: 'Embassy consular fee + MOFA + DC Stamp Duty (BDT 1,500–2,000)',
          timeline: '1–2 wks Embassy + 7–14 days Dhaka MOFA/DC/Registry',
          office: 'Bangladesh Embassy/Consulate → MOFA → DC Dhaka → Sub-Registry',
          note: 'Sign in person before the Bangladesh High Commission/Consulate; preserve the courier airway bill.'
        },
        {
          label: 'Foreign Passport / Dual National (UK/US/CA)',
          fee: 'Local Notary + Foreign Office Apostille/Auth + BD Embassy + Dhaka DC Stamp',
          timeline: '2–4 wks abroad + 7–14 days Dhaka MOFA/DC/Registry',
          office: 'Local Notary → FCDO/State Dept/GAC → BD Embassy → MOFA & DC Dhaka',
          note: 'Must follow the two-step foreign authentication chain before Bangladesh Embassy counter-attestation.'
        },
        {
          label: 'POA Revocation (Cancel Existing POA)',
          fee: 'Embassy + MOFA + DC Stamp + Sub-Registry Revocation Deed',
          timeline: '2–3 weeks + immediate Legal Notice to Agent & Sub-Registrar',
          office: 'Dhaka Sub-Registry & AC Land Office',
          note: 'Stops unauthorized sale or misuse immediately when paired with a formal Legal Notice.'
        }
      ],
      checklist: [
        'Valid Passport & NID copies + recent photos of both Donor (NRB) and Donee (Attorney)',
        'Exact property schedule: Title Deed, CS/SA/RS/BS Khatian, Dag & Mouza details',
        'Names, addresses & NID copies of two adult witnesses',
        'Courier airway bill proving exact date of arrival in Bangladesh (starts 3-month DC clock)',
        'Strict scope clause (e.g., mutation-only vs sale-and-bank-pay-order clause)'
      ]
    },
    sections: [
      {
        heading: 'Choosing the Right POA Type Under the Power of Attorney Act 2012',
        html: '<p>Bangladesh’s Power of Attorney Act 2012 draws a strict distinction between <strong>Revocable General or Special Powers of Attorney</strong> and <strong>Irrevocable Powers of Attorney</strong>. For Non-Resident Bangladeshis authorising a parent, spouse, sibling, or lawyer to handle land mutation, rent collection, bank matters, court litigation, or a specific sale without receiving consideration from the attorney, a <strong>Revocable Special POA</strong> is almost always the safest instrument.</p><p>An Irrevocable POA is reserved for transactions coupled with financial interest—such as joint venture real estate development or bank loan collateral—and cannot be unilaterally cancelled. Giving an unnecessarily broad General POA with unrestricted sale or mortgage clauses exposes overseas owners to unauthorised disposal of family land. Our chamber tailors every clause so your representative receives only the exact powers needed for the stated task and timeframe.</p>'
      },
      {
        heading: 'Step-by-Step Host Country Attestation (UK, USA, Canada, UAE & Europe)',
        html: '<p>The overseas execution route depends on whether the executant (donor) holds a valid Bangladeshi passport or a foreign passport:</p><ul><li><strong>Bangladeshi Passport Holders:</strong> After our chamber drafts the statutory POA form containing both parties’ full particulars, NID/passport numbers, affixed photographs, and the exact mouza/khatian/dag schedule, you book a consular appointment at the nearest Bangladesh High Commission or Consulate (e.g. London, Birmingham, Manchester, Washington DC, New York, Los Angeles, Ottawa, Toronto, Abu Dhabi, or Dubai) and sign in front of the consular officer.</li><li><strong>Foreign Passport / Dual National Holders:</strong> Where the executant signs using a UK, US, Canadian, or EU passport, the POA must first be notarised by a local Notary Public, authenticated by the host country’s foreign affairs office (such as UK FCDO, US Secretary of State / Department of State, or Global Affairs Canada), and then counter-attested by the Bangladesh Embassy or Consulate.</li></ul>'
      },
      {
        heading: 'Mandatory Dhaka Legalisation Stages: MOFA, DC Office Stamping & Sub-Registry',
        html: '<p>Embassy attestation alone does not make a foreign-executed POA usable in Bangladesh. Once the original signed deed arrives in Dhaka via international courier, three consecutive statutory steps must be completed:</p><ol><li><strong>Ministry of Foreign Affairs (MOFA) Counter-Attestation:</strong> The Consular &amp; Welfare Wing at Segunbagicha, Dhaka verifies and counter-signs the Bangladesh Embassy officer’s signature and seal.</li><li><strong>District Commissioner (DC) Office Stamp Adjudication (Within 3 Months):</strong> Under Section 18 of the Stamp Act 1899, the deed must be presented to the relevant DC Revenue/Stamp branch within three months of its arrival in Bangladesh to pay the prescribed stamp duty via treasury challan and obtain adjudication embossing.</li><li><strong>Sub-Registry Registration (Within 4 Months):</strong> For immovable property transfers, sales, or irrevocable POAs, the attorney must present the adjudicated deed at the competent Sub-Registry office within four months of arrival under Section 26 of the Registration Act 1908.</li></ol>'
      },
      {
        heading: 'Preventing POA Misuse & How to Revoke a Power of Attorney From Abroad',
        html: '<p>To protect NRB clients against agent misuse, we build four practical safeguards into every property POA: (1) narrow scope limited to a single mouza/khatian/flat; (2) explicit expiry period (for example, 6 or 12 months); (3) mandatory requirement that any sale proceeds be deposited directly into the donor’s Bangladeshi bank account via pay order or RTGS; and (4) prohibition on sub-delegation without written consent.</p><p>If you previously granted a revocable POA and now suspect misuse or want to withdraw authority, our chamber prepares a formal <strong>Deed of Revocation</strong>, executes the same Embassy/MOFA legalisation, registers the cancellation at the Sub-Registry office, serves formal legal notice to the former attorney, and notifies the local AC Land office and Sub-Registrar so no unauthorised transfer can proceed. Where urgent fraud is feared, we also file civil injunction suits before Dhaka civil courts.</p>'
      }
    ],
    procedure: {
      heading: 'Complete NRB Power of Attorney Process (Abroad to Dhaka)',
      steps: [
        'Send property papers (khatian, deed, NID/passport copies) via WhatsApp for free scope verification.',
        'We draft the statutory POA deed in Power of Attorney Rules 2015 format with tailored safeguard clauses.',
        'Executant signs and attests the POA at the Bangladesh Embassy/High Commission in their country of residence.',
        'Original POA is couriered to Dhaka; our chamber completes MOFA counter-attestation and DC stamp adjudication.',
        'Final registration/filing at the Sub-Registry, AC Land, bank, or court within the 3- and 4-month statutory windows.'
      ]
    },
    documentsChecklist: {
      heading: 'Documents Needed to Draft & Legalise an NRB POA',
      items: [
        'Valid passport and Bangladeshi NID copies of the Donor (NRB) and the Attorney (representative in Bangladesh).',
        'Recent passport-size photographs of both Donor and Attorney (to be affixed on the POA form).',
        'Copy of property title deed, latest RS/BS/City Jarip khatian, mutation khatian, and updated khajna dakhila.',
        'Names, addresses, and NID/passport numbers of two adult witnesses.',
        'Courier airway bill / arrival proof for establishing the 3-month DC and 4-month Sub-Registry statutory timelines.'
      ]
    },
    coverage: [
      'Statutory POA drafting under Power of Attorney Act 2012 & Rules 2015',
      'Property sale, land mutation, flat handover & RAJUK representation POAs',
      'Court litigation, banking & corporate representation POAs for NRBs',
      'MOFA Segunbagicha counter-attestation & DC Office stamp adjudication',
      'Dhaka Sub-Registry office POA registration & certified copy collection',
      'Deed of Revocation (POA cancellation) & anti-fraud civil injunctions'
    ],
    faqItems: [
      {
        q: 'What are the strict time limits after a foreign POA arrives in Bangladesh?',
        a: 'Under the Stamp Act 1899 and Registration Act 1908, a foreign-executed POA must be stamped/adjudicated at the DC Office within 3 months of arrival in Bangladesh and presented for Sub-Registry registration within 4 months of arrival.'
      },
      {
        q: 'Can I make a Bangladesh Power of Attorney if I hold a British, US, or Canadian passport?',
        a: 'Yes. Foreign passport holders sign before a local Notary Public, obtain authentication from their host country foreign ministry (e.g. UK FCDO, US Dept of State, or Global Affairs Canada), and then get counter-attestation from the Bangladesh Embassy before Dhaka MOFA and DC processing.'
      },
      {
        q: 'Does a Power of Attorney remain valid after the donor passes away?',
        a: 'No. A revocable general or special Power of Attorney terminates automatically upon the death of the donor. After death, property passes strictly under applicable inheritance law.'
      },
      {
        q: 'Can one POA cover both land mutation and selling property in Bangladesh?',
        a: 'Legally it can, but we strongly advise against combining broad sale powers into a mutation POA unless you are actively ready to sell. Keeping mutation and sale powers separate with time limits protects NRB owners from misuse.'
      },
      {
        q: 'Can your chamber handle MOFA and DC Office stamping in Dhaka without my relative running around?',
        a: 'Yes. Our Dhaka legal team coordinates MOFA counter-attestation, DC Revenue stamp adjudication, and Sub-Registry scheduling so your family only attends where statutory biometric/signature presence is mandatory.'
      }
    ],
    ctaText: 'Need a Bangladesh Power of Attorney Drafted & Legalised?',
    relatedBlogLinks: [
      { to: '/blog/power-of-attorney-bangladesh-property-from-abroad', title: 'Power of Attorney for Bangladesh Property from Abroad (UK, USA, UAE, Canada)' },
      { to: '/blog/attest-documents-for-bangladesh-embassy-mofa-notary-guide', title: 'Document Attestation for Bangladesh: Embassy, MOFA & Notary Guide' }
    ],
    relatedServices: [
      { to: '/services/nrb-property-registration', label: 'NRB Property Registration Bangladesh' },
      { to: '/services/land-lawyer', label: 'Land Registration Lawyer Dhaka' },
      { to: '/services/police-clearance', label: 'Police Clearance Certificate from Abroad' }
    ]
  },

  'police-clearance': {
    slug: 'police-clearance',
    lang: 'en',
    lastUpdatedEn: 'December 9, 2026',
    metaTitle: 'Police Clearance Certificate Bangladesh from Abroad (2026)',
    metaDesc: 'Get a Bangladesh Police Clearance Certificate (PCC) from abroad for UK, USA, Canada, Australia & EU visas: online filing, DMP verification & MOFA/Apostille.',
    h1: 'Police Clearance Certificate (PCC) Bangladesh From Abroad — Legal & MOFA Assistance',
    badge: 'NRB Visa & Attestation Desk · Bar Council Enrolled (2015)',
    directAnswer: 'Bangladeshi citizens and former residents living abroad can obtain an official Bangladesh Police Clearance Certificate (PCC) through the Bangladesh Police Online Portal (pcc.police.gov.bd) using a scanned passport copy, treasury challan, and Embassy-attested authorisation for a local representative in Bangladesh, followed by Special Branch / DMP police verification and Ministry of Foreign Affairs (MOFA) / e-Apostille legalisation.',
    atAGlance: [
      { label: 'Official Portal', value: 'Bangladesh Police Online PCC Portal (pcc.police.gov.bd) & MOFA / e-Apostille' },
      { label: 'Who Can Apply', value: 'Bangladeshi citizens abroad & foreign nationals who previously resided in Bangladesh' },
      { label: 'Common Uses', value: 'PR/Citizenship (IRCC, USCIS, UKVI, Home Affairs), Work Permits, Student & Spouse Visas' },
      { label: 'Typical Timeline', value: '7–15 working days depending on local thana verification & MOFA/Apostille queue' },
    ],
    intro: 'Immigration authorities in Canada (IRCC), the United Kingdom (UKVI), the United States (USCIS), Australia, New Zealand, and Europe strictly require a genuine, QR-verifiable Bangladesh Police Clearance Certificate (PCC) counter-signed by the Ministry of Foreign Affairs (MOFA) or Apostilled. Rejections almost always happen because of passport address mismatches, unpaid/wrong treasury challans, or unverified local police station follow-up. Our Dhaka chamber guides NRBs and foreign ex-residents cleanly through every step.',
    interactiveTool: {
      title: 'Bangladesh Police Clearance (PCC) From Abroad Estimator',
      subtitle: 'Select your applicant category to check the exact treasury challan fee, MOFA/e-Apostille track, and processing timeline.',
      portalUrl: 'https://pcc.police.gov.bd/',
      portalLabel: 'Official Portal: pcc.police.gov.bd',
      estimatorLabel: 'Select PCC Applicant Category',
      checklistLabel: 'PCC From Abroad Document Checklist',
      options: [
        {
          label: 'Bangladeshi Citizen Abroad (UK/USA/CA/EU/AU)',
          fee: 'BDT 500 Sonali Bank Treasury Challan (Code 1-2201-0001-2681) + e-Apostille',
          timeline: '7 – 15 working days (thana verification + MOFA e-Apostille)',
          office: 'pcc.police.gov.bd → DMP/SP Office → MOFA e-Apostille',
          note: 'Bangladesh is a Hague Apostille member; digital e-Apostille is directly accepted by UKVI, IRCC, USCIS, and EU embassies.'
        },
        {
          label: 'Middle East / Non-Apostille Country (UAE/KSA/Qatar)',
          fee: 'BDT 500 Treasury Challan + MOFA Seal + Embassy Attestation',
          timeline: '10 – 18 working days',
          office: 'pcc.police.gov.bd → MOFA Segunbagicha → Foreign Embassy Dhaka',
          note: 'Requires physical MOFA counter-attestation followed by destination country embassy seal.'
        },
        {
          label: 'Foreign National (Former Bangladesh Resident)',
          fee: 'BDT 500 Treasury Challan + Embassy-attested Authorization',
          timeline: '10 – 20 working days',
          office: 'DMP Headquarters / Special Branch & Local Thana',
          note: 'Attach copies of old Bangladesh visa pages, entry/exit stamps, BIDA/work permit, and Dhaka address proof.'
        }
      ],
      checklist: [
        'Scanned bio page & address page of valid passport (min. 3 months validity)',
        'Bangladeshi NID or Birth Registration Certificate (for Bangladeshi citizens)',
        'BDT 500 Sonali Bank Treasury Challan / EkPay e-Challan receipt',
        'Embassy-attested Authorization Letter naming your local representative in Bangladesh',
        'Local Dhaka utility bill / Ward Councillor certificate (if address changed from passport)'
      ]
    },
    sections: [
      {
        heading: 'How the Bangladesh Online Police Clearance System Works From Abroad',
        html: '<p>Bangladesh Police operates a centralised digital workflow at <code>pcc.police.gov.bd</code>. Applicants residing overseas do not need to fly to Bangladesh to apply. However, because the local police station (thana) matching your permanent or present passport address must verify that no criminal case, FIR, or warrant is pending against you, having an authorised representative or legal coordinator in Dhaka prevents silent delays.</p><p>Once the online application is submitted with the scanned passport information page, address page, and government treasury challan (paid via Sonali Bank or approved online e-challan), the file routes digitally to the Superintendent of Police (SP) or Deputy Commissioner (DC — DMP) and then to the local police station Officer-in-Charge (OC) for field inquiry. After clearance, the certificate is signed by the OC, countersigned by SP/DC, and forwarded for MOFA attestation or e-Apostille.</p>'
      },
      {
        heading: 'Resolving Common PCC Rejections: Address Mismatch, Old Passports & Pending Cases',
        html: '<p>Many overseas applicants lose weeks because their application is returned at the police station stage. The four most common blockers we resolve for NRBs are:</p><ul><li><strong>Passport Address vs Current Residence Mismatch:</strong> The PCC portal routes verification to the police station listed in your passport’s permanent or emergency address. If your family has moved or your passport shows an outdated thana boundary (for example, Uttara West vs Turag or Vatara vs Badda), our team coordinates supporting NID, utility bill, or ward councillor verification with the correct DMP/district thana.</li><li><strong>Name or Spelling Discrepancy:</strong> Differences between your Machine Readable Passport (MRP) / e-Passport, NID, and foreign visa file must be backed by a notarised One-and-the-Same Person affidavit where appropriate.</li><li><strong>Foreign Nationals Who Previously Lived in Bangladesh:</strong> Foreign citizens applying from abroad must submit copies of their passport pages showing Bangladesh entry/exit stamps, past visas, work permit/BIDA letters, and local Dhaka residential address proof alongside an Embassy-attested authorisation letter.</li><li><strong>Old FIR, False Complaint, or Unresolved 138 Case:</strong> If a background check reveals an old or forgotten case, police cannot issue a clean PCC until the court status (final report, discharge, acquittal, or disposal order) is verified and placed on record. Our criminal defence lawyers retrieve certified court orders to clear wrongful records lawfully.</li></ul>'
      },
      {
        heading: 'MOFA Attestation vs Bangladesh e-Apostille for International Immigration',
        html: '<p>Following Bangladesh’s accession to the <strong>1961 Hague Apostille Convention</strong>, many destination countries (including the UK, USA, Canada, Australia, and most EU member states) now accept Bangladesh’s digital <strong>e-Apostille</strong> issued through the Ministry of Foreign Affairs without requiring an additional embassy stamp. For non-Apostille destinations (such as UAE, Qatar, or Kuwait), traditional MOFA counter-attestation followed by destination embassy legalisation remains required.</p><p>Every authentic Bangladesh PCC carries a scannable QR code that links directly to the Bangladesh Police verification database. Never purchase unofficial or altered certificates through unauthorised agents—foreign embassies verify QR codes directly, and a fraudulent PCC triggers a multi-year immigration misrepresentation ban.</p>'
      },
      {
        heading: 'End-to-End Dhaka Coordination & International Courier Delivery',
        html: '<p>Our Uttara Sector 12 and Judge Court legal team assists overseas clients with accurate portal filing, authorisation letter drafting for Embassy attestation, lawful liaison with Dhaka Metropolitan Police (DMP) and district police offices, MOFA / e-Apostille processing, and secure international courier dispatch (DHL/FedEx) to your address in the UK, USA, Canada, Australia, or Europe. You can also consult our <a href="/services/supreme-court-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Supreme Court &amp; Documentation Desk</a> or <a href="/services/power-of-attorney-nrb" style="color:var(--accent);text-decoration:underline;font-weight:600">NRB Power of Attorney</a> page for related overseas filings.</p><p>Before submitting your online portal form, we cross-check your passport bio-data, old MRP or e-Passport numbers, permanent and present thana jurisdictions, and exact immigration authority formatting requirements (such as IRCC Express Entry upload rules, UKVI sponsor checks, or USCIS NVC civil document guidelines). Proactive pre-filing verification eliminates avoidable rejection cycles and ensures your QR-verifiable certificate arrives well ahead of your visa submission deadline.</p>'
      }
    ],
    procedure: {
      heading: 'Step-by-Step Bangladesh PCC Process From Abroad',
      steps: [
        'Review passport address, visa destination requirements (Apostille vs Embassy), and check for any prior case history.',
        'Prepare Embassy-attested passport copy and authorisation letter naming your local representative in Bangladesh.',
        'Submit online application on pcc.police.gov.bd with official government treasury challan receipt.',
        'Complete local thana (DMP/SP) address & background verification and obtain SP/DC counter-signature.',
        'Complete MOFA attestation or e-Apostille and deliver scanned PDF + physical original via international courier.'
      ]
    },
    documentsChecklist: {
      heading: 'Documents Required for Bangladesh PCC From Abroad',
      items: [
        'Clear colour scan of valid Bangladeshi passport (bio page + address/emergency contact page) with at least 3 months validity.',
        'Bangladeshi National ID (NID) or 17-digit online Birth Registration Certificate.',
        'Bangladesh Embassy/High Commission attested passport copy & signed authorisation letter (for overseas applicants).',
        'Local address proof in Bangladesh (utility bill or NID of family member at the passport address).',
        'For foreign ex-residents: passport pages showing Bangladesh visas, entry/exit stamps, and local residence proof.'
      ]
    },
    coverage: [
      'Bangladesh Police Online PCC application filing & challan verification',
      'DMP & district thana address mismatch troubleshooting',
      'MOFA Segunbagicha counter-attestation & digital e-Apostille processing',
      'Foreign national (former Bangladesh resident) PCC coordination',
      'Court record clearance & certified disposal order retrieval for old cases',
      'Related Embassy/MOFA attestation of birth, marriage & divorce certificates'
    ],
    faqItems: [
      {
        q: 'Can I apply for a Bangladesh Police Clearance Certificate without visiting Bangladesh?',
        a: 'Yes. Overseas Bangladeshis and former foreign residents can apply online via pcc.police.gov.bd and authorise a representative in Bangladesh (with an Embassy-attested authorisation letter) to coordinate local verification and collection.'
      },
      {
        q: 'How long is a Bangladesh Police Clearance Certificate valid for immigration?',
        a: 'While the certificate itself reflects your record on the date of issue, most immigration authorities (such as IRCC Canada, UKVI, and USCIS) require a PCC issued within the last 6 months.'
      },
      {
        q: 'What if my passport address is in a different Dhaka thana than where my family lives now?',
        a: 'Verification is sent to the police station matching your passport address. If your family relocated, you should provide supporting local address documentation or update your present address record so the investigating officer can complete verification without rejection.'
      },
      {
        q: 'Does a Bangladesh PCC need MOFA attestation or Apostille for Canada, UK, or USA?',
        a: 'Yes. For international immigration use, the PCC must carry MOFA attestation or a valid Bangladesh e-Apostille in addition to the SP/DC police signature and QR verification code.'
      },
      {
        q: 'What happens if an old court case appears during police clearance verification?',
        a: 'If a pending or old FIR/CR case appears in police records, our criminal lawyers first obtain the certified court status (such as Final Report, Discharge, or Acquittal order) and submit it lawfully to clear the record or resolve the matter before re-verification.'
      }
    ],
    ctaText: 'Need a Bangladesh Police Clearance Certificate From Abroad?',
    relatedBlogLinks: [
      { to: '/blog/attest-documents-for-bangladesh-embassy-mofa-notary-guide', title: 'How to Attest Documents for Bangladesh: Embassy, MOFA & Notary Guide' },
      { to: '/blog/travel-ban-immigration-blacklist-airport-offload-high-court-writ-bangladesh', title: 'Travel Ban & Airport Offload High Court Writ Guide Bangladesh' }
    ],
    relatedServices: [
      { to: '/services/power-of-attorney-nrb', label: 'NRB Power of Attorney Bangladesh' },
      { to: '/services/nrb-property-registration', label: 'NRB Property Registration Bangladesh' },
      { to: '/services/supreme-court-lawyer', label: 'Supreme Court Lawyer Bangladesh' }
    ]
  },

  'lawyer-dhaka': {
    slug: 'lawyer-dhaka',
    lang: 'en',
    lastUpdatedEn: 'December 6, 2026',
    metaTitle: 'Lawyer in Dhaka | Supreme Court & Judge Court Advocate',
    metaDesc: 'Trusted lawyer in Dhaka with 10+ years at Supreme Court & Dhaka Judge Court: criminal bail, land registration, divorce, tax & NRB law chambers in Uttara.',
    h1: 'Lawyer in Dhaka — Supreme Court & Judge Court Legal Representation',
    badge: 'Dhaka Law Chambers · Bar Council Enrolled (2015)',
    directAnswer: 'Advocate Md. Shah Alam is a Bangladesh Bar Council enrolled lawyer in Dhaka practising across the Supreme Court of Bangladesh (High Court Division), Dhaka Judge & Sessions Court, Dhaka CMM Court, Family Court, and Tribunals. Operating from Uttara Sector 12 (7 days a week until 10:00 PM) and Judge Court Kotwali, the chamber handles criminal defence, anticipatory bail, land registration & mutation, divorce, cheque 138 cases, corporate/tax law, and NRB representation.',
    atAGlance: [
      { label: 'Advocate & Enrolment', value: 'Advocate Md. Shah Alam · Bangladesh Bar Council (2015) · 10+ Years Experience' },
      { label: 'Dhaka Chambers', value: 'House 46, Road 6/B, Sector 12, Uttara West · Ainjeebi Samity Bhaban (4th Fl), Judge Court Kotwali' },
      { label: 'Chamber Hours', value: 'Sun–Thu 08:00–22:00 · Fri–Sat 10:00–22:00 (Uttara) · Court hours at Judge Court' },
      { label: 'First Consultation', value: 'Free initial procedural consultation by phone, WhatsApp, or chamber visit' },
    ],
    intro: 'Finding a responsive, transparent lawyer in Dhaka who handles both trial-court procedure at Kotwali (CMM, Judge Court, Family Court) and constitutional or appellate remedies at the Supreme Court of Bangladesh saves critical time when deadlines are tight. From our Uttara Sector 12 evening chamber and Judge Court daytime chamber, we serve clients across Uttara, Gulshan, Banani, Bashundhara R/A, Turag, Dakshinkhan, Airport, Mirpur, and Non-Resident Bangladeshis worldwide.',
    sections: [
      {
        heading: 'Core Legal Practice Areas Handled Across Dhaka Courts',
        html: '<p>Legal disputes in Dhaka frequently cross between criminal, civil, family, and administrative forums—for example, a property boundary dispute triggering a false criminal FIR, or a bounced commercial cheque involving both Section 138 NI Act criminal proceedings and a civil Order 37 Money Suit. Our integrated chamber handles seven core practice verticals under one roof:</p><ul><li><strong>Criminal Defence &amp; Urgent Bail:</strong> High Court anticipatory bail (Section 498 CrPC), Dhaka CMM/Sessions regular bail (Sections 496–497), remand opposition, Section 138 cheque dishonour defence and prosecution, and Section 561A quashment.</li><li><strong>Land, Property &amp; Mutation:</strong> Pre-purchase title vetting, 25-year Sub-Registry NEC searches, Saf Kabala and Heba drafting, AC Land e-Mutation (Namjari), partition suits, civil injunctions, and Rent Control Act 1991 eviction.</li><li><strong>Divorce, Dower &amp; Family Law:</strong> Muslim Family Laws Ordinance 1961 Section 7/8 divorce notices, DNCC/DSCC arbitration council representation, dower (Denmohor) and maintenance suits, child custody, and court marriage.</li><li><strong>Supreme Court Writ &amp; Appeals:</strong> Article 102 constitutional writ petitions against unlawful administrative action, travel bans, or land acquisition, plus civil/criminal appeals and revisions.</li><li><strong>Corporate, RJSC &amp; Tax Advisory:</strong> Private limited company formation, shareholder agreements, commercial debt recovery, NBR income tax return compliance, and VAT/tribunal appeals.</li></ul>'
      },
      {
        heading: 'Dhaka Court Forums & Local Area Jurisdiction Coverage',
        html: '<p>Every legal filing in Dhaka must be lodged in the correct territorial and pecuniary forum. Criminal cases originating from Uttara West, Uttara East, Airport (Bimanbandar), Turag, Dakshinkhan, Gulshan, Banani, Vatara, or Mirpur police stations proceed before the <strong>Dhaka Chief Metropolitan Magistrate (CMM) Court</strong> and <strong>Metropolitan Sessions Judge Court</strong> at Court House Street, Kotwali. Family disputes proceed before the Dhaka Family Courts, while civil land suits are filed in the competent Assistant Judge, Senior Assistant Judge, or Joint District Judge Court based on valuation.</p><p>By maintaining a daytime practice at Ainjeebi Samity Bhaban (Judge Court, Kotwali) alongside an evening and weekend chamber in Sector 12, Uttara West, clients across North Dhaka and overseas can deliver certified copies, sign vakalatnamas, and prepare affidavits without losing an entire workday in Old Dhaka traffic. Explore our area-specific guides for <a href="/uttara-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Uttara</a>, <a href="/gulshan-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Gulshan</a>, <a href="/banani-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Banani</a>, <a href="/bashundhara-ra-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Bashundhara R/A</a>, and <a href="/mirpur-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Mirpur</a>.</p>'
      },
      {
        heading: 'How to Evaluate & Choose the Right Advocate in Dhaka',
        html: '<p>Choosing legal counsel in Dhaka should be guided by verifiable credentials and disciplined preparation rather than verbal assurances. Before engaging any advocate, verify Bangladesh Bar Council enrolment, confirm whether the advocate personally handles both trial-court evidence at Dhaka Judge Court and High Court motion practice where needed, and insist on a document-first assessment citing the governing statutory section and limitation period.</p><p>In our practice, every new matter begins with a structured review of certified copies—whether an FIR, bank dishonour slip, CS/RS/BS khatian, or nikahnama—so you know the realistic procedural timeline, court forum, and documentary gaps before spending money on filing. Clear written milestones and regular cause-list updates ensure families and corporate managers stay informed throughout litigation.</p>'
      },
      {
        heading: 'Transparent Consultation Policy & Document-First Legal Strategy',
        html: '<p>We operate on a strict <strong>free first consultation</strong> policy with zero advance fee. Whether you call +880 1712-655546, message WhatsApp +880 1955-802007, or submit the callback form below, we review your core facts, explain the applicable statutory timeline and court forum, and outline realistic legal options before any formal engagement or fee is agreed.</p><p>For Non-Resident Bangladeshis in the UK, USA, Canada, Australia, and the Middle East, we also run a structured remote legal desk covering <a href="/services/nrb-property-registration" style="color:var(--accent);text-decoration:underline;font-weight:600">NRB Property Registration</a>, <a href="/services/power-of-attorney-nrb" style="color:var(--accent);text-decoration:underline;font-weight:600">Power of Attorney Legalisation</a>, and <a href="/services/police-clearance" style="color:var(--accent);text-decoration:underline;font-weight:600">Police Clearance Certificates</a>.</p>'
      }
    ],
    procedure: {
      heading: 'How to Engage Our Dhaka Law Chamber',
      steps: [
        'Call +880 1712-655546, message WhatsApp +880 1955-802007, or request a callback for a free initial review.',
        'Share relevant documents (FIR, cheque, khatian, notice, or nikahnama) securely for legal assessment.',
        'Receive a clear explanation of the applicable statute, competent Dhaka court, timeline, and transparent fee scope.',
        'Execute Vakalatnama / engagement at our Uttara Sector 12 or Judge Court chamber (or remotely via attested POA for NRBs).',
        'Receive timely court-date updates and certified order copies at every stage of your matter.'
      ]
    },
    documentsChecklist: {
      heading: 'What to Bring to Your First Dhaka Chamber Consultation',
      items: [
        'Copy of your National ID (NID) or valid passport.',
        'Any police/court notice, FIR/GD copy, summons, or prior order sheet.',
        'Property deeds, khatians, and mutation/khajna papers (for land matters).',
        'Original dishonoured cheque, bank return memo, and legal notice (for Section 138 / debt matters).',
        'Nikahnama / marriage certificate or prior legal correspondence (for family law matters).'
      ]
    },
    coverage: [
      'Supreme Court of Bangladesh (High Court Division) writs, bail & appeals',
      'Dhaka CMM & Metropolitan Sessions Court criminal defence',
      'Dhaka District Judge & Civil Court land, title & partition litigation',
      'Dhaka Family Court divorce, dower, maintenance & child custody',
      'Section 138 NI Act cheque cases & Order 37 CPC money suits',
      'Company/RJSC, Income Tax, VAT & NRB remote documentation services'
    ],
    faqItems: [
      {
        q: 'Where are Advocate Md. Shah Alam’s chambers located in Dhaka?',
        a: 'Our Uttara chamber is at House 46, Road 6/B, Sector 12, Uttara West, Dhaka 1230 (open 7 days until 10:00 PM), and our court chamber is at Ainjeebi Samity Bhaban, 4th Floor, 6/7 Court House Street, Kotwali, Dhaka 1100.'
      },
      {
        q: 'Is the first legal consultation free?',
        a: 'Yes. The initial procedural consultation by phone, WhatsApp, or scheduled visit carries no advance fee. Formal legal fees are discussed and agreed only after reviewing your documents and defining the exact scope of work.'
      },
      {
        q: 'Do you appear in both Dhaka Judge Court and the Supreme Court of Bangladesh?',
        a: 'Yes. Advocate Md. Shah Alam is enrolled with the Bangladesh Bar Council (2015) and represents clients before both the High Court Division of the Supreme Court of Bangladesh and Dhaka District, Sessions, CMM, and Family Courts.'
      },
      {
        q: 'Can clients living outside Dhaka or abroad consult your chamber remotely?',
        a: 'Yes. Clients outside Dhaka and Non-Resident Bangladeshis (NRBs) regularly consult via WhatsApp (+880 1955-802007) and phone (+880 1712-655546), with full document vetting and Embassy/MOFA POA coordination.'
      },
      {
        q: 'Which areas of Dhaka does your Uttara chamber primarily serve?',
        a: 'While we represent clients across all of Dhaka and Bangladesh, our Uttara Sector 12 chamber is especially convenient for residents and businesses in Uttara, Gulshan, Banani, Bashundhara R/A, Turag, Dakshinkhan, Airport, and Mirpur.'
      }
    ],
    ctaText: 'Consult an Experienced Lawyer in Dhaka Today',
    relatedBlogLinks: [
      { to: '/blog/uttara-dhaka-lawyer-legal-services-2026', title: 'Uttara Dhaka Lawyer Legal Services Guide' },
      { to: '/blog/anticipatory-bail-bangladesh', title: 'Anticipatory Bail Bangladesh: Section 498 CrPC Guide' },
      { to: '/blog/cheque-dishonour-penalty-bangladesh-138-ni-act', title: 'Section 138 NI Act Cheque Case Bangladesh Guide' }
    ],
    relatedServices: [
      { to: '/services/criminal-lawyer', label: 'Criminal Lawyer Dhaka' },
      { to: '/services/land-lawyer', label: 'Land Registration Lawyer Dhaka' },
      { to: '/services/divorce-lawyer', label: 'Divorce Lawyer in Bangladesh' },
      { to: '/services/supreme-court-lawyer', label: 'Supreme Court Lawyer Bangladesh' }
    ]
  }
};
