import { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { RequestQuotePage, ContactPage } from './components/QuotePage';
import {
  AboutPage,
  ServicesOverviewPage,
  EquipmentPage,
  IndustriesPage,
  ProjectsPage,
  SafetyPage,
  FaqsPage,
  InsightsPage,
  LegalPage,
} from './components/InnerPages';
import { SERVICES, INSIGHT_ARTICLES, COMPANY_INFO } from './data/siteData';

const PAGE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Kestrel Heavy Lift — Crane Rental & Heavy Lifting Services',
    description:
      'Reliable crane rental, mobile crane hire, industrial machinery moving, and heavy lifting solutions for construction, infrastructure, and industrial projects.',
  },
  '/about-us': {
    title: 'About Us | Kestrel Heavy Lift',
    description:
      'Learn about Kestrel Heavy Lift, our project-focused crane rental coordination, and our commitment to disciplined commercial and industrial lifting operations.',
  },
  '/services': {
    title: 'Our Heavy Lifting Services | Kestrel Heavy Lift',
    description:
      'Explore eight specialised crane rental and heavy lifting services for construction materials, industrial machinery moving, structural steel, and infrastructure support.',
  },
  '/crane-rental-services': {
    title: 'Crane Rental Services | Kestrel Heavy Lift',
    description:
      'Flexible commercial crane hire and mobile crane rental services tailored to construction sites, industrial facilities, and infrastructure schedules.',
  },
  '/equipment-and-crane-solutions': {
    title: 'Equipment and Crane Solutions | Kestrel Heavy Lift',
    description:
      'Review illustrative crane and heavy lifting equipment categories including mobile cranes, tower crane support, heavy crawler lifts, and industrial handling.',
  },
  '/industries-we-serve': {
    title: 'Industries We Serve | Kestrel Heavy Lift',
    description:
      'Crane rental and heavy lifting solutions supporting construction, infrastructure development, industrial manufacturing, warehousing, commercial projects, and engineering.',
  },
  '/projects': {
    title: 'Projects & Lifting Applications | Kestrel Heavy Lift',
    description:
      'Inspect illustrative heavy lifting applications across construction material hoisting, structural steel installation, bridge girder lifts, and machinery relocation.',
  },
  '/safety-and-operational-practices': {
    title: 'Safety and Operational Practices | Kestrel Heavy Lift',
    description:
      'Discover how Kestrel Heavy Lift approaches pre-lift planning, site condition review, equipment matching, safety procedures, and clear crew communication.',
  },
  '/faqs': {
    title: 'Crane Rental FAQs | Kestrel Heavy Lift',
    description:
      'Answers to frequently asked questions about crane rental services, machinery relocation, quoting requirements, and heavy lifting coordination.',
  },
  '/insights': {
    title: 'Heavy Lifting Insights & Guides | Kestrel Heavy Lift',
    description:
      'Practical articles and planning guides on preparing crane rental briefs, coordinating industrial machinery moves, and running disciplined pre-lift briefings.',
  },
  '/contact-us': {
    title: 'Contact Us | Kestrel Heavy Lift',
    description:
      'Contact the Kestrel Heavy Lift crane coordination desk by phone, email, or direct message to discuss availability, commercial enquiries, or trade references.',
  },
  '/request-a-quote': {
    title: 'Request a Crane Quote | Kestrel Heavy Lift',
    description:
      'Submit your project requirements, load details, location, and optional site drawings to request a commercial crane rental quotation.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Kestrel Heavy Lift',
    description: `Privacy policy explaining how ${COMPANY_INFO.name} handles project enquiry information.`,
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | Kestrel Heavy Lift',
    description: `Commercial scope notes and website terms for ${COMPANY_INFO.name}.`,
  },
};

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string>('');

  const navigate = useCallback((path: string, preselect?: string) => {
    const normalized = normalizePath(path);
    if (preselect !== undefined) {
      setPreselectedService(preselect);
    } else if (normalized !== '/request-a-quote') {
      setPreselectedService('');
    }
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync dynamic SEO <title>, meta description, and OpenGraph tags per route
  useEffect(() => {
    let title = PAGE_SEO['/'].title;
    let description = PAGE_SEO['/'].description;

    if (PAGE_SEO[currentPath]) {
      title = PAGE_SEO[currentPath].title;
      description = PAGE_SEO[currentPath].description;
    } else if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const matched = SERVICES.find((s) => s.slug === slug);
      if (matched) {
        title = matched.metaTitle;
        description = matched.metaDescription;
      }
    } else if (currentPath.startsWith('/insights/')) {
      const slug = currentPath.replace('/insights/', '');
      const matched = INSIGHT_ARTICLES.find((a) => a.slug === slug);
      if (matched) {
        title = `${matched.title} | Kestrel Heavy Lift`;
        description = matched.summary;
      }
    }

    document.title = title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (currentPath === '/about-us') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesOverviewPage onNavigate={navigate} />;
    }
    if (currentPath === '/crane-rental-services') {
      return <ServicesOverviewPage onNavigate={navigate} isCraneRentalFocus />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      const service = SERVICES.find((s) => s.slug === slug);
      if (service) {
        return <ServiceDetailPage service={service} onNavigate={navigate} />;
      }
      return <ServicesOverviewPage onNavigate={navigate} />;
    }
    if (currentPath === '/equipment-and-crane-solutions') {
      return <EquipmentPage onNavigate={navigate} />;
    }
    if (currentPath === '/industries-we-serve') {
      return <IndustriesPage onNavigate={navigate} />;
    }
    if (currentPath === '/projects') {
      return <ProjectsPage onNavigate={navigate} />;
    }
    if (currentPath === '/safety-and-operational-practices') {
      return <SafetyPage onNavigate={navigate} />;
    }
    if (currentPath === '/faqs') {
      return <FaqsPage onNavigate={navigate} />;
    }
    if (currentPath === '/insights') {
      return <InsightsPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/insights/')) {
      const slug = currentPath.replace('/insights/', '');
      return <InsightsPage onNavigate={navigate} activeSlug={slug} />;
    }
    if (currentPath === '/contact-us') {
      return <ContactPage onNavigate={navigate} />;
    }
    if (currentPath === '/request-a-quote') {
      return (
        <RequestQuotePage
          preselectedService={preselectedService}
          onNavigate={navigate}
        />
      );
    }
    if (currentPath === '/privacy-policy') {
      return <LegalPage type="privacy" onNavigate={navigate} />;
    }
    if (currentPath === '/terms-and-conditions') {
      return <LegalPage type="terms" onNavigate={navigate} />;
    }

    return <HomePage onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
