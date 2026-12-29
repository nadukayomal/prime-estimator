# Prime Estimator

**Professional construction cost estimation and quantity surveying services across Sri Lanka and worldwide.**

Prime Estimator helps homeowners, contractors, architects, and developers build with confidence through accurate cost estimates, detailed Bills of Quantities (BOQ), material take-offs, and professional quantity surveying support.

The website presents the company’s services, capabilities, company information, and enquiry options through a polished, responsive, and accessible experience.

## What We Offer

### House Cost Estimation

Clear, detailed pre-construction budgets tailored from architectural drawings, including:

- Elemental cost breakdowns
- Stage-wise budget schedules
- Material and labour cost comparisons
- Cost-saving and value-engineering options

### BOQ and Quantity Take-off

Accurate, trade-by-trade measurement information for obtaining transparent contractor quotations and controlling material requirements.

### Quantity Surveying Services

Commercial and cost-management support throughout the project lifecycle, including:

- Tender evaluation
- Contractor bid comparisons
- Interim valuations
- Variation assessments
- Final account preparation

### Local and International Projects

Cost consultancy for projects in Sri Lanka and overseas, with remote collaboration, region-specific rate benchmarking, and support using recognized measurement standards.

## Website Overview

The Prime Estimator website provides:

- A clear introduction to the company and its services
- Company vision and mission
- Individual service descriptions and deliverables
- Responsive navigation for desktop and mobile users
- Direct email and WhatsApp contact options
- A project enquiry form
- SEO-friendly page titles and descriptions
- Animated architectural branding and subtle blueprint-inspired visuals
- Accessible, mobile-first layouts

## Main Pages

| Page | Purpose |
|---|---|
| **Home** | Introduces the company, process, and key services |
| **About Us** | Presents the company background, values, vision, and mission |
| **Products & Services** | Details available estimating and quantity surveying services |
| **Contact Us** | Allows clients to submit project enquiries and use direct contact channels |

## Technology

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- App Router
- Custom SVG components and animations
- Next.js built-in metadata support

## Project Structure

```text
client/
├── public/
│   └── assets/          # Images, logos, and floorplan resources
├── src/
│   ├── app/             # Application pages and layouts
│   ├── components/      # Shared UI and branded components
│   └── data/            # Company and service content
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

## Local Development

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
cd client
npm install
npm run dev
```

The development website will normally be available at `http://localhost:3000`.

### Production Build

```bash
cd client
npm run build
npm start
```

## Enquiry Handling

The current enquiry form validates user input and prepares the submitted project details for the visitor’s email application. It also connects clients to direct email and WhatsApp channels.

A server-side enquiry API or email integration can be added when live form delivery and automated responses are required.

## Brand Design

The interface uses:

- Dark navy: `#082537`
- Accent gold: `#E7B650`
- Soft cream: `#FBF4D4`
- Light gray: `#E3E2E4`
- Inter for interface text
- Playfair Display for editorial headings
- Montserrat for branding and display elements

## License

MIT License. See [LICENSE](LICENSE) for details.