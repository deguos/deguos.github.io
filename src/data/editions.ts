import { Edition } from '../types';

export const EDITIONS: Edition[] = [
  {
    id: 'ultra',
    name: 'DeguOS Ultra',
    tagline: 'Flagship Luxury & AI Workstation Edition',
    category: 'Flagship & Personal',
    description: 'The pinnacle of luxury computing. Engineered for AI researchers, flagship hardware enthusiasts, and demanding professionals seeking quantum-grade speed and bespoke DeguOS aesthetics.',
    badge: 'Flagship Luxury',
    highlights: [
      'Bespoke translucent glass interface with neural AI copilot integration',
      'Hardware-isolated secure enclave with Khwarizm Cloud zero-trust sync',
      'Unrestricted multi-GPU compute passthrough & CUDA 13 optimization',
      'Customizable tactile soundscapes & milled aluminum window framing'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu-rt (Real-Time Kernel)',
      memoryMin: '32 GB RAM Recommended',
      storageMin: '512 GB NVMe Gen5',
      targetAudience: 'AI Architects, Executives, Flagship Creators'
    },
    isoFilename: 'deguos-2027-ultra-x86_64.iso',
    size: '6.8 GB',
    checksum: 'sha256:8f4c2b9a7e1d3f6c8a2b5e4d1c7f9a3b6e8d2c1a',
    featured: true
  },
  {
    id: 'premium',
    name: 'DeguOS Premium',
    tagline: 'Studio-Grade Workstation & Creative Masterpiece',
    category: 'Flagship & Personal',
    description: 'Tailored for elite studios, designers, and developers. Combines high-velocity system acceleration with sublime visual polish and seamless Khwarizm Cloud workflows.',
    badge: 'Studio Grade',
    highlights: [
      'Curated creative software suites with zero latency audio pipelines',
      'Advanced color management (HDR 1000+ & DCI-P3 native display profiles)',
      'Instant snapshot rollback and snapshot versioning for projects',
      'Priority access to Khwarizm Islamabad regional AI compute clusters'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu-zen',
      memoryMin: '16 GB RAM',
      storageMin: '256 GB NVMe SSD',
      targetAudience: 'Designers, Software Engineers, Media Studios'
    },
    isoFilename: 'deguos-2027-premium-x86_64.iso',
    size: '5.2 GB',
    checksum: 'sha256:3d2e1f9c8b7a6f5e4d3c2b1a9f8e7d6c5b4a3f2e'
  },
  {
    id: 'desktop',
    name: 'DeguOS Desktop',
    tagline: 'Refined Everyday Flagship OS',
    category: 'Flagship & Personal',
    description: 'The quintessential DeguOS experience. Balances fluid translucent glass visuals, blazing-fast application startup, and effortless productivity for daily digital life.',
    badge: 'Most Popular',
    highlights: [
      'Intuitive floating window management and workspace docking',
      'Integrated encrypted password vault and hardware file locker',
      'Low battery consumption profile with intelligent CPU throttling',
      'Instant Light (Monochrome Grey) and Dark (Emerald Green) switching'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu',
      memoryMin: '8 GB RAM',
      storageMin: '128 GB SSD',
      targetAudience: 'Everyday Professionals, Power Users, Students'
    },
    isoFilename: 'deguos-2027-desktop-x86_64.iso',
    size: '4.1 GB',
    checksum: 'sha256:1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b'
  },
  {
    id: 'core',
    name: 'DeguOS Core',
    tagline: 'Immutable Foundational Architecture',
    category: 'Enterprise & Core',
    description: 'An ultra-clean, minimalist base for systems engineers, embedded developers, and custom distributions. Features an immutable root filesystem and atomic updates.',
    badge: 'Immutable Base',
    highlights: [
      'Atomic read-only root filesystem with instant rollback guarantees',
      'Minimalist attack surface with zero unnecessary pre-installed daemons',
      'Full containerization readiness (Docker & Podman native runtime)',
      'Extensive CLI tooling and kernel header modularity'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu-core-lts',
      memoryMin: '2 GB RAM',
      storageMin: '32 GB eMMC / SSD',
      targetAudience: 'Systems Engineers, DevOps, Custom Builders'
    },
    isoFilename: 'deguos-2027-core-x86_64.iso',
    size: '2.1 GB',
    checksum: 'sha256:9f8e7d6c5b4a3f2e1a2b3c4d5e6f7a8b9c0d1e2f'
  },
  {
    id: 'server',
    name: 'DeguOS Server',
    tagline: 'High-Availability Enterprise Infrastructure',
    category: 'Enterprise & Core',
    description: 'Engineered for enterprise data centers, financial institutions, and mission-critical hybrid cloud nodes. Delivers unbreakable reliability, kernel live-patching, and zero-trust encryption.',
    badge: 'Enterprise Core',
    highlights: [
      'Zero-downtime kernel live patching and automated failover clustering',
      'Military-grade cryptographic storage encryption (AES-XTS 512-bit)',
      'Optimized for high-throughput microservices and distributed databases',
      'Direct integration with Red Hat and Khwarizm Enterprise Management'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu-enterprise-lts',
      memoryMin: '4 GB RAM',
      storageMin: '64 GB NVMe',
      targetAudience: 'Enterprise IT, Cloud Providers, Financial Institutions'
    },
    isoFilename: 'deguos-2027-server-x86_64.iso',
    size: '3.4 GB',
    checksum: 'sha256:5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1a2b3c4d'
  },
  {
    id: 'organization',
    name: 'DeguOS for Organization',
    tagline: 'Your organization. Your OS',
    category: 'Enterprise & Core',
    description: 'An Operating System built for those organizations that require control, consistency and confidence. With the Organization Edition you can have your Business, Public Sector or Government organization shape the OS to fit their needs around their identity, workflow’s and security etc. with the support behind you all the way.',
    badge: 'Organization Mesh',
    highlights: [
      'Security and compliance',
      'Device management',
      'Updates and stability',
      'Data privacy',
      'Productivity and integration',
      'Deployment and scale',
      'Dedicated 24/7 support'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu-org-lts',
      memoryMin: '8 GB RAM',
      storageMin: '128 GB NVMe',
      targetAudience: 'Corporations, Institutions, Multi-Site IT Teams'
    },
    isoFilename: 'deguos-2027-organization-x86_64.iso',
    size: '3.9 GB',
    checksum: 'sha256:6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b'
  },
  {
    id: 'lite',
    name: 'DeguOS Lite',
    tagline: 'Featherweight Luxury on Legacy Hardware',
    category: 'Flagship & Personal',
    description: 'Crafted to deliver modern DeguOS aesthetics and lightning-fast responsiveness on older laptops, thin clients, and resource-constrained hardware without compromising security.',
    badge: 'Featherweight',
    highlights: [
      'Ultra-low memory footprint (operates smoothly on 4GB RAM)',
      'Streamlined compositor with crisp typography and responsive transitions',
      'Extended battery life optimizer for vintage and mobile hardware',
      'Complete compatibility with standard DeguOS applications'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu-lite',
      memoryMin: '4 GB RAM',
      storageMin: '64 GB SSD',
      targetAudience: 'Legacy Hardware Owners, Lightweight Enthusiasts'
    },
    isoFilename: 'deguos-2027-lite-x86_64.iso',
    size: '2.8 GB',
    checksum: 'sha256:7a8b9c0d1e2f3a4b5c6d7e8f9a0b1a2b3c4d5e6f'
  },
  {
    id: 'education',
    name: 'DeguOS Education',
    tagline: 'Empowering Universities & Research Campuses',
    category: 'Academic',
    description: 'Built specifically for educational institutions, research labs, and students across Pakistan and international campuses. Includes pre-configured STEM toolkits and collaborative learning environments.',
    badge: 'Academic Edition',
    highlights: [
      'Pre-packaged Python, Julia, R, and STEM simulation workbenches',
      'Campus network authentication (Eduroam & Khwarizm Campus Mesh)',
      'Student distraction-free focus modes and remote proctoring tools',
      'Special academic licensing and subsidized cloud storage grants'
    ],
    specs: {
      kernel: 'Khwarizm 7.2-degu-edu',
      memoryMin: '8 GB RAM',
      storageMin: '128 GB SSD',
      targetAudience: 'Universities, STEM Students, Research Labs'
    },
    isoFilename: 'deguos-2027-education-x86_64.iso',
    size: '4.5 GB',
    checksum: 'sha256:2f3a4b5c6d7e8f9a0b1a2b3c4d5e6f7a8b9c0d1e'
  }
];
