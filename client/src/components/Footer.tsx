import { FacebookOutlined, InstagramOutlined, TwitterOutlined, YoutubeOutlined, AppleOutlined, AndroidOutlined } from "@ant-design/icons";

const Footer = () => {
  const sections = [
    {
      title: "Company",
      links: ["About Us", "Contact", "Careers", "Investor Relations"],
    },
    {
      title: "Customer Service",
      links: ["Track Order", "FAQs", "Returns & Refund Policy", "Shipping Policy"],
    },
    {
      title: "Policies",
      links: ["Terms of Service", "Privacy Policy", "Sitemap", "Store Near Me"],
    },
    {
      title: "Explore",
      links: ["Blogs", "Gift Vouchers", "Community Initiatives"],
    },
  ];

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {sections.map((section, index) => (
            <div key={index}>
              <h3 className="font-display text-lg font-bold mb-4 text-primary">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-background/80 hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4">
              <a href="#" className="text-2xl text-background/80 hover:text-primary transition-colors">
                <FacebookOutlined />
              </a>
              <a href="#" className="text-2xl text-background/80 hover:text-primary transition-colors">
                <InstagramOutlined />
              </a>
              <a href="#" className="text-2xl text-background/80 hover:text-primary transition-colors">
                <TwitterOutlined />
              </a>
              <a href="#" className="text-2xl text-background/80 hover:text-primary transition-colors">
                <YoutubeOutlined />
              </a>
            </div>

            <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-background text-foreground px-4 py-2 rounded-lg hover:bg-background/90 transition-colors">
                <AppleOutlined className="text-xl" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-2 bg-background text-foreground px-4 py-2 rounded-lg hover:bg-background/90 transition-colors">
                <AndroidOutlined className="text-xl" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          <div className="text-center mt-8 text-background/60 text-sm">
            © 2024 Naguls Trendy Collections. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
