/**
 * Critical User Journeys from brick food runthrough PDFs.
 * Four real CUJs ingested (PE31, PE38, PE39, PE68) — placeholders removed.
 */

export interface CUJStep {
  productId: string
  action: string
  rationale: string
}

export interface CUJ {
  id: string
  peNumber: string
  category: string
  title: string
  persona: string
  author: string
  summary: string
  prompt: string
  steps: CUJStep[]
  productsTouched: string[]
  traceLines: string[]
}

export const cujs: CUJ[] = [
  {
    id: 'pe31-databricks-apps',
    peNumber: 'PE31',
    category: 'Databricks Apps',
    title: 'Databricks Apps',
    persona: 'Developer new to Databricks',
    author: 'andras.kauer',
    summary:
      'A first-time developer creates a Node.js app from template, struggles with CLI auth and source export, migrates the backend to Node.js, and deploys via the online editor.',
    prompt:
      'Create a new Databricks App from the Node.js template, get the source on my machine, switch the backend to Node.js, and deploy it.',
    steps: [
      {
        productId: 'apps',
        action: 'Create new app (New → App → Node.js template → Install)',
        rationale:
          'Entry point for the CUJ; user picks Node.js expecting a JS backend.',
      },
      {
        productId: 'apps',
        action: 'Monitor startup, explore Overview, Deployment, and Source',
        rationale:
          'Long wait with minimal loading feedback; user inspects source while app provisions.',
      },
      {
        productId: 'apps',
        action: 'Investigate source structure — backend folder shows Python, not Node.js',
        rationale:
          'Template naming is confusing; Node.js only meant frontend library install.',
      },
      {
        productId: 'workspace',
        action: 'Open Settings → Developer → Manage access tokens for CLI auth',
        rationale:
          'CLI export fails without .databrickscfg; user hunts for workspace host and PAT.',
      },
      {
        productId: 'apps',
        action: 'Export source via CLI, then fall back to Download Zip from Source',
        rationale:
          'Export command succeeds but writes nothing; manual zip download works.',
      },
      {
        productId: 'apps',
        action: 'Verify deployed app via App URL on Overview',
        rationale: 'Confirms the default Python backend runs before migration.',
      },
      {
        productId: 'apps',
        action: 'Edit app source in online editor after CLI upload fails repeatedly',
        rationale:
          'Token/permission issues block CLI sync; user edits main.js and app.yaml in-product.',
      },
      {
        productId: 'discover',
        action: 'Search workspace to navigate back to the app after leaving the UI',
        rationale:
          'No easy way back to app context; Google search + workspace search required.',
      },
      {
        productId: 'apps',
        action: 'Deploy, inspect Logs tab, fix missing Fastify dep, redeploy',
        rationale:
          'First deploy crashes; logs surface the issue and second deploy is fast.',
      },
    ],
    productsTouched: ['apps', 'workspace', 'discover'],
    traceLines: [
      'Goal: stand up a Node.js Databricks App from scratch and deploy it.',
      'Creating a new App from the Node.js template — install kicked off.',
      'Startup is slow with little feedback; checking Overview and Source links.',
      'Source shows Python in backend/ — not the Node.js backend I expected.',
      'Trying to export source locally — CLI needs workspace host and a PAT.',
      'Opening Settings → Developer → Access tokens to configure the CLI.',
      'CLI export ran but wrote no files; downloading Source as Zip instead.',
      'Deployed app URL works — default Python backend is live.',
      'CLI upload keeps failing — switching to the online editor.',
      'Lost the app view — searching workspace to find it again.',
      'Deploy failed — Logs show Fastify missing from package.json.',
      'Fixed dependencies and redeployed — Node.js backend is running.',
    ],
  },
  {
    id: 'pe38-onboarding-to-databricks',
    peNumber: 'PE38',
    category: 'Onboarding',
    title: 'Onboarding to Databricks',
    persona: 'New Databricks user',
    author: 'palani.nagarajan',
    summary:
      'A new user creates an external S3 location, ingests the SP500 dataset, explores it with Genie Code in the query editor, schedules a daily job after save/debug issues, but cannot share with a co-worker.',
    prompt:
      "I'm new to Databricks. Connect my S3 SP500 dataset, query it, schedule a daily 9am job, and share access with a teammate.",
    steps: [
      {
        productId: 'catalog',
        action: 'Create external location via Catalog → Create → AWS Quickstart',
        rationale:
          'First in-product step after account signup; bucket name vs s3:// URI label confused user.',
      },
      {
        productId: 'catalog',
        action: 'Dismiss Quickstart wait page and verify S3 location in Catalog',
        rationale:
          'Expected auto-redirect after CloudFormation; location appeared with auto-generated name.',
      },
      {
        productId: 'data-ingestion',
        action: 'Add data from Amazon S3 connector and preview SP500 table',
        rationale:
          'Catalog → Create → Add data → S3 connector; preview lacked row/column stats.',
      },
      {
        productId: 'sql-editor',
        action: 'Ask Genie Code to preview the newly ingested table',
        rationale:
          'Genie Code worked seamlessly on first prompt with zero setup — moment of delight.',
      },
      {
        productId: 'sql-editor',
        action: 'Run analytical queries; ask Genie Code to fix errored SQL',
        rationale:
          'Avg company age by sector failed first; Genie self-healed on retry. Accept+Run felt like two steps.',
      },
      {
        productId: 'sql-editor',
        action: 'Explicitly save query via Save icon (assumed auto-save like Jupyter)',
        rationale:
          'Missed Save icon caused "query is empty" when scheduling; Genie incorrectly said query was saved.',
      },
      {
        productId: 'jobs-and-pipelines',
        action: 'Schedule query as daily 9am job via Genie Code; debug failed run',
        rationale:
          'Job failed due to unsaved SQL; Genie misconfigured task as Notebook instead of SQL query.',
      },
      {
        productId: 'workspace',
        action: 'Attempt to share query/workspace with co-worker (blocked)',
        rationale:
          'Could add self but not co-worker; suggestion list blocks unknown emails. Journey incomplete here.',
      },
    ],
    productsTouched: [
      'catalog',
      'data-ingestion',
      'sql-editor',
      'jobs-and-pipelines',
      'workspace',
    ],
    traceLines: [
      'Goal: onboard to Databricks — connect S3 SP500, query, schedule, share with teammate.',
      'Creating an external location in Catalog via AWS Quickstart.',
      'Waiting for CloudFormation — page did not auto-redirect as expected.',
      'Found S3 external location in Catalog after dismissing wait page.',
      'Ingesting SP500 via Add data → Amazon S3 connector; previewing table contents.',
      'Opening SQL Editor — Genie Code previewed the fresh table instantly.',
      'Running queries: avg company age by sector errored, Genie fixed on retry.',
      'Trying to schedule the query — failed because I had not saved it.',
      'Genie said query was already saved — misleading; found the Save icon manually.',
      'Scheduled daily 9am job via Genie Code — first run failed (empty SQL / Notebook type).',
      'Saved query properly — job run succeeded.',
      'Sharing blocked — cannot add co-worker email not already in workspace.',
      'Genie and docs pointed to same steps that failed. Sharing remains unresolved.',
    ],
  },
  {
    id: 'pe39-databricks-sql-analyst',
    peNumber: 'PE39',
    category: 'Data Warehousing',
    title: 'Databricks SQL Analyst',
    persona: 'SQL Analyst',
    author: 'ivan.vezilic',
    summary:
      'An analyst writes and saves SQL queries with Assistant help, builds a forecast visualization, creates a scheduled materialized view, connects an AI/BI dashboard, and cleans up.',
    prompt:
      'How many active customers use Databricks SQL Warehouse compute on Azure in the last 7 days? Forecast the trend, materialize it on a schedule, and connect a dashboard.',
    steps: [
      {
        productId: 'sql-editor',
        action: 'Write query counting active Azure DBSQL customers (last 7 days)',
        rationale:
          'Task 1 entry point; user filters workload_insights with Assistant help.',
      },
      {
        productId: 'sql-warehouses',
        action: 'Select Shared SQL Endpoint compute for query execution',
        rationale:
          'Runthrough does not specify compute; user picks Shared SQL Endpoint — Stable.',
      },
      {
        productId: 'queries',
        action: 'Save query and clone for forecast iteration',
        rationale:
          'Task 2 requires altering the query; clone does not copy query text.',
      },
      {
        productId: 'sql-editor',
        action: 'Use Assistant to generate forecast query and build line chart',
        rationale:
          'AI forecast via ai_forecast(); visualization UI overlaps query window.',
      },
      {
        productId: 'sql-editor',
        action: 'Create scheduled materialized view (every 4 weeks)',
        rationale:
          'Task 3 — monthly schedule unsupported; MV created in main.tmp schema.',
      },
      {
        productId: 'jobs-and-pipelines',
        action: 'Locate materialized view refresh job',
        rationale: 'After MV creation, user finds the scheduled job in Jobs & Pipelines.',
      },
      {
        productId: 'dashboards',
        action: 'Connect AI/BI Dashboard to materialized view data',
        rationale: 'Task 4 — wire dashboard to the MV output.',
      },
      {
        productId: 'catalog',
        action: 'Verify MV metadata and schedule in Catalog; drop schedule and delete MV',
        rationale:
          'Task 5 cleanup — schedule dropped via SQL but Catalog still shows it.',
      },
    ],
    productsTouched: [
      'sql-editor',
      'sql-warehouses',
      'queries',
      'jobs-and-pipelines',
      'dashboards',
      'catalog',
    ],
    traceLines: [
      'Question: active Azure DBSQL customers in the last 7 days.',
      'Writing SQL in the editor — Assistant picked workload_insights correctly.',
      'Selecting Shared SQL Endpoint compute and running the query.',
      'Saving the query, then cloning for the forecast variant.',
      'Assistant generated ai_forecast() SQL and a line chart visualization.',
      'Creating a materialized view scheduled every 4 weeks in main.tmp.',
      'Found the refresh job under Jobs & Pipelines.',
      'Connected an AI/BI Dashboard to the materialized data.',
      'Cleanup: dropped MV schedule via ALTER — Catalog metadata lagged.',
      'Journey complete — 6 products touched across SQL and governance.',
    ],
  },
  {
    id: 'pe68-sync-delta-to-lakebase',
    peNumber: 'PE68',
    category: 'Lakebase',
    title: 'Sync a Delta Lake table to Lakebase',
    persona: 'Data Engineer',
    author: 'dmitrii.mokhnatkin',
    summary:
      'An engineer creates a Delta source table, sets up a synced table via Catalog and a pipeline, queries Lakebase, adds rows with Genie, and recovers from a broken sync after recreating the table.',
    prompt:
      'Sync my Delta Lake people_10k table to Lakebase and verify new rows appear after I add data.',
    steps: [
      {
        productId: 'notebooks',
        action: 'Create notebook and execute SQL to set up Delta Lake source table',
        rationale: 'Prerequisite table creation before sync can begin.',
      },
      {
        productId: 'lakebase',
        action: 'Create new Lakebase project; try Create table — no Delta source option',
        rationale:
          'User expects sync-from-Delta inside Lakebase UI; must use Catalog instead.',
      },
      {
        productId: 'catalog',
        action: 'Select UC table → Create → Synced table; configure target and sync mode',
        rationale:
          'Google AI answer pointed to Catalog UI; pipeline creation prompted on error.',
      },
      {
        productId: 'pipelines',
        action: 'Create sync pipeline when "pipeline is required" error appears',
        rationale:
          'Sync depends on SDP pipeline; ~1 min load time caused concern.',
      },
      {
        productId: 'lakebase',
        action: 'Find synced table in default schema and run query',
        rationale:
          'Table was in default, not public; attached SQL query needed ChatGPT fix.',
      },
      {
        productId: 'genie-spaces',
        action: 'Create new query and ask Genie to add a person to people_10k',
        rationale: 'Test incremental sync by inserting a new row via Genie.',
      },
      {
        productId: 'lakebase',
        action: 'Verify new record appeared in Lakebase',
        rationale: 'Confirms sync is working for incremental inserts.',
      },
      {
        productId: 'pipelines',
        action: 'Diagnose failing pipeline after table recreated with createOrReplace',
        rationale:
          'Appending data via createOrReplace broke the sync entirely.',
      },
      {
        productId: 'genie-spaces',
        action: 'Ask Genie to fix sync — pipeline resyncs the table',
        rationale: 'Genie identified createOrReplace as root cause and recovered sync.',
      },
      {
        productId: 'lakebase',
        action: 'Create index to improve query performance',
        rationale: 'Final optimization step after sync is healthy again.',
      },
    ],
    productsTouched: [
      'notebooks',
      'lakebase',
      'catalog',
      'pipelines',
      'genie-spaces',
    ],
    traceLines: [
      'Goal: sync people_10k Delta table to Lakebase and verify live updates.',
      'Creating source data in a notebook with a SQL cell.',
      'Opening Lakebase — new project, but Create table has no Delta source.',
      'Switching to Catalog: UC table → Create → Synced table.',
      'Pipeline required — creating a new sync pipeline (took ~1 minute).',
      'Synced table landed in default schema, not public — found it.',
      'Lakebase query failed — fixed SQL externally, then re-ran.',
      'Using Genie to INSERT a new person into the source table.',
      'New row appeared in Lakebase — incremental sync works.',
      'Pipeline failing — createOrReplace on source table broke sync.',
      'Genie fixed the pipeline and resynced the table.',
      'Added a Lakebase index — query performance improved slightly.',
    ],
  },
]

export const cujById = Object.fromEntries(cujs.map((c) => [c.id, c])) as Record<
  string,
  CUJ
>
