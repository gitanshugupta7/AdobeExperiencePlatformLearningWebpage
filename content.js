window.CONTENT = {
  "cases": [
    {
      "id": "uc01",
      "title": "Web tracking foundation",
      "category": "Collection",
      "level": "Beginner",
      "scenario": "A retail team cannot trust its checkout metrics. Design an event contract and prove each interaction is captured exactly once.",
      "lab": "xdm",
      "time": "4–6 hrs",
      "systems": "Tags · Web SDK",
      "steps": [
        "Stand up a multi-page test storefront: home, category, product detail, cart, checkout-confirmation. Static hosting is fine.",
        "Work through Adobe's official Web SDK + Luma tutorial once, on Luma, purely to learn the click-path for property/datastream/schema/identity-namespace creation.",
        "Recreate the same setup against <em>your</em> site: a new Tags property, a new datastream, and an XDM schema built from Commerce Details + Web Details field groups.",
        "Add a lightweight <code>window.adobeDataLayer</code> push on every key interaction instead of hardcoding values into rules — this is how real client sites are structured.",
        "Build four rules: page view, product view, add-to-cart, purchase-complete — each populating a Send Event action mapped to your XDM commerce fields.",
        "Confirm your primary identity is ECID for now; you'll add a second identity source in UC-03.",
        "Validate with Experience Platform Debugger (client-side payload), then Assurance / Edge Trace (server-side confirmation).",
        "Publish through a dev environment first, then promote to staging — even solo, build the habit."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Get a real Tags property and Web SDK sending real XDM commerce events from a site you fully control, validated end to end with Debugger and Assurance — no more borrowed demo environments.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Tags, Web SDK / alloy.js, Datastreams, XDM ExperienceEvent schema (Commerce + Web Details field groups), identity namespace, Edge Network.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>None to start — your site generates its own. Optionally seed product names and prices from one of the <a href=\"#datasets\">clickstream datasets</a> for realism.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>Sanitized Tags rule configuration, your XDM schema JSON, and an Assurance screenshot showing a purchase event landing on the Edge Network.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Inspect a sample payload for each event type; reconcile purchase event count against unique test orders; confirm development routing.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Testing against a dev property while the datastream still points at a production Edge configuration. Mixing hardcoded rule values with data-layer-driven ones inconsistently across your four rules. Mislabeling ECID's identity namespace — it quietly breaks every later profile-resolution exercise.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Web SDK + Luma tutorial</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/tags/home\" target=\"_blank\" rel=\"noopener noreferrer\">Tags overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/collection/js/js-overview\" target=\"_blank\" rel=\"noopener noreferrer\">Web SDK JS overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/tags-configuration/validate-with-debugger\" target=\"_blank\" rel=\"noopener noreferrer\">Validate with Debugger</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Add a consent-gating condition on the purchase-complete rule — you'll build it out properly in UC-07, but the seam should exist now.</p>"
        }
      ],
      "quiz": {
        "question": "A developer sees two purchase events for one order. What should they do first?",
        "options": [
          "Increase the event count threshold",
          "Trace event triggers and the order identifier; fix duplicate dispatch",
          "Create another datastream"
        ],
        "answer": 1,
        "explanation": "Validate the event contract and trigger behavior before changing reporting or activation."
      },
      "practice": [
        "Open XDM Event Builder, generate an event for a two-item test order and download the payload.",
        "Change quantity and inspect the amount, event ID and commerce fields; simulate declined collection.",
        "Write an event specification for page view, product view, add-to-cart and purchase. Explain how you would verify one purchase per order."
      ]
    },
    {
      "id": "uc02",
      "title": "Omnichannel XDM architecture",
      "category": "Data modeling",
      "level": "Intermediate",
      "scenario": "A retailer adds in-store and app transactions to its website data. The event contract must support consistent commerce reporting across channels.",
      "lab": "xdm",
      "time": "5–7 hrs",
      "systems": "XDM",
      "steps": [
        "Design an XDM Individual Profile schema: base class + a standard Personal/Demographic field group + one custom \"Loyalty Details\" field group you author yourself.",
        "Design Event Schema A (web), reusing the Commerce Details + Web Details field groups from UC-01.",
        "Design Event Schema B (second channel) using a batch dataset from the <a href=\"#datasets\">datasets section</a> — mapped into the <em>same</em> Commerce Details field group so both channels share one field definition.",
        "Decide and document primary vs. secondary identity per schema: web keeps ECID primary; the second channel likely needs a CRM/loyalty ID primary, with other validated identifiers as appropriate.",
        "Force a version bump — add one new field to the web schema after it already has ingested data, and confirm whether that's a minor or a breaking change.",
        "Once both datasets are Profile-enabled, inspect the union schema view and confirm the shared field group surfaces identically from both sources."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Design a profile schema and two event schemas — web and a second channel — that share identity and product keys correctly, with a deliberate versioning event along the way.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>XDM Schema Registry, classes, field groups, data types, identity fields, schema versioning, union schema.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>Your own UC-01 web events, plus a sampled batch file from the <a href=\"#datasets\">datasets section</a> for channel B.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>Three exported schema JSON files, plus a one-page \"field group reuse map\" showing which schemas share which field groups and why.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Compare source-to-XDM mapping, event grain, required fields and schema compatibility. Document changes before ingesting.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Building two field groups that represent the same concept under different names because the field dictionary wasn't checked first. Marking two different primary identities on schemas that are actually supposed to resolve to the same person downstream.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/home\" target=\"_blank\" rel=\"noopener noreferrer\">XDM system overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/composition\" target=\"_blank\" rel=\"noopener noreferrer\">Schema composition</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/best-practices\" target=\"_blank\" rel=\"noopener noreferrer\">Best practices for data modeling</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/field-dictionary\" target=\"_blank\" rel=\"noopener noreferrer\">Field dictionary</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Add a relational schema for a pure lookup table (store locations, product catalog) and note why relational schemas skip classes and field groups entirely.</p>"
        }
      ],
      "quiz": {
        "question": "Two channels report the same business concept. What is the preferred design?",
        "options": [
          "Reuse the same compatible field definition",
          "Create two unrelated field groups",
          "Put all values in one string"
        ],
        "answer": 0,
        "explanation": "Reuse compatible standard field groups and document source mappings."
      },
      "practice": [
        "Use XDM Event Builder to generate a fictional purchase payload.",
        "Design a second-channel purchase using the same commerce field definitions. Sketch a profile record separately.",
        "Write a field mapping table: source, target, type, grain and identity. Identify one safe additive schema change."
      ]
    },
    {
      "id": "uc03",
      "title": "Identity resolution & merge strategy",
      "category": "Identity",
      "level": "Intermediate",
      "scenario": "CRM and web records disagree on the customer tier. Decide which source wins and how to prevent unrelated people from merging.",
      "lab": "identity",
      "time": "6–8 hrs",
      "systems": "Identity · Profile",
      "steps": [
        "Ingest a handful of profile records where the same person appears in both channels with slightly different attributes (name casing, phone format, member tier) — the <a href=\"#datasets\">Customer 360 dataset</a>'s intentional messiness is built for exactly this.",
        "Build a merge policy using dataset precedence, ranking the CRM/loyalty channel above web.",
        "Build a second merge policy using timestamp-ordered resolution.",
        "Look up the same profile under both merge policies via the Profile UI or API and capture the difference.",
        "Write a short recommendation: which merge policy you'd actually deploy for this business, and why — tie it to \"which system is more trustworthy\" vs. \"which system is more current.\"",
        "Find and document at least one false-merge risk (a shared or gifted email address wrongly linking two different customers) — this is the real-world identity failure mode you'll be asked about in interviews."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Force a real identity conflict across your two UC-02 channels, then resolve it deliberately with two different merge policies you compare side by side.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Identity Service, Real-Time Customer Profile, merge policies, union schema, Profile UI/API.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p><span class=\"dataset-name\">Customer 360 (Kaggle)</span> — deliberately dirty CRM, orders, and clickstream data.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>Two merge policy configs, the recommendation memo, and a documented false-merge case with a proposed prevention (namespace choice, an added identity field, a confidence rule).</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Verify a conflicting attribute changes as expected under each supported policy; verify identity links separately.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Only one merge policy can be active on the Edge in a sandbox at a time — don't design a solution that assumes two edge-active policies can run simultaneously. Conflating \"more fields merged\" with \"better merge,\" when the actual issue is identity quality, not attribute richness.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/identity/identity-and-profile\" target=\"_blank\" rel=\"noopener noreferrer\">Identity Service vs. Profile</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/merge-policies/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Merge policies overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/merge-policies/merge-policies\" target=\"_blank\" rel=\"noopener noreferrer\">Merge Policies API</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/guardrails\" target=\"_blank\" rel=\"noopener noreferrer\">Profile guardrails</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Model what a \"right to be forgotten\" delete request needs to touch across both datasets and both merge policies.</p>"
        }
      ],
      "quiz": {
        "question": "What does a merge policy resolve?",
        "options": [
          "Which web page loads first",
          "Conflicting profile attributes across fragments",
          "Which destination connector is licensed"
        ],
        "answer": 1,
        "explanation": "Identity linkage and attribute conflict resolution are distinct concerns."
      },
      "practice": [
        "Open Identity & Merge Sandbox; compare the CRM-priority and newest-record strategies.",
        "Simulate a shared browser with two fictional account IDs; note why merge strategy and identity links are separate.",
        "Write a recommendation describing which source wins and which linking risks must be tested."
      ]
    },
    {
      "id": "uc04",
      "title": "Batch + streaming ingestion",
      "category": "Data modeling",
      "level": "Intermediate",
      "scenario": "A nightly loyalty export and live storefront events must arrive in compatible datasets. Build for late files, duplicates and schema errors.",
      "lab": "xdm",
      "time": "6–8 hrs",
      "systems": "Sources · Data Prep",
      "steps": [
        "Take a CRM/loyalty CSV extract from one of the relational datasets (or your own UC-03 sample) and stand up a cloud storage source connector against it — the free Data Landing Zone works if your sandbox has it enabled.",
        "Walk through the Mapping step: choose direct field mapping for most fields, and a Data Prep calculated-field function for at least one (e.g. deriving a full name from first + last, or bucketing purchase amount).",
        "Schedule the dataflow — start with a one-time run, then reconfigure it to a recurring interval and note what changes for a real production cadence.",
        "Run a deliberate backfill: re-ingest a historical slice and confirm it doesn't duplicate existing profile fragments.",
        "Compare this batch record's arrival characteristics — latency, whether it's immediately visible in segmentation preview — against a streaming Web SDK event from UC-01 landing in the same profile."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Land the same person's data through two different ingestion mechanisms — Web SDK streaming and cloud-storage batch — into schema-compatible datasets, including a real Data Prep mapping step and a deliberate backfill.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Sources, Data Prep / mapping, streaming ingestion, batch ingestion, dataflow scheduling.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>Any relational dataset from the <a href=\"#datasets\">datasets section</a>, sampled down to a manageable size.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>A working dataflow configuration and a before/after note comparing batch vs. streaming arrival latency for segmentation eligibility.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Reconcile source rows, accepted/rejected rows and downstream counts. Confirm safe backfill with known event IDs.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Not configuring error diagnostics or partial ingestion, so one malformed row silently kills the entire batch. Mapping a field to the wrong data type and only discovering it once a Data Distiller query quietly returns null instead of erroring.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/ingestion/home\" target=\"_blank\" rel=\"noopener noreferrer\">Data ingestion overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/sources/ui-tutorials/dataflow/cloud-storage\" target=\"_blank\" rel=\"noopener noreferrer\">Configure a cloud storage batch dataflow</a> · <a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/getting-started-for-data-architects-and-data-engineers/ingest-batch-data\" target=\"_blank\" rel=\"noopener noreferrer\">Ingest batch data walkthrough</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Configure an HTTP API or webhook-based source instead of cloud storage, and compare the setup overhead against the file-based approach.</p>"
        }
      ],
      "quiz": {
        "question": "A backfill contains orders already loaded. Which control matters most?",
        "options": [
          "Increase the file size",
          "Disable validation",
          "Stable event identifiers and a documented deduplication strategy"
        ],
        "answer": 2,
        "explanation": "Idempotency and reconciliation are necessary for safe retries; ingestion behavior varies by dataset and service."
      },
      "practice": [
        "Download the synthetic orders CSV from Data Quality & Reconciliation (see Practice Lab).",
        "Map order_id, customer_id, amount and channel to your fictional event schema. Define the conversion and validation rules.",
        "Describe a nightly batch and live event flow. Explain what happens when the same order is replayed."
      ]
    },
    {
      "id": "uc05",
      "title": "Cart abandonment & win-back",
      "category": "Activation",
      "level": "Intermediate",
      "scenario": "Marketing wants a recent-cart audience and a separate 90-day inactive-customer audience. Choose evaluation modes based on latency, eligibility and business value.",
      "lab": "consent",
      "time": "4–6 hrs",
      "systems": "Segmentation",
      "steps": [
        "Design an audience for recent cart activity without a subsequent purchase. Verify rule eligibility for streaming evaluation; otherwise use a scheduled or journey-based approach and document the trade-off.",
        "Define \"no purchase in 90 days\" as a batch audience against merged profile data spanning both UC-02 channels.",
        "Preview/estimate both audiences and note the guardrail-driven limits on concurrent preview users and estimate time.",
        "If your license tier supports it, chain the two into an audience composition — e.g. \"in the win-back audience AND NOT already re-engaged.\"",
        "For each audience, document which merge policy it's implicitly relying on, and why that matches your UC-03 recommendation."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Build two audiences targeting related but distinct business moments, deliberately choosing different evaluation modes for each and being able to defend the choice.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Segmentation Service, audience composition, merge policies (now applied for real).</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>Your combined UC-01 through UC-04 pipeline data.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>Two live audience definitions, a composition (if available), and a table mapping each audience to its evaluation mode with a one-line justification.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Use a small known test population to compare expected/actual eligibility and document evaluation delays and limits.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Expecting a batch audience to reflect something that happened ten minutes ago. Building a segment definition against a field that isn't actually present in the merge policy or connection you assumed it was.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/segmentation/faq\" target=\"_blank\" rel=\"noopener noreferrer\">Audiences FAQ</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/guardrails\" target=\"_blank\" rel=\"noopener noreferrer\">Profile guardrails</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/home\" target=\"_blank\" rel=\"noopener noreferrer\">Real-Time Customer Profile overview</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Design (even if you can't fully test it without a live personalization surface) an edge-evaluated version of the cart-abandonment audience, and describe the latency gain it buys over streaming.</p>"
        }
      ],
      "quiz": {
        "question": "A lifecycle campaign only needs a daily customer list. Which is a reasonable starting point?",
        "options": [
          "Batch evaluation",
          "Edge evaluation for every event",
          "Disable audience evaluation"
        ],
        "answer": 0,
        "explanation": "Match latency to actual requirements; confirm rule eligibility and destinations."
      },
      "practice": [
        "Open Consent Decision Simulator and test qualifying and nonqualifying customers.",
        "Create a six-row synthetic test matrix for recent cart activity, later purchase and inactive customers.",
        "Choose a proposed evaluation mode for both audiences. Record eligibility questions to check in official docs."
      ]
    },
    {
      "id": "uc06",
      "title": "Multi-destination activation",
      "category": "Activation",
      "level": "Intermediate",
      "scenario": "The same eligible audience needs a scheduled file export and a streaming activation endpoint. Design mappings, consent and failure handling.",
      "lab": "consent",
      "time": "4–6 hrs",
      "systems": "Destinations",
      "steps": [
        "Take the win-back audience from UC-05.",
        "Configure an authorized streaming destination if available. If unavailable, design a mock streaming contract locally; do not treat a file export as a streaming connector.",
        "Configure a second, structurally different destination (a batch/file-based cloud storage export) and activate the same audience to it.",
        "Compare the field-mapping UI between the two: note which XDM fields the streaming destination accepts as-is versus which need flattening for the batch export.",
        "Document evaluation-to-activation latency for each — how long from \"profile qualifies\" to \"data lands in the destination.\""
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Activate one audience to two structurally different destination types, and reconcile the field-mapping differences between them.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Destinations, data flows, XDM-to-destination field mapping.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>The audiences built in UC-05.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>Two live data flows, a mapping-comparison table, and latency notes for each.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Compare required mappings and output for each supported destination. Use synthetic profiles and verify activation restrictions.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Assuming every destination accepts the same audience data types (people vs. accounts vs. prospects) — check the destination card's supported types before building the flow, not after.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/destinations/home\" target=\"_blank\" rel=\"noopener noreferrer\">Destinations overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/destinations/destination-types\" target=\"_blank\" rel=\"noopener noreferrer\">Destination types &amp; categories</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>If your sandbox has B2B edition data, activate an account-level audience and note which destinations even support that data type.</p>"
        }
      ],
      "quiz": {
        "question": "Before activating to a connector, what should you confirm?",
        "options": [
          "Only the destination name",
          "Supported audience types, identity mappings and usage restrictions",
          "That every field is exported"
        ],
        "answer": 1,
        "explanation": "Connector capabilities, required mappings, and applicable policies vary."
      },
      "practice": [
        "Use the Consent Decision Simulator to compare allowed and prohibited activations.",
        "Write a sample file export and a mock streaming JSON contract with fictional IDs and only necessary fields.",
        "Define mapping, latency expectation, consent gate and retry behavior for both outputs."
      ]
    },
    {
      "id": "uc07",
      "title": "Consent-aware tag governance",
      "category": "Governance",
      "level": "Advanced",
      "scenario": "A new tracking release must respect collection preferences and survive a staged deployment with a rollback plan.",
      "lab": "consent",
      "time": "5–7 hrs",
      "systems": "Tags · Consent",
      "steps": [
        "Add a minimal consent banner to your test site that writes a consent value to the data layer.",
        "Configure Web SDK defaultConsent and setConsent from the documented consent signal, then validate rule conditions and downstream policies. This is a technical exercise, not legal advice.",
        "Reorganize every rule and data element from UC-01 through UC-06 under a naming convention you define and write down, e.g. <code>[Category] – [Trigger] – [Action]</code>.",
        "Stand up all three environments properly for the first time if you hadn't already — dev, staging, production — each with its own datastream.",
        "Write a one-page QA checklist you'd hand to a teammate before every production publish: what to check in Debugger, what to check in Assurance, what \"done\" means."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Build a real governance layer over your Tags property: consent gating, environment discipline, a naming convention, and a QA checklist — the unglamorous work that actually separates a maintainable implementation from a fragile one.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Tags rules, extensions, environments; Web SDK privacy/consent configuration.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>None new — this is a governance layer over your existing property.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>A consent-gated rule set, your naming-convention document, and the QA checklist — this last one is a practical portfolio artifact.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Test unknown, accepted, declined and withdrawn preferences; confirm dev/stage routing and rollback procedure.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Gating the client-side rule but forgetting the Web SDK extension has its own privacy configuration surface — if the two disagree, you get inconsistent, hard-to-debug consent behavior instead of a clean block.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/tags/home\" target=\"_blank\" rel=\"noopener noreferrer\">Tags overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/tags/ui/extensions/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Extensions overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/tags/extensions/client/web-sdk/web-sdk-ext-release-notes\" target=\"_blank\" rel=\"noopener noreferrer\">Web SDK extension release notes</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Model how you'd handle a \"withdraw consent\" event retroactively against data already sitting in the profile store.</p>"
        }
      ],
      "quiz": {
        "question": "A visitor declines collection in this practice scenario. Which is the safe simulated behavior?",
        "options": [
          "Send all events anyway",
          "Send events with an empty identity",
          "Suppress optional event dispatch and verify downstream behavior"
        ],
        "answer": 2,
        "explanation": "Consent must be implemented consistently across collection and downstream usage, according to the actual approved policy."
      },
      "practice": [
        "Use Consent Decision Simulator and test unknown, granted and declined collection.",
        "Sketch a dev → staging → production release workflow, with a rollback checkpoint and test datastreams.",
        "Write a QA checklist for double-firing, consent transitions, environment routing and validation evidence."
      ]
    },
    {
      "id": "uc08",
      "title": "Data Distiller & derived insights",
      "category": "Data modeling",
      "level": "Advanced",
      "scenario": "The business needs more complex customer metrics than a simple audience rule. Build a repeatable, testable transformation.",
      "lab": "data",
      "time": "6–9 hrs",
      "systems": "Query Service",
      "steps": [
        "Write an ad hoc Query Service SQL query joining your event and profile datasets — e.g. average order value per customer over the last 90 days.",
        "Add a window-function query: last-touch channel per customer before purchase.",
        "Promote one query to a scheduled Data Distiller batch job that writes a derived dataset back to the data lake.",
        "Query the accelerated-store version and note the latency difference against querying the raw derived dataset directly.",
        "Write down, explicitly, why this specific question couldn't be answered with a Segment Builder audience alone."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Use SQL to answer a question segmentation can't easily express, persist the answer as a derived dataset, and make it fast to query repeatedly.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Query Service, Data Distiller, derived datasets, the accelerated store.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>Your combined pipeline data from UC-01 through UC-05.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>Four commented SQL queries, the derived dataset configuration, and a short written explanation of ad hoc vs. scheduled vs. accelerated query paths.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Check row grain, time filters, distinct order counts and sample hand calculations before scheduling.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Running a long unfiltered time-series query and hitting the \"no time filter\" performance trap Adobe's own troubleshooting docs call out by name. Assuming a SQL operation or write mode is supported without checking current Query Service syntax and entitlements.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/query/troubleshooting-guide\" target=\"_blank\" rel=\"noopener noreferrer\">Query Service &amp; Data Distiller FAQ</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/query/ui/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Query Service UI guide</a> · <a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/tutorials/queries/understanding-query-service\" target=\"_blank\" rel=\"noopener noreferrer\">Query Service &amp; Data Distiller overview</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Feed the derived dataset back into a new Segment Builder audience — closing the loop from SQL back to activation.</p>"
        }
      ],
      "quiz": {
        "question": "A join unexpectedly doubles order revenue. What is the most useful check?",
        "options": [
          "Verify key cardinality and row grain before aggregation",
          "Add a different chart",
          "Round the result"
        ],
        "answer": 0,
        "explanation": "A one-to-many join can multiply rows. Validate grain, deduplication and expected counts."
      },
      "practice": [
        "Run Data Quality & Reconciliation with and without deduplication. Download accepted records.",
        "Write SQL pseudocode to select distinct orders and aggregate revenue by channel. Compare with the local totals.",
        "Document why record grain, time filters and reproducible transformation logic matter."
      ]
    },
    {
      "id": "uc09",
      "title": "Cross-channel CJA analysis",
      "category": "Analytics",
      "level": "Advanced",
      "scenario": "Web and store interactions must be analyzed consistently, but two attribution definitions tell different stories. Make the differences explainable.",
      "lab": "attribution",
      "time": "8–10 hrs",
      "systems": "CJA",
      "steps": [
        "Build a connection combining your web ExperienceEvent dataset and your batch channel-B dataset from UC-02/UC-04.",
        "Build Data View A with last-touch attribution and a 30-minute session timeout.",
        "Build Data View B on the <em>same</em> connection with linear attribution and a different timeout, and compare a channel-performance report side by side.",
        "Add one derived field (e.g. a marketing-channel bucket from raw referrer/campaign data) and one calculated metric (e.g. AOV = Revenue ÷ Orders).",
        "Build a fallout or flow visualization tracing the path from product view to purchase, and identify the single biggest drop-off step.",
        "If your license supports it, publish a segment/audience from CJA back to AEP for activation — closing the loop from analysis to action."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Stand up CJA on top of everything built so far, and prove you understand connections vs. data views by building two views that disagree on purpose.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>CJA connections, data views, derived fields, calculated metrics, Analysis Workspace, stitching.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>Your combined pipeline data — this is the payoff use case for everything ingested since UC-01.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>One connection, two data views, a derived field, a calculated metric, a fallout visualization, and a short write-up explaining why the two views legitimately disagree.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Compare both data views against the same connection and document the expected attribution and session differences.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Expecting CJA to have report suites — it doesn't; see the architecture section if this still feels fuzzy. Building a calculated metric before checking whether the component its formula depends on is even included in that data view.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p><a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-connections/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Connections overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/data-views\" target=\"_blank\" rel=\"noopener noreferrer\">Data views overview</a> · <a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/create-dataview\" target=\"_blank\" rel=\"noopener noreferrer\">Create/edit a data view</a> · <a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/apply-create-metrics\" target=\"_blank\" rel=\"noopener noreferrer\">Metrics in Analysis Workspace</a></p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Publish the same report as a dashboard or scorecard export.</p>"
        }
      ],
      "quiz": {
        "question": "What does a CJA data view change?",
        "options": [
          "The original source dataset",
          "How connection data is interpreted for reporting",
          "The tag publishing environment"
        ],
        "answer": 1,
        "explanation": "A data view defines reporting components and settings over a connection without rewriting the raw data."
      },
      "practice": [
        "Open Attribution Explorer and compare first touch, last touch and linear for the same purchase.",
        "Draw a fictional connection containing web and store events and two data views with different attribution.",
        "Write the interpretation of the resulting metrics and one explanation of why actual CJA results may differ."
      ]
    },
    {
      "id": "uc11",
      "title": "Prevent identity graph collapse",
      "category": "Identity",
      "level": "Advanced",
      "scenario": "Two shoppers share a browser and alternate logins. Avoid joining two real people into a single graph while retaining useful device associations.",
      "lab": "identity",
      "time": "3–5 hrs",
      "systems": "Identity Service · Graph linking rules",
      "steps": [
        "Create a test sequence with fictional CRM identifiers A and B sharing the same device identifier. Record the expected person-level graph.",
        "Inspect namespaces and define which person-level identifier should be unique per graph. Consider priority across namespaces.",
        "In an authorized development sandbox, test the same sequence in Graph Simulation before changing identity settings.",
        "Compare graph behavior before and after the chosen configuration. Include logout, multiple accounts and malformed payloads.",
        "Write a migration and monitoring plan; evaluate implications for Profile, audiences and other applications before enabling changes."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Two shoppers share a browser and alternate logins. Avoid joining two real people into a single graph while retaining useful device associations.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Identity Service · Graph linking rules</p>"
        },
        {
          "label": "Data you’ll need",
          "html": "<p>Use fictional customer identifiers and the included synthetic dataset. Never use production customer information.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Graphs do not collapse into one person solely because of shared devices; known good links still work. Record observed behavior and product-specific exceptions.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>A graph test matrix, linking-rule rationale and before/after diagrams.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Changing namespace priority is not equivalent to rewriting historical analytics. Do not assume a merge policy prevents graph collapse.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/identity/features/identity-graph-linking-rules/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Identity graph linking rules</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/identity/features/identity-graph-linking-rules/graph-simulation\" target=\"_blank\" rel=\"noopener noreferrer\">Graph simulation</a>"
        }
      ],
      "quiz": {
        "question": "Which problem do graph linking rules address?",
        "options": [
          "Conflicting metrics in CJA",
          "Unintended identity associations, including graph collapse",
          "SQL query speed"
        ],
        "answer": 1,
        "explanation": "Identity graph settings control linking behavior; merge policies resolve profile fragment attribute conflicts."
      },
      "practice": [
        "Open Identity & Merge Sandbox and select the shared browser scenario.",
        "Toggle the unique-person teaching constraint and record how the illustrative associations change.",
        "Write a shared-device test matrix including logout and multiple account logins; identify gaps to validate in Graph Simulation."
      ]
    },
    {
      "id": "uc12",
      "title": "Privacy & downstream data governance",
      "category": "Governance",
      "level": "Advanced",
      "scenario": "A customer opts out of marketing, and a sensitive field must not be used for a particular activation purpose. Design both collection and destination controls.",
      "lab": "consent",
      "time": "3–5 hrs",
      "systems": "Web SDK · Data Governance · Consent",
      "steps": [
        "Create a fictional data inventory: identifiers, events, consent preferences and sensitive fields. Document permitted and prohibited uses as a practice policy.",
        "Design collection behavior for unknown, granted and declined consent; test changes using a local mock consent signal.",
        "In a development sandbox, apply appropriate data usage labels and configure an enabled policy for a selected marketing action. Verify entitlement and policy scope.",
        "Test an allowed and a prohibited activation using a test destination. Verify the destination handles applicable consent preferences.",
        "Document withdrawal and deletion workflows separately, including owners, validation and audit evidence; involve privacy and security teams for real implementations."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>A customer opts out of marketing, and a sensitive field must not be used for a particular activation purpose. Design both collection and destination controls.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Web SDK · Data Governance · Consent</p>"
        },
        {
          "label": "Data you’ll need",
          "html": "<p>Use fictional customer identifiers and the included synthetic dataset. Never use production customer information.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Record allowed/blocked outcomes, the exact policy and field lineage, and the demonstrated consent transition.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>A purpose-to-data matrix, test log and privacy operations runbook.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>A data usage label does not by itself stop every activation; policy configuration, enforcement scope and consent support matter. This is not a legal compliance assessment.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/data-governance/policies/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Data usage policies</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/collection/js/commands/setconsent\" target=\"_blank\" rel=\"noopener noreferrer\">Web SDK setConsent</a>"
        }
      ],
      "quiz": {
        "question": "Does blocking collection automatically delete previously collected data?",
        "options": [
          "Yes",
          "Only when the browser is closed",
          "No; deletion and retention require separate processes"
        ],
        "answer": 2,
        "explanation": "Collection consent and data lifecycle operations solve different problems."
      },
      "practice": [
        "Use Consent Decision Simulator to test unknown, declined and granted collection with allowed and prohibited activation.",
        "Build a fictional field/usage matrix and identify which purposes are allowed, restricted or require approval.",
        "Write separate procedures for consent withdrawal, historical deletion and audit evidence."
      ]
    },
    {
      "id": "uc13",
      "title": "Monitoring & incident response",
      "category": "Governance",
      "level": "Advanced",
      "scenario": "A daily source drops accepted rows, and activation totals drift. Build a repeatable incident investigation instead of relying on dashboard screenshots.",
      "lab": "data",
      "time": "3–5 hrs",
      "systems": "Monitoring · Dataflows · Ingestion",
      "steps": [
        "Define expected volumes and acceptable delays for a fictional batch and streaming pipeline. Set owners and escalation criteria.",
        "Inject a missing identifier, invalid amount and duplicate order into the included synthetic records.",
        "Use monitoring and error details in a development sandbox where available; reconcile source counts, accepted/rejected records, and downstream counts.",
        "Write a replay plan that handles duplicates and preserves original event timestamps. Test it safely on a small sample.",
        "Create an incident report documenting impact, root cause, mitigation, verification and preventive actions."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>A daily source drops accepted rows, and activation totals drift. Build a repeatable incident investigation instead of relying on dashboard screenshots.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Monitoring · Dataflows · Ingestion</p>"
        },
        {
          "label": "Data you’ll need",
          "html": "<p>Use fictional customer identifiers and the included synthetic dataset. Never use production customer information.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Demonstrate the expected count reconciliation; isolate invalid records; verify a retry does not intentionally double business totals.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>A monitoring checklist, incident runbook and sample postmortem.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Accepted ingestion counts do not guarantee correct Profile, audience or CJA results. Test each stage rather than assuming end-to-end success.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/ingestion/quality/monitor-data-ingestion\" target=\"_blank\" rel=\"noopener noreferrer\">Monitoring data ingestion</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/dataflows/ui/monitor\" target=\"_blank\" rel=\"noopener noreferrer\">Monitoring dashboard</a>"
        }
      ],
      "quiz": {
        "question": "Ingestion succeeds, but a CJA metric is wrong. What next?",
        "options": [
          "Check field mapping, dataset inclusion, identity and reporting configuration",
          "Assume ingestion failed",
          "Delete the dataset"
        ],
        "answer": 0,
        "explanation": "Successful ingestion is only one checkpoint. Validate each downstream transformation."
      },
      "practice": [
        "Download the synthetic orders CSV and compare validation and deduplication switches.",
        "Reconcile all seven rows to accepted, invalid and duplicate counts, and compare reported revenue.",
        "Write a brief postmortem with detection, impact, root cause, mitigation and ownership."
      ]
    },
    {
      "id": "uc14",
      "title": "Journey orchestration & measurement",
      "category": "Activation",
      "level": "Advanced",
      "scenario": "An eligible shopper abandons a cart. Plan a timely, consent-aware reminder that stops when the shopper purchases, and measure only what the data can support.",
      "lab": "consent",
      "time": "3–5 hrs",
      "systems": "AEP audiences · Journey Optimizer · CJA",
      "steps": [
        "Design eligibility: cart activity, no matching subsequent purchase, suitable contact preference, frequency cap and exclusion rules.",
        "Draw a journey with entry, wait, purchase exit, decision and fallback branches. Identify how late or missing events affect each branch.",
        "If authorized and entitled, implement a test journey using only fictional profiles and approved test channels. Otherwise, simulate the journey on paper.",
        "Test qualifying, purchased, opted-out, duplicated and delayed-event scenarios. Validate that messages are not delivered to real contacts.",
        "Define observation metrics and a randomized holdout plan for a future real evaluation. Document why the practice sample cannot demonstrate causal lift."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>An eligible shopper abandons a cart. Plan a timely, consent-aware reminder that stops when the shopper purchases, and measure only what the data can support.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>AEP audiences · Journey Optimizer · CJA</p>"
        },
        {
          "label": "Data you’ll need",
          "html": "<p>Use fictional customer identifiers and the included synthetic dataset. Never use production customer information.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Every exclusion branch behaves as defined; no real communications occur. Measurement plan separates delivery, conversion and incremental impact.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>A journey flow, test matrix and measurement brief.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Do not assume all audience evaluation modes, triggers or channels are included in every entitlement. Never send test messages to real contacts.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<a href=\"https://experienceleague.adobe.com/en/docs/journey-optimizer\" target=\"_blank\" rel=\"noopener noreferrer\">Adobe Journey Optimizer documentation</a> · <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/segmentation/faq\" target=\"_blank\" rel=\"noopener noreferrer\">Audiences FAQ</a>"
        }
      ],
      "quiz": {
        "question": "Which case should prevent an abandonment reminder in this exercise?",
        "options": [
          "A shopper has already completed the relevant purchase",
          "A shopper viewed a product image",
          "The report uses linear attribution"
        ],
        "answer": 0,
        "explanation": "A purchase exit or suppression rule prevents a stale reminder; consent and frequency restrictions still apply."
      },
      "practice": [
        "Use Consent Decision Simulator to test contact eligibility and marketing permission.",
        "Draw an abandonment journey with wait, purchase exit, suppression and fallback branches.",
        "Write a five-scenario test matrix and a future holdout measurement plan."
      ]
    },
    {
      "id": "uc10",
      "title": "Personalization capstone",
      "category": "Capstone",
      "level": "Advanced",
      "scenario": "Design an end-to-end customer experience from collection to activation and measurement. Explain trade-offs and what your simulated evidence can actually prove.",
      "lab": "attribution",
      "time": "8–12 hrs",
      "systems": "Everything",
      "steps": [
        "Pick one audience from UC-05/UC-06 — e.g. \"cart abandoned, high value.\"",
        "Configure an entitled personalization service (such as Target or Journey Optimizer web channel) to deliver a decision, then use Web SDK to request and render it. For the offline version, use a local mock decision and label it as such.",
        "Generate a stretch of your own traffic — script some page visits, or browse the site yourself as different test \"personas\" using different test identities.",
        "In CJA, build a report comparing conversion behavior between the two groups.",
        "Write a one-to-two-page Architecture Decision Record: the business problem, the options you considered (evaluation mode, merge policy, attribution model), what you chose, and why."
      ],
      "fields": [
        {
          "label": "Objective",
          "html": "<p>Tie everything together into one coherent story you can present as project experience: a live personalization decision driven by a Profile/Segmentation audience, rendered through Tags/Web SDK, measured afterward in CJA — plus a written architecture decision record.</p>"
        },
        {
          "label": "Systems touched",
          "html": "<p>Everything above, integrated end to end.</p>"
        },
        {
          "label": "Data you'll need",
          "html": "<p>Your full pipeline, start to finish.</p>"
        },
        {
          "label": "Deliverable",
          "html": "<p>The ADR, a short screen recording of the personalization firing, and the CJA comparison report. This is the artifact to lead with in an interview.</p>"
        },
        {
          "label": "Validation criteria",
          "html": "<p>Demonstrate the mock or entitled decision, capture a reproducible test and separate pipeline validation from causal claims.</p>"
        },
        {
          "label": "Gotchas an architect would flag",
          "html": "<p>Treating this as \"just glue the earlier use cases together\" — the real difficulty is measuring cause and effect honestly with a tiny, self-generated dataset. Say so plainly in the ADR: name what a real A/B test would need (sample size, randomization) that this exercise doesn't have.</p>"
        },
        {
          "label": "Docs for this use case",
          "html": "<p>None new — this is the integration case. Re-read your own UC-01 through UC-09 notes instead.</p>"
        },
        {
          "label": "Stretch challenge",
          "html": "<p>Present the ADR out loud to a friend or mentor as if it were a real design review. Note exactly where you got challenged, and revise it.</p>"
        }
      ],
      "quiz": {
        "question": "Can a small, unrandomized practice dataset establish causal lift?",
        "options": [
          "Yes, if conversion increases",
          "Yes, if a dashboard is published",
          "No; use it to validate the pipeline, not causal impact"
        ],
        "answer": 2,
        "explanation": "Causal claims need a suitable experiment and enough evidence. A simulated pipeline proves implementation, not business lift."
      },
      "practice": [
        "Generate a synthetic event, simulate consent/eligibility and create a fictional personalization decision.",
        "Use Attribution Explorer to demonstrate a measurement choice; record why this does not establish lift.",
        "Write a short architecture decision record: problem, options, choice, risks, evidence and next validation steps."
      ]
    }
  ],
  "references": [
    {
      "id": "howto",
      "title": "How to use this playbook",
      "html": "<p class=\"lede\">Learn through business scenarios, not feature lists. Each case includes a problem, architecture context, a local practice challenge, a platform implementation checklist, validation criteria, deliverable and knowledge check.</p><div class=\"grid-2\"><div class=\"card\"><h3>Start with a scenario</h3><p>Choose an area you want to understand, explore the relevant local lab and write down your reasoning. No Adobe account is required for the simulations.</p></div><div class=\"card\"><h3>Build and validate</h3><p>Use an authorized development sandbox for real platform implementation. Mark implementation complete only after testing the actual workflow and producing evidence.</p></div></div><div class=\"callout tip\"><b>Independent project</b>Work through the 14 use cases in learning order, or search for a particular concept. Use official documentation to verify all current platform details and entitlements.</div>"
    },
    {
      "id": "arch",
      "title": "Architecture, past the basics",
      "html": "\n        <p class=\"lede\">You've heard \"AEP centralizes data and powers real-time personalization.\" True, and useless in a design review. Here's the layer underneath — the part that actually determines whether your implementation survives contact with a second data source.</p>\n\n        <h3>XDM: three layers that get flattened into one word</h3>\n        <div class=\"card\">\n          <p><b>Class</b> defines behavior, not fields. There are really only two you'll use constantly: <code>XDM ExperienceEvent</code> (time-series, immutable, one row per interaction) and <code>XDM Individual Profile</code> (record, mutable, one row per identity). Everything else — B2B classes, custom classes — is a variant you'll rarely touch as an implementer. The class is what makes a schema eligible for Real-Time Customer Profile in the first place.</p>\n          <p><b>Field group</b> is the reusable slab of fields you bolt onto a class — Commerce Details, Web Details, Loyalty Details. The discipline that separates a junior schema from an architect's schema: never fork an out-of-the-box field group to add one custom field. You lose every future Adobe update to that field group and end up with an orphaned near-duplicate. Add a <em>separate</em> custom field group instead.</p>\n          <p><b>Data type</b> is the reusable nested object shape (an address, a device object) that field groups compose from. Most people never author one directly — you'll notice them when you're deciding whether a field belongs at the top level or nested.</p>\n        </div>\n\n        <div class=\"callout\"><b>The trap</b>\"Namespace\" means two unrelated things in this ecosystem, and Adobe's own docs warn about it. <b>XDM namespace</b> is about field ownership inside a schema (which vendor or tenant defined this field, so <code>mobilePhone</code> in the standard <code>xdm:</code> namespace and your own <code>mobilePhone</code> in your tenant namespace can coexist without colliding). <b>Identity namespace</b> (Identity Service) is a completely different concept: it labels a value — email, CRM ID, ECID — for the identity graph. Say \"identity namespace\" when you mean the second one, always, or you will confuse every senior engineer in the room.</div>\n\n        <h3>Identity fields, primary vs secondary</h3>\n        <div class=\"card\">\n          <p>Eligible fields can be designated identities; in a conventional Profile-enabled schema, a field or identity map supplies the <b>primary identity</b> when the schema is enabled for Profile — that's the field identifies the record for processing. Other designated identities can be <b>secondary</b>. When you use an Adobe-authored field group (Web Details, ECID identity, etc.) it usually already ships with its own primary identity wired up — architects get burned when they mark a second field primary on top of it. Rule of thumb: your primary key in the source system (CRM ID, loyalty ID, ECID for anonymous web) is the primary identity candidate; email, phone, device ID ride along as secondary.</p>\n        </div>\n\n        <h3>Real-Time Customer Profile: fragments, merge policies, union schema</h3>\n        <div class=\"card\">\n          <p>Nothing in AEP stores \"the profile.\" What's stored is <b>profile fragments</b> — one per primary identity, per dataset. A merge policy is the rule that decides, when two fragments disagree (one dataset says \"single,\" another says \"married\"), which one wins. There are two resolution strategies you need to be able to name in an interview: <b>dataset precedence</b> (an explicit ranked list of dataset IDs — highest-ranked dataset wins any conflicting field) and <b>timestamp-ordered</b> (most-recently-updated fragment wins, field by field). Precedence is what you reach for when one system is simply more trustworthy (your CRM beats a scraped enrichment feed); timestamp-ordering is what you reach for when recency itself is the signal (last known address should always win, whoever supplied it).</p>\n          <p>The <b>union schema</b> is the merged view across every schema class-compatible dataset in your org — it's what lets Segment Builder show you fields from datasets you didn't personally create. A default merge policy is configured per schema class, and only one merge policy can be active on the Edge for a sandbox at a time — that constraint alone should shape how many merge policies you actually build.</p>\n        </div>\n\n        <h3>Segmentation: three evaluation modes, and why the difference matters</h3>\n        <div class=\"grid-3\">\n          <div class=\"card\"><h3>Batch</h3><p>Runs on a schedule against the full profile store. Scheduled rather than instant. Use for lifecycle segments — \"lapsed 90-day customer\" doesn't need to be real time.</p></div>\n          <div class=\"card\"><h3>Streaming</h3><p>Evaluates as new data lands in the profile store, for eligible audience definitions. Use for \"cart abandoned in the last hour\" style triggers feeding a journey.</p></div>\n          <div class=\"card\"><h3>Edge</h3><p>Evaluates directly on the Edge Network against a single active merge policy, for eligible edge use cases. This is what powers an in-session personalization decision on the same pageview that triggered it.</p></div>\n        </div>\n        <p>An architect's decision isn't \"which is best\" — it's matching the evaluation mode to the latency the use case actually needs, because streaming and edge segmentation both carry stricter guardrails (event throughput limits, a single edge-active merge policy) than batch.</p>\n\n        <h3>Tags (formerly Launch): the mental model that survives any UI redesign</h3>\n        <div class=\"card\">\n          <p>Think of a Tags property as an operating system and extensions as installed apps — that's Adobe's own framing, and it's the right one. The <b>Core</b> extension and <b>Web SDK</b> extension are almost always both present. Every rule is <b>event → conditions → actions</b>, full stop; the sophistication is entirely in how you populate conditions and actions, and in your data elements. A <b>data element</b> is a named, reusable pointer to a value — a CSS selector, a JS variable, a cookie, a query-string param, or (most powerfully) a walk into <code>window.adobeDataLayer</code> using custom JS. The architect-level habit: build a small library of data elements that mirror your XDM schema field names, so mapping inside the Web SDK extension's \"Send Event\" action becomes mechanical instead of improvised per rule.</p>\n          <p>Properties live inside <b>environments</b> — development, staging, production — each pointing at its own library build and (usually) its own datastream, so you can test an XDM change without touching what's live. Never edit rules directly against production in front of a client; build in dev, publish a library, promote.</p>\n        </div>\n\n        <h3>Web SDK vs Tags vs Alloy: the naming knot</h3>\n        <div class=\"card\">\n          <p>These are related but distinct components. <b>alloy.js</b> is the actual open-source client-side library (repo name: <code>adobe/alloy</code>) — it will sync identities, send XDM events to the Edge Network, and fetch personalization, with zero dependency on Tags. The <b>Web SDK tag extension</b> is a thin configuration wrapper that lets you deploy and configure alloy.js from inside a Tags property instead of hand-writing the initialization script. <b>Tags</b> is the delivery mechanism (formerly Adobe Launch) — the rule engine and publishing pipeline that ships the library to the browser. You can study the open-source library locally; actual Edge Network requests require the appropriate configuration and entitlements. Tags is optional for deploying Web SDK.</p>\n        </div>\n\n        <h3>Query Service vs Data Distiller — the distinction that shows up on every architecture diagram</h3>\n        <table>\n          <tr><th>Query Service (ad hoc)</th><th>Data Distiller (add-on)</th></tr>\n          <tr><td>Exploration, validation, quick joins</td><td>Production-grade transformation, enrichment, feature pipelines</td></tr>\n          <tr><td>Results are not persisted to the data lake</td><td>Results are written back as derived datasets</td></tr>\n          <tr><td>Interactive execution limits apply</td><td>Scheduled execution with distinct limits</td></tr>\n          <tr><td>Read-only against your datasets</td><td>Can write, upsert, and build the accelerated store for fast dashboards</td></tr>\n        </table>\n        <p>Query capabilities and limits depend on your product entitlements. Data Distiller is the metered add-on that turns it from a SQL notebook into a real batch-transform engine — this is the tool an architect reaches for when \"just build a segment\" isn't expressive enough (e.g. \"customers whose average order value dropped 20%+ month over month\").</p>\n\n        <h3>CJA: the conceptual trap that costs people weeks</h3>\n        <div class=\"card\">\n          <p>New AEP people bring their Adobe Analytics mental model into CJA and it breaks immediately, because CJA has no report suites. It has two layers doing very different jobs: a <b>Connection</b> decides <em>which raw AEP datasets are even visible</em> to CJA (you can combine web, app, call-center, and CRM datasets into one connection). A <b>Data View</b> sits on top of a connection and decides <em>how those fields get interpreted</em> for reporting — attribution model, visit timeout, which fields become dimensions vs metrics, inclusion/exclusion rules. The same connection can back several data views with completely different attribution settings; none of it mutates the underlying data, which is exactly why you can run \"what if we used last-touch instead of linear attribution\" as a five-minute experiment instead of a re-ingestion project.</p>\n          <p>CJA stitching can associate anonymous and authenticated events under a person identifier for analysis. Depending on the stitching method and entitlement, it may use field-based or graph-based logic; it is not automatically equivalent to Profile merging.</p>\n        </div>\n\n        <h3>Metrics you'll be asked to defend the difference between</h3>\n        <table>\n          <tr><th>Calculated metric</th><th>Derived field</th></tr>\n          <tr><td>A formula built <em>from existing metrics</em> (e.g. Revenue ÷ Orders = AOV)</td><td>A new <em>dimension or event-level value</em> computed from raw fields (e.g. bucket order value into \"small/medium/large\")</td></tr>\n          <tr><td>Lives at the metrics layer, usable in a freeform table column</td><td>Lives at the dimension layer, usable as a breakdown, filter, or segment</td></tr>\n          <tr><td>Reusable components; check current limits</td><td>Defined once inside a data view, reusable across every workspace built on it</td></tr>\n        </table>\n\n        <div class=\"callout\"><b>Say this in an interview, not \"it centralizes data\"</b>\"AEP's value isn't storage, it's that consistent identity design and a shared XDM contract let Profile, Segmentation, Data Distiller, and CJA all reason about the same customer without four separate re-ingestions. The architecture work is entirely in the schema and identity decisions made on day one — everything downstream inherits those decisions whether you meant it to or not.\"</div>\n      <h3>Current reference: preventing graph collapse</h3><div class=\"card\"><p>Design identity linking separately from attribute resolution. Identity graph linking rules support namespace priority and uniqueness constraints to help manage unintended graph associations. Use the official <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/identity/features/identity-graph-linking-rules/overview\" target=\"_blank\" rel=\"noopener noreferrer\">identity graph linking rules overview</a>, then work through <a href=\"#uc11\">UC-11</a>.</p></div>"
    },
    {
      "id": "docmap",
      "title": "The documentation map",
      "html": "\n        <p class=\"lede\">Experience League is enormous and unevenly organized. Here's the subset that actually matters, grouped the way you'll reach for it — not the way Adobe's nav groups it.</p>\n\n        <h3>Adobe Experience Platform core</h3>\n        <ul class=\"linklist\">\n          <li><span class=\"tag\">Architecture</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/landing/home\" target=\"_blank\" rel=\"noopener noreferrer\">Experience Platform overview</a><small>Start-of-day reference, not a tutorial — bookmark for the left-rail nav into every sub-service.</small></div></li>\n          <li><span class=\"tag\">Architecture</span><div><a href=\"https://experienceleague.adobe.com/en/docs/blueprints-learn/architecture/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Architecture blueprints &amp; use-case patterns</a><small>Official reference architecture diagrams — the exact things you'd whiteboard in a design review.</small></div></li>\n          <li><span class=\"tag\">XDM</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/home\" target=\"_blank\" rel=\"noopener noreferrer\">XDM System overview</a><small>Classes, field groups, data types, relational schemas — the full model.</small></div></li>\n          <li><span class=\"tag\">XDM</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/composition\" target=\"_blank\" rel=\"noopener noreferrer\">Basics of schema composition</a><small>Record vs time-series behavior, identity maps — read this before you design your first schema, not after.</small></div></li>\n          <li><span class=\"tag\">XDM</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/best-practices\" target=\"_blank\" rel=\"noopener noreferrer\">Best practices for data modeling</a><small>Primary vs secondary identity, constrained fields, validation. The \"don't do this\" list, written by Adobe.</small></div></li>\n          <li><span class=\"tag\">XDM</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/xdm/schema/namespaces\" target=\"_blank\" rel=\"noopener noreferrer\">Namespacing in XDM</a><small>The field-ownership meaning of \"namespace,\" disambiguated from identity namespace.</small></div></li>\n          <li><span class=\"tag\">Identity</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/identity/identity-and-profile\" target=\"_blank\" rel=\"noopener noreferrer\">Identity Service vs Real-Time Customer Profile</a><small>The relationship diagram every architect draws from memory eventually — might as well be accurate from day one.</small></div></li>\n          <li><span class=\"tag\">Profile</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/home\" target=\"_blank\" rel=\"noopener noreferrer\">Real-Time Customer Profile overview</a><small>Fragments, union schema, the whole merge story.</small></div></li>\n          <li><span class=\"tag\">Profile</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/merge-policies/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Merge policies overview</a><small>Precedence vs timestamp-ordered, worked through carefully.</small></div></li>\n          <li><span class=\"tag\">Profile</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/profile/guardrails\" target=\"_blank\" rel=\"noopener noreferrer\">Default guardrails for Profile &amp; segmentation</a><small>The numbers that will eventually block a design — read before you promise a client anything.</small></div></li>\n          <li><span class=\"tag\">Segmentation</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/segmentation/faq\" target=\"_blank\" rel=\"noopener noreferrer\">Audiences FAQ</a><small>Externally generated audiences, enrichment attributes, edge cases you'll actually hit.</small></div></li>\n          <li><span class=\"tag\">Ingestion</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/ingestion/home\" target=\"_blank\" rel=\"noopener noreferrer\">Data ingestion overview</a><small>Every batch and streaming pattern in one table, plus where Data Prep fits.</small></div></li>\n          <li><span class=\"tag\">Ingestion</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/sources/ui-tutorials/dataflow/cloud-storage\" target=\"_blank\" rel=\"noopener noreferrer\">Configure a cloud-storage batch dataflow</a><small>The actual click-path for UC-04.</small></div></li>\n          <li><span class=\"tag\">Destinations</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/destinations/home\" target=\"_blank\" rel=\"noopener noreferrer\">Destinations overview</a><small>People, accounts, and prospect audience activation in one place.</small></div></li>\n          <li><span class=\"tag\">Destinations</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/destinations/destination-types\" target=\"_blank\" rel=\"noopener noreferrer\">Destination types &amp; categories</a><small>Streaming vs batch vs file-based — matters for UC-06.</small></div></li>\n          <li><span class=\"tag\">Query</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/query/ui/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Query Service UI guide</a><small>Where the Query Editor lives and how Data Distiller capabilities surface in it.</small></div></li>\n          <li><span class=\"tag\">Query</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/query/troubleshooting-guide\" target=\"_blank\" rel=\"noopener noreferrer\">Query Service &amp; Data Distiller FAQ</a><small>The exact \"what's the difference\" answer, from Adobe, with the guardrail numbers.</small></div></li>\n        </ul>\n\n        <h3>Tags &amp; Web SDK</h3>\n        <ul class=\"linklist\">\n          <li><span class=\"tag\">Tags</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/tags/home\" target=\"_blank\" rel=\"noopener noreferrer\">Tags overview</a><small>The \"operating system + apps\" framing, official version.</small></div></li>\n          <li><span class=\"tag\">Tags</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/tags/ui/extensions/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Extensions overview</a><small>How extensions add data elements/actions to your property — read before installing your fifth extension blind.</small></div></li>\n          <li><span class=\"tag\">Web SDK</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/collection/js/js-overview\" target=\"_blank\" rel=\"noopener noreferrer\">Web SDK JavaScript library (alloy.js) overview</a><small>The standalone-library path, no Tags required.</small></div></li>\n          <li><span class=\"tag\">Web SDK</span><div><a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/collection/home\" target=\"_blank\" rel=\"noopener noreferrer\">Data collection overview</a><small>Datastreams as the router between the Edge Network and every downstream solution.</small></div></li>\n          <li><span class=\"tag\">Tutorial</span><div><a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Implement Adobe Experience Cloud with Web SDK (Luma tutorial)</a><small>The single most important link in this document — see the dedicated section below.</small></div></li>\n          <li><span class=\"tag\">Debugging</span><div><a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/tags-configuration/validate-with-debugger\" target=\"_blank\" rel=\"noopener noreferrer\">Validate with Experience Platform Debugger</a><small>Chrome/Firefox extension for inspecting the XDM payload leaving the browser.</small></div></li>\n          <li><span class=\"tag\">Debugging</span><div><a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/tags-configuration/validate-with-assurance\" target=\"_blank\" rel=\"noopener noreferrer\">Validate with Experience Platform Assurance</a><small>Edge Trace — what happens to the event after it leaves the browser.</small></div></li>\n          <li><span class=\"tag\">Open source</span><div><a href=\"https://github.com/adobe/alloy\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/adobe/alloy</a><small>The actual alloy.js source. Worth skimming the README once, even if you never open a PR.</small></div></li>\n          <li><span class=\"tag\">Open source</span><div><a href=\"https://github.com/adobe/reactor-extension-alloy\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/adobe/reactor-extension-alloy</a><small>Source for the Web SDK tag extension itself — useful when a Tags setting's behavior is ambiguous in the UI.</small></div></li>\n        </ul>\n\n        <h3>Customer Journey Analytics</h3>\n        <ul class=\"linklist\">\n          <li><span class=\"tag\">CJA</span><div><a href=\"https://experienceleague.adobe.com/en/docs/customer-journey-analytics\" target=\"_blank\" rel=\"noopener noreferrer\">Customer Journey Analytics documentation home</a><small>Connections, data views, stitching, components, content analytics — the full tree.</small></div></li>\n          <li><span class=\"tag\">CJA</span><div><a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-connections/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Connections overview</a><small>What determines field availability before you even open a data view.</small></div></li>\n          <li><span class=\"tag\">CJA</span><div><a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/data-views\" target=\"_blank\" rel=\"noopener noreferrer\">Data views overview</a><small>Non-destructive, retroactive, multiple views per connection — the core mental model.</small></div></li>\n          <li><span class=\"tag\">CJA</span><div><a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/create-dataview\" target=\"_blank\" rel=\"noopener noreferrer\">Create or edit a data view</a><small>The click-path, including derived fields and component limits.</small></div></li>\n          <li><span class=\"tag\">CJA</span><div><a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-components/apply-create-metrics\" target=\"_blank\" rel=\"noopener noreferrer\">Metrics in Analysis Workspace</a><small>Standard vs calculated metrics, and how they behave once dragged into a table.</small></div></li>\n          <li><span class=\"tag\">CJA</span><div><a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/cja-dataviews/component-reference\" target=\"_blank\" rel=\"noopener noreferrer\">Standard component reference</a><small>Every out-of-the-box dimension/metric, including B2B Edition components.</small></div></li>\n          <li><span class=\"tag\">Use case</span><div><a href=\"https://experienceleague.adobe.com/en/docs/blueprints-learn/architecture/use-case-patterns/analysis-patterns/customer-analytics-insight-generation\" target=\"_blank\" rel=\"noopener noreferrer\">Customer analytics &amp; insight generation blueprint</a><small>The architecture pattern UC-09 is modeled on.</small></div></li>\n          <li><span class=\"tag\">Release notes</span><div><a href=\"https://experienceleague.adobe.com/en/docs/analytics-platform/using/releases/doc-changes\" target=\"_blank\" rel=\"noopener noreferrer\">CJA documentation updates</a><small>Skim monthly — component limits and attribution options move fast.</small></div></li>\n        </ul>\n\n        <h3>Learning paths &amp; certification</h3>\n        <ul class=\"linklist\">\n          <li><span class=\"tag\">Course</span><div><a href=\"https://experienceleague.adobe.com/en/courses/aep-data-architect-engineer\" target=\"_blank\" rel=\"noopener noreferrer\">Get started with AEP for data architects and data engineers</a><small>Adobe's own free hands-on course — schemas, ingestion, Query Service, in order.</small></div></li>\n          <li><span class=\"tag\">Course</span><div><a href=\"https://experienceleague.adobe.com/en/courses/ajo-engineer-data-for-intelligent-journey-activation\" target=\"_blank\" rel=\"noopener noreferrer\">AJO Engineer: data for intelligent journey activation</a><small>Adjacent to your three tools, useful once you touch activation-side journeys.</small></div></li>\n          <li><span class=\"tag\">Certification</span><div><a href=\"https://certification.adobe.com/certifications/learn-more\" target=\"_blank\" rel=\"noopener noreferrer\">Adobe Digital Experience certification overview</a><small>Professional → Expert → Master tiers; see the roadmap section below for a suggested order.</small></div></li>\n        </ul>\n      "
    },
    {
      "id": "luma",
      "title": "The Luma reference build — Adobe's own e-commerce implementation",
      "html": "\n        <p class=\"lede\">Adobe provides a reference e-commerce implementation. It's called <b>Luma</b> — a fictional retail storefront that Adobe maintains specifically to teach implementation, and it's the backbone of the official <a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/implement-web-sdk/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Implement Adobe Experience Cloud with Web SDK</a> tutorial. This is the closest thing to \"how Adobe would build it\" that exists publicly.</p>\n\n        <div class=\"card\">\n          <h3>What Luma actually gives you</h3>\n          <p>A live retail site with a real data layer, wired to walk you through: creating your own Tags property against Luma, configuring datastreams/schemas/identity namespaces from scratch, then layering in AEP-based apps (Real-Time CDP, Journey Optimizer, CJA), Analytics, Target, and Audience Manager as optional lessons. It's built so you're not just clicking through a wizard — you configure the same decisions a client engagement would ask of you: which fields are identities, which merge policy applies, how personalization renders without flicker.</p>\n          <p>There's also an older, explicitly deprecated Luma tutorial (<a href=\"https://experienceleague.adobe.com/en/docs/platform-learn/implement-in-websites/overview\" target=\"_blank\" rel=\"noopener noreferrer\">Implement in Websites with Tags</a>) built on legacy JS libraries — skip it, Adobe's own docs say to use the Web SDK version instead. Don't burn hours on the old one by accident; the URLs look similar.</p>\n        </div>\n\n        <div class=\"card\">\n          <h3>The purchase-propensity extension</h3>\n          <p>Adobe also publishes a <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/data-science-workspace/models-recipes/create-luma-data\" target=\"_blank\" rel=\"noopener noreferrer\">Luma purchase-propensity model tutorial</a> with a downloadable assets bundle (schema definitions, sample web data, an EDA notebook) and a related <a href=\"https://experienceleague.adobe.com/en/docs/experience-platform/rtcdp/use-cases/personalization-insights-engagement/use-cases-luma\" target=\"_blank\" rel=\"noopener noreferrer\">intelligent re-engagement use case</a> built on the same dataset. If you want a second, already-shaped dataset beyond your own Luma exercise data, this is it — and it's Adobe's own data, so the field names match what the tutorials teach.</p>\n        </div>\n\n        <div class=\"callout tip\"><b>How to use Luma if you don't want to wait for a decision</b>You don't need to follow the tutorial lesson-for-lesson to get value from it. The fastest path: (1) do the Web SDK + Tags + datastream setup lessons for real, in your own account, against the real Luma site; (2) once your property is live and sending events, stop following the script and start asking \"what would break if I added a second channel here\" — then go build that yourself. That divergence point is where UC-01 through UC-03 in this playbook pick up.</div>\n\n        <div class=\"callout\"><b>What Luma can't teach you</b>It's a single-tenant, single-channel demo site. It won't show you multi-source identity conflicts, merge-policy disagreements, or the CJA side of the same data — because there's only one clean data source. That gap is exactly what UC-02 through UC-09 exist to fill, using your own test site and the datasets below instead of Luma's.</div>\n      "
    },
    {
      "id": "datasets",
      "title": "Where to get practice data",
      "html": "<div class=\"callout tip\"><b>Start with included synthetic data</b>The <a href=\"#lab-data\">Data Quality &amp; Reconciliation lab</a> offers a downloadable CSV with fictional orders, duplicate IDs and invalid rows. The <a href=\"#lab-xdm\">XDM Event Builder</a> provides a downloadable fictional event payload. No account is needed.</div>\n        <p class=\"lede\">Luma gives you clean, single-source data. Real engagements never look like that. The point of pulling in outside datasets is to practice the messy part — reshaping someone else's columns into an XDM schema, and forcing an identity-stitching decision across sources that don't share a key format.</p>\n\n        <h3>Clickstream &amp; event data (for ExperienceEvent schemas)</h3>\n        <ul class=\"linklist\">\n          <li><span class=\"tag\">Real, large</span><div><span class=\"dataset-name\">eCommerce behavior data from a multi-category store (Kaggle)</span><small>Real anonymized view/cart/purchase events from an actual store, tens of millions of rows — trim it, don't ingest all of it into a dev sandbox.</small></div></li>\n          <li><span class=\"tag\">Real</span><div><span class=\"dataset-name\">Retailrocket ecommerce dataset (Kaggle)</span><small>Web events plus item properties and a category tree — good for a Product schema alongside your ExperienceEvent schema.</small></div></li>\n          <li><span class=\"tag\">Synthetic</span><div><span class=\"dataset-name\">E-commerce clickstream &amp; transaction dataset (Kaggle)</span><small>Smaller and synthetic — easier to eyeball while you're first mapping fields to XDM.</small></div></li>\n          <li><span class=\"tag\">GA4 / BigQuery</span><div><a href=\"https://developers.google.com/analytics/bigquery/web-ecommerce-demo-dataset\" target=\"_blank\" rel=\"noopener noreferrer\">Google Merchandise Store GA4 sample dataset</a><small>Free via BigQuery's sandbox mode — real (obfuscated) GA4 event export schema, useful as a second \"shape\" of event data to reconcile against your XDM ExperienceEvent design.</small></div></li>\n        </ul>\n\n        <h3>Relational / identity-stitching data (for Profile + batch ingestion)</h3>\n        <ul class=\"linklist\">\n          <li><span class=\"tag\">Multi-table</span><div><span class=\"dataset-name\">Curated industry datasets index (GitHub)</span><small>Points to Olist (Brazilian marketplace, 9 relational tables), UCI Online Retail, Instacart, and a dozen more — pick two with incompatible ID schemes on purpose.</small></div></li>\n          <li><span class=\"tag\">Deliberately messy</span><div><span class=\"dataset-name\">Customer 360 (Kaggle)</span><small>Simulates a real B2C data ecosystem end to end — CRM profiles, orders, support tickets, 2M clickstream events — with intentional duplicates, missing fields, and inconsistent formatting baked in. This is the single best dataset here for UC-03's identity-resolution exercise, precisely because it's dirty.</small></div></li>\n          <li><span class=\"tag\">Multi-table synthetic</span><div><span class=\"dataset-name\">E-commerce transactions + clickstream (Kaggle)</span><small>Customers, products, sessions, events, orders, and reviews as separate tables — a clean stand-in for \"CRM export + web events\" if you want less cleanup than Customer 360.</small></div></li>\n        </ul>\n\n        <div class=\"callout tip\"><b>The actual exercise, not just \"download a CSV\"</b>Pick one clickstream dataset and one relational/CRM-style dataset that were never designed to join. For synthetic practice data only, design a deterministic shared test key such as a fictional loyalty ID; do not infer real identities from fuzzy matches, document the mismatch you found, and decide — as an architect — whether that key is trustworthy enough to be a <em>primary</em> identity or only a <em>secondary</em> one. That decision, written down with your reasoning, is a portfolio artifact. A clean join is not.</div>\n\n        <div class=\"callout\"><b>Ingestion scale, sanity check</b>Dev sandboxes have real guardrails. Don't batch-ingest a 40M-row Kaggle file into a shared dev sandbox — sample it down (100k–500k rows is plenty to prove every pattern in this playbook) and say so explicitly in your portfolio notes; \"I downsampled deliberately\" reads as senior judgment, not as a shortcut.</div>\n      "
    },
    {
      "id": "env",
      "title": "Your practice environment",
      "html": "\n        <p class=\"lede\">Use a dedicated, authorized development environment for real platform exercises. If you have no Adobe access, start with the local simulations and synthetic data in the Practice Lab.</p>\n\n        <div class=\"grid-2\">\n          <div class=\"card\">\n            <h3>1. A test site you fully control</h3>\n            <p>Static hosting is enough — GitHub Pages, Netlify, or Vercel, all free. Build (or fork) a small multi-page storefront: home, category, product detail, cart, checkout-confirmation. That page structure alone forces every event type you'll need: page view, product view, cart add, purchase. This is where UC-01 happens.</p>\n          </div>\n          <div class=\"card\">\n            <h3>2. A Tags property against that site</h3>\n            <p>The Web SDK library is open source. Sending data to Adobe services requires properly configured, authorized access to the relevant products, datastreams and schemas. Build the property in a <em>development</em> environment first, always.</p>\n          </div>\n        </div>\n        <div class=\"grid-2\">\n          <div class=\"card\">\n            <h3>3. A dedicated dev sandbox</h3>\n            <p>Ask for (or self-provision, if you have sandbox admin rights) a development sandbox separate from any client work — sandboxes are isolated by design, with a reset feature, specifically so you can break things. Never run these exercises inside a client's production or shared QA sandbox.</p>\n          </div>\n          <div class=\"card\">\n            <h3>4. If you ever need a fully personal sandbox</h3>\n            <p>Platform access depends on licensing and administrator provisioning. Look for current training opportunities, including Adobe's <a href=\"https://experienceleaguecommunities.adobe.com/t5/adobe-experience-platform/unlock-foundational-adobe-experience-platform-skills-join-the/td-p/782423\" target=\"_blank\" rel=\"noopener noreferrer\">\"Unlock Foundational AEP Skills\"</a> program. Check current availability and eligibility; access is not guaranteed.</p>\n          </div>\n        </div>\n\n        <h3>Tooling that separates an implementer from an architect</h3>\n        <table>\n          <tr><th>Tool</th><th>What it's for</th></tr>\n          <tr><td><b>Experience Platform Debugger</b> (Chrome/Firefox extension)</td><td>Inspects what your browser is actually sending — replace a live tag property with your dev one on the fly, verify the XDM event shape before it even leaves the page.</td></tr>\n          <tr><td><b>Experience Platform Assurance</b> (Edge Trace)</td><td>Follows the event <em>after</em> it leaves the browser — what the Edge Network did with it, which services it fanned out to.</td></tr>\n          <tr><td><b>Postman</b></td><td>For every API-driven exercise (Schema Registry, Sandbox API, Segmentation API) — build one collection per use case and keep it in your portfolio repo.</td></tr>\n          <tr><td><b>A git repo</b></td><td>Not optional. See the portfolio structure in the job-readiness section — this is what you actually show in an interview.</td></tr>\n        </table>\n\n        <div class=\"callout\"><b>Guardrail you'll hit fast</b>Sandbox entitlements depend on your license. For API work, follow the current Adobe authentication guidance and use authorized OAuth Server-to-Server credentials. If Postman calls fail with an auth error before you've even touched your use case, check the credential type first — this is the single most common \"why doesn't this work\" support-thread pattern.</div>\n      "
    },
    {
      "id": "roadmap",
      "title": "Suggested 10-week roadmap",
      "html": "<p class=\"lede\">Adapt the schedule to your experience and access. Each week should produce an artifact you can explain. Local simulations and real platform exercises are distinct.</p><table><tr><th>Week</th><th>Focus</th><th>Scenarios</th><th>Artifact</th></tr><tr><td>1</td><td>Collection</td><td><a href=\"#uc01\">UC01</a> </td><td>Event specification and test payload</td></tr><tr><td>2</td><td>XDM</td><td><a href=\"#uc02\">UC02</a> </td><td>Schema mapping and versioning decision</td></tr><tr><td>3</td><td>Identity</td><td><a href=\"#uc03\">UC03</a> <a href=\"#uc11\">UC11</a> </td><td>Merge and graph test matrix</td></tr><tr><td>4</td><td>Ingestion</td><td><a href=\"#uc04\">UC04</a> </td><td>Batch/stream flow and reconciliation</td></tr><tr><td>5</td><td>Audiences</td><td><a href=\"#uc05\">UC05</a> </td><td>Eligibility criteria and evaluation rationale</td></tr><tr><td>6</td><td>Activation</td><td><a href=\"#uc06\">UC06</a> <a href=\"#uc14\">UC14</a> </td><td>Mapping and journey design</td></tr><tr><td>7</td><td>Governance</td><td><a href=\"#uc07\">UC07</a> <a href=\"#uc12\">UC12</a> </td><td>Consent test matrix and release checks</td></tr><tr><td>8</td><td>Query & incident response</td><td><a href=\"#uc08\">UC08</a> <a href=\"#uc13\">UC13</a> </td><td>Transformation and incident runbook</td></tr><tr><td>9</td><td>Analytics</td><td><a href=\"#uc09\">UC09</a> </td><td>Metric and attribution comparison</td></tr><tr><td>10</td><td>Capstone</td><td><a href=\"#uc10\">UC10</a> </td><td>Architecture decision record and demo</td></tr></table><div class=\"callout tip\"><b>Practice consistently</b>Interleave two or three <a href=\"#drills\">skill drills</a> each week.</div>"
    },
    {
      "id": "jobready",
      "title": "Interview & portfolio readiness",
      "html": "\n        <p class=\"lede\">\"Five to six years of experience\" reads, in an interview, as fluency with trade-offs and scars — not as a longer list of features you can name. Here's how to package what you just built so it reads that way.</p>\n\n        <h3>Questions worth rehearsing out loud, per tool</h3>\n        <div class=\"grid-3\">\n          <div class=\"card\">\n            <h3>AEP</h3>\n            <p>\"Walk me through how you'd design a schema for a client with web, app, and POS data.\" \"When would you choose dataset precedence over timestamp-ordered merge?\" \"What's the difference between Query Service and Data Distiller, and when do you upgrade to the latter?\"</p>\n          </div>\n          <div class=\"card\">\n            <h3>Tags / Web SDK</h3>\n            <p>\"How do you structure rules and data elements so a second developer can maintain them?\" \"Walk me through debugging a rule that fires twice.\" \"How do you handle consent without breaking downstream personalization?\"</p>\n          </div>\n          <div class=\"card\">\n            <h3>CJA</h3>\n            <p>\"Explain connections vs. data views to someone who's only used Adobe Analytics.\" \"When would you build a second data view instead of editing the first one?\" \"What's the difference between a calculated metric and a derived field, concretely?\"</p>\n          </div>\n        </div>\n\n        <h3>Framing the use cases as project experience</h3>\n        <div class=\"card\">\n          <p>Use a light STAR structure, but lead with the decision, not the task: <b>\"In my simulated commerce implementation, I compared between dataset-precedence and timestamp-ordered merge policies for a client with both a CRM and a web channel [Situation/Task]. I built both, compared sample profiles, and found the CRM was more trustworthy for demographic fields but web was more current for consent status [Action]. I documented one supported policy per use case, the trade-offs, and the checks for each [Result].\"</b> Describe practice projects explicitly as simulations, not client experience. Claim only what you actually built and validated.</p>\n        </div>\n\n        <h3>Portfolio repo structure</h3>\n        <table>\n          <tr><th>Folder</th><th>Contents</th></tr>\n          <tr><td><code>/schemas</code></td><td>Every exported XDM schema JSON, one file per schema, named by use case.</td></tr>\n          <tr><td><code>/tags</code></td><td>Sanitized Tags rule configuration, plus your naming-convention doc from UC-07.</td></tr>\n          <tr><td><code>/sql</code></td><td>Every Data Distiller / Query Service query, commented, one file per drill or use case.</td></tr>\n          <tr><td><code>/cja</code></td><td>Data view configs (screenshots are fine where there's no clean export) and the metric-discrepancy write-up.</td></tr>\n          <tr><td><code>/decision-records</code></td><td>One markdown file per use case's \"gotchas\" reflection, plus the UC-10 ADR in full.</td></tr>\n          <tr><td><code>/postman</code></td><td>One collection per API-driven exercise.</td></tr>\n          <tr><td><code>README.md</code></td><td>One paragraph per use case, linking to its artifacts — this is what a recruiter or hiring manager actually skims.</td></tr>\n        </table>\n\n        <h3>Certification path, in order</h3>\n        <p>Certifications don't substitute for the use cases above, but they're a fast, external signal once you have the underlying skill. A sensible order: <b>AEP Architect (Professional)</b> → <b>Real-Time CDP / CJA (Business Practitioner or Developer, matching your track)</b> → <b>Expert-level</b> once you have real client hours logged. See the <a href=\"https://certification.adobe.com/certifications/learn-more\" target=\"_blank\" rel=\"noopener noreferrer\">certification tier overview</a> for exact current exam names — Adobe reshuffles these periodically.</p>\n      "
    },
    {
      "id": "glossary",
      "title": "Glossary & commonly confused terms",
      "html": "\n        <p class=\"lede\">Adobe renames things often enough that even people with real project experience mix up old and new names. Here's a quick-reference so you don't get tripped up by terminology instead of substance.</p>\n\n        <h3>Rebrand history worth knowing</h3>\n        <table>\n          <tr><th>Old name</th><th>Current name</th><th>Note</th></tr>\n          <tr><td>Dynamic Tag Management (DTM)</td><td>—</td><td>Legacy, pre-Launch. You'll never touch this, but people say \"DTM\" out of habit.</td></tr>\n          <tr><td>Adobe Launch</td><td>Tags (Adobe Experience Platform Data Collection)</td><td>Same product, same extension marketplace, new name inside the Data Collection UI.</td></tr>\n          <tr><td>Visitor.js / AT.js / DIL.js / AppMeasurement.js (used together)</td><td>Web SDK (alloy.js)</td><td>One library replacing four, one Edge Network call replacing four separate solution calls.</td></tr>\n          <tr><td>Adobe Launch tutorial on Luma (legacy JS)</td><td>Web SDK + Luma tutorial</td><td>Adobe explicitly marks the old one deprecated — use the Web SDK version.</td></tr>\n        </table>\n\n        <h3>Don't get this twisted</h3>\n        <table>\n          <tr><th>Term A</th><th>Term B</th><th>The actual difference</th></tr>\n          <tr><td>XDM namespace</td><td>Identity namespace</td><td>A lets fields from different vendors coexist without colliding. B labels an identity value (email, ECID) for the identity graph. Unrelated concepts sharing one English word.</td></tr>\n          <tr><td>Query Service</td><td>Data Distiller</td><td>Query Service supports interactive SQL analysis, subject to entitlements and limits. Data Distiller is the metered add-on that persists results, schedules jobs, and builds the accelerated store.</td></tr>\n          <tr><td>Connection (CJA)</td><td>Data view (CJA)</td><td>Connection decides which datasets are visible at all. Data view decides how those fields get interpreted for reporting — non-destructive, and you can have several per connection.</td></tr>\n          <tr><td>Calculated metric</td><td>Derived field</td><td>Calculated metric is a formula over existing metrics. A derived field transforms source data into reporting values at the data view layer.</td></tr>\n          <tr><td>Segment</td><td>Audience</td><td>In practice used almost interchangeably in the UI, but \"audience\" is the more current umbrella term covering segmentation-service segments, externally uploaded lists, and CJA-published segments alike.</td></tr>\n          <tr><td>Merge policy</td><td>Identity graph</td><td>The identity graph decides which identities belong to the same person. The merge policy decides, once fragments are grouped, which field values win when they conflict.</td></tr>\n          <tr><td>Primary identity</td><td>Secondary identity</td><td>Exactly one primary per Profile-enabled schema — the record identification key. Any number of secondary identities ride along for lookup, but don't drive the canonical merge.</td></tr>\n        </table>\n\n        <div class=\"callout\"><b>One more, worth saying plainly</b>None of this replaces reading the actual current docs before a real client decision — Adobe ships changes to guardrails, UI paths, and even terminology on a rolling basis (note the \"last update\" dates throughout Experience League). Treat everything above as the mental model, and always verify the specific number or click-path against the live doc.</div>\n      "
    }
  ],
  "drills": [
    {
      "id": "e01",
      "title": "Build a custom XDM class from scratch",
      "description": "Not ExperienceEvent, not Individual Profile — a genuine custom class. Then write two sentences on when a custom class is actually warranted versus when it's a sign you should have used a field group instead."
    },
    {
      "id": "e02",
      "title": "Add two field groups to one schema without forking an OOTB one",
      "description": "One standard, one fully custom. Confirm in the Schema Editor that the standard one still shows as unmodified."
    },
    {
      "id": "e03",
      "title": "Mark one primary and one secondary identity on the same schema",
      "description": "Then explain out loud, to yourself or someone else, what changes if you swap which one is primary."
    },
    {
      "id": "e04",
      "title": "Build two merge policies and diff one sample profile between them",
      "description": "Precedence vs. timestamp-ordered, same underlying fragments, two different resulting views."
    },
    {
      "id": "e05",
      "title": "Write a dedup query",
      "description": "SQL in Query Service that removes duplicate rows from a raw event dataset by a composite key."
    },
    {
      "id": "e06",
      "title": "Write a window-function query",
      "description": "\"Days since last purchase\" per customer, using a window function rather than a self-join."
    },
    {
      "id": "e07",
      "title": "Join profile and event datasets in Query Service",
      "description": "Export the first 20 rows and sanity-check the join didn't fan out unexpectedly."
    },
    {
      "id": "e08",
      "title": "Build one derived dataset and query its accelerated-store copy",
      "description": "Time both queries and note the difference."
    },
    {
      "id": "e09",
      "title": "Build three rule patterns",
      "description": "Page load, click delegation on a dynamic selector, and a custom event fired from your data layer."
    },
    {
      "id": "e10",
      "title": "Build a full data element chain",
      "description": "JS variable → data element → mapped XDM field inside a Send Event action. Trace the value end to end in Debugger."
    },
    {
      "id": "e11",
      "title": "Stand up a second environment",
      "description": "Staging, with its own datastream, and promote one rule from dev into it without touching production."
    },
    {
      "id": "e12",
      "title": "Cause and then fix an event re-fire loop",
      "description": "Build a rule that reacts to a data-layer event whose own action pushes a new event back into the data layer. Use a bounded local simulation or test environment with a strict stop condition; fix the event graph so it cannot re-trigger indefinitely."
    },
    {
      "id": "e13",
      "title": "Install one extra extension and use its data element type",
      "description": "Adobe Client Data Layer is a good, safe choice if you want a real one."
    },
    {
      "id": "e14",
      "title": "Use Debugger's alternate-library feature",
      "description": "Point a live page at your dev library without touching a line of code — the exact trick the official Luma tutorial teaches."
    },
    {
      "id": "e15",
      "title": "Capture a full Assurance session",
      "description": "At least three distinct event types in one Edge Trace session, annotated with what each one proves."
    },
    {
      "id": "e16",
      "title": "Write a naming convention, then retrofit it",
      "description": "Do this before you have more than ten rules, then go back and rename what you already built to match."
    },
    {
      "id": "e17",
      "title": "Build one connection combining two datasets you've never combined before",
      "description": "Confirm both sets of fields are visible before you touch a data view."
    },
    {
      "id": "e18",
      "title": "Build two data views, one connection, different attribution",
      "description": "Pull the same channel-performance report from both and note where the numbers diverge."
    },
    {
      "id": "e19",
      "title": "Build one derived field",
      "description": "Bucket a raw referrer/campaign string field into a small set of channel groups."
    },
    {
      "id": "e20",
      "title": "Build three calculated metrics",
      "description": "A ratio, a per-visitor average, and one that incorporates a segment as a component."
    },
    {
      "id": "e21",
      "title": "Build a fallout or flow report",
      "description": "Find one real drop-off point in your own generated data and write one sentence on why it's probably happening."
    },
    {
      "id": "e22",
      "title": "Publish a CJA audience back into AEP",
      "description": "Confirm it lands as a usable, activatable audience — not just a saved segment definition."
    },
    {
      "id": "e23",
      "title": "Explain a metric discrepancy in writing",
      "description": "Take one metric from E18's two data views and write two sentences explaining exactly why the numbers differ."
    },
    {
      "id": "e24",
      "title": "Build and share a dashboard or scorecard",
      "description": "From one workspace project — note the actual sharing/export mechanism you used."
    },
    {
      "id": "e25",
      "title": "Simulate a shared device graph",
      "description": "Compare a shared device associated with two fictional CRM IDs with and without a uniqueness constraint."
    },
    {
      "id": "e26",
      "title": "Trace consent transitions",
      "description": "Test unknown, allowed and declined data collection; record simulated dispatch and suppression outcomes."
    },
    {
      "id": "e27",
      "title": "Reconcile an ingestion incident",
      "description": "Calculate source, rejected, duplicate and accepted unique order counts using the synthetic data."
    },
    {
      "id": "e28",
      "title": "Design a journey exit condition",
      "description": "Create a table of qualifying, purchased, opted-out and delayed-event scenarios and intended outcomes."
    }
  ]
};
