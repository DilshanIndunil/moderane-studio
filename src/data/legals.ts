export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalPageData {
  slug: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_PAGES: LegalPageData[] = [
  {
    "slug": "privacy-policy",
    "title": "Privacy Policy",
    "lastUpdated": "November 27, 2026",
    "intro": "At MODÉRANE, we respect your privacy and are committed to protecting the personal information you share with us.",
    "sections": [
      {
        "heading": "01. Information We Collect",
        "body": "We may collect information such as your name, email address, billing details, shipping address, and order information when you interact with our website."
      },
      {
        "heading": "02. How We Use Your Information",
        "body": "We use your information to process orders, provide customer support, improve our services, and send updates when you have subscribed."
      },
      {
        "heading": "03. Payment Information",
        "body": "Payments are processed through secure third-party payment providers. We do not directly store complete payment card details."
      },
      {
        "heading": "04. Cookies",
        "body": "Our website may use cookies to improve browsing experience, remember preferences, and understand website performance."
      },
      {
        "heading": "05. Sharing Information",
        "body": "We do not sell personal information. We may share necessary information with trusted service providers who help us operate our business."
      },
      {
        "heading": "06. Your Rights",
        "body": "Depending on your location, you may have rights to access, correct, or request deletion of your personal information."
      },
      {
        "heading": "07. Contact",
        "body": "For privacy-related questions, contact: hello@moderane.com This policy is provided as a general summary. Please review it against the privacy laws that apply to you before launch. More Policies Privacy Policy Terms of Service Shipping Policy Returns & Refunds"
      }
    ]
  },
  {
    "slug": "terms-of-service",
    "title": "Terms of Service",
    "lastUpdated": "November 27, 2026",
    "intro": "Welcome to MODÉRANE. By accessing our website or purchasing our products, you agree to the following terms.",
    "sections": [
      {
        "heading": "01. Website Use",
        "body": "You agree to use our website lawfully and not engage in activities that could disrupt its operation."
      },
      {
        "heading": "02. Product Information",
        "body": "We aim to provide accurate product descriptions, images, pricing, and availability. Actual colors may vary slightly depending on your display."
      },
      {
        "heading": "03. Orders & Payments",
        "body": "All orders are subject to acceptance and product availability. We reserve the right to cancel orders when necessary."
      },
      {
        "heading": "04. Pricing",
        "body": "Prices are displayed in USD unless otherwise specified. Applicable taxes and shipping charges will be shown during checkout."
      },
      {
        "heading": "05. Intellectual Property",
        "body": "All website content, including images, branding, graphics, and text, belongs to MODÉRANE or its respective licensors."
      },
      {
        "heading": "06. Limitation of Liability",
        "body": "MODÉRANE is not responsible for indirect damages arising from the use of our website, to the extent permitted by applicable law."
      },
      {
        "heading": "07. Contact",
        "body": "For questions about these terms, email hello@moderane.com. These terms should receive appropriate legal review before publication. More Policies Privacy Policy Terms of Service Shipping Policy Returns & Refunds"
      }
    ]
  },
  {
    "slug": "shipping-policy",
    "title": "Shipping Policy",
    "lastUpdated": "November 27, 2026",
    "intro": "Everything you need to know about how and when your MODÉRANE order arrives.",
    "sections": [
      {
        "heading": "01. Shipping Options",
        "body": "We offer standard shipping for eligible orders."
      },
      {
        "heading": "02. Shipping Rates",
        "body": "Complimentary standard shipping is available on orders over $100. Shipping fees for other orders are calculated during checkout."
      },
      {
        "heading": "03. Delivery Time",
        "body": "Estimated standard delivery: 3–5 business days after dispatch."
      },
      {
        "heading": "04. Order Processing",
        "body": "Orders are generally processed within 1–2 business days, excluding weekends and holidays."
      },
      {
        "heading": "05. Tracking",
        "body": "Once your order ships, you will receive a tracking confirmation via email."
      },
      {
        "heading": "06. Delays",
        "body": "Delivery estimates may change due to weather, carrier delays, or other circumstances outside our control."
      },
      {
        "heading": "07. Contact",
        "body": "For shipping assistance, email hello@moderane.com. Shipping terms should be adjusted to match actual fulfillment operations. More Policies Privacy Policy Terms of Service Shipping Policy Returns & Refunds"
      }
    ]
  },
  {
    "slug": "returns-refunds",
    "title": "Returns & Refunds",
    "lastUpdated": "November 27, 2026",
    "intro": "We want you to love every piece. If something isn’t right, here is how returns and refunds work.",
    "sections": [
      {
        "heading": "01. Return Window",
        "body": "Eligible products may be returned within 30 days of delivery."
      },
      {
        "heading": "02. Return Conditions",
        "body": "Items must be unused, unworn, unwashed, and returned in their original condition with applicable tags attached."
      },
      {
        "heading": "03. How to Start a Return",
        "body": "Contact hello@moderane.com with your order number and reason for return."
      },
      {
        "heading": "04. Refund Processing",
        "body": "Once the returned item has been received and inspected, approved refunds will be issued to the original payment method."
      },
      {
        "heading": "05. Processing Time",
        "body": "Refund processing times may vary depending on your payment provider."
      },
      {
        "heading": "06. Damaged or Incorrect Items",
        "body": "If you receive a damaged or incorrect item, contact us with your order details and supporting photographs."
      },
      {
        "heading": "07. Contact",
        "body": "Email: hello@moderane.com Finalize exclusions, return shipping costs, and refund timing according to your store operations and applicable laws. More Policies Privacy Policy Terms of Service Shipping Policy Returns & Refunds"
      }
    ]
  }
];

export function getLegalBySlug(slug: string): LegalPageData | undefined {
  return LEGAL_PAGES.find((p) => p.slug === slug);
}
