import {
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Rss,
  Share2,
} from "lucide-react";

const data = {
  facebookLink: "https://facebook.com/mvpblocks",
  instaLink: "https://instagram.com/mvpblocks",
  twitterLink: "https://twitter.com/mvpblocks",
  githubLink: "https://github.com/mvpblocks",
  dribbbleLink: "https://dribbble.com/mvpblocks",
  services: {
    webdev: "/web-development",
    webdesign: "/web-design",
    marketing: "/marketing",
    googleads: "/google-ads",
  },
  about: {
    history: "/company-history",
    team: "/meet-the-team",
    handbook: "/employee-handbook",
    careers: "/careers",
  },
  help: {
    faqs: "/faqs",
    support: "/support",
    livechat: "/live-chat",
  },
  contact: {
    email: "hello@blofify.com",
    phone: "+91 xxxxxxxxxx",
    address: "India",
  },
  company: {
    name: "Blogify",
    description:
      'Modern blog app with authentication, user profiles, post creation, editing, deletion, media handling, and clean responsive UI using React and Appwrite.',
    logo:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=64&h=64&fit=crop&q=80",
  },
};

/* Lucide no longer ships brand icons; generic icons keep the same links & a11y labels. */
const socialLinks = [
  { icon: Globe, label: "Facebook", href: data.facebookLink },
  { icon: Share2, label: "Instagram", href: data.instaLink },
  { icon: MessageCircle, label: "Twitter", href: data.twitterLink },
  { icon: ExternalLink, label: "GitHub", href: data.githubLink },
  { icon: Rss, label: "Dribbble", href: data.dribbbleLink },
];

const aboutLinks = [
  { text: "Company History", href: data.about.history },
  { text: "Meet the Team", href: data.about.team },
  { text: "Employee Handbook", href: data.about.handbook },
  { text: "Careers", href: data.about.careers },
];

const serviceLinks = [
  { text: "Web Development", href: data.services.webdev },
  { text: "Web Design", href: data.services.webdesign },
  { text: "Marketing", href: data.services.marketing },
  { text: "Google Ads", href: data.services.googleads },
];

const helpfulLinks = [
  { text: "FAQs", href: data.help.faqs },
  { text: "Support", href: data.help.support },
  { text: "Live Chat", href: data.help.livechat, hasIndicator: true },
];

const contactInfo = [
  { icon: Mail, text: data.contact.email, href: `mailto:${data.contact.email}` },
  { icon: Phone, text: data.contact.phone, href: `tel:${data.contact.phone.replace(/\s/g, "")}` },
  {
    icon: MapPin,
    text: data.contact.address,
    isAddress: true,
    href: "#",
  },
];

export default function Footer4Col() {
  return (
    <footer className="bg-secondary dark:bg-secondary/20  border border-t-zinc-600 mt-auto w-full place-self-end rounded-t-xl">
      <div className="mx-auto max-w-screen-xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <div className="text-primary flex justify-center gap-2 sm:justify-start">
              <img
                src='https://i.pinimg.com/736x/7f/3b/fc/7f3bfce9bb3c6ad12ff97ed79d47c4b2.jpg'
                alt="logo"
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="text-2xl font-semibold">
                {data.company.name}
              </span>
            </div>

            <p className="text-foreground/50 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left">
              {data.company.description}
            </p>

            <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 transition"
                  >
                    <span className="sr-only">{label}</span>
                    <Icon className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2">
            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">About Us</p>
              <ul className="mt-8 space-y-4 text-sm">
                {aboutLinks.map(({ text, href }) => (
                  <li key={text}>
                    <a
                      className="text-secondary-foreground/70 transition"
                      href={href}
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Our Services</p>
              <ul className="mt-8 space-y-4 text-sm">
                {serviceLinks.map(({ text, href }) => (
                  <li key={text}>
                    <a
                      className="text-secondary-foreground/70 transition"
                      href={href}
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Helpful Links</p>
              <ul className="mt-8 space-y-4 text-sm">
                {helpfulLinks.map(({ text, href, hasIndicator }) => (
                  <li key={text}>
                    <a
                      href={href}
                      className={
                        hasIndicator
                          ? "group flex justify-center gap-1.5 sm:justify-start"
                          : "text-secondary-foreground/70 transition"
                      }
                    >
                      <span className="text-secondary-foreground/70 transition">
                        {text}
                      </span>
                      {hasIndicator && (
                        <span className="relative flex size-2">
                          <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                          <span className="bg-primary relative inline-flex size-2 rounded-full" />
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Contact Us</p>
              <ul className="mt-8 space-y-4 text-sm">
                {contactInfo.map(({ icon: Icon, text, isAddress, href }) => (
                  <li key={text}>
                    <a
                      className="flex items-center justify-center gap-1.5 sm:justify-start"
                      href={href}
                    >
                      <Icon className="text-primary size-5 shrink-0 shadow-sm" />
                      {isAddress ? (
                        <address className="text-secondary-foreground/70 -mt-0.5 flex-1 not-italic transition">
                          {text}
                        </address>
                      ) : (
                        <span className="text-secondary-foreground/70 flex-1 transition">
                          {text}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-6">
          <div className="text-center sm:flex sm:justify-between sm:text-left">
            <p className="text-sm">
              <span className="block sm:inline">All rights reserved.</span>
            </p>

            <p className="text-secondary-foreground/70 mt-4 text-sm transition sm:order-first sm:mt-0">
              &copy; 2026 {data.company.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


// import React from 'react'

// const Footer = () => {
//     return (
//         <footer className="bg-neutral-800 border-t border-gray-100">
//             <div className="max-w-6xl mx-auto px-12 py-10 grid grid-cols-4 gap-10">
//                 {/* Brand */}
//                 <div>
//                     <div className="flex items-center gap-2 mb-3">
//                         <div className="w-2 h-2 rounded-full bg-blue-700"></div>
//                         <span className="text-lg text-white font-medium">Inkwell</span>
//                     </div>
//                     <p className="text-sm text-zinc-300 mb-4">A clean blogging platform where writers share ideas.</p>
//                     <input className="w-full border border-zinc-500 rounded-lg px-3 py-2 text-zinc-500 text-sm mb-2" placeholder="your@email.com" />
//                     <button className="border-white border rounded-lg text-white  bg-transparent px-4 py-1 font-medium
//            hover:bg-white hover:text-zinc-800">Subscribe</button>
//                 </div>
//                 {/* Links columns */}
//                 {[
//                     { title: "Explore", links: ["All posts", "Trending", "Latest", "Tags"] },
//                     { title: "Account", links: ["Sign in", "Sign up", "Write a post", "My posts"] },
//                     { title: "Company", links: ["About us", "Privacy policy", "Terms of use", "Contact"] }
//                 ].map((col) => (
//                     <div key={col.title}>
//                         <p className="text-xs text-white font-bold uppercase tracking-wider text-gray-900 mb-4">{col.title}</p>
//                         <div className="flex flex-col gap-3">
//                             {col.links.map(link => (
//                                 <a key={link} className="text-sm text-zinc-400 font-medium hover:text-blue-700 cursor-pointer">{link}</a>
//                             ))}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//             <div className="border-t border-gray-100 mx-12"></div>
//             <div className="max-w-6xl mx-auto px-12 py-5 flex items-center justify-between">
//                 <p className="text-sm text-zinc-500 font-medium">© 2025 Inkwell. All rights reserved.</p>
//                 <div className="flex gap-5">
//                     <span className="text-sm text-zinc-500 font-medium cursor-pointer hover:text-zinc-400">Privacy</span>
//                     <span className="text-sm text-zinc-500 font-medium cursor-pointer hover:text-zinc-400">Terms</span>
//                 </div>
//             </div>
//         </footer>
//     )
// }

// export default Footer

