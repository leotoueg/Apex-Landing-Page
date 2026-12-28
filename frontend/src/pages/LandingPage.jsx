import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, CheckCircle, Star, Shield, Award, MapPin, ChevronDown, ChevronUp, ChevronLeft, Users, Wrench, Calendar, Lock, Clock } from "lucide-react";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { VARIANTS, PROJECT_TYPES } from "./variants";
import { offer } from "../lib/offer";
import { captureAttribution, getAttribution, pushToDataLayer } from "../lib/tracking";
import { PHONE_NUMBER, PHONE_HREF, callHref } from "../lib/phone";
const FORM_WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/qTrXc3AYUYHnooyh3gIB/webhook-trigger/c26b38d9-061a-40fb-91ad-0990cfa7ca2b";
const LOGO_URL = "https://customer-assets.emergentagent.com/job_apex-bath-pros/artifacts/m06telzz_logolp.png";
const BUSINESS_NAME = "Apex Bath Remodeling Pros";

// Google Business Profile rating. Update these two lines as new reviews come in.
const GOOGLE_RATING = "5.0";
const GOOGLE_REVIEW_COUNT = 19;

const digitsOnly = (s) => (s || "").replace(/\D/g, "");
const isValidEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((s || "").trim());

// US phone number: keeps 10 digits (drops a leading 1) and shows them as (555) 123-4567.
const phoneDigits = (s) => {
  let d = digitsOnly(s);
  if (d.length > 10 && d.startsWith("1")) d = d.slice(1);
  return d.slice(0, 10);
};
const formatPhone = (s) => {
  const d = phoneDigits(s);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};
// ZIP prefixes the ads target: Dallas–Fort Worth (750–754, 760–762), Waco (766–767)
// and Burleson County (778). Other ZIPs still go through, just without the confirmation.
const isLocalZip = (zip) => /^(75[0-4]|76[0-2]|76[67]|778)\d{2}$/.test(zip);

// Project images from user
const projectImages = [
  { url: "https://customer-assets.emergentagent.com/job_apex-bath-pros/artifacts/faj5e6d5_ap1.webp", alt: "Luxury bathroom remodel with corner tub and glass shower" },
  { url: "https://customer-assets.emergentagent.com/job_apex-bath-pros/artifacts/a6taw48b_ap2.webp", alt: "Modern bathroom with double vanity" },
  { url: "https://customer-assets.emergentagent.com/job_apex-bath-pros/artifacts/bjsu0y72_ap3.jpg", alt: "Contemporary bathroom with dual mirrors" },
  { url: "https://customer-assets.emergentagent.com/job_apex-bath-pros/artifacts/kazms9fd_ap4.webp", alt: "Elegant bathroom with gold fixtures" },
  { url: "https://customer-assets.emergentagent.com/job_apex-bath-pros/artifacts/hp0gixk3_ap5.webp", alt: "Spa-like bathroom with freestanding tub" },
];

// Testimonials - Real Google Reviews
const testimonials = [
  { name: "Phillip Chapman", location: "Google Review", text: "Great price. FIVE BIG STARS for Stephen and the guys at Apex Bath and Remodeling. He responded quickly and took care of my bathroom problem. STRONGLY recommend.", rating: 5 },
  { name: "Clint Roberts", location: "Google Review", text: "Reasonable price. We haven't been in metroplex to long but the wonderful people i go to church with heard we needed to get our bathroom remodel and gave us a recommendation, apex wow no pressure, very informative. In fact I know more than the reps from the other companies that came out i think the other felt ickie like a used carsalesmen. Not apex it just felt right and I believe in divine intervention cause they finished our bathroom. We are safe and I know Steven and his team care. THANK YOU FOR MEETING MY EXPECTATIONS. DON'T WASTE YOUR TIME WITH THE OTHERS.", rating: 5 },
  { name: "kristi roberts", location: "Google Review", text: "We where so close to giving up on finding a solid company to trust our project with went to four big companies with showrooms thinking that's a great place to start, we had there designers out, wow either they knew nothing or where rude snobs. Sometimes that's how God works a friend told us about apex bath and remodeling form start to finish best experience we have ever had don't waste your time with anyone else love steve and his team phenomenal experts.", rating: 5 },
  { name: "Frank Dowler", location: "Google Review", text: "Never ever have we had to do a bathroom project before was a little bit nervous because my mom cannot get in and out of a bathtub anymore not safely anyhow so we went hunting for a good company to do this for us we don't have a lot of money so we can only afford to do it one time thank God we found Apex bathroom and remodeling a they were telling us stuff like blocking the walls where grab bars go for my mom and if it's not done that it's not really going to be safe there's nothing like having things shared with you that will protect your mom because we don't build Steve and his team are the most professional people we've ever met and the workmanship that they did was next level I feel good knowing that my mom is going to be safe because sometimes I have to be on the road and can't always be there thank you Apex for caring about me and my mom.", rating: 5 },
  { name: "Carlos Jones", location: "Google Review", text: "My new apex bathroom is absolutely stunning,they completed all the work in two days, the last time we remodeled they claimed to be effecent taking weeks vs 2days. We get back to our lives in only two day and it's beautiful exactly how we imagined it.thank you Steve we love you and your entire team.", rating: 5 },
  { name: "Irene Romero", location: "Google Review", text: "My parents needed a lot of help due to the fact that they are getting older. Apex where extremely patient with both of them, they are both hard of hearing. Any how they got what they needed to be safe. I am so relieved thank you apex.you have been a lifesaver.", rating: 5 },
  { name: "Danion Moseby", location: "Google Review", text: "We met apex when they where installing our neighbors home, they did beautiful work very professional clean, we hired them and so glad we did something the universe just takes care of you. Love Steve and Joe what a great team my mom will be next. Thank you guys.", rating: 5 },
  { name: "Robert", location: "Google Review", text: "Apex did a great job! They gave me a great offer, remodeled my master bathroom. From start to finish they delivered everything they promised. Highly recommend!", rating: 5 },
];

// FAQ items, ordered by the questions that most often stop people from requesting an estimate.
const getFaqItems = (costNote) => [
  { question: "Is the estimate really free? Will I get a high-pressure sales pitch?", answer: "Yes, the in-home estimate is free and there's no obligation. We measure your bathroom, walk you through options that fit your budget, and give you a clear price. You decide in your own time. Our customers often mention how different that felt from the big showroom companies." },
  { question: "What does a bathroom remodel cost in DFW?", answer: "Bathroom remodel costs in Dallas-Fort Worth vary based on the scope of work, materials selected, and size of the bathroom. We provide free, no-obligation estimates so you know exactly what to expect." + costNote },
  { question: "Do you offer financing options?", answer: "Yes! We offer flexible financing options to help make your dream bathroom affordable. During your free consultation, we'll discuss payment plans that fit your budget, including low monthly payment options." },
  { question: "How long does a bathroom remodel take?", answer: "Most bathroom remodels in Dallas-Fort Worth take between 2-5 days depending on the scope. Simple shower remodels can be completed in as little as 2-3 days, while full bathroom renovations typically take 4-5 days. We work efficiently to minimize disruption to your home." },
  { question: "Do I need to leave my home during the remodel?", answer: "No, you don't need to leave your home. Our crews are clean, professional, and respectful of your space. We contain the work area and clean up daily. Most homeowners go about their normal routines during the remodel." },
  { question: "Which areas do you serve?", answer: "We work with homeowners across the Dallas–Fort Worth area and nearby communities. Enter your ZIP code in the form and we'll confirm when we call." },
];

const Stars = ({ className = "w-4 h-4" }) => (
  <span className="flex gap-0.5" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} className={`${className} fill-[#FBBC04] text-[#FBBC04]`} />
    ))}
  </span>
);

const TOTAL_STEPS = 3;

export default function LandingPage({ variant = "main" }) {
  const navigate = useNavigate();
  const page = VARIANTS[variant] || VARIANTS.main;
  const promo = offer();
  const faqItems = getFaqItems(promo.faqCost);
  const orderedTestimonials = page.reviewOrder
    ? [
        ...page.reviewOrder.map((n) => testimonials.find((t) => t.name === n)).filter(Boolean),
        ...testimonials.filter((t) => !page.reviewOrder.includes(t.name)),
      ]
    : testimonials;
  // The variant's own project type is listed first in step 1.
  const projectOptions = [
    ...PROJECT_TYPES.filter((p) => p.value === page.projectType),
    ...PROJECT_TYPES.filter((p) => p.value !== page.projectType),
  ];

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    zip: "",
    projectType: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [expandedReview, setExpandedReview] = useState(null);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const zipRef = useRef(null);
  const nameRef = useRef(null);
  const formCardRef = useRef(null);
  const stepChanged = useRef(false);

  // Remember which ad click brought the visitor here, and set the tab title.
  useEffect(() => {
    captureAttribution();
    document.title = page.title;
  }, [page.title]);

  // Put the cursor in the first box of each new step, so the keyboard is already open on phones.
  useEffect(() => {
    if (!stepChanged.current) return;
    const target = step === 2 ? zipRef.current : step === 3 ? nameRef.current : null;
    if (target) target.focus({ preventScroll: true });
    const card = formCardRef.current;
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  // Load the Wistia video player only after the visitor interacts or after 4 seconds,
  // so the form appears faster on phones.
  useEffect(() => {
    const added = [];
    let loaded = false;
    const load = () => {
      if (loaded) return;
      // The team video is only shown on larger screens, so phones skip the download.
      if (window.innerWidth < 1024) return;
      loaded = true;
      const script1 = document.createElement("script");
      script1.src = "https://fast.wistia.com/player.js";
      script1.async = true;
      document.head.appendChild(script1);
      const script2 = document.createElement("script");
      script2.src = "https://fast.wistia.com/embed/1q05d4qp3c.js";
      script2.async = true;
      script2.type = "module";
      document.head.appendChild(script2);
      added.push(script1, script2);
    };
    const events = ["scroll", "touchstart", "mousemove", "keydown"];
    events.forEach((ev) => window.addEventListener(ev, load, { once: true, passive: true }));
    const timer = setTimeout(load, 4000);
    return () => {
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, load));
      added.forEach((s) => s.parentNode && s.parentNode.removeChild(s));
    };
  }, []);

  const goToStep = (n) => {
    stepChanged.current = true;
    setStep(n);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let v = value;
    if (name === "zip") v = digitsOnly(value).slice(0, 5);
    if (name === "phone") v = formatPhone(value);
    setFormData((prev) => ({ ...prev, [name]: v }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const chooseProject = (value) => {
    setFormData((prev) => ({ ...prev, projectType: value }));
    goToStep(2);
    pushToDataLayer("form_start", {
      event_category: "Lead",
      form_name: "lead_capture",
      project_type: value,
      page_variant: page.id,
    });
  };

  const submitZip = (e) => {
    e.preventDefault();
    if (formData.zip.length !== 5) {
      setErrors((prev) => ({ ...prev, zip: "Please enter your 5-digit ZIP code" }));
      return;
    }
    goToStep(3);
    pushToDataLayer("form_step", {
      event_category: "Lead",
      form_name: "lead_capture",
      form_step: "zip",
      page_variant: page.id,
    });
  };

  const validateContact = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Please enter your name";
    const d = phoneDigits(formData.phone);
    if (d.length !== 10 || !/^[2-9]/.test(d)) e.phone = "Please enter a 10-digit phone number";
    if (formData.email.trim() && !isValidEmail(formData.email)) e.email = "Please check your email address";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.projectType) {
      goToStep(1);
      return;
    }
    if (formData.zip.length !== 5) {
      goToStep(2);
      return;
    }
    if (!validateContact()) {
      toast.error("Please check the highlighted fields");
      return;
    }

    setIsSubmitting(true);
    const attribution = getAttribution();
    const phone = formatPhone(formData.phone);
    const lead = { ...formData, phone, pageVariant: page.id };

    try {
      await fetch(FORM_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone,
          email: formData.email.trim(),
          zip: formData.zip,
          postal_code: formData.zip,
          projectType: formData.projectType,
          offer: promo.active ? promo.badge : "",
          page_variant: page.id,
          ...attribution,
          source: "apex-bath-landing-page",
          formType: "lead_capture",
          sms_consent: true,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      // Still continue to booking even if the webhook call fails.
      console.error("Webhook error:", error);
    }

    pushToDataLayer("form_submit", {
      event_category: "Lead",
      event_label: "Lead Form Submission",
      form_name: "lead_capture",
      project_type: formData.projectType,
      page_variant: page.id,
    });

    try {
      sessionStorage.setItem("leadData", JSON.stringify(lead));
    } catch (err) {
      // Booking page will still work without the summary line.
    }

    toast.success("Thank you! Now pick a time for your free estimate...");
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/booking");
    }, 800);
  };

  const handleCallClick = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const href = callHref();
    pushToDataLayer("click_call_button", {
      event_category: "Engagement",
      event_label: "Click to Call",
      phone_number: href.replace("tel:", ""),
      page: "landing",
    });
    window.location.href = href;
  };

  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const stepText = {
    1: "What are you planning?",
    2: "Check your area",
    3: "Where should we send your quote?",
  }[step];

  const projectLabel = PROJECT_TYPES.find((p) => p.value === formData.projectType)?.label;
  const visibleReviews = showAllReviews ? orderedTestimonials : orderedTestimonials.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* White Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50" data-testid="navbar">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between gap-3">
          <img
            src={LOGO_URL}
            alt="Apex Bath & Remodeling Pros"
            className="h-12 md:h-20 w-auto"
            width="120"
            height="80"
          />
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col items-end leading-tight">
              <span className="text-xs text-[#475569]">Free estimates · Call now</span>
              <span className="flex items-center gap-1 text-xs text-[#475569]"><Stars className="w-3 h-3" /> {GOOGLE_RATING} on Google</span>
            </div>
            <button
              onClick={handleCallClick}
              data-testid="header-call-button"
              className="btn-cta flex items-center gap-2 text-sm md:text-base"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline" data-phone-display>{PHONE_NUMBER}</span>
              <span className="sm:hidden">Call Now</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section relative" data-testid="hero-section">
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-5 md:py-14">

          <div className="grid lg:grid-cols-2 gap-5 lg:gap-x-12 lg:gap-y-0 items-start">
            {/* Left Column (top) - Offer + headline. On phones the form follows right after this. */}
            <div className="text-white animate-fade-in-up">
              <div className="flex flex-wrap items-center gap-2 mb-3 md:mb-5">
                <div className="offer-badge" data-testid="offer-badge">{promo.badge}</div>
                {promo.deadline && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-white/90" data-testid="offer-deadline">
                    <Clock className="w-4 h-4" /> {promo.deadline}
                  </span>
                )}
              </div>

              <h1 className="text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl font-bold mb-3 lg:mb-5" data-testid="hero-headline">
                {page.h1}
              </h1>

              <div className="flex items-center gap-2 text-white/95 text-sm md:text-base mb-1 lg:mb-6" data-testid="hero-rating">
                <Stars />
                <span><strong>{GOOGLE_RATING}</strong> on Google · {GOOGLE_REVIEW_COUNT} reviews</span>
              </div>

              <p className="hidden sm:block text-lg md:text-xl text-white/90 lg:mb-8 leading-relaxed mt-3 lg:mt-0">
                {page.sub}
              </p>
            </div>

            {/* Right Column - Form (spans both rows on desktop) */}
            <div id="lead-form" ref={formCardRef} className="form-card p-5 md:p-8 animate-fade-in-up animation-delay-200 lg:row-span-2 scroll-mt-20">
              <div className="text-center mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-[#003A75] mb-1">{page.formTitle}</h2>
                <p className="text-[#475569] text-sm md:text-base" data-testid="form-step-label">
                  Step {step} of {TOTAL_STEPS} · {stepText}
                </p>
                <div className="mt-3 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden" aria-hidden="true">
                  <div className="h-full bg-[#FF6C00] transition-all duration-300" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
                </div>
              </div>

              {step === 1 && (
                <div className="space-y-3" data-testid="form-step-1">
                  {projectOptions.map((p) => (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => chooseProject(p.value)}
                      data-testid={`project-${p.value}`}
                      className={`w-full h-14 px-5 rounded-xl border-2 text-left font-semibold text-[#0F172A] flex items-center justify-between transition-colors ${
                        formData.projectType === p.value || (!formData.projectType && p.value === page.projectType)
                          ? "border-[#FF6C00] bg-[#FFF4EC]"
                          : "border-slate-200 hover:border-[#FF6C00] bg-white"
                      }`}
                    >
                      <span>{p.label}</span>
                      <span className="text-[#FF6C00] text-xl leading-none" aria-hidden="true">›</span>
                    </button>
                  ))}
                  <p className="text-center text-sm text-[#64748B] pt-1">Free estimate · No obligation · Takes 30 seconds</p>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={submitZip} className="space-y-4" noValidate data-testid="form-step-2">
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="flex items-center gap-1 text-sm text-[#003A75] font-medium hover:underline"
                    data-testid="form-back"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {projectLabel} · Change
                  </button>
                  <div>
                    <Label htmlFor="zip" className="text-[#0F172A] font-medium">What's your ZIP code?</Label>
                    <Input
                      ref={zipRef}
                      id="zip"
                      name="zip"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      placeholder="e.g. 76102"
                      value={formData.zip}
                      onChange={handleInputChange}
                      data-testid="input-zip"
                      aria-invalid={!!errors.zip}
                      className={`mt-1 h-14 text-lg tracking-wider focus:border-[#FF6C00] ${errors.zip ? "border-red-500" : "border-slate-200"}`}
                    />
                    {errors.zip && <p className="text-sm text-red-600 mt-1">{errors.zip}</p>}
                    {!errors.zip && isLocalZip(formData.zip) && (
                      <p className="text-sm text-green-700 mt-2 flex items-center gap-1" data-testid="zip-ok">
                        <CheckCircle className="w-4 h-4" /> Great news, we serve your area.
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    data-testid="zip-continue-button"
                    className="w-full h-14 text-lg font-semibold bg-[#FF6C00] hover:bg-[#E65C00] text-white rounded-full shadow-lg"
                  >
                    Continue
                  </Button>
                  <p className="text-center text-sm text-[#64748B]">
                    {promo.zipNote}
                  </p>
                </form>
              )}

              {step === 3 && (
                <form onSubmit={handleFormSubmit} className="space-y-3" noValidate data-testid="form-step-3">
                  <button
                    type="button"
                    onClick={() => goToStep(2)}
                    className="flex items-center gap-1 text-sm text-[#003A75] font-medium hover:underline"
                    data-testid="form-back"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {projectLabel} · {formData.zip} · Change
                  </button>

                  {[
                    { id: "name", label: "Full Name", type: "text", placeholder: "Your full name", autoComplete: "name", ref: nameRef },
                    { id: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 123-4567", autoComplete: "tel", inputMode: "tel" },
                    { id: "email", label: "Email", optional: true, type: "email", placeholder: "you@email.com", autoComplete: "email", inputMode: "email" },
                  ].map((f) => (
                    <div key={f.id}>
                      <Label htmlFor={f.id} className="text-[#0F172A] font-medium">
                        {f.label} {f.optional && <span className="font-normal text-[#64748B]">(optional)</span>}
                      </Label>
                      <Input
                        ref={f.ref}
                        id={f.id}
                        name={f.id}
                        type={f.type}
                        inputMode={f.inputMode}
                        autoComplete={f.autoComplete}
                        placeholder={f.placeholder}
                        value={formData[f.id]}
                        onChange={handleInputChange}
                        data-testid={`input-${f.id}`}
                        aria-invalid={!!errors[f.id]}
                        className={`mt-1 h-12 focus:border-[#FF6C00] ${errors[f.id] ? "border-red-500" : "border-slate-200"}`}
                      />
                      {errors[f.id] && <p className="text-sm text-red-600 mt-1">{errors[f.id]}</p>}
                    </div>
                  ))}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    data-testid="submit-form-button"
                    className="w-full min-h-14 h-auto py-3 text-base md:text-lg font-semibold bg-[#FF6C00] hover:bg-[#E65C00] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-normal"
                  >
                    {isSubmitting ? "Submitting..." : promo.submit}
                  </Button>
                  <p className="flex items-center justify-center gap-1 text-sm text-[#475569]">
                    <Lock className="w-3.5 h-3.5" /> Your details stay private. No spam.
                  </p>
                  <ol className="grid grid-cols-3 gap-2 text-center text-xs text-[#475569] pt-1" data-testid="next-steps">
                    <li><span className="block font-bold text-[#003A75]">1</span>We call to set a time</li>
                    <li><span className="block font-bold text-[#003A75]">2</span>Free in-home visit</li>
                    <li><span className="block font-bold text-[#003A75]">3</span>Clear price, no pressure</li>
                  </ol>
                  <p className="text-[11px] leading-snug text-[#94A3B8]" data-testid="consent-text">
                    By submitting, you agree that {BUSINESS_NAME} may call or text you at the number provided about your project, including with automated technology. Consent is not a condition of purchase. Message and data rates may apply; reply STOP to opt out.
                  </p>
                </form>
              )}

              {/* A real review right under the form, where people decide */}
              {page.proof && (
                <figure className="mt-4 pt-4 border-t border-slate-100" data-testid="form-proof">
                  <div className="flex items-center gap-2 mb-1">
                    <Stars className="w-3.5 h-3.5" />
                    <span className="text-xs text-[#64748B]">Google review</span>
                  </div>
                  <blockquote className="text-sm text-[#334155] italic">"{page.proof.text}"</blockquote>
                  <figcaption className="text-xs text-[#64748B] mt-1">— {page.proof.name}</figcaption>
                </figure>
              )}
            </div>

            {/* Left Column (bottom) - Bullets, badges, video */}
            <div className="text-white animate-fade-in-up">
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 mt-2 lg:mt-0">
                {page.bullets.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/95">
                    <CheckCircle className="w-5 h-5 text-[#FF6C00] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 mb-8">
                <div className="trust-badge">
                  <Shield className="w-4 h-4" /> Licensed & Insured
                </div>
                <div className="trust-badge">
                  <MapPin className="w-4 h-4" /> Local DFW Team
                </div>
                <div className="trust-badge">
                  <Star className="w-4 h-4" /> {GOOGLE_RATING}★ Google Rating
                </div>
              </div>

              {/* Video Section */}
              <div className="mt-8 hidden lg:block">
                <p className="text-sm text-white/70 uppercase tracking-widest mb-3">Meet the Team Behind Apex Bath Remodeling Pros</p>
                <p className="text-white/80 mb-4">Real local experts proudly serving Dallas–Fort Worth homeowners.</p>
                <div className="video-container aspect-video">
                  <style dangerouslySetInnerHTML={{__html: `
                    wistia-player[media-id='1q05d4qp3c']:not(:defined) {
                      background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/1q05d4qp3c/swatch');
                      display: block;
                      filter: blur(5px);
                      padding-top: 56.25%;
                    }
                  `}} />
                  <wistia-player media-id="1q05d4qp3c" aspect="1.7777777777777777"></wistia-player>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="section-padding bg-white" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-sm uppercase tracking-widest text-[#FF6C00] font-semibold">Trusted by DFW Homeowners</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#003A75] mt-4">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4 text-[#0F172A]" data-testid="reviews-summary">
              <Stars className="w-5 h-5" />
              <span className="font-semibold">{GOOGLE_RATING} out of 5</span>
              <span className="text-[#475569]">from {GOOGLE_REVIEW_COUNT} Google reviews</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleReviews.map((testimonial, i) => {
              const expanded = expandedReview === i;
              const long = testimonial.text.length > 220;
              return (
                <div key={testimonial.name} className="testimonial-card" data-testid={`testimonial-${i}`}>
                  <div className="mb-4"><Stars className="w-5 h-5" /></div>
                  <p className={`text-[#475569] leading-relaxed text-sm ${long && !expanded ? "line-clamp-5" : ""}`}>"{testimonial.text}"</p>
                  {long && (
                    <button
                      type="button"
                      onClick={() => setExpandedReview(expanded ? null : i)}
                      className="text-sm font-medium text-[#003A75] hover:underline mt-1"
                    >
                      {expanded ? "Show less" : "Read more"}
                    </button>
                  )}
                  <div className="flex items-center gap-3 mt-4">
                    <div className="w-10 h-10 rounded-full bg-[#003A75] flex items-center justify-center text-white font-semibold">
                      {testimonial.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-[#0F172A]">{testimonial.name}</p>
                      <p className="text-sm text-[#94A3B8]">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            {!showAllReviews && orderedTestimonials.length > 4 && (
              <Button
                variant="outline"
                onClick={() => setShowAllReviews(true)}
                data-testid="more-reviews-button"
                className="rounded-full px-6 h-12 border-[#003A75] text-[#003A75]"
              >
                See more reviews
              </Button>
            )}
            <Button onClick={scrollToForm} data-testid="reviews-cta-button" className="btn-cta text-lg px-8">
              {promo.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* Project Showcase Section */}
      <section className="section-padding bg-[#F8FAFC]" data-testid="showcase-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-widest text-[#FF6C00] font-semibold">Our Work</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#003A75] mt-4 mb-4">
              Recent Bathroom Remodeling Projects
            </h2>
            <p className="text-lg text-[#475569]">
              High-quality craftsmanship from real projects across Dallas–Fort Worth.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {projectImages.map((img, i) => (
              <div
                key={i}
                className={`project-image ${i === 0 ? "col-span-2 row-span-2" : ""}`}
                data-testid={`project-image-${i}`}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className={`w-full ${i === 0 ? "h-full min-h-[300px] md:min-h-[400px]" : "h-48 md:h-64"} object-cover`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <p className="text-center text-[#475569] mt-8">
            Every project is custom-designed to fit your home and needs.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white" data-testid="process-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-widest text-[#FF6C00] font-semibold">Simple Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#003A75] mt-4">
              How Your Bathroom Remodel Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: 1, title: "Request Your Free Estimate", description: "Answer 3 quick questions or call us. We'll reach out to set up a time that works for you, including evenings.", icon: Calendar },
              { step: 2, title: "Free In-Home Design Visit", description: "We measure your bathroom, show you options that fit your style and budget, and give you a clear price. No pressure, no obligation.", icon: Users },
              { step: 3, title: "Professional Installation", description: "Our skilled team completes your remodel quickly and cleans up every day, leaving you with the bathroom you pictured.", icon: Wrench },
            ].map((item, i) => (
              <div key={i} className="process-step" data-testid={`process-step-${i}`}>
                <span className="process-number">{item.step}</span>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-full bg-[#EFF6FF] flex items-center justify-center mb-4">
                    <item.icon className="w-7 h-7 text-[#003A75]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#003A75] mb-3">{item.title}</h3>
                  <p className="text-[#475569] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="section-padding bg-[#EFF6FF]" data-testid="offer-section">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-sm uppercase tracking-widest text-[#FF6C00] font-semibold">{promo.active ? "Winter Special" : "Free Estimates"}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#003A75] mt-4 mb-4">
            {promo.headline}{promo.active ? "*" : ""}
          </h2>
          <p className="text-lg text-[#475569] mb-6">
            {promo.detail}
          </p>
          {promo.deadline && (
            <div className="flex items-center justify-center gap-2 text-[#0F172A] mb-8">
              <Clock className="w-5 h-5 text-[#FF6C00]" />
              <span className="font-medium">Offer {promo.deadline.toLowerCase()}</span>
            </div>
          )}
          <Button
            onClick={scrollToForm}
            data-testid="check-availability-button"
            className="btn-cta text-lg px-8"
          >
            {promo.cta}
          </Button>
          {promo.terms && <p className="text-xs text-[#64748B] mt-6 max-w-2xl mx-auto" data-testid="offer-terms">{promo.terms}</p>}
        </div>
      </section>

      {/* Trust Section */}
      <section className="section-padding bg-[#003A75]" data-testid="trust-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Why Choose Apex Bath Remodeling Pros?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Star, title: `${GOOGLE_RATING}★ Rated on Google`, text: `Rated ${GOOGLE_RATING} out of 5 by DFW homeowners across ${GOOGLE_REVIEW_COUNT} Google reviews.` },
              { icon: Award, title: "50+ Years Combined Experience", text: "Our team brings decades of bathroom remodeling expertise to every project." },
              { icon: Shield, title: "Licensed & Insured", text: "Full coverage and proper licensing for your peace of mind." },
              { icon: CheckCircle, title: "Clean, Respectful Crews", text: "We treat your home with care and clean up daily." },
              { icon: Shield, title: "Warranty-Backed Work", text: "Quality guaranteed with comprehensive warranty protection." },
              { icon: Users, title: "Safety & Accessibility Focus", text: "Specialized solutions for aging-in-place and mobility needs." },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-white/10 backdrop-blur-sm" data-testid={`trust-item-${i}`}>
                <item.icon className="w-10 h-10 text-[#FF6C00] mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/80">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white" data-testid="faq-section">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-widest text-[#FF6C00] font-semibold">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#003A75] mt-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqItems.map((faq, i) => (
              <div key={i} className="faq-item pb-4" data-testid={`faq-item-${i}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left py-4"
                  data-testid={`faq-button-${i}`}
                  aria-expanded={openFaq === i}
                >
                  <span className="text-lg font-semibold text-[#0F172A] pr-4">{faq.question}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-[#FF6C00] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#94A3B8] flex-shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="pb-4 text-[#475569] leading-relaxed animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-[#EFF6FF]" data-testid="final-cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003A75] mb-4">
            Ready to Upgrade Your Bathroom?
          </h2>
          <p className="text-lg text-[#475569] mb-8">
            {promo.finalCta}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={scrollToForm}
              data-testid="final-cta-schedule-button"
              className="btn-cta text-lg px-8"
            >
              {promo.cta}
            </Button>
            <Button
              onClick={handleCallClick}
              data-testid="final-cta-call-button"
              className="btn-blue text-lg px-8 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call <span data-phone-display>{PHONE_NUMBER}</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#003A75] py-8 px-4 pb-28 md:pb-8">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-white text-xl font-bold mb-2">{BUSINESS_NAME}</h3>
          <p className="text-white/70 mb-4">Bathroom Remodeling Dallas | Fort Worth | DFW Area</p>
          <a href={PHONE_HREF} onClick={handleCallClick} className="text-[#FF6C00] font-semibold text-lg hover:underline" data-phone-display data-testid="footer-phone">{PHONE_NUMBER}</a>
          {promo.terms && <p className="text-white/50 text-xs mt-6 max-w-2xl mx-auto">{promo.terms}</p>}
          <p className="text-white/50 text-sm mt-4">© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
        </div>
      </footer>

      {/* Sticky Mobile Bar */}
      <div className="sticky-mobile-bar md:hidden" data-testid="sticky-mobile-bar">
        <div className="flex gap-3">
          <Button
            onClick={handleCallClick}
            data-testid="mobile-call-button"
            className="flex-1 h-12 bg-[#003A75] hover:bg-[#002855] text-white font-semibold rounded-full flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call Now
          </Button>
          <Button
            onClick={scrollToForm}
            data-testid="mobile-quote-button"
            className="flex-1 h-12 bg-[#FF6C00] hover:bg-[#E65C00] text-white font-semibold rounded-full"
          >
            {promo.short}
          </Button>
        </div>
      </div>
    </div>
  );
}
