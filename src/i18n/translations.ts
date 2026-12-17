import { Language } from '../types';

export interface EditionTranslation {
  name: string;
  tagline: string;
  description: string;
  badge: string;
  highlights: string[];
  memoryMin: string;
}

export const TRANSLATIONS: Record<Language, {
  nav: {
    overview: string;
    editions: string;
    ecosystem: string;
    resources: string;
    marketplace: string;
    download: string;
    closeMenu: string;
    menuEditionsTab: string;
    menuResourcesTab: string;
    menuMarketplaceTab: string;
    flagshipPersonal: string;
    enterpriseCore: string;
    lightAcademic: string;
    khwarizmEcosystem: string;
    sovereignCloudTitle: string;
    sovereignCloudDesc: string;
    getIso: string;
    devDocs: string;
    devDocsDesc: string;
    exploreDocs: string;
    securityWhitepapers: string;
    securityWhitepapersDesc: string;
    readWhitepaper: string;
    sdkToolkit: string;
    sdkToolkitDesc: string;
    getToolkit: string;
    spatialApps: string;
    spatialAppsDesc: string;
    browseStore: string;
    aiModels: string;
    aiModelsDesc: string;
    viewModels: string;
    enterpriseExt: string;
    enterpriseExtDesc: string;
    exploreExt: string;
    mobileTitle: string;
    newBadge: string;
    editionShort: Record<string, string>;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    downloadFlagship: string;
    exploreEditions: string;
    workstationTitle: string;
    themeLight: string;
    themeDark: string;
    meshLabel: string;
    powerLabel: string;
    terminalPlaceholder: string;
    run: string;
    vaultTitle: string;
    encryptedLabel: string;
    aiTitle: string;
    aiOnline: string;
    aiDesc: string;
    telemetryHeader: string;
    settingsTitle: string;
    parentOrg: string;
    headquarters: string;
    hqLocation: string;
    hqSub: string;
    dockTerminal: string;
    dockFiles: string;
    dockAi: string;
    dockSettings: string;
    dockIso: string;
  };
  editionsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      flagship: string;
      enterprise: string;
      academic: string;
    };
    flagshipBadge: string;
    kernelLabel: string;
    requirementsLabel: string;
    exploreBtn: string;
    downloadBtn: string;
    isoLabel: string;
    items: Record<string, EditionTranslation>;
  };
  sovereign: {
    eyebrow: string;
    title: string;
    descPrefix: string;
    descSuffix: string;
    features: { title: string; desc: string }[];
    portalBtn: string;
    cloudTitle: string;
    cloudSubtitle: string;
    allOperational: string;
    isbNode: string;
    khiNode: string;
    latency: string;
    vaultsActive: string;
    nodesCount: string;
    pqcTitle: string;
    pqcDesc: string;
    secureBadge: string;
  };
  downloadModal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectEdition: string;
    architecture: string;
    desktopExperience: string;
    copyChecksum: string;
    copied: string;
    cancel: string;
    startDownload: string;
    downloading: string;
    initiatedMsg: string;
    archOptions: { x86: string; arm: string; riscv: string };
    uiOptions: { pear: string; garuda: string; core: string };
  };
  footer: {
    brandDesc: string;
    khwarizmTitle: string;
    aboutUs: string;
    ecosystem: string;
    careers: string;
    newsroom: string;
    editionsTitle: string;
    editionsLinks: {
      core: string;
      server: string;
      lite: string;
      desktop: string;
      education: string;
      premium: string;
      ultra: string;
      organization: string;
    };
    resourcesTitle: string;
    videos: string;
    blog: string;
    wiki: string;
    support: string;
    downloadCenter: string;
    communicationTitle: string;
    communicationLinks: {
      socioon: string;
      asani: string;
      bluesky: string;
      mastodon: string;
      facebook: string;
      instagram: string;
      youtube: string;
    };
    otherTitle: string;
    copyright: string;
    legalLinks: {
      hub: string;
      terms: string;
      privacy: string;
      cookies: string;
      buyer: string;
      organization: string;
      licenses: string;
      copyright: string;
      trademark: string;
      legalNotice: string;
    };
    trustLinks: {
      center: string;
      security: string;
      codeSigning: string;
      supportLifecycle: string;
      productsEditions: string;
    };
  };
  pages: {
    backHome: string;
    exploreEcosystem: string;
    sovereignNote: string;
    categories: Record<string, string>;
    routes: Record<string, { title: string; desc: string; action: string; content: string }>;
  };
}> = {
  en: {
    nav: {
      overview: 'Overview',
      editions: 'Editions',
      ecosystem: 'Ecosystem',
      resources: 'Resources',
      marketplace: 'Marketplace',
      download: 'Download',
      closeMenu: 'Close Menu',
      menuEditionsTab: '8 Luxury Editions',
      menuResourcesTab: 'Resources & Docs',
      menuMarketplaceTab: 'Apps & Marketplace',
      flagshipPersonal: 'Flagship & Personal',
      enterpriseCore: 'Enterprise & Core',
      lightAcademic: 'Light & Academic',
      khwarizmEcosystem: 'Khwarizm Ecosystem',
      sovereignCloudTitle: 'Khwarizm Cloud',
      sovereignCloudDesc: 'Engineered in Pakistan with zero backdoor telemetry and hardware-enforced cryptographic trust.',
      getIso: 'Get DeguOS ISO',
      devDocs: 'Developer Documentation',
      devDocsDesc: 'Comprehensive guides on building DeguOS native apps, custom kernel modules, and secure enclave extensions.',
      exploreDocs: 'Explore Docs →',
      securityWhitepapers: 'Security & Whitepapers',
      securityWhitepapersDesc: 'Post-quantum cryptography specs, hardware verification reports, and Khwarizm audit certificates.',
      readWhitepaper: 'Read Whitepaper →',
      sdkToolkit: 'SDK & CLI Toolkit',
      sdkToolkitDesc: 'Download the DeguOS development toolkit for local compilation and container management.',
      getToolkit: 'Get Toolkit →',
      spatialApps: 'Glass Desktop Applications',
      spatialAppsDesc: 'Explore curated glass productivity tools, audio production suites, and neural workspaces.',
      browseStore: 'Browse Store →',
      aiModels: 'AI Models & Enclaves',
      aiModelsDesc: 'Download verified local AI models optimized for DeguOS NPU and GPU hardware acceleration.',
      viewModels: 'View Models →',
      enterpriseExt: 'Enterprise Extensions',
      enterpriseExtDesc: 'Secure server plugins, multi-cluster management agents, and federated directory connectors.',
      exploreExt: 'Explore Extensions →',
      mobileTitle: 'DeguOS Navigation',
      newBadge: 'New',
      editionShort: {
        ultra: 'Flagship Luxury & AI Workstation',
        premium: 'Studio Grade Workstation',
        desktop: 'Refined Everyday Flagship',
        server: 'Enterprise Data Center Node',
        core: 'Immutable Foundational Base',
        organization: 'Enterprise Fleet Management',
        lite: 'Featherweight for Legacy Hardware',
        education: 'Universities & Research Labs',
      },
    },
    hero: {
      eyebrow: 'Khwarizm Systems • Engineered in Pakistan',
      headlineStart: 'Flagship Modern Luxury',
      headlineAccent: 'Operating System',
      subtitle: 'Uniting enterprise infrastructure with bespoke personal luxury. Experience DeguOS translucent glass elegance and high-velocity workstation power.',
      downloadFlagship: 'Download Flagship ISO',
      exploreEditions: 'Explore 8 Editions',
      workstationTitle: 'DeguOS Virtual Live Workstation',
      themeLight: 'Architectural Monochrome Grey',
      themeDark: 'Deep Emerald Green',
      meshLabel: 'Islamabad Secure Mesh',
      powerLabel: '100% AC Power',
      terminalPlaceholder: 'Type command (e.g. neofetch, status, help)...',
      run: 'Run',
      vaultTitle: 'Encrypted Vault / Khwarizm Cloud',
      encryptedLabel: 'Encrypted AES-256',
      aiTitle: 'Khwarizm Neural AI Copilot',
      aiOnline: 'Online (Islamabad Node)',
      aiDesc: 'Fully offline-capable local LLM acceleration running on DeguOS Ultra enclaves. Zero data sent to external third parties.',
      telemetryHeader: '# System Telemetry',
      settingsTitle: 'DeguOS Control Center',
      parentOrg: 'Parent Organization',
      headquarters: 'Headquarters',
      hqLocation: 'Islamabad & Karachi, Pakistan',
      hqSub: 'Flagship Computing Ecosystem',
      dockTerminal: 'Terminal',
      dockFiles: 'File Manager',
      dockAi: 'AI Neural Copilot',
      dockSettings: 'System Settings',
      dockIso: 'ISO',
    },
    editionsSection: {
      eyebrow: 'The Luxury Bento Matrix',
      title: 'Eight Bespoke Editions for Every Computing Need',
      subtitle: 'From flagship AI workstations and studio suites to immutable server cores and enterprise fleets.',
      filters: {
        all: 'All',
        flagship: 'Flagship & Personal',
        enterprise: 'Enterprise & Core',
        academic: 'Academic',
      },
      flagshipBadge: 'Flagship Luxury',
      kernelLabel: 'Kernel',
      requirementsLabel: 'Requirements',
      exploreBtn: 'Explore',
      downloadBtn: 'Download ISO',
      isoLabel: 'ISO',
      items: {
        ultra: {
          name: 'DeguOS Ultra',
          tagline: 'Flagship Luxury & AI Workstation Edition',
          description: 'The pinnacle of luxury computing. Engineered for AI researchers, flagship hardware enthusiasts, and demanding professionals seeking quantum-grade speed and bespoke DeguOS aesthetics.',
          badge: 'Flagship Luxury',
          memoryMin: '32 GB RAM Recommended',
          highlights: [
            'Bespoke translucent glass interface with neural AI copilot integration',
            'Hardware-isolated secure enclave with Khwarizm Cloud zero-trust sync',
            'Unrestricted multi-GPU compute passthrough & CUDA 13 optimization',
            'Customizable tactile soundscapes & milled aluminum window framing',
          ],
        },
        premium: {
          name: 'DeguOS Premium',
          tagline: 'Studio-Grade Workstation & Creative Masterpiece',
          description: 'Tailored for elite studios, designers, and developers. Combines high-velocity system acceleration with sublime visual polish and seamless Khwarizm Cloud workflows.',
          badge: 'Studio Grade',
          memoryMin: '16 GB RAM',
          highlights: [
            'Curated creative software suites with zero latency audio pipelines',
            'Advanced color management (HDR 1000+ & DCI-P3 native display profiles)',
            'Instant snapshot rollback and snapshot versioning for projects',
            'Priority access to Khwarizm Islamabad regional AI compute clusters',
          ],
        },
        desktop: {
          name: 'DeguOS Desktop',
          tagline: 'Refined Everyday Flagship OS',
          description: 'The quintessential DeguOS experience. Balances fluid translucent glass visuals, blazing-fast application startup, and effortless productivity for daily digital life.',
          badge: 'Most Popular',
          memoryMin: '8 GB RAM',
          highlights: [
            'Intuitive floating window management and workspace docking',
            'Integrated encrypted password vault and hardware file locker',
            'Low battery consumption profile with intelligent CPU throttling',
            'Instant Light (Monochrome Grey) and Dark (Emerald Green) switching',
          ],
        },
        core: {
          name: 'DeguOS Core',
          tagline: 'Immutable Foundational Architecture',
          description: 'An ultra-clean, minimalist base for systems engineers, embedded developers, and custom distributions. Features an immutable root filesystem and atomic updates.',
          badge: 'Immutable Base',
          memoryMin: '2 GB RAM',
          highlights: [
            'Atomic read-only root filesystem with instant rollback guarantees',
            'Minimalist attack surface with zero unnecessary pre-installed daemons',
            'Full containerization readiness (Docker & Podman native runtime)',
            'Extensive CLI tooling and kernel header modularity',
          ],
        },
        server: {
          name: 'DeguOS Server',
          tagline: 'High-Availability Enterprise Infrastructure',
          description: 'Engineered for enterprise data centers, financial institutions, and mission-critical hybrid cloud nodes. Delivers unbreakable reliability, kernel live-patching, and zero-trust encryption.',
          badge: 'Enterprise Core',
          memoryMin: '4 GB RAM',
          highlights: [
            'Zero-downtime kernel live patching and automated failover clustering',
            'Military-grade cryptographic storage encryption (AES-XTS 512-bit)',
            'Optimized for high-throughput microservices and distributed databases',
            'Direct integration with Red Hat and Khwarizm Enterprise Management',
          ],
        },
        organization: {
          name: 'DeguOS for Organization',
          tagline: 'Your organization. Your OS',
          description: 'An Operating System built for those organizations that require control, consistency and confidence. With the Organization Edition you can have your Business, Public Sector or Government organization shape the OS to fit their needs around their identity, workflow’s and security etc. with the support behind you all the way.',
          badge: 'Organization Mesh',
          memoryMin: '8 GB RAM',
          highlights: [
            'Security and compliance',
            'Device management',
            'Updates and stability',
            'Data privacy',
            'Productivity and integration',
            'Deployment and scale',
            'Dedicated 24/7 support',
          ],
        },
        lite: {
          name: 'DeguOS Lite',
          tagline: 'Featherweight Luxury on Legacy Hardware',
          description: 'Crafted to deliver modern DeguOS aesthetics and lightning-fast responsiveness on older laptops, thin clients, and resource-constrained hardware without compromising security.',
          badge: 'Featherweight',
          memoryMin: '4 GB RAM',
          highlights: [
            'Ultra-low memory footprint (operates smoothly on 4GB RAM)',
            'Streamlined compositor with crisp typography and responsive transitions',
            'Extended battery life optimizer for vintage and mobile hardware',
            'Complete compatibility with standard DeguOS applications',
          ],
        },
        education: {
          name: 'DeguOS Education',
          tagline: 'Empowering Universities & Research Campuses',
          description: 'Built specifically for educational institutions, research labs, and students across Pakistan and international campuses. Includes pre-configured STEM toolkits and collaborative learning environments.',
          badge: 'Academic Edition',
          memoryMin: '8 GB RAM',
          highlights: [
            'Pre-packaged Python, Julia, R, and STEM simulation workbenches',
            'Campus network authentication (Eduroam & Khwarizm Campus Mesh)',
            'Student distraction-free focus modes and remote proctoring tools',
            'Special academic licensing and subsidized cloud storage grants',
          ],
        },
      },
    },
    sovereign: {
      eyebrow: 'Khwarizm Systems Authority',
      title: 'Engineered in Pakistan for Global Digital Independence',
      descPrefix: 'Architected by',
      descSuffix: 'DeguOS is built from the ground up to eliminate foreign telemetry, protect national and enterprise data assets, and deliver unmatched luxury hardware craftsmanship.',
      features: [
        {
          title: 'Zero Telemetry & 100% Deterministic Source Code',
          desc: 'Every binary package is compiled directly from verifiable open-source repositories in Islamabad and Karachi data nodes.',
        },
        {
          title: 'Hybrid Cloud & Enterprise Node Federation',
          desc: 'Seamlessly sync your personal or enterprise vaults across private Kubernetes clusters and secure edge servers.',
        },
        {
          title: 'Bespoke Glass Interface & Kernel Engineering',
          desc: 'Enjoy fluid architectural glass animations, real-time kernel tuning, and uncompromising hardware elegance.',
        },
      ],
      portalBtn: 'Visit Khwarizm Systems Portal',
      cloudTitle: 'Khwarizm Enterprise Cloud',
      cloudSubtitle: 'Enterprise Node Status & Telemetry',
      allOperational: 'All Nodes Operational',
      isbNode: 'Islamabad Core Node',
      khiNode: 'Karachi Edge Node',
      latency: 'Latency',
      vaultsActive: 'Encrypted Data Vaults Active',
      nodesCount: '14,280 Nodes',
      pqcTitle: 'Post-Quantum Cryptography',
      pqcDesc: 'Lattice encryption enforced on all active sessions',
      secureBadge: 'SECURE',
    },
    downloadModal: {
      eyebrow: 'Khwarizm Secure ISO Builder',
      title: 'Download DeguOS',
      subtitle: 'Configure your DeguOS operating system build and verify SHA-256 cryptographic signatures.',
      selectEdition: 'Select Edition',
      architecture: 'Architecture',
      desktopExperience: 'Desktop Experience / UI',
      copyChecksum: 'Copy SHA-256 Checksum',
      copied: 'Checksum Copied!',
      cancel: 'Cancel',
      startDownload: 'Start Secure ISO Download',
      downloading: 'Download Initiated',
      initiatedMsg: 'Cryptographic ISO image prepared and verified by Khwarizm Systems.',
      archOptions: {
        x86: 'x86_64-v4 (Intel / AMD Flagship)',
        arm: 'ARM64 Secure Enclave',
        riscv: 'RISC-V 64-bit Workstation',
      },
      uiOptions: {
        pear: 'DeguOS Architectural Glass',
        garuda: 'Khwarizm Zen Performance',
        core: 'Enterprise Minimal Core',
      },
    },
    footer: {
      brandDesc: 'Flagship Modern Luxury Operating System & Enterprise Cloud Ecosystem. Architected by Khwarizm Systems in Pakistan.',
      khwarizmTitle: 'Khwarizm Systems',
      aboutUs: 'About Us',
      ecosystem: 'Ecosystem',
      careers: 'Careers',
      newsroom: 'Newsroom',
      editionsTitle: 'Editions',
      editionsLinks: {
        core: 'Core',
        server: 'Server',
        lite: 'Lite',
        desktop: 'Desktop',
        education: 'Education',
        premium: 'Premium',
        ultra: 'Ultra',
        organization: 'Organization',
      },
      resourcesTitle: 'Resources',
      videos: 'Videos',
      blog: 'Blog',
      wiki: 'Wiki',
      support: 'Support',
      downloadCenter: 'Download Center',
      communicationTitle: 'Communication',
      communicationLinks: {
        socioon: 'Socioon',
        asani: 'Asani',
        bluesky: 'Bluesky',
        mastodon: 'Mastodon',
        facebook: 'Facebook',
        instagram: 'Instagram',
        youtube: 'Youtube',
      },
      otherTitle: 'Other • Legal & Trust Directory',
      copyright: '© Khwarizm Systems. Headquartered in Pakistan.',
      legalLinks: {
        hub: 'Legal Hub',
        terms: 'Terms',
        privacy: 'Privacy',
        cookies: 'Cookies',
        buyer: 'Buyer Agreement',
        organization: 'Organization Legal',
        licenses: 'Licenses',
        copyright: 'Copyright',
        trademark: 'Trademark',
        legalNotice: 'Legal Notice',
      },
      trustLinks: {
        center: 'Trust Center',
        security: 'Security',
        codeSigning: 'Code Signing',
        supportLifecycle: 'Support Lifecycle',
        productsEditions: 'Products & Editions',
      },
    },
    pages: {
      backHome: 'Back to DeguOS Home',
      exploreEcosystem: 'Explore Ecosystem',
      sovereignNote: 'Architected in Pakistan by Khwarizm Systems. Guaranteed zero backdoor telemetry, deterministic open-source compilation, and hardware-enforced cryptographic trust.',
      categories: {
        editions: 'Editions',
        enterpriseCore: 'Enterprise & Core',
        flagshipPersonal: 'Flagship & Personal',
        academic: 'Academic',
        enterprise: 'Enterprise',
        downloads: 'Downloads',
        resources: 'Resources',
        legal: 'Legal',
        trust: 'Trust',
      },
      routes: {
        '/editions': {
          title: 'All DeguOS Editions',
          desc: 'Explore the complete lineup of luxury operating system editions engineered by Khwarizm Systems.',
          action: 'Compare & Download ISO',
          content: 'DeguOS provides bespoke operating system architectures tailored for every requirement, from individual AI workstations and student laptops to enterprise cloud nodes.',
        },
        '/editions/core': {
          title: 'DeguOS Core',
          desc: 'Immutable, ultra-clean foundational architecture built for systems engineers and custom deployments.',
          action: 'Download Core ISO',
          content: 'DeguOS Core features an atomic read-only root filesystem, instant rollback capabilities, and a minimal attack surface designed for high-reliability container and edge computing.',
        },
        '/editions/server': {
          title: 'DeguOS Server',
          desc: 'High-availability enterprise infrastructure engineered for mission-critical data centers and hybrid cloud nodes.',
          action: 'Deploy Server Node',
          content: 'Engineered with zero-downtime kernel live patching, military-grade cryptographic storage encryption (AES-XTS 512-bit), and seamless enterprise management integration.',
        },
        '/editions/lite': {
          title: 'DeguOS Lite',
          desc: 'Featherweight, hyper-responsive edition crafted for legacy and low-power hardware.',
          action: 'Download Lite ISO',
          content: 'Delivers modern DeguOS aesthetics and lightning-fast performance on legacy laptops and thin clients without compromising security.',
        },
        '/editions/desktop': {
          title: 'DeguOS Desktop',
          desc: 'Refined everyday flagship OS balancing fluid translucent glass visuals and effortless productivity.',
          action: 'Download Desktop ISO',
          content: 'The quintessential DeguOS experience with floating window docking, encrypted password vaults, and instant light/dark theme switching.',
        },
        '/editions/education': {
          title: 'DeguOS Education',
          desc: 'Purpose-built for universities, research institutions, and students across Pakistan and global campuses.',
          action: 'Request Campus License',
          content: 'Includes pre-configured STEM toolkits (Python, Julia, R), Eduroam campus network mesh integration, and distraction-free study modes.',
        },
        '/editions/premium': {
          title: 'DeguOS Premium',
          desc: 'Studio-grade workstation edition featuring curated creative suites and priority Khwarizm Cloud sync.',
          action: 'Download Premium ISO',
          content: 'Tailored for elite studios and developers with native HDR 1000+ color profiles, zero-latency audio pipelines, and snapshot versioning.',
        },
        '/editions/ultra': {
          title: 'DeguOS Ultra',
          desc: 'The pinnacle of luxury computing for AI workstations and flagship hardware.',
          action: 'Download Ultra ISO',
          content: 'Features bespoke translucent glass interfaces, neural AI copilot integration, hardware-isolated secure enclaves, and unrestricted multi-GPU compute passthrough.',
        },
        '/editions/organization': {
          title: 'DeguOS for Organization',
          desc: 'Your organization. Your OS — built for organizations that require control, consistency and confidence.',
          action: 'Contact Enterprise Sales',
          content: 'An Operating System built for those organizations that require control, consistency and confidence. Shape the OS to fit your Business, Public Sector or Government organization around identity, workflows, security, and dedicated support.',
        },
        '/downloads': {
          title: 'DeguOS Secure Download Center',
          desc: 'Verify SHA-256 cryptographic checksums and download official DeguOS ISO images.',
          action: 'Open ISO Builder',
          content: 'All ISO images are compiled deterministically in Khwarizm Systems secure build environments with zero telemetry.',
        },
        '/resources': {
          title: 'DeguOS Resources & Support Hub',
          desc: 'Guides, whitepapers, documentation, and developer tools for the DeguOS ecosystem.',
          action: 'Explore Documentation',
          content: 'Access comprehensive developer manuals for DeguOS glass application creation, kernel tuning, and secure enclave extensions.',
        },
        '/resources/videos': {
          title: 'Video Keynotes & Tutorials',
          desc: 'Watch architectural deep dives, DeguOS UI tours, and Khwarizm Cloud tutorials.',
          action: 'Watch Keynotes',
          content: 'High-definition cinematic overviews of DeguOS features, live developer workshops, and enterprise deployment walkthroughs.',
        },
        '/resources/blog': {
          title: 'Khwarizm Engineering Blog',
          desc: 'Latest updates from our core kernel engineers, AI researchers, and security auditors.',
          action: 'Read Latest Posts',
          content: 'Deep technical articles explaining post-quantum lattice encryption, real-time kernel scheduling, and enterprise cloud federation.',
        },
        '/resources/wiki': {
          title: 'DeguOS Documentation Wiki',
          desc: 'Community and official documentation wiki for DeguOS and Khwarizm Systems.',
          action: 'Search Wiki',
          content: 'Collaborative knowledge base covering troubleshooting, hardware compatibility lists, custom packaging, and community modules.',
        },
        '/legal': {
          title: 'Legal & Compliance Center',
          desc: 'Official legal documents, terms of service, and compliance policies for Khwarizm Systems.',
          action: 'Review Legal Terms',
          content: 'Governing terms for DeguOS software distribution, enterprise cloud usage, and intellectual property.',
        },
        '/legal/terms': {
          title: 'Terms of Enterprise Service',
          desc: 'User agreement and operational guidelines for DeguOS and Khwarizm Cloud.',
          action: 'Read Terms',
          content: 'Detailed terms governing license grants, user responsibilities, liability limitations, and applicable jurisdiction.',
        },
        '/legal/privacy': {
          title: 'Zero-Telemetry Privacy Policy',
          desc: 'Our ironclad commitment to user data privacy and zero telemetry.',
          action: 'View Policy',
          content: 'DeguOS collects zero telemetry, tracking identifiers, or user analytics data. Your data remains strictly inside your hardware and encrypted vaults.',
        },
        '/legal/cookies': {
          title: 'Cookie & Tracking Policy',
          desc: 'Information regarding session cookies and local storage usage.',
          action: 'Cookie Settings',
          content: 'We use strictly necessary session identifiers and theme preferences. No third-party ad trackers or cross-site surveillance cookies are deployed.',
        },
        '/legal/buyer': {
          title: 'Buyer Agreement & Licensing',
          desc: 'Commercial purchasing terms for Premium, Ultra, and Server editions.',
          action: 'Download Agreement',
          content: 'Terms governing commercial procurement, volume licensing, and enterprise maintenance agreements.',
        },
        '/legal/organization': {
          title: 'Organization Legal Framework',
          desc: 'Corporate governance and enterprise compliance framework.',
          action: 'Learn More',
          content: 'Guidelines for enterprise and institutional deployment across national jurisdictions.',
        },
        '/legal/licenses': {
          title: 'Open Source & Kernel Licenses',
          desc: 'Licensing terms for the Khwarizm kernel components and open-source packages.',
          action: 'View Licenses',
          content: 'DeguOS incorporates GPLv2, MIT, and Apache 2.0 licensed software components with full source availability.',
        },
        '/legal/copyright': {
          title: 'Copyright Notice',
          desc: 'Copyright protections and intellectual property notices.',
          action: 'Copyright Info',
          content: '© Khwarizm Systems. All rights reserved. Registered trademark and proprietary design assets.',
        },
        '/legal/trademark': {
          title: 'Trademark Guidelines',
          desc: 'Rules for using the DeguOS and Khwarizm Systems brand names and logos.',
          action: 'Brand Guidelines',
          content: 'Guidelines ensuring accurate representation of our brand identity and luxury aesthetic.',
        },
        '/legal/legal-notice': {
          title: 'Legal Notice & Headquarters',
          desc: 'Corporate registration and headquarters information.',
          action: 'Contact Legal Team',
          content: 'Khwarizm Systems, Islamabad & Karachi, Pakistan. Official notifications may be directed to our legal compliance desk.',
        },
        '/trust': {
          title: 'Trust & Security Center',
          desc: 'Transparency, security audits, and code verification portal.',
          action: 'Verify System Trust',
          content: 'Khwarizm Systems maintains the highest standards of verifiable software integrity, cryptographic signing, and zero-backdoor guarantees.',
        },
        '/trust/security': {
          title: 'Security Enclave & Cryptography',
          desc: 'Technical overview of hardware enclaves and post-quantum encryption.',
          action: 'Security Whitepaper',
          content: 'How DeguOS leverages hardware root-of-trust, memory-safe kernel primitives, and lattice cryptography.',
        },
        '/trust/code-signing': {
          title: 'Cryptographic Code Signing',
          desc: 'Verification certificates for all official DeguOS packages and kernel updates.',
          action: 'Verify Certificates',
          content: 'All packages are signed with Khwarizm Systems offline master root keys, verifiable via GnuPG and SHA-256.',
        },
        '/trust/support-lifecycle': {
          title: 'Support Lifecycle & LTS Policy',
          desc: 'Long-term support timelines, security patch schedules, and end-of-life notices.',
          action: 'View Timeline',
          content: 'Each DeguOS flagship release receives 7 years of guaranteed security updates and kernel backports.',
        },
        '/trust/products&editions': {
          title: 'Products & Editions Trust Matrix',
          desc: 'Comprehensive comparison matrix of security features across all editions.',
          action: 'View Matrix',
          content: 'Detailed breakdown of encryption tiers, support SLAs, and enclave capabilities for every edition.',
        },
      },
    },
  },

  ur: {
    nav: {
      overview: 'جائزہ',
      editions: 'ایڈیشنز',
      ecosystem: 'ایکو سسٹم',
      resources: 'وسائل',
      marketplace: 'مارکیٹ پلیس',
      download: 'ڈاؤن لوڈ',
      closeMenu: 'مینیو بند کریں',
      menuEditionsTab: '8 لگژری ایڈیشنز',
      menuResourcesTab: 'وسائل اور دستاویزات',
      menuMarketplaceTab: 'ایپس اور مارکیٹ پلیس',
      flagshipPersonal: 'فلیگ شپ اور ذاتی',
      enterpriseCore: 'انٹرپرائز اور کور',
      lightAcademic: 'لائٹ اور تعلیمی',
      khwarizmEcosystem: 'خوارزم ایکو سسٹم',
      sovereignCloudTitle: 'خوارزم کلاؤڈ',
      sovereignCloudDesc: 'پاکستان میں تیار کردہ، صفر بیک ڈور ٹیلی میٹری اور ہارڈویئر سطح کے خفیہ تحفظ کے ساتھ۔',
      getIso: 'DeguOS ISO حاصل کریں',
      devDocs: 'ڈیولپر دستاویزات',
      devDocsDesc: 'DeguOS ایپس، کسٹم کرنل ماڈیولز اور محفوظ انکلیو ایکسٹینشنز بنانے کی مکمل رہنمائی۔',
      exploreDocs: 'دستاویزات دیکھیں ←',
      securityWhitepapers: 'سیکیورٹی اور وائٹ پیپرز',
      securityWhitepapersDesc: 'پوسٹ کوانٹم کرپٹوگرافی، ہارڈویئر تصدیقی رپورٹس اور خوارزم آڈٹ سرٹیفکیٹس۔',
      readWhitepaper: 'وائٹ پیپر پڑھیں ←',
      sdkToolkit: 'SDK اور CLI ٹول کٹ',
      sdkToolkitDesc: 'لوکل کمپائلیشن اور کنٹینر مینجمنٹ کے لیے DeguOS ڈیولپمنٹ ٹول کٹ ڈاؤن لوڈ کریں۔',
      getToolkit: 'ٹول کٹ حاصل کریں ←',
      spatialApps: 'گلاس ڈیسک ٹاپ ایپلی کیشنز',
      spatialAppsDesc: 'منتخب گلاس پروڈکٹیوٹی ٹولز، آڈیو سوئٹس اور نیورل ورک اسپیسز دریافت کریں۔',
      browseStore: 'اسٹور دیکھیں ←',
      aiModels: 'AI ماڈلز اور انکلیوز',
      aiModelsDesc: 'DeguOS NPU اور GPU ہارڈویئر ایکسلریشن کے لیے تصدیق شدہ لوکل AI ماڈلز ڈاؤن لوڈ کریں۔',
      viewModels: 'ماڈلز دیکھیں ←',
      enterpriseExt: 'انٹرپرائز ایکسٹینشنز',
      enterpriseExtDesc: 'محفوظ سرور پلگ انز، ملٹی کلسٹر مینجمنٹ ایجنٹس اور فیڈریٹڈ ڈائریکٹری کنیکٹرز۔',
      exploreExt: 'ایکسٹینشنز دیکھیں ←',
      mobileTitle: 'DeguOS نیویگیشن',
      newBadge: 'نیا',
      editionShort: {
        ultra: 'فلیگ شپ لگژری اور AI ورک اسٹیشن',
        premium: 'اسٹوڈیو گریڈ ورک اسٹیشن',
        desktop: 'روزمرہ کا جدید فلیگ شپ OS',
        server: 'انٹرپرائز ڈیٹا سینٹر نوڈ',
        core: 'غیر متغیر بنیادی ڈھانچہ',
        organization: 'انٹرپرائز فلیٹ مینجمنٹ',
        lite: 'پرانے ہارڈویئر کے لیے ہلکا پھلکا',
        education: 'یونیورسٹیاں اور تحقیقی لیبز',
      },
    },
    hero: {
      eyebrow: 'خوارزم سسٹمز • پاکستان میں تیار کردہ',
      headlineStart: 'جدید لگژری اور معیاری',
      headlineAccent: 'آپریٹنگ سسٹم',
      subtitle: 'انٹرپرائز انفراسٹرکچر اور ذاتی لگژری کا حسین امتزاج۔ DeguOS گلاس شفافیت اور تیز ترین ورک اسٹیشن طاقت کا تجربہ کریں۔',
      downloadFlagship: 'فلیگ شپ ISO ڈاؤن لوڈ کریں',
      exploreEditions: '8 ایڈیشنز دیکھیں',
      workstationTitle: 'DeguOS ورچوئل لائیو ورک اسٹیشن',
      themeLight: 'آرکیٹیکچرل مونوکروم گرے',
      themeDark: 'گہرا ایمرالڈ گرین',
      meshLabel: 'اسلام آباد سیکیور میش',
      powerLabel: '100% اے سی پاور',
      terminalPlaceholder: 'کمانڈ لکھیں (مثلاً neofetch, status, help)...',
      run: 'چلائیں',
      vaultTitle: 'خفیہ والٹ / خوارزم کلاؤڈ',
      encryptedLabel: 'خفیہ شدہ AES-256',
      aiTitle: 'خوارزم نیورل AI کوپائلٹ',
      aiOnline: 'آن لائن (اسلام آباد نوڈ)',
      aiDesc: 'DeguOS الٹرا انکلیوز پر مکمل طور پر آف لائن چلنے والا مقامی LLM۔ کوئی ڈیٹا باہر نہیں بھیجا جاتا۔',
      telemetryHeader: '# سسٹم ٹیلی میٹری',
      settingsTitle: 'DeguOS کنٹرول سینٹر',
      parentOrg: 'مادر ادارہ',
      headquarters: 'ہیڈکوارٹر',
      hqLocation: 'اسلام آباد اور کراچی، پاکستان',
      hqSub: 'فلیگ شپ کمپیوٹنگ ایکو سسٹم',
      dockTerminal: 'ٹرمینل',
      dockFiles: 'فائل مینیجر',
      dockAi: 'AI نیورل کوپائلٹ',
      dockSettings: 'سسٹم سیٹنگز',
      dockIso: 'ISO',
    },
    editionsSection: {
      eyebrow: 'لگژری بینٹو میٹرکس',
      title: 'ہر کمپیوٹنگ ضرورت کے لیے آٹھ مخصوص ایڈیشنز',
      subtitle: 'فلیگ شپ AI ورک اسٹیشنز اور اسٹوڈیو سوئٹس سے لے کر محفوظ سرور کورز اور انٹرپرائز فلیٹس تک۔',
      filters: {
        all: 'تمام',
        flagship: 'فلیگ شپ اور ذاتی',
        enterprise: 'انٹرپرائز اور کور',
        academic: 'تعلیمی',
      },
      flagshipBadge: 'فلیگ شپ لگژری',
      kernelLabel: 'کرنل',
      requirementsLabel: 'ضروریات',
      exploreBtn: 'تفصیل دیکھیں',
      downloadBtn: 'ISO ڈاؤن لوڈ',
      isoLabel: 'ISO',
      items: {
        ultra: {
          name: 'DeguOS Ultra',
          tagline: 'فلیگ شپ لگژری اور AI ورک اسٹیشن ایڈیشن',
          description: 'جدید کمپیوٹنگ کا عروج۔ AI محققین، فلیگ شپ ہارڈویئر کے شوقین اور پیشہ ور افراد کے لیے کوانٹم رفتار اور جدید DeguOS جمالیات کے ساتھ تیار کردہ۔',
          badge: 'فلیگ شپ لگژری',
          memoryMin: '32 GB RAM تجویز کردہ',
          highlights: [
            'نیورل AI کوپائلٹ کے ساتھ مخصوص شفاف گلاس انٹرفیس',
            'خوارزم کلاؤڈ زیرو ٹرسٹ سنک کے ساتھ ہارڈویئر انکلیو',
            'ملٹی GPU کمپیوٹ پاس تھرو اور CUDA 13 کی مکمل سپورٹ',
            'حسبِ منشا ساؤنڈ اسکیپس اور الومینیم ونڈو ڈیزائن',
          ],
        },
        premium: {
          name: 'DeguOS Premium',
          tagline: 'اسٹوڈیو گریڈ ورک اسٹیشن اور تخلیقی شاہکار',
          description: 'بہترین اسٹوڈیوز، ڈیزائنرز اور ڈیولپرز کے لیے خاص۔ تیز رفتار سسٹم ایکسلریشن اور خوارزم کلاؤڈ کے ساتھ ہم آہنگ۔',
          badge: 'اسٹوڈیو گریڈ',
          memoryMin: '16 GB RAM',
          highlights: [
            'زیرو لیٹنسی آڈیو پائپ لائنز کے ساتھ تخلیقی سافٹ ویئر سوئٹس',
            'جدید کلر مینجمنٹ (HDR 1000+ اور DCI-P3 پروفائلز)',
            'پروجیکٹس کے لیے فوری اسنیپ شاٹ رول بیک اور ورژننگ',
            'خوارزم اسلام آباد AI کلسٹرز تک ترجیحی رسائی',
          ],
        },
        desktop: {
          name: 'DeguOS Desktop',
          tagline: 'روزمرہ کا بہترین فلیگ شپ OS',
          description: 'خالص DeguOS تجربہ۔ روزمرہ ڈیجیٹل کاموں کے لیے تیز رفتار ایپلیکیشنز، دلکش شیشہ بصریات اور بے مثال کارکردگی۔',
          badge: 'سب سے مقبول',
          memoryMin: '8 GB RAM',
          highlights: [
            'آسان ونڈو مینجمنٹ اور ورک اسپیس ڈاکنگ',
            'بلٹ ان خفیہ پاس ورڈ والٹ اور محفوظ فائل لاکر',
            'ذہین CPU کنٹرول کے ساتھ کم بیٹری خرچ',
            'فوری لائٹ (گرے) اور ڈارک (سبز) تھیم کی تبدیلی',
          ],
        },
        core: {
          name: 'DeguOS Core',
          tagline: 'غیر متغیر بنیادی ڈھانچہ',
          description: 'سسٹم انجینئرز، ایمبیڈڈ ڈیولپرز اور کسٹم ڈسٹری بیوشنز کے لیے نہایت صاف اور محفوظ بنیادی نظام۔',
          badge: 'غیر متغیر بیس',
          memoryMin: '2 GB RAM',
          highlights: [
            'فوری رول بیک گارنٹی کے ساتھ ایٹامک ریڈ اونلی روٹ فائل سسٹم',
            'غیر ضروری سروسز کے بغیر کم سے کم حملے کی سطح',
            'Docker اور Podman کنٹینرائزیشن کے لیے مکمل طور پر تیار',
            'وسیع CLI ٹولز اور ماڈیولر کرنل ہیڈرز',
          ],
        },
        server: {
          name: 'DeguOS Server',
          tagline: 'اعلیٰ دستیابی والا انٹرپرائز ڈھانچہ',
          description: 'انٹرپرائز ڈیٹا سینٹرز، مالیاتی اداروں اور اہم کلاؤڈ نوڈز کے لیے تیار کردہ۔ بے مثال پائیداری اور لائیو کرنل پیچنگ کے ساتھ۔',
          badge: 'انٹرپرائز کور',
          memoryMin: '4 GB RAM',
          highlights: [
            'بغیر بند ہوئے کرنل لائیو پیچنگ اور خودکار فیل اوور کلسٹرنگ',
            'فوجی معیار کی اسٹوریج انکرپشن (AES-XTS 512-bit)',
            'مائیکرو سروسز اور تقسیم شدہ ڈیٹا بیسز کے لیے بہترین',
            'انٹرپرائز مینجمنٹ کے ساتھ براہِ راست انضمام',
          ],
        },
        organization: {
          name: 'DeguOS Organization',
          tagline: 'مرکزی انٹرپرائز فلیٹ اور پالیسی انکلیوز',
          description: 'انٹرپرائز سطح کی تعیناتی کا مکمل نظام جس میں مرکزی فلیٹ آڈٹ، ہارڈویئر پالیسی انکلیوز اور تقسیم شدہ ٹیموں کے لیے محفوظ ڈائریکٹری شامل ہے۔',
          badge: 'انٹرپرائز فلیٹ',
          memoryMin: '8 GB RAM',
          highlights: [
            'مرکزی فلیٹ آڈٹ اور ریموٹ زیرو ٹچ پالیسی نفاذ',
            'خودکار تعمیل تصدیق کے ساتھ ہارڈویئر کلید کی فراہمی',
            'متعدد علاقوں میں خفیہ ورک اسپیس کی ہم آہنگی',
            'اسلام آباد اور کراچی مراکز سے 24/7 انجینئرنگ سپورٹ',
          ],
        },
        lite: {
          name: 'DeguOS Lite',
          tagline: 'پرانے ہارڈویئر پر تیز رفتار لگژری',
          description: 'پرانے لیپ ٹاپس اور کم طاقت والے کمپیوٹرز پر جدید DeguOS ڈیزائن اور تیز ترین کارکردگی فراہم کرنے کے لیے تیار کیا گیا۔',
          badge: 'ہلکا پھلکا',
          memoryMin: '4 GB RAM',
          highlights: [
            'نہایت کم میموری استعمال (4GB RAM پر بھی رواں دواں)',
            'صاف فونٹس اور تیز رفتار ٹرانزیشنز کے ساتھ ہلکا کمپوزیٹر',
            'پرانے لیپ ٹاپس کے لیے بیٹری بچت کی خصوصی سہولت',
            'معیاری DeguOS ایپس کے ساتھ مکمل ہم آہنگی',
          ],
        },
        education: {
          name: 'DeguOS Education',
          tagline: 'یونیورسٹیوں اور تحقیقی مراکز کے لیے',
          description: 'پاکستان اور دنیا بھر کی یونیورسٹیوں، لیبز اور طلباء کے لیے خاص طور پر تیار کردہ، STEM ٹول کٹس اور تحقیقی ماحول کے ساتھ۔',
          badge: 'تعلیمی ایڈیشن',
          memoryMin: '8 GB RAM',
          highlights: [
            'پہلے سے نصب شدہ Python، Julia، R اور سائنسی سمولیشن ٹولز',
            'کیمپس نیٹ ورک کی توثیق (Eduroam اور خوارزم کیمپس میش)',
            'طلباء کے لیے توجہ مرکوز رکھنے والا فوکس موڈ',
            'خصوصی تعلیمی لائسنسنگ اور کلاؤڈ اسٹوریج کی سہولت',
          ],
        },
      },
    },
    sovereign: {
      eyebrow: 'خوارزم سسٹمز اتھارٹی',
      title: 'عالمی ڈیجیٹل برتری کے لیے پاکستان میں تیار کردہ',
      descPrefix: 'معمار:',
      descSuffix: 'DeguOS کو بنیادی طور پر غیر ملکی ٹیلی میٹری کے خاتمے، قومی و کاروباری ڈیٹا کے تحفظ اور بے مثال ہارڈویئر معیار کے لیے بنایا گیا ہے۔',
      features: [
        {
          title: 'صفر ٹیلی میٹری اور 100% تصدیق شدہ سورس کوڈ',
          desc: 'ہر بائنری پیکج اسلام آباد اور کراچی کے ڈیٹا نوڈز میں قابلِ تصدیق اوپن سورس کوڈ سے تیار کیا جاتا ہے۔',
        },
        {
          title: 'ہائبرڈ کلاؤڈ اور انٹرپرائز نوڈ فیڈریشن',
          desc: 'اپنے ذاتی یا کاروباری ڈیٹا کو پرائیویٹ کلسٹرز اور محفوظ ایج سرورز پر آسانی سے سنک کریں۔',
        },
        {
          title: 'جدید گلاس انٹرفیس اور کرنل انجینئرنگ',
          desc: 'شفاف گلاس اینیمیشنز، تیز ترین خوارزم کرنل اور اعلیٰ ہارڈویئر جمالیات سے لطف اندوز ہوں۔',
        },
      ],
      portalBtn: 'خوارزم سسٹمز پورٹل دیکھیں',
      cloudTitle: 'خوارزم انٹرپرائز کلاؤڈ',
      cloudSubtitle: 'انٹرپرائز نوڈ اسٹیٹس اور ٹیلی میٹری',
      allOperational: 'تمام نوڈز فعال ہیں',
      isbNode: 'اسلام آباد کور نوڈ',
      khiNode: 'کراچی ایج نوڈ',
      latency: 'تاخیر',
      vaultsActive: 'فعال خفیہ ڈیٹا والٹس',
      nodesCount: '14,280 نوڈز',
      pqcTitle: 'پوسٹ کوانٹم کرپٹوگرافی',
      pqcDesc: 'تمام فعال سیشنز پر لیٹس انکرپشن نافذ ہے',
      secureBadge: 'محفوظ',
    },
    downloadModal: {
      eyebrow: 'خوارزم محفوظ ISO بلڈر',
      title: 'DeguOS ڈاؤن لوڈ کریں',
      subtitle: 'اپنا آپریٹنگ سسٹم منتخب کریں اور SHA-256 دستخط کی تصدیق کریں۔',
      selectEdition: 'ایڈیشن منتخب کریں',
      architecture: 'آرکیٹیکچر',
      desktopExperience: 'ڈیسک ٹاپ تجربہ / UI',
      copyChecksum: 'SHA-256 چیک سم کاپی کریں',
      copied: 'چیک سم کاپی ہو گیا!',
      cancel: 'منسوخ کریں',
      startDownload: 'محفوظ ISO ڈاؤن لوڈ شروع کریں',
      downloading: 'ڈاؤن لوڈ شروع ہو گیا',
      initiatedMsg: 'خوارزم سسٹمز کی جانب سے تصدیق شدہ ISO امیج تیار ہے۔',
      archOptions: {
        x86: 'x86_64-v4 (انٹیل / اے ایم ڈی فلیگ شپ)',
        arm: 'ARM64 محفوظ انکلیو',
        riscv: 'RISC-V 64 بٹ ورک اسٹیشن',
      },
      uiOptions: {
        pear: 'DeguOS آرکیٹیکچرل گلاس',
        garuda: 'خوارزم زین پرفارمنس',
        core: 'انٹرپرائز منیمل کور',
      },
    },
    footer: {
      brandDesc: 'جدید لگژری آپریٹنگ سسٹم اور انٹرپرائز کلاؤڈ ایکو سسٹم۔ پاکستان میں خوارزم سسٹمز کا تیار کردہ۔',
      khwarizmTitle: 'خوارزم سسٹمز',
      aboutUs: 'ہمارے بارے میں',
      ecosystem: 'ایکو سسٹم',
      careers: 'کیریئرز',
      newsroom: 'نیوز روم',
      editionsTitle: 'ایڈیشنز',
      editionsLinks: {
        core: 'کور',
        server: 'سرور',
        lite: 'لائٹ',
        desktop: 'ڈیسک ٹاپ',
        education: 'ایجوکیشن',
        premium: 'پریمیم',
        ultra: 'الٹرا',
        organization: 'آرگنائزیشن',
      },
      resourcesTitle: 'وسائل',
      videos: 'ویڈیوز',
      blog: 'بلاگ',
      wiki: 'وکی',
      support: 'سپورٹ',
      downloadCenter: 'ڈاؤن لوڈ سینٹر',
      communicationTitle: 'رابطہ',
      communicationLinks: {
        socioon: 'سوشون',
        asani: 'آسانی',
        bluesky: 'بلو اسکائی',
        mastodon: 'ماسٹوڈون',
        facebook: 'فیس بک',
        instagram: 'انسٹاگرام',
        youtube: 'یوٹیوب',
      },
      otherTitle: 'دیگر • قانونی اور اعتماد ڈائریکٹری',
      copyright: '© خوارزم سسٹمز۔ ہیڈکوارٹر: پاکستان۔',
      legalLinks: {
        hub: 'قانونی مرکز',
        terms: 'شرائط',
        privacy: 'رازداری',
        cookies: 'کوکیز',
        buyer: 'خریداری کا معاہدہ',
        organization: 'ادارہ جاتی قوانین',
        licenses: 'لائسنسز',
        copyright: 'کاپی رائٹ',
        trademark: 'ٹریڈ مارک',
        legalNotice: 'قانونی نوٹس',
      },
      trustLinks: {
        center: 'اعتماد مرکز',
        security: 'سیکیورٹی',
        codeSigning: 'کوڈ سائننگ',
        supportLifecycle: 'سپورٹ لائف سائیکل',
        productsEditions: 'مصنوعات اور ایڈیشنز',
      },
    },
    pages: {
      backHome: 'DeguOS ہوم پر واپس جائیں',
      exploreEcosystem: 'ایکو سسٹم دیکھیں',
      sovereignNote: 'پاکستان میں خوارزم سسٹمز کا تیار کردہ۔ صفر بیک ڈور ٹیلی میٹری، تصدیق شدہ اوپن سورس کوڈ اور ہارڈویئر خفیہ تحفظ کی ضمانت۔',
      categories: {
        editions: 'ایڈیشنز',
        enterpriseCore: 'انٹرپرائز اور کور',
        flagshipPersonal: 'فلیگ شپ اور ذاتی',
        academic: 'تعلیمی',
        enterprise: 'انٹرپرائز',
        downloads: 'ڈاؤن لوڈز',
        resources: 'وسائل',
        legal: 'قانونی',
        trust: 'اعتماد',
      },
      routes: {
        '/editions': {
          title: 'تمام DeguOS ایڈیشنز',
          desc: 'خوارزم سسٹمز کے تیار کردہ لگژری آپریٹنگ سسٹم کے تمام ایڈیشنز دیکھیں۔',
          action: 'موازنہ اور ISO ڈاؤن لوڈ',
          content: 'DeguOS ہر ضرورت کے لیے مخصوص آپریٹنگ سسٹم فراہم کرتا ہے، AI ورک اسٹیشنز اور تعلیمی لیپ ٹاپس سے لے کر انٹرپرائز کلاؤڈ سرورز تک۔',
        },
        '/editions/core': {
          title: 'DeguOS Core',
          desc: 'سسٹم انجینئرز اور کسٹم ڈپلائمنٹس کے لیے غیر متغیر بنیادی ڈھانچہ۔',
          action: 'Core ISO ڈاؤن لوڈ کریں',
          content: 'DeguOS Core میں ایٹامک ریڈ اونلی روٹ فائل سسٹم، فوری رول بیک اور کنٹینر کمپیوٹنگ کے لیے کم سے کم حملے کی سطح شامل ہے۔',
        },
        '/editions/server': {
          title: 'DeguOS Server',
          desc: 'انٹرپرائز ڈیٹا سینٹرز اور ہائبرڈ کلاؤڈ نوڈز کے لیے اعلیٰ دستیابی والا ڈھانچہ۔',
          action: 'Server نوڈ ڈپلائے کریں',
          content: 'زیرو ڈاؤن ٹائم کرنل لائیو پیچنگ، AES-XTS 512 بٹ اسٹوریج انکرپشن اور انٹرپرائز مینجمنٹ کے ساتھ تیار کردہ۔',
        },
        '/editions/lite': {
          title: 'DeguOS Lite',
          desc: 'پرانے اور کم طاقت والے ہارڈویئر کے لیے نہایت تیز اور ہلکا ایڈیشن۔',
          action: 'Lite ISO ڈاؤن لوڈ کریں',
          content: 'سیکیورٹی پر سمجھوتہ کیے بغیر پرانے لیپ ٹاپس اور ہلکے کمپیوٹرز پر جدید DeguOS ڈیزائن اور تیز رفتار کارکردگی فراہم کرتا ہے۔',
        },
        '/editions/desktop': {
          title: 'DeguOS Desktop',
          desc: 'روزمرہ استعمال کے لیے خوبصورت شفاف گلاس اور تیز کارکردگی کا متوازن فلیگ شپ OS۔',
          action: 'Desktop ISO ڈاؤن لوڈ کریں',
          content: 'ونڈو ڈاکنگ، خفیہ پاس ورڈ والٹ اور فوری لائٹ/ڈارک تھیم سوئچنگ کے ساتھ بہترین روزمرہ تجربہ۔',
        },
        '/editions/education': {
          title: 'DeguOS Education',
          desc: 'پاکستان اور عالمی یونیورسٹیوں، تحقیقی اداروں اور طلباء کے لیے خاص طور پر تیار کردہ۔',
          action: 'کیمپس لائسنس حاصل کریں',
          content: 'پہلے سے نصب STEM ٹول کٹس (Python، Julia، R)، کیمپس نیٹ ورک میش اور توجہ مرکوز رکھنے والے موڈز شامل ہیں۔',
        },
        '/editions/premium': {
          title: 'DeguOS Premium',
          desc: 'تخلیقی سوئٹس اور ترجیحی خوارزم کلاؤڈ سنک کے ساتھ اسٹوڈیو گریڈ ورک اسٹیشن۔',
          action: 'Premium ISO ڈاؤن لوڈ کریں',
          content: 'بہترین اسٹوڈیوز اور ڈیولپرز کے لیے HDR 1000+ کلر پروفائلز، زیرو لیٹنسی آڈیو اور اسنیپ شاٹ ورژننگ کے ساتھ۔',
        },
        '/editions/ultra': {
          title: 'DeguOS Ultra',
          desc: 'AI ورک اسٹیشنز اور فلیگ شپ ہارڈویئر کے لیے لگژری کمپیوٹنگ کا عروج۔',
          action: 'Ultra ISO ڈاؤن لوڈ کریں',
          content: 'شفاف گلاس ڈیزائن، نیورل AI کوپائلٹ، ہارڈویئر انکلیو اور ملٹی GPU کمپیوٹ سپورٹ سے لیس۔',
        },
        '/editions/organization': {
          title: 'DeguOS Organization ایڈیشن',
          desc: 'مرکزی فلیٹ مینجمنٹ اور کسٹم پالیسی انکلیوز کے ساتھ انٹرپرائز پیکیج۔',
          action: 'انٹرپرائز سیلز سے رابطہ کریں',
          content: 'IT ایڈمنز کو مرکزی آڈٹ، ریموٹ پالیسی کنٹرول اور اسلام آباد و کراچی کے انجینئرنگ مراکز سے خصوصی سپورٹ فراہم کرتا ہے۔',
        },
        '/downloads': {
          title: 'DeguOS محفوظ ڈاؤن لوڈ سینٹر',
          desc: 'SHA-256 چیک سم کی تصدیق کریں اور سرکاری DeguOS ISO امیجز ڈاؤن لوڈ کریں۔',
          action: 'ISO بلڈر کھولیں',
          content: 'تمام ISO امیجز خوارزم سسٹمز کے محفوظ ماحول میں بغیر کسی ٹیلی میٹری کے تیار کیے جاتے ہیں۔',
        },
        '/resources': {
          title: 'DeguOS وسائل اور سپورٹ مرکز',
          desc: 'DeguOS ایکو سسٹم کے لیے گائیڈز، وائٹ پیپرز، دستاویزات اور ڈیولپر ٹولز۔',
          action: 'دستاویزات دیکھیں',
          content: 'DeguOS ایپس بنانے، کرنل ٹیوننگ اور محفوظ انکلیوز کے لیے مکمل ڈیولپر مینولز تک رسائی حاصل کریں۔',
        },
        '/resources/videos': {
          title: 'ویڈیو کلیدی خطبات اور ٹیوٹوریلز',
          desc: 'آرکیٹیکچرل جائزے، DeguOS UI ٹورز اور خوارزم کلاؤڈ ٹیوٹوریلز دیکھیں۔',
          action: 'ویڈیوز دیکھیں',
          content: 'DeguOS فیچرز، لائیو ورکشاپس اور انٹرپرائز ڈپلائمنٹ کی ہائی ڈیفینیشن ویڈیو رہنمائی۔',
        },
        '/resources/blog': {
          title: 'خوارزم انجینئرنگ بلاگ',
          desc: 'ہمارے کرنل انجینئرز، AI محققین اور سیکیورٹی آڈیٹرز کی تازہ ترین تحریریں۔',
          action: 'تازہ ترین مضامین پڑھیں',
          content: 'پوسٹ کوانٹم انکرپشن، ریئل ٹائم کرنل شیڈولنگ اور انٹرپرائز کلاؤڈ پر تفصیلی تکنیکی مضامین۔',
        },
        '/resources/wiki': {
          title: 'DeguOS وکی',
          desc: 'DeguOS اور خوارزم سسٹمز کے لیے کمیونٹی اور سرکاری دستاویزاتی وکی۔',
          action: 'وکی تلاش کریں',
          content: 'ٹربل شوٹنگ، ہارڈویئر مطابقت، کسٹم پیکیجنگ اور ماڈیولز پر مشتمل مشترکہ معلوماتی مرکز۔',
        },
        '/legal': {
          title: 'قانونی اور تعمیل مرکز',
          desc: 'خوارزم سسٹمز کی سرکاری قانونی دستاویزات، شرائطِ خدمت اور پالیسیاں۔',
          action: 'قانونی شرائط دیکھیں',
          content: 'DeguOS سافٹ ویئر کی تقسیم، انٹرپرائز کلاؤڈ کے استعمال اور دانشورانہ ملکیت کے اصول۔',
        },
        '/legal/terms': {
          title: 'انٹرپرائز سروس کی شرائط',
          desc: 'DeguOS اور خوارزم کلاؤڈ کے لیے صارف کا معاہدہ اور رہنما اصول۔',
          action: 'شرائط پڑھیں',
          content: 'لائسنس حقوق، صارف کی ذمہ داریاں اور قانونی دائرہ اختیار سے متعلق تفصیلی شرائط۔',
        },
        '/legal/privacy': {
          title: 'زیرو ٹیلی میٹری رازداری کی پالیسی',
          desc: 'صارف کے ڈیٹا کی رازداری اور صفر ٹیلی میٹری کا ہمارا مضبوط عہد۔',
          action: 'پالیسی دیکھیں',
          content: 'DeguOS کوئی ٹیلی میٹری یا ٹریکنگ ڈیٹا اکٹھا نہیں کرتا۔ آپ کا ڈیٹا مکمل طور پر آپ کے ہارڈویئر میں محفوظ رہتا ہے۔',
        },
        '/legal/cookies': {
          title: 'کوکی اور ٹریکنگ پالیسی',
          desc: 'سیشن کوکیز اور لوکل اسٹوریج کے استعمال سے متعلق معلومات۔',
          action: 'کوکی سیٹنگز',
          content: 'ہم صرف ضروری ترجیحات (تھیم اور زبان) محفوظ کرتے ہیں۔ کوئی تیسری پارٹی ٹریکنگ کوکی استعمال نہیں کی جاتی۔',
        },
        '/legal/buyer': {
          title: 'خریداری کا معاہدہ اور لائسنسنگ',
          desc: 'Premium، Ultra اور Server ایڈیشنز کی تجارتی خریداری کی شرائط۔',
          action: 'معاہدہ ڈاؤن لوڈ کریں',
          content: 'تجارتی خریداری، والیوم لائسنسنگ اور انٹرپرائز مینٹیننس معاہدوں کے قواعد۔',
        },
        '/legal/organization': {
          title: 'ادارہ جاتی قانونی فریم ورک',
          desc: 'کارپوریٹ گورننس اور انٹرپرائز تعمیل کا فریم ورک۔',
          action: 'مزید جانیں',
          content: 'قومی و بین الاقوامی اداروں میں ڈپلائمنٹ کے لیے رہنما اصول۔',
        },
        '/legal/licenses': {
          title: 'اوپن سورس اور کرنل لائسنسز',
          desc: 'خوارزم کرنل اجزاء اور اوپن سورس پیکجز کے لائسنس کی شرائط۔',
          action: 'لائسنس دیکھیں',
          content: 'DeguOS مکمل سورس کوڈ دستیابی کے ساتھ GPLv2، MIT اور Apache 2.0 لائسنس یافتہ سافٹ ویئر شامل کرتا ہے۔',
        },
        '/legal/copyright': {
          title: 'کاپی رائٹ نوٹس',
          desc: 'کاپی رائٹ تحفظات اور دانشورانہ ملکیت کے اعلانات۔',
          action: 'کاپی رائٹ معلومات',
          content: '© خوارزم سسٹمز۔ جملہ حقوق محفوظ ہیں۔ رجسٹرڈ ٹریڈ مارک اور ڈیزائن اثاثے۔',
        },
        '/legal/trademark': {
          title: 'ٹریڈ مارک رہنما اصول',
          desc: 'DeguOS اور خوارزم سسٹمز کے ناموں اور لوگو کے استعمال کے قواعد۔',
          action: 'برانڈ گائیڈلائنز',
          content: 'ہمارے برانڈ کی درست نمائندگی کو یقینی بنانے کے رہنما اصول۔',
        },
        '/legal/legal-notice': {
          title: 'قانونی نوٹس اور ہیڈکوارٹر',
          desc: 'کارپوریٹ رجسٹریشن اور ہیڈکوارٹر کی تفصیلات۔',
          action: 'قانونی ٹیم سے رابطہ',
          content: 'خوارزم سسٹمز، اسلام آباد اور کراچی، پاکستان۔ سرکاری نوٹس ہمارے قانونی ڈیسک کو بھیجے جا سکتے ہیں۔',
        },
        '/trust': {
          title: 'اعتماد اور سیکیورٹی مرکز',
          desc: 'شفافیت، سیکیورٹی آڈٹس اور کوڈ تصدیقی پورٹل۔',
          action: 'سسٹم ٹرسٹ تصدیق کریں',
          content: 'خوارزم سسٹمز قابلِ تصدیق سافٹ ویئر سالمیت، کرپٹوگرافک سائننگ اور زیرو بیک ڈور کی ضمانت دیتا ہے۔',
        },
        '/trust/security': {
          title: 'سیکیورٹی انکلیو اور کرپٹوگرافی',
          desc: 'ہارڈویئر انکلیوز اور پوسٹ کوانٹم انکرپشن کا تکنیکی جائزہ۔',
          action: 'سیکیورٹی وائٹ پیپر',
          content: 'DeguOS کس طرح ہارڈویئر روٹ آف ٹرسٹ، محفوظ کرنل اور لیٹس کرپٹوگرافی استعمال کرتا ہے۔',
        },
        '/trust/code-signing': {
          title: 'کرپٹوگرافک کوڈ سائننگ',
          desc: 'تمام سرکاری DeguOS پیکجز اور کرنل اپڈیٹس کے تصدیقی سرٹیفکیٹس۔',
          action: 'سرٹیفکیٹس تصدیق کریں',
          content: 'تمام پیکجز خوارزم سسٹمز کی آف لائن ماسٹر روٹ کیز سے سائن کیے جاتے ہیں، جو GnuPG اور SHA-256 سے قابلِ تصدیق ہیں۔',
        },
        '/trust/support-lifecycle': {
          title: 'سپورٹ لائف سائیکل اور LTS پالیسی',
          desc: 'طویل مدتی سپورٹ ٹائم لائنز، سیکیورٹی پیچ شیڈولز اور اپڈیٹس۔',
          action: 'ٹائم لائن دیکھیں',
          content: 'ہر DeguOS فلیگ شپ ریلیز کو 7 سال کی ضمانت شدہ سیکیورٹی اپڈیٹس اور کرنل سپورٹ حاصل ہے۔',
        },
        '/trust/products&editions': {
          title: 'مصنوعات اور ایڈیشنز ٹرسٹ میٹرکس',
          desc: 'تمام ایڈیشنز میں سیکیورٹی فیچرز کا جامع تقابلی جائزہ۔',
          action: 'میٹرکس دیکھیں',
          content: 'ہر ایڈیشن کے لیے انکرپشن، سپورٹ SLA اور انکلیو صلاحیتوں کی مکمل تفصیل۔',
        },
      },
    },
  },

  ar: {
    nav: {
      overview: 'نظرة عامة',
      editions: 'الإصدارات',
      ecosystem: 'النظام البيئي',
      resources: 'الموارد',
      marketplace: 'المتجر',
      download: 'تنزيل',
      closeMenu: 'إغلاق القائمة',
      menuEditionsTab: '8 إصدارات فاخرة',
      menuResourcesTab: 'الموارد والوثائق',
      menuMarketplaceTab: 'التطبيقات والمتجر',
      flagshipPersonal: 'الرائدة والشخصية',
      enterpriseCore: 'المؤسسات والنواة',
      lightAcademic: 'الخفيفة والأكاديمية',
      khwarizmEcosystem: 'نظام خوارزم البيئي',
      sovereignCloudTitle: 'سحابة خوارزم',
      sovereignCloudDesc: 'مهندس في باكستان بدون أي تتبع خفي ومع ثقة تشفيرية على مستوى العتاد.',
      getIso: 'احصل على DeguOS ISO',
      devDocs: 'وثائق المطورين',
      devDocsDesc: 'أدلة شاملة لبناء تطبيقات DeguOS الأصلية، وحدات النواة المخصصة، وإضافات الجيوب الآمنة.',
      exploreDocs: 'استكشف الوثائق ←',
      securityWhitepapers: 'الأمان والأوراق البحثية',
      securityWhitepapersDesc: 'مواصفات التشفير ما بعد الكمي، تقارير التحقق من العتاد، وشهادات تدقيق خوارزم.',
      readWhitepaper: 'اقرأ الورقة البحثية ←',
      sdkToolkit: 'أدوات التطوير SDK و CLI',
      sdkToolkitDesc: 'قم بتنزيل مجموعة التطوير الآمنة لنظام DeguOS للبناء المحلي وإدارة الحاويات.',
      getToolkit: 'احصل على الأدوات ←',
      spatialApps: 'تطبيقات سطح المكتب الزجاجية',
      spatialAppsDesc: 'استكشف أدوات الإنتاجية المختارة بواجهة الزجاج المعماري، وبرامج الصوت، ومساحات العمل العصبية.',
      browseStore: 'تصفح المتجر ←',
      aiModels: 'نماذج الذكاء الاصطناعي',
      aiModelsDesc: 'نزّل نماذج ذكاء اصطناعي محلية موثقة ومُحسّنة لمعالجات NPU و GPU في DeguOS.',
      viewModels: 'عرض النماذج ←',
      enterpriseExt: 'إضافات المؤسسات',
      enterpriseExtDesc: 'إضافات خوادم آمنة، وكلاء إدارة العناقيد المتعددة، وموصلات الدليل الموحد.',
      exploreExt: 'استكشف الإضافات ←',
      mobileTitle: 'تصفح DeguOS',
      newBadge: 'جديد',
      editionShort: {
        ultra: 'إصدار الفخامة الرائد ومحطة الذكاء الاصطناعي',
        premium: 'محطة عمل بمستوى الاستوديو',
        desktop: 'نظام سطح المكتب الرائد المتوازن',
        server: 'عقدة مركز البيانات المؤسسي',
        core: 'القاعدة التأسيسية غير القابلة للتغيير',
        organization: 'إدارة أسطول المؤسسات',
        lite: 'خفيف الوزن للأجهزة القديمة',
        education: 'الجامعات ومختبرات الأبحاث',
      },
    },
    hero: {
      eyebrow: 'أنظمة خوارزم • مهندس في باكستان',
      headlineStart: 'نظام التشغيل الفاخر',
      headlineAccent: 'الحديث والمتكامل',
      subtitle: 'يجمع بين البنية التحتية المؤسسية المتقدمة والفخامة الشخصية المصممة خصيصاً. اختبر أناقة واجهات DeguOS الزجاجية وقوة محطات العمل الفائقة.',
      downloadFlagship: 'تنزيل ISO الرائد',
      exploreEditions: 'استكشف 8 إصدارات',
      workstationTitle: 'محطة عمل DeguOS الافتراضية الحية',
      themeLight: 'الرمادي المعماري الأحادي',
      themeDark: 'الأخضر الزمردي الداكن',
      meshLabel: 'شبكة إسلام آباد الآمنة',
      powerLabel: 'طاقة تيار مستمر 100%',
      terminalPlaceholder: 'اكتب أمراً (مثل neofetch, status, help)...',
      run: 'تشغيل',
      vaultTitle: 'الخزنة المشفرة / سحابة خوارزم',
      encryptedLabel: 'مشفر AES-256',
      aiTitle: 'المساعد العصبي الذكي من خوارزم',
      aiOnline: 'متصل (عقدة إسلام آباد)',
      aiDesc: 'تسريع لنماذج اللغة المحلية يعمل بالكامل دون إنترنت داخل جيوب DeguOS Ultra الآمنة دون إرسال أي بيانات للخارج.',
      telemetryHeader: '# قياسات النظام',
      settingsTitle: 'مركز تحكم DeguOS',
      parentOrg: 'المؤسسة الأم',
      headquarters: 'المقر الرئيسي',
      hqLocation: 'إسلام آباد وكراتشي، باكستان',
      hqSub: 'النظام الحوسبي الرائد',
      dockTerminal: 'الطرفية',
      dockFiles: 'مدير الملفات',
      dockAi: 'المساعد العصبي الذكي',
      dockSettings: 'إعدادات النظام',
      dockIso: 'ISO',
    },
    editionsSection: {
      eyebrow: 'مصفوفة بينتو الفاخرة',
      title: 'ثمانية إصدارات مخصصة لكل احتياج حوسبي',
      subtitle: 'من محطات الذكاء الاصطناعي الرائدة وأجنحة الاستوديو إلى نوى الخوادم الآمنة وأساطيل المؤسسات.',
      filters: {
        all: 'الكل',
        flagship: 'الرائدة والشخصية',
        enterprise: 'المؤسسات والنواة',
        academic: 'الأكاديمية',
      },
      flagshipBadge: 'الفخامة الرائدة',
      kernelLabel: 'النواة',
      requirementsLabel: 'المتطلبات',
      exploreBtn: 'استكشف',
      downloadBtn: 'تنزيل ISO',
      isoLabel: 'ISO',
      items: {
        ultra: {
          name: 'DeguOS Ultra',
          tagline: 'الإصدار الفاخر الرائد لمحطات الذكاء الاصطناعي',
          description: 'قمة الحوسبة الفاخرة. مصمم لباحثي الذكاء الاصطناعي وعشاق العتاد الرائد والمحترفين الباحثين عن سرعة كمية وجماليات DeguOS المخصصة.',
          badge: 'الفخامة الرائدة',
          memoryMin: 'يوصى بـ 32 GB RAM',
          highlights: [
            'شفافية زجاجية معمارية مخصصة مع تكامل المساعد العصبي الذكي',
            'جيب آمن معزول عتادياً مع مزامنة سحابة خوارزم الآمنة',
            'تمرير غير مقيد لوحدات معالجة الرسوميات المتعددة وتحسين CUDA 13',
            'مؤثرات صوتية ملموسة وتصميم نوافذ من الألومنيوم المصقول',
          ],
        },
        premium: {
          name: 'DeguOS Premium',
          tagline: 'محطة عمل استوديو وتحفة إبداعية',
          description: 'مصمم للاستوديوهات النخبوية والمصممين والمطورين. يجمع بين تسريع الأداء العالي والأناقة البصرية وسلاسة سحابة خوارزم.',
          badge: 'مستوى الاستوديو',
          memoryMin: '16 GB RAM',
          highlights: [
            'حزم برمجيات إبداعية مختارة مع مسارات صوتية بدون تأخير',
            'إدارة ألوان متقدمة (HDR 1000+ وملفات DCI-P3 الأصلية)',
            'استرجاع فوري للقطات النظام وإدارة إصدارات المشاريع',
            'أولوية الوصول إلى عناقيد الحوسبة الذكية في إسلام آباد',
          ],
        },
        desktop: {
          name: 'DeguOS Desktop',
          tagline: 'نظام التشغيل الرائد المتقن للاستخدام اليومي',
          description: 'تجربة DeguOS الأصيلة. يوازن بين المرئيات الزجاجية السلسة وسرعة تشغيل التطبيقات والإنتاجية اليومية المريحة.',
          badge: 'الأكثر شعبية',
          memoryMin: '8 GB RAM',
          highlights: [
            'إدارة نوافذ ذكية بديهية وإرساء مساحات العمل',
            'خزنة كلمات مرور مشفرة مدمجة وقفل ملفات عتادي',
            'ملف استهلاك طاقة منخفض مع تحكم ذكي بالمعالج',
            'تبديل فوري بين الوضع الفاتح (الرمادي) والداكن (الزمردي)',
          ],
        },
        core: {
          name: 'DeguOS Core',
          tagline: 'بنية تأسيسية غير قابلة للتغيير',
          description: 'قاعدة فائقة النظافة لمهندسي الأنظمة والمطورين المدمجين والتوزيعات المخصصة مع نظام ملفات جذر ثابت وتحديثات ذرية.',
          badge: 'قاعدة ثابتة',
          memoryMin: '2 GB RAM',
          highlights: [
            'نظام ملفات جذري للقراءة فقط مع ضمان الاسترجاع الفوري',
            'أقل سطح هجوم ممكن بدون خدمات خلفية غير ضرورية',
            'جاهزية كاملة للحاويات (Docker و Podman بشكل أصلي)',
            'أدوات سطر أوامر شاملة ومرونة في وحدات النواة',
          ],
        },
        server: {
          name: 'DeguOS Server',
          tagline: 'بنية تحتية مؤسسية عالية التوافر',
          description: 'مهندس لمراكز البيانات المؤسسية والمؤسسات المالية وعقد السحابة الهجينة الحيوية بموثوقية لا تنكسر وتشفير صفري الثقة.',
          badge: 'نواة المؤسسات',
          memoryMin: '4 GB RAM',
          highlights: [
            'ترقيع حي للنواة بدون توقف وعناقيد تجاوز الفشل التلقائي',
            'تشفير تخزين بمعايير عسكرية (AES-XTS 512-bit)',
            'محسّن للخدمات المصغرة عالية الإنتاجية وقواعد البيانات الموزعة',
            'تكامل مباشر مع أنظمة إدارة المؤسسات',
          ],
        },
        organization: {
          name: 'DeguOS for Organization',
          tagline: 'منظمتك. نظام تشغيلك',
          description: 'نظام تشغيل مصمم للمؤسسات التي تتطلب التحكم والاتساق والثقة. مع إصدار المؤسسات، يمكنك تمكين عملك أو القطاع العام أو المؤسسة الحكومية من تشكيل نظام التشغيل ليناسب احتياجاتهم حول هويتهم وسير عملهم وأمانهم وما إلى ذلك مع الدعم الكامل طوال الوقت.',
          badge: 'أسطول المؤسسات',
          memoryMin: '8 GB RAM',
          highlights: [
            'الأمن والامتثال',
            'إدارة الأجهزة',
            'التحديثات والاستقرار',
            'خصوصية البيانات',
            'الإنتاجية والتكامل',
            'النشر والتوسع',
            'دعم مخصص على مدار الساعة',
          ],
        },
        lite: {
          name: 'DeguOS Lite',
          tagline: 'فخامة خفيفة الوزن للأجهزة القديمة',
          description: 'مصمم لتقديم جماليات DeguOS الحديثة واستجابة فائقة السرعة على أجهزة اللابتوب القديمة والأجهزة محدودة الموارد بأمان كامل.',
          badge: 'خفيف الوزن',
          memoryMin: '4 GB RAM',
          highlights: [
            'بصمة ذاكرة منخفضة للغاية (يعمل بسلاسة على 4GB RAM)',
            'مؤلف رسومي انسيابي بخطوط واضحة وانتقالات سريعة',
            'محسّن لعمر البطارية للأجهزة المحمولة والقديمة',
            'توافق كامل مع تطبيقات DeguOS القياسية',
          ],
        },
        education: {
          name: 'DeguOS Education',
          tagline: 'تمكين الجامعات ومراكز الأبحاث',
          description: 'مبني خصيصاً للمؤسسات التعليمية ومختبرات الأبحاث والطلاب في باكستان والعالم مع أدوات STEM الجاهزة.',
          badge: 'الإصدار الأكاديمي',
          memoryMin: '8 GB RAM',
          highlights: [
            'حزم Python و Julia و R وبيئات محاكاة علمية مثبتة مسبقاً',
            'مصادقة شبكة الحرم الجامعي (Eduroam وشبكة خوارزم الجامعية)',
            'أوضاع تركيز خالية من المشتتات وأدوات اختبار عن بعد',
            'تراخيص أكاديمية خاصة ومنح تخزين سحابي مدعومة',
          ],
        },
      },
    },
    sovereign: {
      eyebrow: 'سلطة أنظمة خوارزم',
      title: 'مهندس في باكستان من أجل الاستقلالية الرقمية العالمية',
      descPrefix: 'تمت هندسته بواسطة',
      descSuffix: 'تم بناء DeguOS من الصفر للقضاء على التتبع الأجنبي، وحماية الأصول الرقمية الوطنية والمؤسسية، وتقديم حرفية عتاد لا مثيل لها.',
      features: [
        {
          title: 'تتبع صفري وشفرة مصدرية حتمية 100%',
          desc: 'يتم بناء كل حزمة برمجية مباشرة من مستودعات مفتوحة المصدر قابلة للتحقق في عقد بيانات إسلام آباد وكراتشي.',
        },
        {
          title: 'سحابة هجينة واتحاد عقد مؤسسي',
          desc: 'زامن خزائنك الشخصية أو المؤسسية بسلاسة عبر عناقيد Kubernetes الخاصة وخوادم الحافة الآمنة.',
        },
        {
          title: 'واجهة زجاجية مخصصة وهندسة النواة',
          desc: 'استمتع بحركات الواجهة الزجاجية السلسة وضبط نواة خوارزم عالي الأداء وأناقة العتاد الفائقة.',
        },
      ],
      portalBtn: 'زيارة بوابة أنظمة خوارزم',
      cloudTitle: 'سحابة خوارزم المؤسسية',
      cloudSubtitle: 'حالة عقد المؤسسات والقياسات',
      allOperational: 'جميع العقد تعمل بكفاءة',
      isbNode: 'عقدة إسلام آباد الأساسية',
      khiNode: 'عقدة كراتشي الطرفية',
      latency: 'زمن الاستجابة',
      vaultsActive: 'خزائن البيانات المشفرة النشطة',
      nodesCount: '14,280 عقدة',
      pqcTitle: 'التشفير ما بعد الكمي',
      pqcDesc: 'تشفير شبكي مفروض على جميع الجلسات النشطة',
      secureBadge: 'آمن',
    },
    downloadModal: {
      eyebrow: 'منشئ ISO الآمن من خوارزم',
      title: 'تنزيل DeguOS',
      subtitle: 'قم بتهيئة نسخة نظام التشغيل الخاصة بك والتحقق من التوقيعات التشفيرية SHA-256.',
      selectEdition: 'اختر الإصدار',
      architecture: 'المعمارية',
      desktopExperience: 'تجربة سطح المكتب / الواجهة',
      copyChecksum: 'نسخ بصمة SHA-256',
      copied: 'تم نسخ البصمة!',
      cancel: 'إلغاء',
      startDownload: 'بدء التنزيل الآمن لـ ISO',
      downloading: 'بدأ التنزيل',
      initiatedMsg: 'تم تجهيز صورة ISO التشفيرية والتحقق منها بواسطة أنظمة خوارزم.',
      archOptions: {
        x86: 'x86_64-v4 (معالجات Intel / AMD الرائدة)',
        arm: 'ARM64 الجيب الآمن',
        riscv: 'RISC-V 64-bit محطة عمل',
      },
      uiOptions: {
        pear: 'واجهة DeguOS الزجاجية المعمارية',
        garuda: 'أداء خوارزم Zen الفائق',
        core: 'النسخة المؤسسية المصغرة',
      },
    },
    footer: {
      brandDesc: 'نظام التشغيل الفاخر الحديث ونظام السحابة المؤسسية المتكامل. من هندسة أنظمة خوارزم في باكستان.',
      khwarizmTitle: 'أنظمة خوارزم',
      aboutUs: 'من نحن',
      ecosystem: 'النظام البيئي',
      careers: 'الوظائف',
      newsroom: 'غرفة الأخبار',
      editionsTitle: 'الإصدارات',
      editionsLinks: {
        core: 'كور',
        server: 'سيرفر',
        lite: 'لايت',
        desktop: 'سطح المكتب',
        education: 'التعليم',
        premium: 'بريميوم',
        ultra: 'ألترا',
        organization: 'المؤسسات',
      },
      resourcesTitle: 'الموارد',
      videos: 'فيديوهات',
      blog: 'المدونة',
      wiki: 'الويكي',
      support: 'الدعم',
      downloadCenter: 'مركز التنزيل',
      communicationTitle: 'التواصل',
      communicationLinks: {
        socioon: 'سوشون',
        asani: 'آساني',
        bluesky: 'بلو سكاي',
        mastodon: 'ماستودون',
        facebook: 'فيسبوك',
        instagram: 'إنستغرام',
        youtube: 'يوتيوب',
      },
      otherTitle: 'أخرى • الدليل القانوني والثقة',
      copyright: '© أنظمة خوارزم. المقر الرئيسي في باكستان.',
      legalLinks: {
        hub: 'المركز القانوني',
        terms: 'الشروط',
        privacy: 'الخصوصية',
        cookies: 'ملفات تعريف الارتباط',
        buyer: 'اتفاقية المشتري',
        organization: 'الشؤون القانونية للمؤسسات',
        licenses: 'التراخيص',
        copyright: 'حقوق النشر',
        trademark: 'العلامة التجارية',
        legalNotice: 'إشعار قانوني',
      },
      trustLinks: {
        center: 'مركز الثقة',
        security: 'الأمان',
        codeSigning: 'توقيع الشفرة',
        supportLifecycle: 'دورة حياة الدعم',
        productsEditions: 'المنتجات والإصدارات',
      },
    },
    pages: {
      backHome: 'العودة إلى رئيسية DeguOS',
      exploreEcosystem: 'استكشاف النظام البيئي',
      sovereignNote: 'مهندس في باكستان بواسطة أنظمة خوارزم. ضمان انعدام التتبع الخفي، والبناء الحتمي مفتوح المصدر، والثقة التشفيرية المدعومة بالعتاد.',
      categories: {
        editions: 'الإصدارات',
        enterpriseCore: 'المؤسسات والنواة',
        flagshipPersonal: 'الرائدة والشخصية',
        academic: 'الأكاديمية',
        enterprise: 'المؤسسات',
        downloads: 'التنزيلات',
        resources: 'الموارد',
        legal: 'القانونية',
        trust: 'الثقة',
      },
      routes: {
        '/editions': {
          title: 'جميع إصدارات DeguOS',
          desc: 'استكشف المجموعة الكاملة من إصدارات نظام التشغيل الفاخرة المهندسة بواسطة أنظمة خوارزم.',
          action: 'مقارنة وتنزيل ISO',
          content: 'يوفر DeguOS معماريات أنظمة تشغيل مصممة خصيصاً لكل متطلب، من محطات الذكاء الاصطناعي وأجهزة الطلاب إلى عقد السحابة المؤسسية.',
        },
        '/editions/core': {
          title: 'DeguOS Core',
          desc: 'بنية تأسيسية غير قابلة للتغيير ونظيفة للغاية لمهندسي الأنظمة والنشر المخصص.',
          action: 'تنزيل Core ISO',
          content: 'يتميز DeguOS Core بنظام ملفات جذري ذري للقراءة فقط، وإمكانية الاسترجاع الفوري، وأقل سطح هجوم للحوسبة الطرفية والحاويات.',
        },
        '/editions/server': {
          title: 'DeguOS Server',
          desc: 'بنية تحتية مؤسسية عالية التوافر لمراكز البيانات وعقد السحابة الهجينة.',
          action: 'نشر عقدة الخادم',
          content: 'مصمم بترقيع حي للنواة بدون توقف، وتشفير تخزين بمعايير عسكرية (AES-XTS 512-bit)، وتكامل سلس مع إدارة المؤسسات.',
        },
        '/editions/lite': {
          title: 'DeguOS Lite',
          desc: 'إصدار خفيف الوزن وفائق الاستجابة مصمم للأجهزة القديمة ومنخفضة الطاقة.',
          action: 'تنزيل Lite ISO',
          content: 'يقدم جماليات DeguOS الحديثة وأداءً فائق السرعة على أجهزة اللابتوب القديمة دون المساومة على الأمان.',
        },
        '/editions/desktop': {
          title: 'DeguOS Desktop',
          desc: 'نظام التشغيل الرائد المتقن للاستخدام اليومي بمرئيات زجاجية وإنتاجية سلسة.',
          action: 'تنزيل Desktop ISO',
          content: 'تجربة DeguOS الأصيلة مع إرساء النوافذ الذكي وخزنة كلمات المرور المشفرة والتبديل الفوري بين الوضع الفاتح والداكن.',
        },
        '/editions/education': {
          title: 'DeguOS Education',
          desc: 'مصمم خصيصاً للجامعات ومؤسسات البحث والطلاب في باكستان والعالم.',
          action: 'طلب ترخيص الحرم الجامعي',
          content: 'يتضمن حزم STEM مثبتة مسبقاً (Python و Julia و R) وتكامل شبكة Eduroam وأوضاع الدراسة الخالية من التشتت.',
        },
        '/editions/premium': {
          title: 'DeguOS Premium',
          desc: 'محطة عمل بمستوى الاستوديو مع حزم إبداعية مختارة ومزامنة أولوية مع سحابة خوارزم.',
          action: 'تنزيل Premium ISO',
          content: 'مصمم للاستوديوهات والمطورين بملفات ألوان HDR 1000+ أصلية ومسارات صوتية بدون تأخير وإدارة إصدارات اللقطات.',
        },
        '/editions/ultra': {
          title: 'DeguOS Ultra',
          desc: 'قمة الحوسبة الفاخرة لمحطات الذكاء الاصطناعي والعتاد الرائد.',
          action: 'تنزيل Ultra ISO',
          content: 'يتميز بالشفافية الزجاجية المعمارية وتكامل المساعد العصبي الذكي والجيوب الآمنة المعزولة عتادياً ودعم تعدد البطاقات الرسومية.',
        },
        '/editions/organization': {
          title: 'إصدار DeguOS للمؤسسات',
          desc: 'حزمة نشر شاملة للمؤسسات مع إدارة مركزية للأسطول وجيوب سياسات مخصصة.',
          action: 'تواصل مع مبيعات المؤسسات',
          content: 'يوفر لمديري تقنية المعلومات تدقيقاً مركزياً ودفعاً عن بُعد للسياسات ودعماً مخصصاً من مراكز الهندسة في إسلام آباد وكراتشي.',
        },
        '/downloads': {
          title: 'مركز التنزيل الآمن لـ DeguOS',
          desc: 'تحقق من بصمات التشفير SHA-256 وقم بتنزيل صور ISO الرسمية الآمنة.',
          action: 'فتح منشئ ISO',
          content: 'يتم بناء جميع صور ISO بشكل حتمي في بيئات البناء الآمنة لأنظمة خوارزم بدون أي تتبع.',
        },
        '/resources': {
          title: 'مركز موارد ودعم DeguOS',
          desc: 'أدلة وأوراق بحثية ووثائق وأدوات مطورين لنظام DeguOS البيئي.',
          action: 'استكشاف الوثائق',
          content: 'احصل على أدلة المطورين الشاملة لبناء تطبيقات DeguOS الأصلية وضبط النواة وتوسيع الجيوب الآمنة.',
        },
        '/resources/videos': {
          title: 'الكلمات الرئيسية والفيديوهات التعليمية',
          desc: 'شاهد شروحات معمارية عميقة وجولات واجهة DeguOS ودروس سحابة خوارزم.',
          action: 'مشاهدة الفيديوهات',
          content: 'نظرات سينمائية عالية الدقة لميزات DeguOS وورش عمل حية للمطورين وشروحات النشر المؤسسي.',
        },
        '/resources/blog': {
          title: 'مدونة خوارزم الهندسية',
          desc: 'أحدث المقالات من مهندسي النواة وباحثي الذكاء الاصطناعي ومدققي الأمان.',
          action: 'قراءة أحدث المقالات',
          content: 'مقالات تقنية معمقة تشرح التشفير الشبكي ما بعد الكمي وجدولة النواة الفورية واتحاد السحابة المؤسسية.',
        },
        '/resources/wiki': {
          title: 'ويكي وثائق DeguOS',
          desc: 'ويكي التوثيق الرسمي والمجتمعي لـ DeguOS وأنظمة خوارزم.',
          action: 'البحث في الويكي',
          content: 'قاعدة معرفية تعاونية تغطي استكشاف الأخطاء وقوائم توافق العتاد والحزم المخصصة.',
        },
        '/legal': {
          title: 'المركز القانوني والامتثال',
          desc: 'الوثائق القانونية الرسمية وشروط الخدمة وسياسات الامتثال لأنظمة خوارزم.',
          action: 'مراجعة الشروط القانونية',
          content: 'الشروط الحاكمة لتوزيع برمجيات DeguOS واستخدام السحابة المؤسسية والملكية الفكرية.',
        },
        '/legal/terms': {
          title: 'شروط الخدمة المؤسسية',
          desc: 'اتفاقية المستخدم والإرشادات التشغيلية لـ DeguOS وسحابة خوارزم.',
          action: 'قراءة الشروط',
          content: 'الشروط التفصيلية الحاكمة لمنح التراخيص ومسؤوليات المستخدم والاختصاص القانوني.',
        },
        '/legal/privacy': {
          title: 'سياسة الخصوصية بدون تتبع',
          desc: 'التزامنا الصارم بخصوصية بيانات المستخدم وانعدام التتبع.',
          action: 'عرض السياسة',
          content: 'لا يجمع DeguOS أي بيانات تتبع أو معرفات أو قياسات للمستخدمين. تبقى بياناتك حصراً داخل عتادك وخزائنك المشفرة.',
        },
        '/legal/cookies': {
          title: 'سياسة ملفات تعريف الارتباط',
          desc: 'معلومات حول استخدام التخزين المحلي وتفضيلات الجلسة.',
          action: 'إعدادات الكوكيز',
          content: 'نستخدم فقط تفضيلات السمة واللغة الضرورية. لا يتم نشر أي ملفات تتبع من جهات خارجية.',
        },
        '/legal/buyer': {
          title: 'اتفاقية المشتري والترخيص',
          desc: 'شروط الشراء التجاري لإصدارات Premium و Ultra و Server.',
          action: 'تنزيل الاتفاقية',
          content: 'الشروط الحاكمة للمشتريات التجارية وتراخيص الحجم واتفاقيات صيانة المؤسسات.',
        },
        '/legal/organization': {
          title: 'الإطار القانوني للمؤسسات',
          desc: 'الحوكمة المؤسسية وإطار الامتثال التنظيمي.',
          action: 'اعرف المزيد',
          content: 'إرشادات النشر المؤسسي والحكومي عبر السلطات القضائية الوطنية.',
        },
        '/legal/licenses': {
          title: 'تراخيص المصادر المفتوحة والنواة',
          desc: 'شروط الترخيص لمكونات نواة خوارزم والحزم مفتوحة المصدر.',
          action: 'عرض التراخيص',
          content: 'يتضمن DeguOS مكونات برمجية مرخصة بموجب GPLv2 و MIT و Apache 2.0 مع توفر كامل للشيفرة المصدرية.',
        },
        '/legal/copyright': {
          title: 'إشعار حقوق النشر',
          desc: 'حماية حقوق النشر وإشعارات الملكية الفكرية.',
          action: 'معلومات حقوق النشر',
          content: '© أنظمة خوارزم. جميع الحقوق محفوظة. علامة تجارية مسجلة وأصول تصميم مملوكة.',
        },
        '/legal/trademark': {
          title: 'إرشادات العلامة التجارية',
          desc: 'قواعد استخدام أسماء وشعارات DeguOS وأنظمة خوارزم.',
          action: 'إرشادات العلامة',
          content: 'إرشادات تضمن التمثيل الدقيق لهوية علامتنا التجارية وجمالياتها الفاخرة.',
        },
        '/legal/legal-notice': {
          title: 'الإشعار القانوني والمقر الرئيسي',
          desc: 'التسجيل المؤسسي ومعلومات المقر الرئيسي.',
          action: 'تواصل مع الفريق القانوني',
          content: 'أنظمة خوارزم، إسلام آباد وكراتشي، باكستان. يمكن توجيه الإشعارات الرسمية إلى مكتبنا القانوني.',
        },
        '/trust': {
          title: 'مركز الثقة والأمان',
          desc: 'بوابة الشفافية وتدقيق الأمان والتحقق من الشيفرة.',
          action: 'التحقق من ثقة النظام',
          content: 'تحافظ أنظمة خوارزم على أعلى معايير سلامة البرمجيات القابلة للتحقق والتوقيع التشفيري وضمان انعدام الأبواب الخلفية.',
        },
        '/trust/security': {
          title: 'الجيب الأمني والتشفير',
          desc: 'نظرة تقنية على الجيوب العتادية والتشفير ما بعد الكمي.',
          action: 'ورقة الأمان البحثية',
          content: 'كيف يستفيد DeguOS من جذر الثقة العتادي وأولويات النواة الآمنة للذاكرة والتشفير الشبكي.',
        },
        '/trust/code-signing': {
          title: 'توقيع الشيفرة التشفيري',
          desc: 'شهادات التحقق لجميع حزم DeguOS الرسمية وتحديثات النواة.',
          action: 'التحقق من الشهادات',
          content: 'جميع الحزم موقعة بمفاتيح الجذر الرئيسية غير المتصلة لأنظمة خوارزم، ويمكن التحقق منها عبر GnuPG و SHA-256.',
        },
        '/trust/support-lifecycle': {
          title: 'دورة حياة الدعم وسياسة LTS',
          desc: 'الجداول الزمنية للدعم طويل الأمد وجداول التصحيحات الأمنية.',
          action: 'عرض الجدول الزمني',
          content: 'يتلقى كل إصدار رائد من DeguOS 7 سنوات مضمونة من التحديثات الأمنية ودعم النواة.',
        },
        '/trust/products&editions': {
          title: 'مصفوفة الثقة للمنتجات والإصدارات',
          desc: 'مصفوفة مقارنة شاملة لميزات الأمان عبر جميع الإصدارات.',
          action: 'عرض المصفوفة',
          content: 'تفصيل شامل لمستويات التشفير واتفاقيات مستوى الخدمة وقدرات الجيوب الآمنة لكل إصدار.',
        },
      },
    },
  },
};
