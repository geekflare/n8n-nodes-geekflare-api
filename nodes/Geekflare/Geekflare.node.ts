import {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  NodeConnectionTypes,
  NodeOperationError,
  IDataObject,
  NodeApiError,
  JsonObject,
  IHttpRequestMethods,
} from "n8n-workflow";

export class Geekflare implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Geekflare",
    name: "geekflare",
    icon: { light: "file:favicon.svg", dark: "file:favicon.svg" },
    group: ["transform"],
    version: [1, 2],
    defaultVersion: 2,
    subtitle:
      '={{$parameter["resource"] ? $parameter["resource"] + ": " + $parameter["operation"] : $parameter["operation"]}}',
    usableAsTool: true,
    description:
      "Web scraping, screenshots, DNS, SEO audits, security checks and more via the Geekflare API",
    defaults: {
      name: "Geekflare",
    },
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [
      {
        name: "geekflareApi",
        required: true,
      },
    ],
    properties: [
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        options: [
          {
            name: "Brand Extraction",
            value: "brand",
            action:
              "Extract brand identity and design information from a website",
            description:
              "Extract brand identity and design information from a website",
          },
          {
            name: "Broken Link Check",
            value: "brokenlink",
            action: "Find broken links on a webpage",
            description: "Find broken links on a webpage",
          },
          {
            name: "DNS Record Lookup",
            value: "dnsrecord",
            action: "Retrieve DNS records for a domain",
            description: "Retrieve DNS records for a domain",
          },
          {
            name: "DNSSEC Check",
            value: "dnssec",
            action: "Verify DNSSEC configuration for a domain",
            description: "Verify DNSSEC configuration",
          },
          {
            name: "Lighthouse Audit",
            value: "lighthouse",
            action: "Run a performance and SEO audit",
            description: "Run a Google Lighthouse performance audit",
          },
          {
            name: "Load Time",
            value: "loadtime",
            action: "Measure full page load time",
            description: "Measure full page load time",
          },
          {
            name: "Meta Scraping",
            value: "metascraping",
            action: "Extract meta tags and social sharing data from a webpage",
            description: "Extract meta tags and Open Graph data",
          },
          {
            name: "Mixed Content Check",
            value: "mixedcontent",
            action: "Detect HTTP resources on HTTPS pages",
            description: "Detect HTTP resources on HTTPS pages",
          },
          {
            name: "MTR Trace",
            value: "mtr",
            action: "Run an MTR network trace to a host",
            description: "Run an MTR network trace to a host",
          },
          {
            name: "Open Port Scan",
            value: "openport",
            action: "Scan for open ports on a host",
            description: "Scan for open ports on a host",
          },
          {
            name: "Ping",
            value: "ping",
            action: "Ping a host and measure latency",
            description: "Ping a host and measure latency",
          },
          {
            name: "Redirect Chain Check",
            value: "redirectcheck",
            action: "Trace all redirects for a URL",
            description: "Trace all redirects for a URL",
          },
          {
            name: "Screenshot",
            value: "screenshot",
            action: "Capture a screenshot of a webpage",
            description: "Capture a full screenshot of a webpage",
          },
          {
            name: "Search",
            value: "search",
            action: "Search the web and return structured results",
            description: "Perform a web, news, or image search",
          },
          {
            name: "Site Up Check",
            value: "up",
            action: "Check if a website is online",
            description: "Check if a website is online",
          },
          {
            name: "TLS/SSL Scan",
            value: "tlsscan",
            action: "Analyze the TLS certificate and configuration",
            description: "Analyze TLS/SSL certificate and configuration",
          },
          {
            name: "URL to PDF",
            value: "url2pdf",
            action: "Convert a webpage to a PDF file",
            description: "Convert a webpage to a PDF file",
          },
          {
            name: "Web Scraping",
            value: "webscraping",
            action: "Scrape content from a webpage",
            description: "Scrape content from any webpage",
          },
        ],
        default: "webscraping",
        displayOptions: { show: { "@version": [1] } },
      },
      {
        displayName: "Resource",
        name: "resource",
        type: "options",
        noDataExpression: true,
        displayOptions: { show: { "@version": [2] } },
        options: [
          { name: "Async Scraping", value: "asyncScraping" },
          { name: "Crawl", value: "crawl" },
          { name: "Map", value: "map" },
          { name: "Network", value: "network" },
          { name: "Page Content", value: "pageContent" },
          { name: "Search", value: "search" },
          { name: "Site Monitoring", value: "siteMonitoring" },
        ],
        default: "pageContent",
      },
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        displayOptions: { show: { "@version": [2], resource: ["network"] } },
        options: [
          {
            name: "DNS Record Lookup",
            value: "dnsrecord",
            action: "Retrieve DNS records for a domain",
            description: "Retrieve DNS records for a domain",
          },
          {
            name: "DNSSEC Check",
            value: "dnssec",
            action: "Verify DNSSEC configuration for a domain",
            description: "Verify DNSSEC configuration",
          },
          {
            name: "MTR Trace",
            value: "mtr",
            action: "Run an MTR network trace to a host",
            description: "Run an MTR network trace to a host",
          },
          {
            name: "Open Port Scan",
            value: "openport",
            action: "Scan for open ports on a host",
            description: "Scan for open ports on a host",
          },
          {
            name: "Ping",
            value: "ping",
            action: "Ping a host and measure latency",
            description: "Ping a host and measure latency",
          },
          {
            name: "TLS/SSL Scan",
            value: "tlsscan",
            action: "Analyze the TLS certificate and configuration",
            description: "Analyze TLS/SSL certificate and configuration",
          },
        ],
        default: "dnsrecord",
      },
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        displayOptions: {
          show: { "@version": [2], resource: ["pageContent"] },
        },
        options: [
          {
            name: "Brand Extraction",
            value: "brand",
            action:
              "Extract brand identity and design information from a website",
            description:
              "Extract brand identity and design information from a website",
          },
          {
            name: "Meta Scraping",
            value: "metascraping",
            action: "Extract meta tags and social sharing data from a webpage",
            description: "Extract meta tags and Open Graph data",
          },
          {
            name: "Screenshot",
            value: "screenshot",
            action: "Capture a screenshot of a webpage",
            description: "Capture a full screenshot of a webpage",
          },
          {
            name: "URL to PDF",
            value: "url2pdf",
            action: "Convert a webpage to a PDF file",
            description: "Convert a webpage to a PDF file",
          },
          {
            name: "Web Scraping",
            value: "webscraping",
            action: "Scrape content from a webpage",
            description: "Scrape content from any webpage",
          },
        ],
        default: "webscraping",
      },
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        displayOptions: { show: { "@version": [2], resource: ["search"] } },
        options: [
          {
            name: "Run Query",
            value: "search",
            action: "Search the web and return structured results",
            description: "Perform a web, news, or image search",
          },
        ],
        default: "search",
      },
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        displayOptions: {
          show: { "@version": [2], resource: ["siteMonitoring"] },
        },
        options: [
          {
            name: "Broken Link Check",
            value: "brokenlink",
            action: "Find broken links on a webpage",
            description: "Find broken links on a webpage",
          },
          {
            name: "Lighthouse Audit",
            value: "lighthouse",
            action: "Run a performance and SEO audit",
            description: "Run a Google Lighthouse performance audit",
          },
          {
            name: "Load Time",
            value: "loadtime",
            action: "Measure full page load time",
            description: "Measure full page load time",
          },
          {
            name: "Mixed Content Check",
            value: "mixedcontent",
            action: "Detect HTTP resources on HTTPS pages",
            description: "Detect HTTP resources on HTTPS pages",
          },
          {
            name: "Redirect Chain Check",
            value: "redirectcheck",
            action: "Trace all redirects for a URL",
            description: "Trace all redirects for a URL",
          },
          {
            name: "Site Up Check",
            value: "up",
            action: "Check if a website is online",
            description: "Check if a website is online",
          },
        ],
        default: "up",
      },
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        displayOptions: { show: { "@version": [2], resource: ["crawl"] } },
        options: [
          {
            name: "Cancel",
            value: "cancel",
            action: "Cancel a running crawl",
            description: "Cancel a running crawl",
          },
          {
            name: "Download",
            value: "download",
            action: "Get a ZIP of the crawled pages",
            description: "Get a ZIP of the crawled pages",
          },
          {
            name: "Get Errors",
            value: "getErrors",
            action: "List failed pages of a crawl",
            description: "List failed pages of a crawl with error details",
          },
          {
            name: "Get Status",
            value: "getStatus",
            action: "Get crawl status progress and pages",
            description: "Get crawl status, progress, timing and pages",
          },
          {
            name: "Get Trace",
            value: "getTrace",
            action: "Show how a URL was reached from the seed",
            description: "Show how a URL was reached from the seed",
          },
          {
            name: "Get Webhook Deliveries",
            value: "getWebhookDeliveries",
            action: "List webhook deliveries for a crawl",
            description: "List webhook deliveries for a crawl",
          },
          {
            name: "List",
            value: "list",
            action: "List crawls",
            description: "List your crawls",
          },
          {
            name: "Start",
            value: "start",
            action: "Start an asynchronous crawl",
            description:
              "Start an asynchronous crawl and get a crawl ID to check later",
          },
          {
            name: "Start Sync",
            value: "startSync",
            action: "Crawl a small site and return pages",
            description:
              "Crawl a small site and return the page content in the same response",
          },
        ],
        default: "start",
      },
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        displayOptions: { show: { "@version": [2], resource: ["map"] } },
        options: [
          {
            name: "Get Async Status",
            value: "getAsyncStatus",
            action: "Get map job status and result",
            description: "Get the status and result of a background map job",
          },
          {
            name: "Get URLs",
            value: "map",
            action: "Get all pages of a website",
            description: "Map the URLs of a website and wait for the result",
          },
          {
            name: "Start Async",
            value: "startAsync",
            action: "Start a map as a background job",
            description: "Start a map as a background job",
          },
        ],
        default: "map",
      },
      {
        displayName: "Operation",
        name: "operation",
        type: "options",
        noDataExpression: true,
        displayOptions: {
          show: { "@version": [2], resource: ["asyncScraping"] },
        },
        options: [
          {
            name: "Cancel",
            value: "asyncScrapeCancel",
            action: "Cancel an async scraping job",
            description:
              "Cancel a job that has not finished. Pages already scraped stay available.",
          },
          {
            name: "Download",
            value: "asyncScrapeDownload",
            action: "Get a ZIP of the scraped results",
            description: "Get a temporary link to a ZIP of the scraped results",
          },
          {
            name: "Get Status",
            value: "asyncScrapeStatus",
            action: "Get async scraping job status and results",
            description:
              "Get the progress of a job and a temporary link to each scraped page",
          },
          {
            name: "Start",
            value: "asyncScrapeStart",
            action: "Scrape a list of URLs in the background",
            description:
              "Start a background job for up to 10,000 URLs and get a job ID to check later",
          },
        ],
        default: "asyncScrapeStart",
      },
      {
        displayName: "URL",
        name: "url",
        type: "string",
        default: "",
        required: true,
        placeholder: "https://example.com",
        displayOptions: {
          show: {
            operation: [
              "webscraping",
              "metascraping",
              "screenshot",
              "dnsrecord",
              "up",
              "redirectcheck",
              "brokenlink",
              "url2pdf",
              "openport",
              "tlsscan",
              "loadtime",
              "mixedcontent",
              "dnssec",
              "mtr",
              "ping",
              "lighthouse",
              "brand",
              "start",
              "startSync",
              "map",
              "startAsync",
            ],
          },
        },
      },
      {
        displayName: "URLs",
        name: "urls",
        type: "string",
        typeOptions: { rows: 5 },
        default: "",
        required: true,
        placeholder: "https://example.com/page-1",
        description:
          "Up to 10,000 URLs, one per line, or an expression that returns an array. Each input item starts its own job. To put every item in one job, use an expression such as <code>{{ $input.all().map((item) => item.json.url) }}</code> and turn on Execute Once in the node settings.",
        displayOptions: {
          show: { resource: ["asyncScraping"], operation: ["asyncScrapeStart"] },
        },
      },
      {
        displayName: "Job ID",
        name: "asyncScrapeJobId",
        type: "string",
        default: "",
        required: true,
        description: "The job ID returned by Start",
        displayOptions: {
          show: {
            resource: ["asyncScraping"],
            operation: [
              "asyncScrapeCancel",
              "asyncScrapeDownload",
              "asyncScrapeStatus",
            ],
          },
        },
      },
      {
        displayName: "Formats",
        name: "format",
        type: "multiOptions",
        options: [
          { name: "HTML", value: "html" },
          { name: "HTML LLM", value: "html-llm" },
          { name: "JSON", value: "json" },
          { name: "Markdown", value: "markdown" },
          { name: "Markdown LLM", value: "markdown-llm" },
          { name: "Text", value: "text" },
          { name: "Text LLM", value: "text-llm" },
        ],
        default: ["markdown"],
        description: "Output formats to return. Select up to 3.",
        displayOptions: {
          show: { operation: ["webscraping", "asyncScrapeStart"] },
        },
      },
      {
        displayName: "Additional Options",
        name: "webscrapingOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: { operation: ["webscraping", "asyncScrapeStart"] },
        },
        options: [
          {
            displayName: "AI Prompt (JSON)",
            name: "aiPrompt",
            type: "json",
            default: "{}",
            description:
              'AI-powered extraction/analysis of the scraped page, e.g. {"type": "prompt", "query": "What is the return policy?"}. Adds +7 credits.',
          },
          {
            displayName: "Block Ads",
            name: "blockAds",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Device",
            name: "device",
            type: "options",
            options: [
              { name: "Desktop", value: "desktop" },
              { name: "Mobile", value: "mobile" },
            ],
            default: "desktop",
          },
          {
            displayName: "Extraction Mode",
            name: "extractionMode",
            type: "options",
            options: [
              { name: "Default", value: "default" },
              { name: "CSS Schema", value: "cssSchema" },
              { name: "XPath Schema", value: "xpathSchema" },
              { name: "Template", value: "template" },
            ],
            default: "default",
            description:
              "JSON output is used automatically when an extraction mode other than Default is requested",
          },
          {
            displayName: "Extraction Schema (JSON)",
            name: "extractionSchema",
            type: "json",
            default: "{}",
            description:
              "Custom field-extraction schema used with the CSS Schema/XPath Schema extraction modes",
          },
          {
            displayName: "File Output",
            name: "fileOutput",
            type: "boolean",
            displayOptions: { show: { "/operation": ["webscraping"] } },
            default: false,
            description:
              "Whether to generate a download URL for the scraped data",
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
            description: "Used when a proxy is active",
          },
          {
            displayName: "Proxy Mode",
            name: "proxyMode",
            type: "options",
            options: [
              { name: "Never", value: "false" },
              { name: "Auto (Retry via Proxy If Blocked)", value: "auto" },
              { name: "Always", value: "true" },
            ],
            default: "false",
            description:
              "If this option is not added, Geekflare uses Auto. A proxy adds 4 credits per page.",
          },
          {
            displayName: "Render JavaScript",
            name: "renderJS",
            type: "boolean",
            default: true,
            description:
              "Whether to execute JavaScript before extracting. If left unset, resolved automatically based on whether the page needs it.",
          },
          {
            displayName: "Stealth Mode",
            name: "stealth",
            type: "boolean",
            default: false,
            description:
              "Whether to bypass CAPTCHAs. Requests will take longer.",
          },
          {
            displayName: "Template",
            name: "template",
            type: "options",
            options: [
              { name: "Product", value: "product" },
              { name: "Contact", value: "contact" },
            ],
            default: "product",
            description: "Used when Extraction Mode is Template",
          },
          {
            displayName: "Wait Time (Seconds)",
            name: "waitTime",
            type: "number",
            default: 0,
            description:
              "Seconds to wait after page load before capturing content",
          },
        ],
      },
      {
        displayName: "Format",
        name: "metaFormat",
        type: "options",
        options: [
          { name: "JSON", value: "json" },
          { name: "Markdown", value: "markdown" },
        ],
        default: "json",
        displayOptions: { show: { operation: ["metascraping"] } },
      },
      {
        displayName: "Additional Options",
        name: "metascrapingOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["metascraping"] } },
        options: [
          {
            displayName: "Block Ads",
            name: "blockAds",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Device",
            name: "device",
            type: "options",
            options: [
              { name: "Desktop", value: "desktop" },
              { name: "Mobile", value: "mobile" },
            ],
            default: "desktop",
          },
          {
            displayName: "File Output",
            name: "fileOutput",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
          {
            displayName: "Render JavaScript",
            name: "renderJS",
            type: "boolean",
            default: true,
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "brandOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["brand"] } },
        options: [
          {
            displayName: "Force Refresh",
            name: "refresh",
            type: "boolean",
            default: false,
            description:
              "Whether to bypass any existing cached data and force an on-demand fetch",
          },
          {
            displayName: "Mode",
            name: "mode",
            type: "options",
            options: [
              { name: "Standard", value: "standard" },
              {
                name: "Enriched (LLM Company Intelligence)",
                value: "enriched",
              },
            ],
            default: "standard",
            description:
              "Depth of brand data to return. Enriched includes LLM-synthesized company intelligence.",
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "screenshotOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["screenshot"] } },
        options: [
          {
            displayName: "Add Timestamp",
            name: "addTimestamp",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Block Ads",
            name: "blockAds",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Capture Beyond Viewport",
            name: "captureBeyondViewport",
            type: "boolean",
            default: false,
            description:
              "Whether to allow the capture to include content beyond the configured viewport",
          },
          {
            displayName: "Delay (Seconds)",
            name: "delay",
            type: "number",
            default: 0,
            placeholder: "2",
          },
          {
            displayName: "Device",
            name: "device",
            type: "options",
            options: [
              { name: "Desktop", value: "desktop" },
              { name: "Mobile", value: "mobile" },
            ],
            default: "desktop",
          },
          {
            displayName: "Disable Animations",
            name: "disableAnimations",
            type: "boolean",
            default: false,
            description:
              "Whether to freeze CSS/JS animations and transitions before capturing",
          },
          {
            displayName: "Fallback to Full Page",
            name: "fallbackToFullPage",
            type: "boolean",
            default: false,
            description:
              "Whether to fall back to a full-page capture if the selector is not found, instead of failing",
          },
          {
            displayName: "Full Page",
            name: "fullPage",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Hide Cookies Banner",
            name: "hideCookie",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Highlight Links",
            name: "highlightLinks",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Image Quality (1-100)",
            name: "quality",
            type: "number",
            default: 90,
          },
          {
            displayName: "Image Type",
            name: "type",
            type: "options",
            options: [
              { name: "JPEG", value: "jpeg" },
              { name: "PNG", value: "png" },
              { name: "WEBP", value: "webp" },
            ],
            default: "png",
          },
          {
            displayName: "Inline",
            name: "inline",
            type: "boolean",
            default: false,
            description:
              "Whether to return image data inline instead of a CDN URL",
          },
          {
            displayName: "Page Height (Px)",
            name: "pageHeight",
            type: "number",
            default: 0,
            placeholder: "2000",
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
          {
            displayName: "Remove Background",
            name: "removeBackground",
            type: "boolean",
            default: false,
            description:
              "Whether to remove the page background for a transparent PNG (PNG only)",
          },
          {
            displayName: "Scale Factor",
            name: "scaleFactor",
            type: "number",
            default: 1,
          },
          {
            displayName: "Selector",
            name: "selector",
            type: "string",
            default: "",
            placeholder: "#main-content",
            description:
              "CSS selector of the element to capture, instead of the full viewport/page",
          },
          {
            displayName: "Skip CAPTCHA",
            name: "skipCaptcha",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Theme",
            name: "theme",
            type: "options",
            options: [
              { name: "Auto", value: "auto" },
              { name: "Dark", value: "dark" },
              { name: "Light", value: "light" },
            ],
            default: "auto",
            description: "Color scheme to render before capturing",
          },
          {
            displayName: "Viewport Height (Px)",
            name: "viewportHeight",
            type: "number",
            default: 0,
            placeholder: "768",
          },
          {
            displayName: "Viewport Width (Px)",
            name: "viewportWidth",
            type: "number",
            default: 0,
            placeholder: "1366",
          },
        ],
      },
      {
        displayName: "DNS Record Types",
        name: "types",
        type: "multiOptions",
        options: [
          { name: "A", value: "A" },
          { name: "AAAA", value: "AAAA" },
          { name: "CAA", value: "CAA" },
          { name: "CNAME", value: "CNAME" },
          { name: "MX", value: "MX" },
          { name: "NS", value: "NS" },
          { name: "SOA", value: "SOA" },
          { name: "SRV", value: "SRV" },
          { name: "TXT", value: "TXT" },
        ],
        default: ["A", "AAAA", "CNAME", "MX", "NS"],
        displayOptions: { show: { operation: ["dnsrecord"] } },
      },
      {
        displayName: "Additional Options",
        name: "commonOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: {
            operation: [
              "up",
              "redirectcheck",
              "brokenlink",
              "mtr",
              "mixedcontent",
            ],
          },
        },
        options: [
          {
            displayName: "Follow Redirect",
            name: "followRedirect",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "loadtimeOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["loadtime"] } },
        options: [
          {
            displayName: "Follow Redirect",
            name: "followRedirect",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
          {
            displayName: "Target Countries",
            name: "targetCountries",
            type: "string",
            default: "",
            placeholder: "gb,ca",
            description:
              "Up to 3 comma-separated ISO country codes to also test reachability from via proxy, alongside the default US server test",
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "url2pdfOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["url2pdf"] } },
        options: [
          {
            displayName: "Add Timestamp",
            name: "addTimestamp",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Device",
            name: "device",
            type: "options",
            options: [
              { name: "Desktop", value: "desktop" },
              { name: "Mobile", value: "mobile" },
            ],
            default: "desktop",
          },
          {
            displayName: "Hide Cookies Banner",
            name: "hideCookie",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Margin Bottom (Mm)",
            name: "marginBottom",
            type: "number",
            default: 25,
          },
          {
            displayName: "Margin Left (Mm)",
            name: "marginLeft",
            type: "number",
            default: 25,
          },
          {
            displayName: "Margin Right (Mm)",
            name: "marginRight",
            type: "number",
            default: 25,
          },
          {
            displayName: "Margin Top (Mm)",
            name: "marginTop",
            type: "number",
            default: 25,
          },
          {
            displayName: "Orientation",
            name: "orientation",
            type: "options",
            options: [
              { name: "Landscape", value: "landscape" },
              { name: "Portrait", value: "portrait" },
            ],
            default: "portrait",
          },
          {
            displayName: "Paper Format",
            name: "format",
            type: "options",
            options: [
              { name: "A0", value: "a0" },
              { name: "A1", value: "a1" },
              { name: "A2", value: "a2" },
              { name: "A3", value: "a3" },
              { name: "A4", value: "a4" },
              { name: "A5", value: "a5" },
              { name: "A6", value: "a6" },
              { name: "Legal", value: "legal" },
              { name: "Letter", value: "letter" },
            ],
            default: "a4",
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
          { displayName: "Scale", name: "scale", type: "number", default: 1 },
          {
            displayName: "Skip CAPTCHA",
            name: "skipCaptcha",
            type: "boolean",
            default: true,
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "openportOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["openport"] } },
        options: [
          {
            displayName: "Custom Port Ranges",
            name: "portRanges",
            type: "string",
            default: "",
            placeholder: "80,443,1000-1010",
          },
          {
            displayName: "Detect Services",
            name: "detectServices",
            type: "boolean",
            default: false,
            description:
              "Whether to run service and version detection on the open ports found, which makes the scan slower",
          },
          {
            displayName: "Top Ports",
            name: "topPorts",
            type: "options",
            options: [
              { name: "Top 50", value: "50" },
              { name: "Top 100", value: "100" },
              { name: "Top 500", value: "500" },
              { name: "Top 1000", value: "1000" },
              { name: "Top 5000", value: "5000" },
            ],
            default: "100",
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "lighthouseOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["lighthouse"] } },
        options: [
          {
            displayName: "Device",
            name: "device",
            type: "options",
            options: [
              { name: "Desktop", value: "desktop" },
              { name: "Mobile", value: "mobile" },
            ],
            default: "desktop",
          },
          {
            displayName: "Extra Parameters",
            name: "parameters",
            type: "string",
            default: "",
            placeholder: "--only-categories=seo",
            description:
              "Space-separated Lighthouse CLI flags, for example --only-categories=seo --preset=desktop",
          },
          {
            displayName: "Follow Redirect",
            name: "followRedirect",
            type: "boolean",
            default: false,
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
        ],
      },
      {
        displayName: "Search Query",
        name: "query",
        type: "string",
        default: "",
        required: true,
        placeholder: "best running shoes",
        displayOptions: { show: { operation: ["search"] } },
      },
      {
        displayName: "Additional Options",
        name: "searchOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { operation: ["search"] } },
        options: [
          {
            displayName: "Category",
            name: "category",
            type: "options",
            options: [
              { name: "Code", value: "code" },
              { name: "General", value: "general" },
              { name: "LinkedIn", value: "linkedin" },
              { name: "PDF", value: "pdf" },
              { name: "Research", value: "research" },
              { name: "Wiki", value: "wiki" },
            ],
            default: "general",
            description: "Ignored when SERP Mode is enabled",
          },
          {
            displayName: "City",
            name: "city",
            type: "string",
            default: "",
            placeholder: "London,England,United Kingdom",
            description:
              "City to target for localized results. Takes priority over Location / Country. Use the exact name from the supported cities list.",
          },
          {
            displayName: "Device",
            name: "device",
            type: "options",
            options: [
              { name: "Desktop", value: "desktop" },
              { name: "Mobile", value: "mobile" },
            ],
            default: "desktop",
            description: "Device to emulate when searching",
          },
          {
            displayName: "Exclude Domains",
            name: "excludeDomains",
            type: "string",
            default: "",
            placeholder: "pinterest.com",
          },
          {
            displayName: "Format",
            name: "format",
            type: "options",
            options: [
              { name: "HTML", value: "html" },
              { name: "JSON", value: "json" },
              { name: "Markdown", value: "markdown" },
            ],
            default: "json",
            description: "Ignored when SERP Mode is enabled",
          },
          {
            displayName: "Grounded Answer",
            name: "groundedAnswer",
            type: "boolean",
            default: false,
            description:
              "Whether to generate an AI answer synthesized from search results. Ignored when SERP Mode is enabled.",
          },
          {
            displayName: "Include Domains",
            name: "includeDomains",
            type: "string",
            default: "",
            placeholder: "reddit.com,stackoverflow.com",
          },
          {
            displayName: "Limit",
            name: "limit",
            type: "number",
            typeOptions: { minValue: 1 },
            default: 50,
            description: "Max number of results to return",
          },
          {
            displayName: "Location / Country",
            name: "location",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
          {
            displayName: "Scrape Limit",
            name: "scrapeLimit",
            type: "number",
            default: 3,
            description:
              "Number of result URLs to scrape. Requires Scrape Results.",
          },
          {
            displayName: "Scrape Results",
            name: "scrape",
            type: "boolean",
            default: false,
            description:
              "Whether to scrape and extract content from the result URLs. Ignored when SERP Mode is enabled.",
          },
          {
            displayName: "SERP Mode",
            name: "serp",
            type: "boolean",
            default: false,
            description:
              "Whether to return the full Google results page, including organic results, AI Overview, related searches and People Also Ask",
          },
          {
            displayName: "Source",
            name: "source",
            type: "options",
            options: [
              { name: "Images", value: "images" },
              { name: "News", value: "news" },
              { name: "Web", value: "web" },
            ],
            default: "web",
          },
          {
            displayName: "Time Filter",
            name: "time",
            type: "string",
            default: "",
            placeholder: "any, d, w, m, y, d7, h6",
          },
        ],
      },
      {
        displayName: "Crawl ID",
        name: "crawlId",
        type: "string",
        default: "",
        required: true,
        displayOptions: {
          show: {
            resource: ["crawl"],
            operation: [
              "cancel",
              "download",
              "getErrors",
              "getStatus",
              "getTrace",
              "getWebhookDeliveries",
            ],
          },
        },
      },
      {
        displayName: "Job ID",
        name: "mapJobId",
        type: "string",
        default: "",
        required: true,
        displayOptions: {
          show: { resource: ["map"], operation: ["getAsyncStatus"] },
        },
      },
      {
        displayName: "URL to Trace",
        name: "traceUrl",
        type: "string",
        default: "",
        required: true,
        placeholder: "https://example.com/pricing",
        description: "Page URL to trace back to the seed",
        displayOptions: {
          show: { resource: ["crawl"], operation: ["getTrace"] },
        },
      },
      {
        displayName: "Webhook URL",
        name: "mapWebhookUrl",
        type: "string",
        default: "",
        placeholder: "https://example.com/hooks/geekflare",
        description:
          "HTTPS URL that receives job events. The signing secret is returned once, when the job is created.",
        displayOptions: {
          show: { resource: ["map"], operation: ["startAsync"] },
        },
      },
      {
        displayName: "Additional Options",
        name: "crawlOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: { resource: ["crawl"], operation: ["start", "startSync"] },
        },
        options: [
          {
            displayName: "Allow Patterns",
            name: "allowPatterns",
            type: "string",
            default: "",
            placeholder: "/blog/*,/docs/*",
            description: "Comma-separated URL patterns to include",
          },
          {
            displayName: "Block Ads",
            name: "blockAds",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Deny Patterns",
            name: "denyPatterns",
            type: "string",
            default: "",
            placeholder: "/login,/cart/*",
            description: "Comma-separated URL patterns to skip",
          },
          {
            displayName: "Device",
            name: "device",
            type: "options",
            options: [
              { name: "Desktop", value: "desktop" },
              { name: "Mobile", value: "mobile" },
            ],
            default: "desktop",
          },
          {
            displayName: "Format",
            name: "format",
            type: "options",
            options: [
              { name: "HTML", value: "html" },
              { name: "Markdown", value: "markdown" },
            ],
            default: "markdown",
          },
          {
            displayName: "Include External Links",
            name: "includeExternal",
            type: "boolean",
            default: false,
            description: "Whether to follow links to other domains",
          },
          {
            displayName: "Max Depth",
            name: "maxDepth",
            type: "number",
            default: 3,
            description: "Maximum number of hops from the seed URL",
          },
          {
            displayName: "Max Pages",
            name: "maxPages",
            type: "number",
            default: 500,
          },
          {
            displayName: "Max Retries",
            name: "maxRetries",
            type: "number",
            typeOptions: { minValue: 0 },
            default: 1,
            description: "Retries per page before it is counted as failed",
          },
          {
            displayName: "Proxy Country",
            name: "proxyCountry",
            type: "string",
            default: "",
            placeholder: "us, gb, de, in ...",
          },
          {
            displayName: "Proxy Mode",
            name: "proxyMode",
            type: "options",
            options: [
              { name: "Always", value: "true" },
              { name: "Auto (Retry via Proxy If Blocked)", value: "auto" },
              { name: "Never (Default)", value: "false" },
            ],
            default: "false",
            description:
              "Pages that succeed through a proxy cost extra credits",
          },
          {
            displayName: "Render JavaScript",
            name: "renderJS",
            type: "boolean",
            default: true,
          },
          {
            displayName: "Timeout (Seconds)",
            name: "timeout",
            type: "number",
            default: 99,
          },
        ],
      },
      {
        displayName: "Webhook",
        name: "crawlWebhookOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: { resource: ["crawl"], operation: ["start"] },
        },
        options: [
          {
            displayName: "Webhook Events",
            name: "webhookEvents",
            type: "multiOptions",
            options: [
              { name: "Crawl Cancelled", value: "crawl.cancelled" },
              { name: "Crawl Completed", value: "crawl.completed" },
              { name: "Crawl Failed", value: "crawl.failed" },
              { name: "Crawl On Hold", value: "crawl.on_hold" },
              { name: "Crawl Page", value: "crawl.page" },
              { name: "Crawl Resumed", value: "crawl.resumed" },
              { name: "Crawl Started", value: "crawl.started" },
            ],
            default: [],
            description:
              "Events to send. If empty, everything except Crawl Page is sent. Crawl Page sends one call per page.",
          },
          {
            displayName: "Webhook URL",
            name: "webhookUrl",
            type: "string",
            default: "",
            placeholder: "https://example.com/hooks/geekflare",
            description:
              "HTTPS URL that receives job events. The signing secret is returned once, when the crawl is created.",
          },
        ],
      },
      {
        displayName: "Webhook",
        name: "asyncScrapeWebhookOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: { resource: ["asyncScraping"], operation: ["asyncScrapeStart"] },
        },
        options: [
          {
            displayName: "Webhook Events",
            name: "webhookEvents",
            type: "multiOptions",
            options: [
              { name: "Job Cancelled", value: "webscraping.cancelled" },
              { name: "Job Completed", value: "webscraping.completed" },
              { name: "Job Failed", value: "webscraping.failed" },
              { name: "Job On Hold", value: "webscraping.on_hold" },
              { name: "Job Resumed", value: "webscraping.resumed" },
              { name: "Job Started", value: "webscraping.started" },
              { name: "Page Scraped", value: "webscraping.page" },
            ],
            default: [],
            description:
              "Events to send. If empty, everything except Page Scraped is sent. Page Scraped sends one call per URL.",
          },
          {
            displayName: "Webhook URL",
            name: "webhookUrl",
            type: "string",
            default: "",
            placeholder: "https://example.com/hooks/geekflare",
            description:
              "HTTPS URL that receives job events. The signing secret is returned once, when the job is created.",
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "listOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: { show: { resource: ["crawl"], operation: ["list"] } },
        options: [
          {
            displayName: "Limit",
            name: "limit",
            type: "number",
            typeOptions: { minValue: 1 },
            default: 50,
            description: "Max number of results to return",
          },
          {
            displayName: "Offset",
            name: "offset",
            type: "number",
            typeOptions: { minValue: 0 },
            default: 0,
          },
          {
            displayName: "Status",
            name: "status",
            type: "options",
            options: [
              { name: "Cancelled", value: "cancelled" },
              { name: "Completed", value: "completed" },
              { name: "Failed", value: "failed" },
              { name: "On Hold", value: "on_hold" },
              { name: "Queued", value: "queued" },
              { name: "Running", value: "running" },
            ],
            default: "completed",
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "paginationOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: {
            resource: ["crawl", "asyncScraping"],
            operation: [
              "getStatus",
              "getWebhookDeliveries",
              "asyncScrapeStatus",
            ],
          },
        },
        options: [
          {
            displayName: "Limit",
            name: "limit",
            type: "number",
            typeOptions: { minValue: 1 },
            default: 50,
            description: "Max number of results to return",
          },
          {
            displayName: "Offset",
            name: "offset",
            type: "number",
            typeOptions: { minValue: 0 },
            default: 0,
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "errorsOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: { resource: ["crawl"], operation: ["getErrors"] },
        },
        options: [
          {
            displayName: "Error Type",
            name: "errorType",
            type: "string",
            default: "",
            description: "Only return failed pages with this error type",
          },
          {
            displayName: "Limit",
            name: "limit",
            type: "number",
            typeOptions: { minValue: 1 },
            default: 50,
            description: "Max number of results to return",
          },
          {
            displayName: "Offset",
            name: "offset",
            type: "number",
            typeOptions: { minValue: 0 },
            default: 0,
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "downloadOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: {
            resource: ["crawl", "asyncScraping"],
            operation: ["download", "asyncScrapeDownload"],
          },
        },
        options: [
          {
            displayName: "Retry Build",
            name: "retry",
            type: "boolean",
            default: false,
            description: "Whether to rebuild the ZIP after a failed build",
          },
        ],
      },
      {
        displayName: "Additional Options",
        name: "mapOptions",
        type: "collection",
        placeholder: "Add Option",
        default: {},
        displayOptions: {
          show: { resource: ["map"], operation: ["map", "startAsync"] },
        },
        options: [
          {
            displayName: "Allow Patterns",
            name: "allowPatterns",
            type: "string",
            default: "",
            placeholder: "/blog/*,/docs/*",
            description: "Comma-separated URL patterns to include",
          },
          {
            displayName: "Deny Patterns",
            name: "denyPatterns",
            type: "string",
            default: "",
            placeholder: "/login,/cart/*",
            description: "Comma-separated URL patterns to skip",
          },
          {
            displayName: "Include External Links",
            name: "includeExternal",
            type: "boolean",
            default: false,
            description: "Whether to follow links to other domains",
          },
          {
            displayName: "Max Depth",
            name: "maxDepth",
            type: "number",
            default: 3,
            description: "Maximum number of hops from the seed URL",
          },
          {
            displayName: "Max Pages",
            name: "maxPages",
            type: "number",
            default: 500,
          },
          {
            displayName: "Timeout (Seconds)",
            name: "timeout",
            type: "number",
            default: 99,
          },
        ],
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];
    const baseUrl = "https://api.geekflare.com";

    const pushResponse = (response: unknown, itemIndex: number) => {
      returnData.push(
        ...this.helpers.constructExecutionMetaData(
          this.helpers.returnJsonArray(response as IDataObject | IDataObject[]),
          { itemData: { item: itemIndex } },
        ),
      );
    };

    for (let i = 0; i < items.length; i++) {
      const operation = this.getNodeParameter("operation", i) as string;
      let body: IDataObject = {};

      try {
        if (JOB_OPERATIONS.includes(operation)) {
          const spec = ASYNC_SCRAPE_OPERATIONS.includes(operation)
            ? buildAsyncScrapeRequest(this, i, operation)
            : buildCrawlMapRequest(this, i, operation);
          const jobResponse =
            await this.helpers.httpRequestWithAuthentication.call(
              this,
              "geekflareApi",
              {
                method: spec.method,
                url: `${baseUrl}${spec.path}`,
                qs: spec.qs,
                body: spec.body,
                json: true,
              },
            );
          pushResponse(jobResponse, i);
          continue;
        }

        if (operation === "webscraping") {
          const url = this.getNodeParameter("url", i) as string;
          body = { url, ...buildScrapeOptions(this, i) };
        } else if (operation === "metascraping") {
          const url = this.getNodeParameter("url", i) as string;
          const format = this.getNodeParameter("metaFormat", i) as string;
          const opts = this.getNodeParameter(
            "metascrapingOptions",
            i,
          ) as IDataObject;
          body = { url, format, ...stripEmpty(opts) };
        } else if (operation === "brand") {
          const url = this.getNodeParameter("url", i) as string;
          const opts = this.getNodeParameter("brandOptions", i) as IDataObject;
          body = { url, ...stripEmpty(opts) };
        } else if (operation === "screenshot") {
          const url = this.getNodeParameter("url", i) as string;
          const opts = this.getNodeParameter(
            "screenshotOptions",
            i,
          ) as IDataObject;
          body = { url, ...stripEmpty(opts) };
        } else if (operation === "dnsrecord") {
          const url = this.getNodeParameter("url", i) as string;
          const types = this.getNodeParameter("types", i) as string[];
          body = { url, types };
        } else if (
          ["up", "redirectcheck", "brokenlink", "mtr", "mixedcontent"].includes(
            operation,
          )
        ) {
          const url = this.getNodeParameter("url", i) as string;
          const opts = this.getNodeParameter("commonOptions", i) as IDataObject;
          body = { url, ...stripEmpty(opts) };
        } else if (operation === "loadtime") {
          const url = this.getNodeParameter("url", i) as string;
          const opts = this.getNodeParameter(
            "loadtimeOptions",
            i,
          ) as IDataObject;
          const flat = stripEmpty(opts);
          if (flat.targetCountries !== undefined) {
            const targetCountries = (flat.targetCountries as string)
              .split(",")
              .map((c) => c.trim())
              .filter((c) => c.length > 0);
            delete flat.targetCountries;
            if (targetCountries.length > 0)
              flat.targetCountries = targetCountries;
          }
          body = { url, ...flat };
        } else if (["tlsscan", "dnssec", "ping"].includes(operation)) {
          const url = this.getNodeParameter("url", i) as string;
          body = { url };
        } else if (operation === "url2pdf") {
          const url = this.getNodeParameter("url", i) as string;
          const opts = this.getNodeParameter(
            "url2pdfOptions",
            i,
          ) as IDataObject;
          const flat = stripEmpty(opts);
          const margin: IDataObject = {};
          if (flat.marginTop !== undefined) {
            margin.top = flat.marginTop;
            delete flat.marginTop;
          }
          if (flat.marginBottom !== undefined) {
            margin.bottom = flat.marginBottom;
            delete flat.marginBottom;
          }
          if (flat.marginLeft !== undefined) {
            margin.left = flat.marginLeft;
            delete flat.marginLeft;
          }
          if (flat.marginRight !== undefined) {
            margin.right = flat.marginRight;
            delete flat.marginRight;
          }
          body = { url, ...flat };
          if (Object.keys(margin).length > 0) body.margin = margin;
        } else if (operation === "openport") {
          const url = this.getNodeParameter("url", i) as string;
          const opts = this.getNodeParameter(
            "openportOptions",
            i,
          ) as IDataObject;
          const flat = stripEmpty(opts);
          if (flat.topPorts !== undefined) {
            flat.topPorts = Number(flat.topPorts);
          }
          body = { url, ...flat };
        } else if (operation === "lighthouse") {
          const url = this.getNodeParameter("url", i) as string;
          const opts = this.getNodeParameter(
            "lighthouseOptions",
            i,
          ) as IDataObject;
          const flat = stripEmpty(opts);
          if (flat.parameters !== undefined) {
            const parameters = (flat.parameters as string)
              .split(/\s+/)
              .filter((p) => p.length > 0);
            delete flat.parameters;
            if (parameters.length > 0) flat.parameters = parameters;
          }
          body = { url, ...flat };
        } else if (operation === "search") {
          const query = this.getNodeParameter("query", i) as string;
          const opts = this.getNodeParameter("searchOptions", i) as IDataObject;
          const flat = stripEmpty(opts);
          if (!flat.scrape) delete flat.scrapeLimit;
          body = { query, ...flat };
        } else {
          throw new NodeOperationError(
            this.getNode(),
            `Unknown operation: ${operation}`,
            { itemIndex: i },
          );
        }

        const response = await this.helpers.httpRequestWithAuthentication.call(
          this,
          "geekflareApi",
          {
            method: "POST",
            url: `${baseUrl}/${operation}`,
            body,
            json: true,
          },
        );

        pushResponse(response, i);
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: { error: (error as Error).message },
            pairedItem: { item: i },
          });
          continue;
        }
        if (error instanceof NodeOperationError) {
          throw new NodeOperationError(this.getNode(), error.message, {
            itemIndex: i,
          });
        }
        throw new NodeApiError(this.getNode(), error as JsonObject, {
          itemIndex: i,
        });
      }
    }

    return [returnData];
  }
}

function stripEmpty(obj: IDataObject): IDataObject {
  const result: IDataObject = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== "" && value !== null && value !== undefined && value !== 0) {
      result[key] = value;
    }
  }
  return result;
}

function toProxyMode(value: unknown): boolean | string {
  if (value === "true" || value === true) return true;
  if (value === "false" || value === false) return false;
  return value as string;
}

function parseJsonField(
  ctx: IExecuteFunctions,
  name: string,
  value: unknown,
  itemIndex: number,
): IDataObject | undefined {
  if (typeof value === "object" && value !== null) {
    return Object.keys(value).length > 0 ? (value as IDataObject) : undefined;
  }
  const trimmed = String(value ?? "").trim();
  if (!trimmed || trimmed === "{}") return undefined;
  try {
    return JSON.parse(trimmed) as IDataObject;
  } catch {
    throw new NodeOperationError(ctx.getNode(), `${name} is not valid JSON`, {
      itemIndex,
    });
  }
}

interface IJobRequest {
  method: IHttpRequestMethods;
  path: string;
  body?: IDataObject;
  qs?: IDataObject;
}

const CRAWL_MAP_OPERATIONS = [
  "start",
  "startSync",
  "list",
  "getStatus",
  "getErrors",
  "getTrace",
  "cancel",
  "getWebhookDeliveries",
  "download",
  "map",
  "startAsync",
  "getAsyncStatus",
];

const ASYNC_SCRAPE_OPERATIONS = [
  "asyncScrapeStart",
  "asyncScrapeStatus",
  "asyncScrapeDownload",
  "asyncScrapeCancel",
];

const JOB_OPERATIONS = [...CRAWL_MAP_OPERATIONS, ...ASYNC_SCRAPE_OPERATIONS];

const MAX_ASYNC_SCRAPE_URLS = 10000;

/** The scrape settings shared by Web Scraping and Async Scraping. */
function buildScrapeOptions(ctx: IExecuteFunctions, i: number): IDataObject {
  const format = ctx.getNodeParameter("format", i) as string[];
  const opts = ctx.getNodeParameter("webscrapingOptions", i) as IDataObject;
  const flat = stripEmpty(opts);

  if (format.length > 3) {
    throw new NodeOperationError(
      ctx.getNode(),
      "Select up to 3 output formats",
      { itemIndex: i },
    );
  }

  if (flat.proxyMode !== undefined) {
    flat.proxyMode = toProxyMode(flat.proxyMode);
  }

  for (const key of ["extractionSchema", "aiPrompt"]) {
    if (flat[key] !== undefined) {
      const parsed = parseJsonField(ctx, key, flat[key], i);
      if (parsed) flat[key] = parsed;
      else delete flat[key];
    }
  }

  if (flat.extractionMode === "template" && flat.template === undefined) {
    flat.template = "product";
  }
  if (
    (flat.extractionMode === "cssSchema" ||
      flat.extractionMode === "xpathSchema") &&
    flat.extractionSchema === undefined
  ) {
    throw new NodeOperationError(
      ctx.getNode(),
      "Extraction Schema (JSON) is required for CSS Schema and XPath Schema extraction modes",
      { itemIndex: i },
    );
  }

  return { format, ...flat };
}

/** Accepts an array, or text with one URL per line or comma-separated URLs. */
function parseUrls(value: unknown): string[] {
  const list = Array.isArray(value)
    ? value.map((url) => String(url ?? ""))
    : String(value ?? "").split(/\s+|,(?=\s*https?:\/\/)/);
  return list.map((url) => url.trim()).filter((url) => url.length > 0);
}

function buildAsyncScrapeRequest(
  ctx: IExecuteFunctions,
  i: number,
  operation: string,
): IJobRequest {
  if (operation === "asyncScrapeStart") {
    const urls = parseUrls(ctx.getNodeParameter("urls", i));
    if (urls.length === 0) {
      throw new NodeOperationError(ctx.getNode(), "Add at least one URL", {
        itemIndex: i,
      });
    }
    if (urls.length > MAX_ASYNC_SCRAPE_URLS) {
      throw new NodeOperationError(
        ctx.getNode(),
        `A job takes up to 10,000 URLs, and this list has ${urls.length}`,
        { itemIndex: i },
      );
    }
    const scrapeOptions = buildScrapeOptions(ctx, i);
    // Results of a job are always files, so this Web Scraping option does not apply.
    delete scrapeOptions.fileOutput;
    const webhook = ctx.getNodeParameter(
      "asyncScrapeWebhookOptions",
      i,
    ) as IDataObject;
    return {
      method: "POST",
      path: "/webscraping/async",
      body: { urls, ...scrapeOptions, ...removeEmpty(webhook) },
    };
  }

  const jobId = encodeURIComponent(
    (ctx.getNodeParameter("asyncScrapeJobId", i) as string).trim(),
  );
  if (!jobId) {
    throw new NodeOperationError(ctx.getNode(), "Job ID is required", {
      itemIndex: i,
    });
  }
  const base = `/webscraping/async/${jobId}`;

  if (operation === "asyncScrapeCancel") {
    return { method: "POST", path: `${base}/cancel` };
  }
  if (operation === "asyncScrapeDownload") {
    const opts = ctx.getNodeParameter("downloadOptions", i) as IDataObject;
    return { method: "GET", path: `${base}/download`, qs: removeEmpty(opts) };
  }
  const opts = ctx.getNodeParameter("paginationOptions", i) as IDataObject;
  return { method: "GET", path: base, qs: removeEmpty(opts) };
}

function buildCrawlMapRequest(
  ctx: IExecuteFunctions,
  i: number,
  operation: string,
): IJobRequest {
  if (operation === "start" || operation === "startSync") {
    const url = ctx.getNodeParameter("url", i) as string;
    const opts = ctx.getNodeParameter("crawlOptions", i) as IDataObject;
    const body: IDataObject = { url, ...normalizeScope(opts) };
    if (operation === "start") {
      const webhook = ctx.getNodeParameter(
        "crawlWebhookOptions",
        i,
      ) as IDataObject;
      Object.assign(body, removeEmpty(webhook));
    }
    return {
      method: "POST",
      path: operation === "start" ? "/crawl" : "/crawl/sync",
      body,
    };
  }

  if (operation === "list") {
    const opts = ctx.getNodeParameter("listOptions", i) as IDataObject;
    return { method: "GET", path: "/crawl", qs: removeEmpty(opts) };
  }

  if (operation === "map" || operation === "startAsync") {
    const url = ctx.getNodeParameter("url", i) as string;
    const opts = ctx.getNodeParameter("mapOptions", i) as IDataObject;
    const body: IDataObject = { url, ...normalizeScope(opts) };
    if (operation === "startAsync") {
      const webhookUrl = ctx.getNodeParameter("mapWebhookUrl", i) as string;
      if (webhookUrl) body.webhookUrl = webhookUrl;
    }
    return {
      method: "POST",
      path: operation === "map" ? "/map" : "/map/async",
      body,
    };
  }

  if (operation === "getAsyncStatus") {
    const jobId = encodeURIComponent(
      ctx.getNodeParameter("mapJobId", i) as string,
    );
    return { method: "GET", path: `/map/async/${jobId}` };
  }

  const crawlId = encodeURIComponent(
    ctx.getNodeParameter("crawlId", i) as string,
  );
  const base = `/crawl/${crawlId}`;

  if (operation === "getStatus") {
    const opts = ctx.getNodeParameter("paginationOptions", i) as IDataObject;
    return { method: "GET", path: base, qs: removeEmpty(opts) };
  }
  if (operation === "getErrors") {
    const opts = ctx.getNodeParameter("errorsOptions", i) as IDataObject;
    return { method: "GET", path: `${base}/errors`, qs: removeEmpty(opts) };
  }
  if (operation === "getTrace") {
    const url = ctx.getNodeParameter("traceUrl", i) as string;
    return { method: "GET", path: `${base}/trace`, qs: { url } };
  }
  if (operation === "cancel") {
    return { method: "POST", path: `${base}/cancel` };
  }
  if (operation === "getWebhookDeliveries") {
    const opts = ctx.getNodeParameter("paginationOptions", i) as IDataObject;
    return { method: "GET", path: `${base}/webhooks`, qs: removeEmpty(opts) };
  }
  if (operation === "download") {
    const opts = ctx.getNodeParameter("downloadOptions", i) as IDataObject;
    return { method: "GET", path: `${base}/download`, qs: removeEmpty(opts) };
  }

  throw new NodeOperationError(
    ctx.getNode(),
    `Unknown operation: ${operation}`,
    { itemIndex: i },
  );
}

function normalizeScope(opts: IDataObject): IDataObject {
  const flat = removeEmpty(opts);
  if (flat.proxyMode !== undefined) {
    flat.proxyMode = toProxyMode(flat.proxyMode);
  }
  for (const key of ["allowPatterns", "denyPatterns"]) {
    if (flat[key] !== undefined) {
      const list = (flat[key] as string)
        .split(",")
        .map((p) => p.trim())
        .filter((p) => p.length > 0);
      delete flat[key];
      if (list.length > 0) flat[key] = list;
    }
  }
  return flat;
}

function removeEmpty(obj: IDataObject): IDataObject {
  const result: IDataObject = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value === "" || value === null || value === undefined) continue;
    if (Array.isArray(value) && value.length === 0) continue;
    result[key] = value;
  }
  return result;
}
