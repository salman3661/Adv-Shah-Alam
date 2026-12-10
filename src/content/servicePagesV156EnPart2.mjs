/**
 * src/content/servicePagesV156EnPart2.mjs
 * Remaining 4 EN money service pages for v15.6:
 *   5. bail-bond-surety
 *   6. succession-certificate
 *   7. settlement-certificate
 *   8. police-verification
 */

export const SERVICE_PAGES_V156_EN_PART2 = {
  'bail-bond-surety': {
    slug: 'bail-bond-surety',
    lang: 'en',
    lastUpdatedEn: 'December 9, 2026',
    metaTitle: 'Bail Bond Rules Bangladesh | Surety & Court Release (2026)',
    metaDesc: 'Complete guide & legal help for bail bond rules in Bangladesh (CrPC Sections 496–514): surety eligibility, bond amount, jail release order & forfeiture defense.',
    h1: 'Bail Bond & Surety Rules in Bangladesh — Court Filing, Release Orders & Forfeiture Defense',
    badge: 'Criminal Bail & Surety Desk · Bar Council Enrolled (2015)',
    directAnswer: 'Under Sections 496 to 514 of the Code of Criminal Procedure 1898 (CrPC), a bail bond in Bangladesh is a legally binding undertaking signed by the accused and one or more solvent sureties guaranteeing attendance in court—you do not normally deposit cash with the court unless ordered under Section 513 CrPC. Once the Chief Metropolitan Magistrate (CMM), Chief Judicial Magistrate (CJM), or Sessions Court accepts the bail bond, a formal Release Order (Hukum Nama) is transmitted to Dhaka Central Jail (Keraniganj) for same-day or next-day release.',
    atAGlance: [
      { label: 'Governing Law', value: 'Code of Criminal Procedure 1898 (Sections 496, 497, 498, 499, 500, 502, 513 & 514)' },
      { label: 'Dhaka Courts', value: 'CMM Court Dhaka, CJM Court Dhaka, Metropolitan Sessions Judge Court & High Court Division' },
      { label: 'Cash Deposit?', value: 'No upfront cash to court in routine bail; bond is a written financial guarantee (usually BDT 2,000–20,000)' },
      { label: 'Urgent Help', value: 'Same-day bail bond submission, surety verification & Keraniganj jail release follow-up' },
    ],
    intro: 'Securing a bail order from the High Court Division or Dhaka Judge Court is only half the battle—an accused person remains inside jail custody until a compliant <strong>Bail Bond (Jamin Nama)</strong> with acceptable sureties is filed, verified by the Magistrate’s Bench Clerk (Peshkar), and converted into an official Jail Release Order. Technical errors in surety documentation, missing NID copies, or confusion over High Court surrender deadlines routinely delay release by days. Advocate Md. Shah Alam’s <a href="/services/bail-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Supreme Court & Dhaka Bail Desk</a> handles urgent bail petitions, surety bond execution, and Section 514 forfeiture defenses.',
    interactiveTool: {
      title: 'Bangladesh Bail Bond & Surety Eligibility Estimator',
      subtitle: 'Select your bail stage to check surety requirements, statutory bond norms, and typical jail release timing.',
      portalUrl: 'https://www.supremecourt.gov.bd/',
      portalLabel: 'Supreme Court Cause List: supremecourt.gov.bd',
      estimatorLabel: 'Select Bail Bond Scenario',
      checklistLabel: 'Bail Bond & Surety Document Checklist',
      options: [
        {
          label: 'Magistrate Court Regular Bail (CMM/CJM)',
          fee: 'Nominal court stamp & vakalatnama (no cash deposit in standard bail)',
          timeline: 'Same day to 24 hours for Keraniganj jail release order',
          office: 'CMM / CJM Court, Dhaka (Kotwali)',
          note: 'Requires 1–2 local solvent sureties (typically advocate + family member/local guarantor) as directed in the bail order.'
        },
        {
          label: 'High Court Anticipatory Bail (Sec. 498 CrPC)',
          fee: 'High Court filing + certified order copy + lower court surrender bond',
          timeline: '1 – 3 working days for HC hearing; surrender within granted period',
          office: 'High Court Division → Concerned Dhaka Trial Court',
          note: 'Accused must physically appear in the High Court and later furnish the bail bond in the lower court before expiry.'
        },
        {
          label: 'Section 138 NI Act (Cheque Case) Bail',
          fee: 'Standard bail bond (pre-conviction); 50% cheque deposit only for appeal after conviction',
          timeline: 'Same-day bail on surrender in bailable / trial stage',
          office: 'CMM / Sessions / Joint Sessions Court, Dhaka',
          note: 'Post-conviction appeal requires depositing at least 50% of the cheque amount under Section 138(2) NI Act.'
        },
        {
          label: 'Surety Discharge / Bond Forfeiture (Sec. 514)',
          fee: 'Petition stamp + notice fee (or penalty reduction plea)',
          timeline: '2 – 6 weeks depending on court date',
          office: 'Concerned Trial / Magistrate Court, Dhaka',
          note: 'Under Section 502 CrPC a surety can apply to withdraw liability; under Section 514 courts can remit part of a forfeited bond.'
        }
      ],
      checklist: [
        'Certified copy of the Bail Order (CMM, Sessions, or High Court Division)',
        'Original & photocopy of National ID (NID) of each surety',
        'Two passport-size photographs of each surety (and accused if surrendering)',
        'Proof of local Dhaka residence or solvency (utility bill / trade license / employer ID)',
        'FIR / GR / CR Case number, police station name, and exact custody/jail ward details',
        'Enrolled Dhaka Bar Association Advocate’s signature (when court requires advocate surety)'
      ]
    },
    sections: [
      {
        heading: 'How Bail Bonds Work Under Sections 499–500 of the Code of Criminal Procedure 1898',
        html: '<p>Under <strong>Section 499 CrPC</strong>, before any person is released on bail or on their own bond, a bond for such sum of money as the police officer or court thinks sufficient must be executed by the accused—and, when released on bail, by one or more sufficient sureties—conditioned that the accused will attend at the time and place mentioned in the bond and continue to attend until otherwise directed. Unlike television depictions of cash bail, Bangladesh courts almost never require handing over cash to the judge. The bond figure (typically BDT 2,000, BDT 5,000, BDT 10,000, or BDT 20,000) is a <strong>contingent financial promise</strong> that becomes payable only if the accused absconds and the bond is forfeited under Section 514 CrPC.</p><p>Once the duly filled Bail Bond (Jamin Nama) and surety NIDs are verified and accepted by the Magistrate or Judge under <strong>Section 500 CrPC</strong>, the court immediately issues a written Release Order (<em>Hukum Nama</em>) addressed to the Superintendent of Dhaka Central Jail (Keraniganj) or Kashimpur Central Jail. Our court clerks track the official dispatch register so the release order reaches the jail gate without administrative delay.</p>'
      },
      {
        heading: 'Who Can Act as a Surety & What Risks Does a Guarantor Carry?',
        html: '<p>Under Bangladesh court practice, a bail order usually specifies one of three surety conditions: (1) local surety (a Dhaka resident with verifiable NID and address); (2) relative/family surety (parent, spouse, sibling, or adult child); or (3) a combination of one local/family guarantor plus one enrolled Advocate of the Dhaka Bar Association. In high-value financial, narcotics, or cyber cases, the court may additionally direct the accused to deposit their passport with the court or report periodically to the Investigating Officer.</p><p>A surety’s legal liability is strictly <strong>financial up to the bond amount</strong>—a surety cannot be imprisoned for the accused’s underlying criminal offence. However, if the accused skips court dates without lawful excuse and a Warrant of Arrest is issued, the court initiates proceedings under <strong>Section 514 CrPC</strong> to forfeit the bond and recover the stated sum from the surety’s movable property. Importantly, under <strong>Section 502 CrPC</strong>, a surety who fears the accused may abscond has the statutory right to apply to the Magistrate at any time to be discharged from the bond.</p>'
      },
      {
        heading: 'Converting High Court Anticipatory Bail Into a Lower Court Bail Bond',
        html: '<p>One of the most frequent procedural pitfalls occurs after the High Court Division grants 4-to-8 weeks of <strong>Anticipatory Bail under Section 498 CrPC</strong>. Many accused persons mistakenly believe the High Court order ends their responsibility. In reality, you must collect the certified copy of the High Court bail order, appear physically before the designated Chief Metropolitan Magistrate, Chief Judicial Magistrate, or Sessions Judge before the anticipatory period expires, and furnish a fresh Bail Bond along with a regular bail extension petition.</p><p>Missing the surrender window allows the trial court to issue an arrest warrant immediately. Our <a href="/services/criminal-lawyer" style="color:var(--accent);text-decoration:underline;font-weight:600">Dhaka Criminal Defense Chamber</a> manages the entire High Court-to-Lower Court handover seamlessly so your bail never lapses.</p>'
      },
      {
        heading: 'Handling Bail Bond Forfeiture, Arrest Warrants & Surety Rejection',
        html: '<p>If you missed a hearing date due to illness, travel, or communication failure and the court cancelled your bail and issued a Warrant of Arrest (W/A), you should not evade court. Our chamber prepares a voluntary surrender and bail-recall petition supported by medical records or cause-shown affidavits, applies to recall the warrant and restore bail, and—where a Section 514 forfeiture notice has been served on a surety—petitions the court under Section 514(5) CrPC to remit a substantial portion of the penalty.</p>'
      }
    ],
    feeTable: {
      heading: 'Bail Bond Amounts & Court Release Benchmarks in Dhaka (2026)',
      note: 'Bond amounts are set solely at judicial discretion under Section 498 CrPC (never excessive). No cash is paid to the court unless Section 513 cash deposit is specifically ordered.',
      columns: ['Bail Category', 'Typical Bond Sum (Not Cash)', 'Surety Requirement', 'Release / Processing Time'],
      rows: [
        ['Bailable Offence (Sec. 496 CrPC)', 'BDT 1,000 – 5,000', '1 local / relative or personal PR bond', 'Same day (police station or CMM)'],
        ['Regular Bail — CMM / CJM Dhaka', 'BDT 2,000 – 10,000', '1–2 sureties (often 1 advocate + 1 family)', 'Same day – 24 hrs to Keraniganj Jail'],
        ['Sessions / Special Tribunal Bail', 'BDT 5,000 – 20,000', '2 solvent sureties + NID verification', '24 – 48 hrs after order dispatch'],
        ['High Court Anticipatory Bail', 'Set by lower court on surrender', 'As directed by HC & lower court', '1 – 3 working days (HC hearing)'],
        ['Surety Discharge / Sec. 514 Plea', 'Nominal court stamp only', 'Original surety appearance', '2 – 6 weeks']
      ]
    },
    procedure: {
      heading: '5-Step Urgent Bail Bond & Jail Release Workflow',
      steps: [
        'Share the FIR/GR/CR case number, police station, and bail order copy via WhatsApp or phone for immediate verification.',
        'Arrange eligible sureties (family member / local Dhaka resident with original NID and passport photos).',
        'Our chamber drafts and files the Bail Bond (Jamin Nama) before the CMM, CJM, or Sessions Bench Clerk.',
        'Upon Magistrate acceptance, we obtain the official Release Order (Hukum Nama) and verify its dispatch to Dhaka Central Jail.',
        'Receive written reminders for every subsequent court date (Hazira) so your bail bond is never forfeited.'
      ]
    },
    documentsChecklist: {
      heading: 'Mandatory Documents for Furnishing a Bail Bond in Dhaka',
      items: [
        'Certified copy of the Bail Order passed by the Magistrate, Sessions Judge, or High Court Division.',
        'Original and clear photocopy of each surety’s National ID (NID) card.',
        'Two recent passport-size photographs of each surety.',
        'Local address proof (electricity/gas bill, trade license, or office ID) if requested by the bench.',
        'Exact accused name, father’s name, case number (GR/CR/Sessions), and jail custody date.'
      ]
    },
    coverage: [
      'Same-Day Bail Bond Drafting, Filing & Verification in Dhaka CMM, CJM & Sessions Courts',
      'High Court Division Anticipatory Bail (Section 498 CrPC) & Lower Court Surrender',
      'Section 138 NI Act (Cheque Bounce), Cyber, Narcotics & Family Criminal Bail Bonds',
      'Dhaka Central Jail (Keraniganj) & Kashimpur Release Order Tracking',
      'Surety Discharge Petitions (Section 502 CrPC) & Bond Forfeiture Mitigation (Section 514)',
      'Warrant Recall (W/A) & Bail Restoration After Missed Hearing Dates'
    ],
    faqItems: [
      {
        q: 'Do you have to pay cash to the court for a bail bond in Bangladesh?',
        a: 'No. In routine bail cases under Sections 496–499 CrPC, you do not deposit cash with the court. The bail bond is a written financial undertaking (typically BDT 2,000 to BDT 20,000) signed by the accused and sureties, payable only if the accused absconds.'
      },
      {
        q: 'Who can legally become a bail surety in Dhaka courts?',
        a: 'Any adult Bangladeshi citizen of sound mind with a valid NID and verifiable local address—such as a parent, spouse, sibling, employer, or enrolled advocate—can act as a surety, subject to the specific conditions written in the Magistrate’s bail order.'
      },
      {
        q: 'How long does jail release take after submitting a bail bond in Dhaka?',
        a: 'Once the Magistrate accepts the bail bond and signs the Release Order (Hukum Nama), it is dispatched to Dhaka Central Jail (Keraniganj) in the afternoon court pouch, typically resulting in release the same evening or the following morning.'
      },
      {
        q: 'Can a surety be arrested if the accused fails to appear in court?',
        a: 'No, a surety is not criminally liable for the accused’s offence. However, under Section 514 CrPC, the court can forfeit the bond and recover the stated financial bond amount from the surety—unless the surety applied for discharge under Section 502 CrPC beforehand.'
      },
      {
        q: 'What happens if I miss the surrender deadline on my High Court anticipatory bail?',
        a: 'Once the High Court anticipatory bail period expires without furnishing a bail bond in the designated lower court, the protection lapses and the trial court may issue an arrest warrant. You must apply immediately for extension or regular bail upon surrender.'
      }
    ],
    ctaText: 'Need Urgent Bail Bond Filing or High Court Bail in Dhaka?',
    relatedBlogLinks: [
      { to: '/blog/bail-bond-meaning-rules-bangladesh', title: 'Bail Bond Meaning & Surety Rules in Bangladesh (2026 Guide)' },
      { to: '/blog/anticipatory-bail-bangladesh', title: 'Anticipatory Bail in High Court Bangladesh: Process & Cost' },
      { to: '/blog/cheque-dishonour-penalty-bangladesh-138-ni-act', title: 'Section 138 NI Act Cheque Dishonour Bail & Settlement Guide' }
    ],
    relatedServices: [
      { to: '/services/bail-lawyer', label: 'Urgent Bail Lawyer Dhaka & Supreme Court' },
      { to: '/services/criminal-lawyer', label: 'Criminal Defense Lawyer Dhaka' },
      { to: '/services/police-verification', label: 'General Diary & Police Verification Legal Help' }
    ]
  },

  'succession-certificate': {
    slug: 'succession-certificate',
    lang: 'en',
    lastUpdatedEn: 'December 9, 2026',
    metaTitle: 'Succession Certificate Bangladesh | Bank & Probate (2026)',
    metaDesc: 'Get a Succession Certificate in Bangladesh under the Succession Act 1925 to withdraw deceased bank accounts, FDRs, Sanchaypatra & shares from Dhaka courts.',
    h1: 'Succession Certificate in Bangladesh — Deceased Bank Account, FDR, Sanchaypatra & Share Claims',
    badge: 'Succession & Probate Desk · Bar Council Enrolled (2015)',
    directAnswer: 'A Succession Certificate in Bangladesh is a judicial decree issued by the District Judge or Joint District Judge Court under Section 372 of the Succession Act 1925 authorizing legal heirs to withdraw a deceased person’s bank balances, FDRs, Sanchaypatra, BO account shares, insurance proceeds, and pension arrears. Unlike a Union/Ward Warish Certificate—which banks reject for significant sums—a Succession Certificate carries binding court authority and takes 3 to 6 months in Dhaka.',
    atAGlance: [
      { label: 'Governing Statute', value: 'Succession Act 1925 (Part X, Sections 370–390) & Court Fees Act 1870 (Schedule I)' },
      { label: 'Competent Court', value: 'District Judge / 3rd Joint District Judge Court, Dhaka (Kotwali)' },
      { label: 'Assets Covered', value: 'Bank savings/FDRs, Sanchaypatra, DSE/CDBL shares, provident fund, gratuity & movable debts' },
      { label: 'NRB Heirs', value: 'Heirs living in UK, USA, Canada, Europe & UAE can apply remotely via Embassy + MOFA POA' },
    ],
    intro: 'When a family member passes away without naming a valid nominee—or when disputes arise between a nominee and the legal Faraiz heirs—commercial banks, Bangladesh Bank Sanchaypatra offices, and CDBL brokerage houses freeze the deceased’s accounts until the heirs present a court-issued <strong>Succession Certificate</strong>. Advocate Md. Shah Alam’s <a href="/services/lawyer-dhaka" style="color:var(--accent);text-decoration:underline;font-weight:600">Dhaka Judge Court & Supreme Court Chamber</a> handles uncontested and contested Succession Certificate petitions, Letters of Administration, and Probate proceedings for both local and NRB families.',
    interactiveTool: {
      title: 'Bangladesh Succession Certificate Court Fee & Timeline Estimator',
      subtitle: 'Select the approximate value of the deceased’s bank accounts, FDRs, or Sanchaypatra to estimate statutory court fees under the Court Fees Act 1870.',
      portalUrl: 'https://www.bb.org.bd/',
      portalLabel: 'Bangladesh Bank: bb.org.bd',
      estimatorLabel: 'Select Total Movable Asset Value',
      checklistLabel: 'Succession Certificate Filing Checklist',
      options: [
        {
          label: 'Up to BDT 20,000',
          fee: 'BDT 0 (Exempt from ad-valorem succession court fee)',
          timeline: '2 – 4 months',
          office: 'Joint District Judge Court, Dhaka',
          note: 'Only nominal petition filing, vakalatnama, and newspaper publication costs apply.'
        },
        {
          label: 'BDT 20,001 – BDT 1,00,000',
          fee: '1% of the asset value (BDT 200 – BDT 1,000) + 15% VAT',
          timeline: '3 – 5 months',
          office: '3rd Joint District Judge Court, Dhaka',
          note: 'Requires official bank balance confirmation letter showing exact principal + accrued interest as of filing.'
        },
        {
          label: 'BDT 1,00,001 – BDT 5,00,000',
          fee: '1% on first 1L + 2% on excess (up to BDT 9,000) + 15% VAT',
          timeline: '3 – 6 months',
          office: '3rd Joint District Judge Court, Dhaka',
          note: 'Includes mandatory public notice in a widely circulated national daily newspaper (30-day objection window).'
        },
        {
          label: 'Above BDT 5,00,000 (FDR / Shares / Multiple Banks)',
          fee: 'Progressive slab: 1% (up to 1L), 2% (1L–5L), 3% (above 5L) + VAT',
          timeline: '4 – 6 months (uncontested)',
          office: '3rd Joint District Judge Court, Dhaka',
          note: 'Multiple bank accounts, FDRs, and CDBL BO accounts of the same deceased can be consolidated into one single petition.'
        }
      ],
      checklist: [
        'Official Death Certificate of the deceased (City Corporation / Hospital / Foreign Embassy)',
        'Ward Councillor / Union Parishad Warish (Heirship) Certificate listing all legal heirs',
        'Updated Bank Balance / FDR / Sanchaypatra / CDBL Shareholding Statement from each institution',
        'NID or Passport copies of all legal heirs (petitioner and co-heirs)',
        'No-Objection Affidavit (Solenama/NOC) if co-heirs authorize one heir to collect funds',
        'Embassy- and MOFA-attested Special POA (if the applicant heir resides abroad)'
      ]
    },
    sections: [
      {
        heading: 'Succession Certificate vs. Warish Certificate vs. Probate — Which Do You Need?',
        html: '<p>Families in Dhaka often lose months requesting the wrong document. A <strong>Warish (Heirship) Certificate</strong> issued by a City Corporation Ward Councillor or Union Parishad Chairman is an administrative identity record used for land mutation (Warish Namjari) and small utility transfers—commercial banks and Sanchaypatra offices do not release substantial funds on a Warish Certificate alone.</p><p>A <strong>Succession Certificate</strong> under Part X of the <strong>Succession Act 1925</strong> applies exclusively to <em>movable debts and securities</em>: bank savings and current accounts, Fixed Deposit Receipts (FDR/DPS), National Savings Certificates (Sanchaypatra), stock market shares (BO accounts), unpaid salary, gratuity, and provident fund balances. It does <strong>not</strong> cover immovable land or apartments (which transfer by Faraiz/Hindu inheritance, Warish Namjari, or registered Partition Deed). Where the deceased left a valid Will (Wasiyat) covering property or where a formal estate administrator is required for complex assets, a <strong>Probate</strong> or <strong>Letters of Administration</strong> petition is filed instead.</p>'
      },
      {
        heading: 'Step-by-Step Dhaka Court Procedure Under Section 372 of the Succession Act 1925',
        html: '<p>In Dhaka District, Succession Certificate petitions are adjudicated primarily by the designated <strong>Joint District Judge Court (3rd Court, Kotwali)</strong>. The statutory process follows five mandatory stages: first, obtaining official balance and accrued-profit certificates from every bank, post office, or brokerage holding the deceased’s funds; second, filing a verified petition under Section 372 listing every legal heir under Islamic Faraiz or Hindu/Christian succession law alongside exact fractional shares; third, publishing a mandatory public notice in a national daily newspaper inviting objections within 30 days; fourth, recording brief oral evidence (ex-parte or with co-heir No-Objection affidavits); and fifth, depositing the statutory ad-valorem court fee under the Court Fees Act 1870 to receive the sealed judicial Succession Certificate.</p><p>Once granted, the bank or Sanchaypatra office is legally bound to disburse the funds strictly in accordance with the shares stated in the certificate (or to the authorized lead heir on behalf of all heirs).</p>'
      },
      {
        heading: 'Nominee vs. Legal Heirs Under Bangladesh Supreme Court Precedent',
        html: '<p>A recurring source of family litigation in Dhaka arises when a deceased parent named only one son or a second spouse as bank nominee. Following the landmark High Court Division rulings on Section 103 of the Bank Companies Act 1991, a <strong>nominee is merely a trustee or custodian</strong> authorized to receive the money from the bank—not the absolute owner. The underlying beneficial ownership belongs to all legal heirs according to Islamic Faraiz or personal succession law. If a nominee refuses to distribute funds or attempts to withdraw frozen deposits unfairly, our chamber secures urgent civil injunctions and a binding Succession Certificate enforcing every heir’s lawful share.</p>'
      },
      {
        heading: 'Obtaining a Bangladesh Succession Certificate From Abroad (UK, USA, Canada & UAE)',
        html: '<p>When a Bangladeshi parent passes away leaving bank deposits or Sanchaypatra in Dhaka while their children live overseas, heirs do not need to relocate to Dhaka for six months. Overseas heirs can execute an Embassy- and MOFA-attested Special Power of Attorney authorizing a relative or trusted representative in Dhaka to verify the petition and depose before the court. Where the deceased passed away abroad, the foreign Death Certificate must be attested by the Bangladesh Embassy/High Commission and counter-attested by MOFA in Dhaka before filing.</p>'
      }
    ],
    feeTable: {
      heading: 'Statutory Succession Certificate Court Fee Schedule (Court Fees Act 1870)',
      note: 'Court fees are deposited via official Treasury Challan / judicial stamps only after the court approves the petition. 15% VAT applies to statutory court fee.',
      columns: ['Total Movable Asset Slab', 'Statutory Court Fee Rate', 'Typical Timeline', 'Competent Court'],
      rows: [
        ['Up to BDT 20,000', 'Exempt (0%)', '2 – 4 months', 'Joint District Judge Court, Dhaka'],
        ['BDT 20,001 – BDT 1,00,000', '1% of declared value', '3 – 5 months', 'Joint District Judge Court, Dhaka'],
        ['BDT 1,00,001 – BDT 5,00,000', '2% on amount above BDT 1,00,000', '3 – 6 months', 'Joint District Judge Court, Dhaka'],
        ['Above BDT 5,00,000', '3% on amount above BDT 5,00,000', '4 – 6 months', 'Joint District Judge Court, Dhaka'],
        ['Newspaper Public Notice', 'Actual daily newspaper tariff', '30-day statutory wait', 'National Daily (Court-approved)']
      ]
    },
    procedure: {
      heading: '5-Stage Succession Certificate Process in Dhaka',
      steps: [
        'Collect the Death Certificate, Ward/Union Warish Certificate, and official bank/Sanchaypatra balance statements.',
        'Verify exact Faraiz or personal-law fractional shares of every living spouse, child, and parent.',
        'Draft and file the Section 372 Succession Case in Dhaka Joint District Judge Court with co-heir NOCs (if applicable).',
        'Complete mandatory national newspaper publication, 30-day objection period, and brief court testimony.',
        'Deposit the statutory court fee challan, collect the sealed Succession Certificate, and present it to the bank for payout.'
      ]
    },
    documentsChecklist: {
      heading: 'Documents Required for a Succession Certificate in Bangladesh',
      items: [
        'Certified Death Certificate of the deceased (attested by Bangladesh Embassy + MOFA if death occurred abroad).',
        'Warish (Heirship) Certificate from the local City Corporation Ward Councillor or Union Parishad Chairman.',
        'Official Balance Confirmation / FDR / Sanchaypatra / CDBL BO Statement from every bank or financial institution.',
        'NID or valid Passport copies and photographs of the petitioner and all co-heirs.',
        'Co-heir No-Objection Affidavit (if one heir is collecting on behalf of all) or Special POA for NRB heirs.'
      ]
    },
    coverage: [
      'Succession Certificate Petitions (Section 372 Succession Act 1925) in Dhaka Judge Court',
      'Deceased Bank Account, FDR, DPS & Sanchaypatra Release Across All Bangladeshi Banks',
      'DSE / CDBL Shareholding, Gratuity, Provident Fund & Insurance Claim Decrees',
      'Nominee vs. Legal Heir Disputes & Urgent Bank-Freeze Injunctions',
      'Probate of Wills (Wasiyat) & Letters of Administration Petitions',
      'Remote NRB Succession Certificate Coordination via Embassy & MOFA POA'
    ],
    faqItems: [
      {
        q: 'How long does it take to get a Succession Certificate in Dhaka?',
        a: 'An uncontested Succession Certificate case in Dhaka Joint District Judge Court typically takes 3 to 6 months, including the mandatory 30-day national newspaper notice period, brief evidence recording, and final court fee challan deposit.'
      },
      {
        q: 'Can one Succession Certificate cover multiple bank accounts and Sanchaypatra?',
        a: 'Yes. You can consolidate all of the deceased person’s bank accounts, FDRs, Sanchaypatra, and BO account shares across different banks in Bangladesh into a single Succession Certificate petition by attaching each institution’s balance confirmation letter.'
      },
      {
        q: 'Does a Succession Certificate transfer ownership of land or flats in Bangladesh?',
        a: 'No. A Succession Certificate covers only movable debts and securities (bank balances, FDRs, shares, Sanchaypatra). Immovable land and apartments transfer through Islamic Faraiz or personal succession law via Warish Mutation (Namjari) and a registered Partition Deed.'
      },
      {
        q: 'What if a bank nominee refuses to share the deceased’s money with other legal heirs?',
        a: 'Under Bangladesh Supreme Court precedent, a bank nominee is only a custodian and does not become the sole owner. Disinherited heirs can file a civil suit and Succession Certificate proceeding to freeze disbursement and recover their exact Faraiz shares.'
      },
      {
        q: 'Can NRB heirs living in the UK, USA, or Canada obtain a Bangladesh Succession Certificate?',
        a: 'Yes. Overseas heirs can authorize a representative in Dhaka via an Embassy- and MOFA-attested Special Power of Attorney so the petition, newspaper publication, and court testimony proceed without requiring all heirs to travel to Bangladesh.'
      }
    ],
    ctaText: 'Need a Succession Certificate for Frozen Bank Accounts or FDRs?',
    relatedBlogLinks: [
      { to: '/blog/probate-will-wasiyat-inheritance-bangladesh-succession-act-guide', title: 'Probate, Will (Wasiyat) & Succession Act Guide Bangladesh' },
      { to: '/blog/property-inheritance-distribution-bangladesh-2026', title: 'Property Inheritance Distribution Law (Faraiz) Bangladesh 2026' },
      { to: '/blog/land-dispute-case-bangladesh', title: 'Inherited Land Dispute & Co-Sharer Remedies in Bangladesh' }
    ],
    relatedServices: [
      { to: '/services/property-lawyer-dhaka', label: 'Property & Inheritance Partition Lawyer Dhaka' },
      { to: '/services/power-of-attorney-nrb', label: 'NRB Power of Attorney Bangladesh' },
      { to: '/services/settlement-certificate', label: 'Family Settlement Deed & Solenama Lawyer BD' }
    ]
  },

  'settlement-certificate': {
    slug: 'settlement-certificate',
    lang: 'en',
    lastUpdatedEn: 'December 9, 2026',
    metaTitle: 'Settlement Deed & Certificate Lawyer BD | Solenama (2026)',
    metaDesc: 'Draft legally binding Settlement Deeds (Solenama), Compromise Decrees (Order 23 Rule 3 CPC), Section 138 cheque settlements & family partition deeds in Dhaka.',
    h1: 'Settlement Deed & Compromise Decree Lawyer in Bangladesh — Solenama, Family & Commercial Settlements',
    badge: 'Settlement & ADR Desk · Bar Council Enrolled (2015)',
    directAnswer: 'A settlement deed lawyer in Bangladesh drafts and enforces legally binding Deeds of Compromise (Solenama), Order 23 Rule 3 CPC Compromise Decrees in civil/property disputes, compoundable Section 138 NI Act cheque-case acquittals, Family Court mahr and custody settlements, and registered Family Partition/Settlement Deeds under the Registration Act 1908 so resolved disputes can never be reopened in court.',
    atAGlance: [
      { label: 'Governing Laws', value: 'Code of Civil Procedure 1908 (Order 23 Rule 3 & Sec. 89A ADR), NI Act 1881 (Sec. 138), Registration Act 1908' },
      { label: 'Courts & Registry', value: 'Dhaka Civil & Family Courts, CMM/Sessions Courts, High Court Division & Sub-Registry Offices' },
      { label: 'Key Protection', value: 'Court-recorded Solenama Decree bars future re-litigation & enables full criminal acquittal / cheque return' },
      { label: 'Remote NRB Signing', value: 'Available via Embassy + MOFA attested Special Power of Attorney' },
    ],
    intro: 'Informal handwritten compromises signed on BDT 300 non-judicial stamp paper without court recording or statutory registration routinely collapse months later—leaving parties back in litigation after paying substantial settlement money. Whether you are settling a commercial Section 138 cheque case, dividing ancestral property through a registered Family Settlement Deed, or resolving a Dhaka Family Court mahr and divorce dispute, Advocate Md. Shah Alam’s <a href="/services/lawyer-dhaka" style="color:var(--accent);text-decoration:underline;font-weight:600">Dhaka Settlement & Litigation Chamber</a> drafts airtight Solenamas and secures binding court compromise decrees.',
    interactiveTool: {
      title: 'Bangladesh Settlement Deed (Solenama) & Decree Selector',
      subtitle: 'Choose your dispute type to see the exact legal instrument, court/registry requirement, and turnaround time.',
      portalUrl: 'https://www.supremecourt.gov.bd/',
      portalLabel: 'Supreme Court ADR & Case Info',
      estimatorLabel: 'Select Settlement Type',
      checklistLabel: 'Binding Settlement (Solenama) Readiness Checklist',
      options: [
        {
          label: 'Civil / Property Compromise Decree (Order 23 Rule 3)',
          fee: 'Stamp paper + joint compromise petition + decree copy fees',
          timeline: '2 – 6 weeks for binding Compromise Decree',
          office: 'Dhaka Civil Court / High Court Division',
          note: 'A court-recorded Compromise Decree under Order 23 Rule 3 CPC is non-appealable and directly executable.'
        },
        {
          label: 'Section 138 Cheque Case Solenama & Acquittal',
          fee: 'Joint compromise petition + pay order / bank receipt proof',
          timeline: '1 – 3 weeks (immediate acquittal & cheque return)',
          office: 'CMM / Metropolitan Sessions Judge Court, Dhaka',
          note: 'Recovers the original physical cheque and bank dishonour memo from court custody so it can never be misused again.'
        },
        {
          label: 'Registered Family Settlement / Partition Deed',
          fee: 'Statutory registration & stamp duty (lower slab for family partition)',
          timeline: '5 – 10 working days (drafting + Sub-Registry execution)',
          office: 'Dhaka Sub-Registry Office & AC Land',
          note: 'Immovable property division requires Sub-Registry registration under Section 17 of the Registration Act 1908.'
        },
        {
          label: 'Divorce, Mahr & Custody Settlement Deed',
          fee: 'Stamp paper + Family Court joint solenama / Kazi entry',
          timeline: '2 – 4 weeks (court recording) + 90-day talaq notice if applicable',
          office: 'Dhaka Family Court & DNCC/DSCC Council',
          note: 'Permanently settles unpaid mahr, maintenance, return of jewelry, and structured child visitation rights.'
        }
      ],
      checklist: [
        'Copy of pending Case Plaint / FIR / Complaint Petition (with exact case number & court)',
        'NID or valid Passport copies of all settling parties and witnesses',
        'Complete payment schedule, bank pay order / RTGS details, or property schedule (Dag/Khatian)',
        'Original cheques, dishonour memos, or disputed deeds to be surrendered upon settlement',
        'Exact release & withdrawal clauses covering any parallel criminal or civil proceedings',
        'Embassy- and MOFA-attested POA (if any settling party is an NRB living abroad)'
      ]
    },
    sections: [
      {
        heading: 'Why Informal Stamp-Paper Compromises Fail — And How a Court Solenama Protects You',
        html: '<p>Every week, clients visit our Uttara and Judge Court chambers holding a private settlement agreement signed on BDT 300 stamp paper after they already handed over cash—only to discover the opposite party refused to withdraw the criminal case or filed a fresh civil suit. Under Bangladeshi law, a private agreement cannot automatically dismiss a pending court case, cancel a registered deed, or transfer title to immovable land.</p><p>To make a settlement legally irreversible, it must be executed in the exact statutory form required for that dispute: a <strong>Joint Compromise Petition (Solenama)</strong> recorded by the trial court under <strong>Order 23 Rule 3 of the Code of Civil Procedure 1908</strong> (which carries the full force of a binding, non-appealable decree); a formal compounding and withdrawal order in a criminal or Section 138 NI Act case; or a <strong>Registered Partition / Family Settlement Deed</strong> executed at the Sub-Registry office under Section 17 of the Registration Act 1908.</p>'
      },
      {
        heading: 'Commercial & Section 138 NI Act Cheque Case Settlements (Pre-Trial & Post-Conviction)',
        html: '<p>Under Bangladesh jurisprudence, cheque dishonour cases under Section 138 of the Negotiable Instruments Act 1881 are fully compoundable at every stage—from the 30-day legal notice stage through trial, and even after conviction during appeal. A properly drafted commercial Solenama specifies the exact settlement amount, installment dates (paid exclusively via bank pay order or RTGS), immediate withdrawal of any parallel arrest warrants, and—most critically—an express court order returning the <strong>original dishonoured cheque and bank memo</strong> from the court file so the instrument can never be re-presented.</p><p>Even after a trial court conviction, settling via a joint Solenama before the Appellate Court or High Court Division allows parties to resolve the dispute cleanly without protracted jail exposure. See our complete <a href="/blog/cheque-dishonour-penalty-bangladesh-138-ni-act" style="color:var(--accent);text-decoration:underline;font-weight:600">Section 138 NI Act Settlement & Defence Guide</a>.</p>'
      },
      {
        heading: 'Family Property Settlement Deeds (Bontonnama) & Matrimonial Solenamas',
        html: '<p>Among siblings and co-sharers, a <strong>Registered Family Partition / Settlement Deed (Bontonnama)</strong> avoids 3-to-5 years of bitter Batwara litigation in Dhaka Judge Court while preserving lower statutory stamp and registration rates compared to a commercial sale deed. Our chamber verifies the CS/SA/RS/BS khatian shares, coordinates a licensed Amin measurement map so each heir’s boundary is mathematically unambiguous, registers the deed at the Dhaka Sub-Registry office, and immediately files separate e-Namjari applications for every heir.</p><p>In matrimonial disputes, our Family Court Solenamas bundle mutual divorce (Khula/Mubaraat), full and final dower (mahr) settlement, return of personal belongings, child visitation calendars, and withdrawal of parallel dowry complaints into a single synchronized courtroom package.</p>'
      },
      {
        heading: 'Mediation Under Section 89A CPC & Remote NRB Settlement Execution',
        html: '<p>Under <strong>Section 89A of the Code of Civil Procedure 1908</strong>, Bangladesh civil courts actively encourage formal mediation, and settlements achieved through Section 89A mediation qualify for a <strong>court-fee refund certificate</strong>. For Non-Resident Bangladeshis living in the UK, USA, Canada, Europe, or the Middle East, we coordinate structured settlement negotiations, escrow-style pay-order exchanges, and Embassy/MOFA-attested Power of Attorney execution so you can close old Dhaka lawsuits safely from abroad.</p>'
      }
    ],
    feeTable: {
      heading: 'Settlement Instruments, Statutory Fees & Turnaround Benchmarks (2026)',
      note: 'Statutory fees depend on whether the settlement is recorded in court (Order 23 Rule 3 / Sec. 89A) or registered at a Sub-Registry office.',
      columns: ['Settlement Type', 'Statutory Govt / Stamp Cost', 'Typical Timeline', 'Legal Effect'],
      rows: [
        ['Civil Compromise Decree (Order 23 R3)', 'BDT 300 stamp + petition & copy fees', '2 – 6 weeks', 'Binding, executable, non-appealable decree'],
        ['Sec. 89A CPC Mediation Settlement', 'Eligible for court fee refund certificate', '3 – 8 weeks', 'Full final decree + fee refund'],
        ['Section 138 Cheque Case Solenama', 'Joint petition + pay order / RTGS', '1 – 3 weeks', 'Full acquittal + original cheque returned'],
        ['Registered Family Partition Deed', 'Reduced family partition stamp/reg fee', '5 – 10 working days', 'Permanent separate title + e-Namjari'],
        ['Family Court Mahr / Custody Solenama', 'BDT 300 stamp + joint court filing', '2 – 4 weeks', 'Binding Family Court compromise decree']
      ]
    },
    procedure: {
      heading: '5-Step Airtight Settlement & Compromise Process',
      steps: [
        'Audit all pending civil, criminal, family, or land proceedings so no parallel case is left open after settlement.',
        'Draft a comprehensive Solenama / Settlement Deed with clear payment milestones, property schedules, and release clauses.',
        'Verify identities (NID/Passport) and ensure funds move strictly through traceable bank pay orders or RTGS.',
        'File the Joint Compromise Petition before the trial/appellate court or execute the deed at the Dhaka Sub-Registry office.',
        'Collect the certified Compromise Decree, Acquittal Order, or Registered Deed—and reclaim original cheques or update e-Namjari.'
      ]
    },
    documentsChecklist: {
      heading: 'Documents Needed to Draft a Binding Settlement Deed',
      items: [
        'Certified copies of pending Plaint, Written Statement, FIR, or Section 138 Complaint Petition.',
        'Valid NID or Passport copies of all parties and at least two adult witnesses.',
        'Exact settlement terms, bank pay order copies, or Amin-verified land boundary schedule.',
        'Original cheques, agreements, or deeds to be cancelled or exchanged at signing.',
        'Embassy- and MOFA-attested Special POA (where any party executes remotely from abroad).'
      ]
    },
    coverage: [
      'Order 23 Rule 3 CPC Civil & Property Compromise Decrees (Solenama)',
      'Section 89A CPC Court-Annexed Mediation & Court Fee Refund Certificates',
      'Section 138 NI Act Commercial Cheque Case Settlements & Full Acquittal Orders',
      'Registered Family Property Settlement & Partition Deeds (Bontonnama)',
      'Matrimonial, Mahr, Custody & Mutual Divorce Settlement Packages',
      'Remote NRB Out-of-Court Settlement Execution via Embassy & MOFA POA'
    ],
    faqItems: [
      {
        q: 'Is a settlement agreement written on BDT 300 stamp paper legally enforceable in Bangladesh?',
        a: 'A private stamp-paper agreement is evidence of a contract, but it does not automatically close a pending court case or transfer land ownership. To make it binding and irreversible, it must be recorded as a Compromise Decree in court (Order 23 Rule 3 CPC) or registered at the Sub-Registry office if it divides immovable property.'
      },
      {
        q: 'Can a Section 138 cheque bounce case be settled after the trial court passes a conviction?',
        a: 'Yes. Under settled Bangladesh Supreme Court practice, Section 138 NI Act offences can be compromised even at the appellate or High Court revision stage through a joint Solenama confirming full payment to the complainant, resulting in acquittal.'
      },
      {
        q: 'Can an Order 23 Rule 3 CPC Compromise Decree be appealed later?',
        a: 'No. Under Section 96(3) of the Code of Civil Procedure 1908, no appeal lies from a decree passed by the court with the lawful consent of the parties, making a court-recorded Solenama one of the strongest forms of legal finality.'
      },
      {
        q: 'Do we get our court fee refunded if we settle a civil suit through Section 89A mediation?',
        a: 'Yes. When parties resolve a pending civil suit through formal mediation under Section 89A CPC, the court issues a certificate entitling the plaintiff to a refund of the court fee paid on the plaint.'
      },
      {
        q: 'Can an NRB sign a settlement deed in Bangladesh without travelling to Dhaka?',
        a: 'Yes. An NRB can execute a Special Power of Attorney attested by the Bangladesh Embassy and MOFA authorizing a representative in Dhaka to sign the Solenama, tender or receive bank pay orders, and record the Compromise Decree in court.'
      }
    ],
    ctaText: 'Need a Binding Solenama or Settlement Deed Drafted in Dhaka?',
    relatedBlogLinks: [
      { to: '/blog/cheque-dishonour-penalty-bangladesh-138-ni-act', title: 'Section 138 NI Act Cheque Case Settlement & Solenama Guide' },
      { to: '/blog/property-partition-suit-lawsuit-procedure-bangladesh-2026', title: 'Property Partition & Family Settlement Guide Bangladesh 2026' },
      { to: '/blog/divorce-process-bangladesh-complete-guide', title: 'Mutual Divorce & Settlement Process in Bangladesh 2026' }
    ],
    relatedServices: [
      { to: '/services/property-lawyer-dhaka', label: 'Property & Partition Lawyer Dhaka' },
      { to: '/services/divorce-lawyer-dhaka', label: 'Divorce & Family Settlement Lawyer Dhaka' },
      { to: '/services/bail-bond-surety', label: 'Bail Bond & Criminal Case Compromise Desk' }
    ]
  },

  'police-verification': {
    slug: 'police-verification',
    lang: 'en',
    lastUpdatedEn: 'December 9, 2026',
    metaTitle: 'Police Verification & General Diary Bangladesh Expat 2026',
    metaDesc: 'Guide & legal help for online General Diary (gd.police.gov.bd) & police verification in Bangladesh for expats: lost passport GD, adverse report & SB clearance.',
    h1: 'General Diary (GD) & Police Verification in Bangladesh for Expats — Online GD, SB & Adverse Report Help',
    badge: 'Expat Police & Verification Desk · Bar Council Enrolled (2015)',
    directAnswer: 'Expats and citizens in Bangladesh can file an online General Diary (GD) free of charge via gd.police.gov.bd (or the Online GD app) for lost passports, NIDs, certificates, or security threats, and track passport/PCC police verification through Special Branch (SB) and DMP/District Police. When an expat faces a stalled passport verification, wrong address mismatch, or an unfair adverse police report, legal representation or a High Court Writ Petition clears the block.',
    atAGlance: [
      { label: 'Official Portals', value: 'gd.police.gov.bd (Online GD) · pcc.police.gov.bd (Police Clearance) · epassport.gov.bd' },
      { label: 'Online GD Fee', value: 'Free (BDT 0 govt fee) — requires Bangladeshi NID & verified mobile OTP' },
      { label: 'Verification Units', value: 'Special Branch (SB), Dhaka Metropolitan Police (DMP) Thanas & District DSB' },
      { label: 'Legal Help Needed', value: 'Adverse SB/DMP report, false case block, lost passport court affidavit & High Court Writ' },
    ],
    intro: 'For Non-Resident Bangladeshis and expatriates working or studying abroad, a routine <strong>General Diary (GD)</strong> or <strong>Police Verification</strong> can suddenly become an urgent immigration crisis—whether a Bangladeshi passport is lost, an e-Passport renewal stalls at Special Branch (SB) verification, or an old political/family dispute triggers an adverse report blocking visa issuance. Advocate Md. Shah Alam’s <a href="/services/police-clearance" style="color:var(--accent);text-decoration:underline;font-weight:600">Police Clearance & Verification Legal Desk</a> resolves stalled verifications, prepares First Class Magistrate affidavits, and challenges arbitrary adverse police reports.',
    interactiveTool: {
      title: 'Expat Online GD & Police Verification Action Selector',
      subtitle: 'Select your GD or police verification issue to see the exact official portal, fee, timeline, and when a lawyer is required.',
      portalUrl: 'https://gd.police.gov.bd/',
      portalLabel: 'Official Portal: gd.police.gov.bd',
      estimatorLabel: 'Select Your Police / GD Situation',
      checklistLabel: 'Expat GD & Police Verification Checklist',
      options: [
        {
          label: 'Online General Diary (Lost Passport / NID / Docs)',
          fee: 'BDT 0 (Free official government service)',
          timeline: 'Instant submission; 24 – 72 hours for Officer-in-Charge digital approval',
          office: 'gd.police.gov.bd / Local Thana (Police Station)',
          note: 'Mandatory prerequisite before applying for a re-issued e-Passport, duplicate academic certificate, or bank card.'
        },
        {
          label: 'e-Passport Special Branch (SB) Verification',
          fee: 'Included in e-Passport fee (no separate legal fee for routine check)',
          timeline: '7 – 15 working days (standard SB/DSB inquiry)',
          office: 'Special Branch (SB) / District Special Branch (DSB)',
          note: 'Ensure a local family contact is reachable at your permanent & present Bangladesh address with utility bill & NID copies.'
        },
        {
          label: 'Stalled / Adverse Police Verification Report',
          fee: 'Certified court disposal copies + legal representation / Writ fee',
          timeline: '2 – 4 weeks (administrative review) or 4 – 8 weeks (High Court Writ)',
          office: 'DMP / SB Headquarters / High Court Division',
          note: 'If a dismissed or acquitted case still blocks your passport/PCC, certified acquittal orders clear the record.'
        },
        {
          label: 'Security Threat / Online Harassment GD for NRBs',
          fee: 'Free GD filing; legal drafting if escalating to FIR / Cyber Tribunal',
          timeline: 'Same-day GD entry; immediate follow-up with Cyber Crime Unit',
          office: 'Local Thana / DMP Cyber Crime Investigation Division',
          note: 'Preserves dated official evidence of blackmail, extortion, or property threats targeting an NRB family in Dhaka.'
        }
      ],
      checklist: [
        'Valid Bangladeshi NID number and active Bangladeshi mobile SIM (for gd.police.gov.bd OTP)',
        'Clear photocopy/scan of current and previous Bangladeshi passports (bio + address pages)',
        'Proof of present and permanent Bangladesh address (utility bill / holding tax / NID)',
        'Local Dhaka family representative’s phone number for SB / Thana investigating officer',
        'Certified copy of Acquittal / Final Report / Bail Order (if any past case exists)',
        'First Class Magistrate Affidavit (if correcting name/address mismatch or lost passport)'
      ]
    },
    sections: [
      {
        heading: 'How to File an Online General Diary (GD) in Bangladesh via gd.police.gov.bd',
        html: '<p>Bangladesh Police operates the official nationwide <strong>Online GD portal</strong> at <code>gd.police.gov.bd</code> (and the official Online GD mobile app) for reporting lost or found items—including Bangladeshi passports, NID cards, driving licences, academic certificates, bank cheques, and mobile phones—as well as non-cognizable security intimations. Registration requires your 10- or 17-digit NID number, date of birth, and a Bangladeshi mobile number for OTP verification.</p><p>After you submit the incident details and attach a scanned copy of the lost document, the portal assigns a tracking number and forwards the application to the Duty Officer of the concerned police station (Thana). Once verified and approved by the Officer-in-Charge (OC), you can download the <strong>QR-verified Digital GD Copy</strong> directly from the portal—which is accepted by the Department of Immigration & Passports (DIP), Bangladesh Embassies abroad, banks, and education boards.</p>'
      },
      {
        heading: 'Passport & Expat Police Verification (SB / DSB) — Why Applications Stall',
        html: '<p>Whether you are applying for a new e-Passport, renewing a passport after loss, or undergoing background clearance for foreign immigration, Bangladesh’s <strong>Special Branch (SB)</strong> in Dhaka or District Special Branch (DSB) verifies your identity, permanent address, and absence of pending criminal warrants. For expatriates living in the UK, USA, Canada, Europe, Australia, or the Gulf, verifications typically stall for four preventable reasons:</p><ul><li><strong>Unreachable Local Contact:</strong> The SB verifying officer calls the Bangladesh mobile number on file and receives no response, marking the verification “Address Not Found” or “Pending.”</li><li><strong>Address Mismatch:</strong> The permanent address on the NID differs from the old passport or utility bill without a supporting Magistrate affidavit or Ward Councillor certificate.</li><li><strong>Old Discharged or Acquitted Case Still in Thana Register:</strong> Even after a criminal or family case ended in acquittal or police Final Report (FRT), the local thana ledger may not have been updated unless certified court orders are formally submitted.</li><li><strong>Pending False Case or Warrant:</strong> A rival relative or land opponent filed a CR/GR case while you were abroad, triggering an automatic adverse flag.</li></ul>'
      },
      {
        heading: 'When an Expat Needs a Lawyer for Police Verification or an Adverse Report',
        html: '<p>For a routine lost-document GD or a clean passport verification where family members are available locally, you do not need to hire a lawyer—use the official <code>gd.police.gov.bd</code> or <code>pcc.police.gov.bd</code> portals directly. However, legal intervention becomes essential when:</p><ol><li><strong>You Receive an Adverse SB / DMP Verification Report:</strong> Our chamber inspects the exact ground of objection, extracts certified copies of any acquittal, bail, or Final Report orders from Dhaka Judge Court, and submits a formal legal representation to the Deputy Commissioner (DMP) or Special Branch headquarters to clear the record.</li><li><strong>A False Case or Stop-List Blocks Your Travel or Passport:</strong> We verify pending FIR/CR cases in Dhaka courts, secure High Court anticipatory bail or quashment under Section 561A CrPC, and—where an arbitrary immigration stop-list or adverse report violates your constitutional right to travel under Article 36—file a <strong>Writ Petition before the High Court Division</strong>.</li><li><strong>Lost Passport Court Affidavit & Embassy Coordination:</strong> When a passport is lost in Bangladesh or abroad and requires a First Class Magistrate Affidavit alongside the GD copy and Embassy re-issue dossier, our Uttara Sector 12 desk prepares and notarises the complete set cleanly.</li></ol><p>If you specifically need a Police Clearance Certificate for foreign immigration or employment visas, see our dedicated <a href="/services/police-clearance" style="color:var(--accent);text-decoration:underline;font-weight:600">Police Clearance Certificate from Abroad Service</a>.</p>'
      },
      {
        heading: 'Protecting NRB Families With Preventive GDs for Land Threats & Cyber Harassment',
        html: '<p>A properly worded General Diary is also a critical evidentiary shield for expatriate families facing land encroachment threats, tenant refusal to vacate, bounced cheque intimidation, or Facebook/WhatsApp blackmail in Dhaka. Filing a vague or poorly drafted GD can weaken a later criminal or civil case; our chamber drafts precise, fact-chronological GD statements citing the exact property dag/khatian or digital evidence URLs so the record stands up in court and before the Cyber Crime Investigation Division.</p>'
      }
    ],
    feeTable: {
      heading: 'Official Bangladesh GD & Police Verification Fees & Timelines (2026)',
      note: 'Online GD is 100% free on gd.police.gov.bd. Police Clearance carries a fixed BDT 500 Sonali Bank treasury challan.',
      columns: ['Service / Remedy', 'Official Govt Fee', 'Typical Timeline', 'Portal / Authority'],
      rows: [
        ['Online General Diary (GD)', 'BDT 0 (Free)', '24 – 72 hours for QR copy', 'gd.police.gov.bd / Local Thana'],
        ['e-Passport SB Police Verification', 'Included in e-Passport fee', '7 – 15 working days', 'Special Branch (SB) / DSB'],
        ['Police Clearance Certificate (PCC)', 'BDT 500 Treasury Challan', '7 – 15 working days', 'pcc.police.gov.bd'],
        ['Lost Passport Magistrate Affidavit', 'Statutory stamp + court oath fee', '1 – 2 working days', 'First Class Magistrate Court, Dhaka'],
        ['Adverse Report / Stop-List Writ', 'High Court filing & affidavit fees', '2 – 6 weeks (Rule/Direction)', 'High Court Division, Supreme Court']
      ]
    },
    procedure: {
      heading: '5-Step Expat GD & Verification Resolution Workflow',
      steps: [
        'Determine whether your issue is a free Online GD (gd.police.gov.bd), routine SB verification, or an adverse report requiring legal action.',
        'Compile your passport bio page, NID, local Bangladesh address proof, and any prior court/case references.',
        'For lost documents or threats, file a precision-drafted GD and obtain the QR-verified Officer-in-Charge copy.',
        'For stalled or adverse SB/DMP reports, our chamber submits certified acquittal/bail/disposal orders to the verifying authority.',
        'If administrative clearance is unlawfully withheld, we file an urgent High Court Writ Petition to restore your passport or PCC rights.'
      ]
    },
    documentsChecklist: {
      heading: 'Documents Needed for Expat GD & Police Verification Help',
      items: [
        'Scanned copy of valid or lost Bangladeshi Passport (bio page + address/emergency contact page).',
        'Bangladeshi National ID (NID) or Birth Registration Certificate.',
        'Present and permanent Bangladesh address proof (electricity/gas bill or Ward Councillor certificate).',
        'Online GD tracking number, e-Passport enrollment slip, or pcc.police.gov.bd reference number.',
        'Certified copies of any past court acquittal, bail, or case disposal orders (if resolving an adverse report).'
      ]
    },
    coverage: [
      'Precision Drafting & Filing Support for Lost Passport, Document & Threat General Diaries (GD)',
      'Resolving Stalled e-Passport & Expat Special Branch (SB / DSB) Police Verifications',
      'Clearing Adverse Police Reports via Certified Court Acquittal & Final Report Submissions',
      'High Court Writ Petitions Against Arbitrary Passport Holds or Immigration Stop-Lists',
      'First Class Magistrate Affidavits for Lost Passports & Address/Name Discrepancies',
      'Coordinated Cyber Harassment & Expat Family Protection Complaints in Dhaka'
    ],
    faqItems: [
      {
        q: 'Can an expat file a Bangladesh Police General Diary (GD) online from abroad?',
        a: 'Yes, if you have a valid Bangladeshi NID and access to a registered Bangladeshi mobile number for OTP (or through a family member in Bangladesh), you can submit a free Online GD at gd.police.gov.bd and download the QR-verified copy once the local Thana OC approves it.'
      },
      {
        q: 'How much is the official government fee for filing a General Diary (GD) in Bangladesh?',
        a: 'Filing a General Diary—whether online at gd.police.gov.bd or in person at a local police station—is completely free (BDT 0). You should never pay unofficial fees for a GD entry.'
      },
      {
        q: 'Why is my Bangladesh e-Passport stuck at Police Verification (SB)?',
        a: 'Common causes include an unreachable local phone number, an address discrepancy between NID and passport, missing utility bill proof, or an old unresolved entry in the local thana register. Providing verified address proof or certified case disposal papers resolves most holds.'
      },
      {
        q: 'What can I do if I receive an unfair adverse police verification report?',
        a: 'First identify whether the objection stems from a pending case, an unrecorded acquittal, or mistaken identity. Our chamber submits certified court clearance orders to SB/DMP headquarters and, if necessary, files a Writ Petition in the High Court Division.'
      },
      {
        q: 'Is a Police Verification the same as a Police Clearance Certificate (PCC)?',
        a: 'No. Passport police verification is an internal Special Branch check triggered automatically during passport issuance, whereas a Police Clearance Certificate (applied at pcc.police.gov.bd with a BDT 500 challan) is an official certificate required by foreign embassies for visas or immigration.'
      }
    ],
    ctaText: 'Facing a Stalled Police Verification or Adverse Report in Dhaka?',
    relatedBlogLinks: [
      { to: '/blog/police-verification-certificate-bangladesh', title: 'Police Verification Certificate Bangladesh: Complete Guide' },
      { to: '/blog/police-clearance-certificate-bangladesh-from-abroad', title: 'Police Clearance Certificate Bangladesh from Abroad (2026)' },
      { to: '/blog/anticipatory-bail-bangladesh', title: 'Anticipatory Bail in High Court Bangladesh: When a Case Blocks Travel' }
    ],
    relatedServices: [
      { to: '/services/police-clearance', label: 'Police Clearance Certificate from Abroad (PCC)' },
      { to: '/services/bail-bond-surety', label: 'Bail Bond & Surety Rules Bangladesh' },
      { to: '/services/power-of-attorney-nrb', label: 'NRB Power of Attorney & MOFA Legalisation' }
    ]
  }
};
