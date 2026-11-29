// form.js — compiled from form.jsx. Edit form.jsx, then recompile.
"use strict";

const {
  useState,
  useMemo,
  useEffect,
  useRef
} = React;
const LOCATION_TYPES_FACILITY = ["Assisted Living Facility (ALF)", "Skilled Nursing Facility (SNF)", "Memory Care", "PACE Center", "Residential Care Home (RCFE)", "Independent Living / Retirement Community", "Continuing Care Retirement Community (CCRC)"];
const MOBILITY = ["Walks independently", "Uses cane or walker", "Wheelchair", "Bedbound"];
const COGNITIVE = ["Alert & oriented", "Mild memory issues", "Moderate dementia", "Non-verbal"];
const LANGUAGES = ["English", "Spanish", "Mandarin", "Cantonese", "Vietnamese", "Korean", "Russian", "Other"];
const TIMES = ["Morning (8–11 AM)", "Midday (11 AM–2 PM)", "Afternoon (2–5 PM)", "Flexible"];
const STATES = ["AZ", "CA", "CO", "NY", "UT"];
let zipIndex = null;
function lookupZip(z) {
  const load = zipIndex ? Promise.resolve(zipIndex) : fetch("zips.txt", {
    cache: "force-cache"
  }).then(r => {
    if (!r.ok) throw new Error("zips.txt " + r.status);
    return r.text();
  }).then(txt => {
    const m = {};
    txt.trim().split("\n").forEach(line => {
      const [st, rest] = line.split("|");
      (rest || "").split(";").forEach(seg => {
        const i = seg.lastIndexOf(":");
        const c = seg.slice(0, i);
        seg.slice(i + 1).split(",").forEach(zz => {
          if (!m[zz]) m[zz] = [c, st];
        });
      });
    });
    return zipIndex = m;
  });
  return load.then(m => m[z] || null).catch(err => {
    zipIndex = null;
    console.warn("ZIP lookup failed:", err);
    return null;
  });
}
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Any weekday"];
function Field({
  label,
  hint,
  required,
  children,
  span = 12
}) {
  return React.createElement("div", {
    className: `field span-${span}`
  }, React.createElement("label", {
    className: "field-lbl"
  }, label, required && React.createElement("span", {
    className: "req",
    "aria-hidden": true
  }, " *")), children, hint && React.createElement("div", {
    className: "field-hint"
  }, hint));
}
function ChipGroup({
  value,
  onChange,
  options,
  name
}) {
  return React.createElement("div", {
    className: "chips",
    role: "radiogroup",
    "aria-label": name
  }, options.map(opt => React.createElement("button", {
    type: "button",
    key: opt,
    role: "radio",
    "aria-checked": value === opt,
    className: "chip" + (value === opt ? " chip-on" : ""),
    onClick: () => onChange(opt)
  }, opt)));
}
function SegmentedBig({
  value,
  onChange,
  options
}) {
  return React.createElement("div", {
    className: "seg-big",
    role: "radiogroup"
  }, options.map(opt => React.createElement("button", {
    type: "button",
    key: opt.value,
    role: "radio",
    "aria-checked": value === opt.value,
    className: "seg-big-card" + (value === opt.value ? " on" : ""),
    onClick: () => onChange(opt.value)
  }, React.createElement("div", {
    className: "seg-big-icon",
    "aria-hidden": true
  }, opt.icon), React.createElement("div", {
    className: "seg-big-body"
  }, React.createElement("div", {
    className: "seg-big-title"
  }, opt.title), React.createElement("div", {
    className: "seg-big-sub"
  }, opt.sub)), React.createElement("div", {
    className: "seg-big-radio",
    "aria-hidden": true
  }, React.createElement("span", {
    className: value === opt.value ? "dot on" : "dot"
  })))));
}
function AdaptiveRequestForm({
  tone,
  layout,
  detail,
  copy,
  hideSidebar
}) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [visitType, setVisitType] = useState("");
  const [requesterRole, setRequesterRole] = useState("");
  const [requesterName, setRequesterName] = useState("");
  const [requesterEmail, setRequesterEmail] = useState("");
  const [requesterPhone, setRequesterPhone] = useState("");
  const [bestContact, setBestContact] = useState("Email");
  const [patientFirst, setPatientFirst] = useState("");
  const [patientAgeRange, setPatientAgeRange] = useState("");
  const [language, setLanguage] = useState("English");
  const [mobility, setMobility] = useState("");
  const [cognitive, setCognitive] = useState("");
  const [hasGlasses, setHasGlasses] = useState("");
  const [lastExam, setLastExam] = useState("");
  const [reason, setReason] = useState("Routine on-site eye exam");
  const [caregiverAck, setCaregiverAck] = useState(false);
  const [facilityName, setFacilityName] = useState("");
  const [facilityType, setFacilityType] = useState("");
  const [residenceType, setResidenceType] = useState("");
  const [city, setCity] = useState("");
  const [stateAbbr, setStateAbbr] = useState("");
  const [zip, setZip] = useState("");
  const [accessNotes, setAccessNotes] = useState("");
  function onZip(v) {
    const z = v.replace(/\D/g, "").slice(0, 5);
    setZip(z);
    if (z.length === 5) lookupZip(z).then(hit => {
      if (!hit) return;
      setCity(hit[0]);
      setStateAbbr(STATES.includes(hit[1]) ? hit[1] : "Other");
    });
  }
  const [preferredDay, setPreferredDay] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const isHome = visitType === "home";
  const isFacility = visitType === "facility";
  const accessText = accessNotes.replace(/^STAIRS:.*?;\s*/, "").trim();
  const filled = v => !!String(v || "").trim();
  const checks = [["visit location", filled(visitType)], ["your role", filled(requesterRole)], ["your name", filled(requesterName)], ["best contact", filled(bestContact)], ["phone", filled(requesterPhone)], ["email", /\S+@\S+\.\S+/.test(requesterEmail)], ["patient's first name", filled(patientFirst)], ["age range", filled(patientAgeRange)], ["mobility", filled(mobility)], ["cognitive status", filled(cognitive)], ...(detail === "full" ? [["primary language", filled(language)], ["glasses", filled(hasGlasses)], ["last eye exam", filled(lastExam)], ["caregiver confirmation", caregiverAck]] : []), ...(isFacility ? [["facility name", filled(facilityName)], ["facility type", filled(facilityType)], ["number of residents", filled(accessNotes)]] : [["type of home", filled(residenceType)], ["stairs", accessNotes.startsWith("STAIRS:")]]), ["city", filled(city)], ["state", filled(stateAbbr)], ["ZIP code", /^\d{5}$/.test(zip)], ["preferred day", filled(preferredDay)], ["preferred time", filled(preferredTime)], ["anything else", filled(notes)], ["contact authorization", consent]];
  const missing = visitType ? checks.filter(([, ok]) => !ok).map(([k]) => k) : [];
  const canSubmit = !!visitType && missing.length === 0;
  const stepped = layout === "stepped";
  const steps = isHome ? ["Visit type", "Patient", "Home & access", "Scheduling", "Review"] : isFacility ? ["Visit type", "Patient", "Facility", "Scheduling", "Review"] : ["Visit type", "Patient", "Location", "Scheduling", "Review"];
  function next() {
    setStep(s => Math.min(s + 1, steps.length));
  }
  function prev() {
    setStep(s => Math.max(s - 1, 1));
  }
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [mailto, setMailto] = useState("");
  const hpRef = useRef(null);
  async function handleSubmit(e) {
    setMailto("");
    e.preventDefault();
    if (!canSubmit || sending) return;
    const cfg = window.HO_CONFIG || {};
    const payload = {
      action: "appointment",
      formKey: cfg.formKey || "",
      hp: hpRef.current ? hpRef.current.value : "",
      visitType,
      requesterRole,
      requesterName,
      requesterEmail,
      requesterPhone,
      bestContact,
      patientFirst,
      patientAgeRange,
      language,
      mobility,
      cognitive,
      hasGlasses,
      lastExam,
      reason,
      caregiverAck,
      facilityName,
      facilityType,
      residenceType,
      city,
      stateAbbr,
      zip,
      accessNotes,
      preferredDay,
      preferredTime,
      notes,
      consent
    };
    const buildMailto = () => {
      const to = cfg.fallbackEmail || "info@homeoptometry.com";
      const lines = [["Visit type", visitType], ["Requester", requesterName], ["Role", requesterRole], ["Phone", requesterPhone], ["Email", requesterEmail], ["Best contact", bestContact], ["Patient first name", patientFirst], ["Age range", patientAgeRange], ["Language", language], ["Mobility", mobility], ["Cognitive", cognitive], ["Glasses", hasGlasses], ["Last exam", lastExam], ["Reason", reason], ["Facility", facilityName], ["Facility type", facilityType], ["Residence", residenceType], ["City", city], ["State", stateAbbr], ["ZIP", zip], ["Access notes", accessNotes], ["Preferred day", preferredDay], ["Preferred time", preferredTime], ["Notes", notes]].filter(([, v]) => v && String(v).trim()).map(([k, v]) => k + ": " + v);
      return "mailto:" + to + "?subject=" + encodeURIComponent("Visit request: " + city + ", " + stateAbbr) + "&body=" + encodeURIComponent(lines.join("\n"));
    };
    if (!cfg.endpoint) {
      setMailto(buildMailto());
      return;
    }
    setSending(true);
    setSendError("");
    try {
      const res = await fetch(cfg.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(payload)
      });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error || "failed");
      setSubmitted(true);
    } catch (err) {
      console.error("Form send failed:", err && err.message);
      setSendError("We couldn't send your request. Please try again, or email it to us instead.");
      setMailto(buildMailto());
    } finally {
      setSending(false);
    }
  }
  if (submitted) return React.createElement(SubmittedState, {
    onReset: () => {
      setSubmitted(false);
      setStep(1);
    },
    copy: copy
  });
  const SectionVisitType = React.createElement("section", {
    className: "fs"
  }, React.createElement("header", {
    className: "fs-hd"
  }, React.createElement("span", {
    className: "fs-num"
  }, "01"), React.createElement("div", null, React.createElement("h3", {
    className: "fs-title"
  }, "Where will the visit take place?"), React.createElement("p", {
    className: "fs-sub"
  }, "We provide the same on-site eye exam in either setting, the prep is just a little different."))), React.createElement(SegmentedBig, {
    value: visitType,
    onChange: setVisitType,
    options: [{
      value: "home",
      icon: React.createElement(HomeIcon, null),
      title: "At a private home",
      sub: "A loved one or homebound patient"
    }, {
      value: "facility",
      icon: React.createElement(BuildingIcon, null),
      title: "At a senior care facility",
      sub: "ALF, SNF, memory care, PACE, etc."
    }]
  }), visitType && React.createElement("div", {
    className: "fs-grid",
    style: {
      marginTop: 28
    }
  }, React.createElement(Field, {
    label: "Your role",
    required: true,
    span: 12
  }, React.createElement(ChipGroup, {
    name: "role",
    value: requesterRole,
    onChange: setRequesterRole,
    options: isHome ? ["Family member", "Caregiver", "Fiduciary", "Case manager / social worker", "Patient (myself)"] : ["Facility staff", "Case manager / social worker", "Fiduciary", "Family member", "Caregiver"]
  }))));
  const SectionContact = React.createElement("section", {
    className: "fs"
  }, React.createElement("header", {
    className: "fs-hd"
  }, React.createElement("span", {
    className: "fs-num"
  }, visitType ? "02" : "—"), React.createElement("div", null, React.createElement("h3", {
    className: "fs-title"
  }, "How can we reach you?"), React.createElement("p", {
    className: "fs-sub"
  }, "We typically respond within 1 week to confirm details by your preferred method."))), React.createElement("div", {
    className: "fs-grid"
  }, React.createElement(Field, {
    label: "Your full name",
    required: true,
    span: 6
  }, React.createElement("input", {
    className: "ip",
    value: requesterName,
    onChange: e => setRequesterName(e.target.value),
    placeholder: "Jane Smith"
  })), React.createElement(Field, {
    label: "Best contact",
    required: true,
    span: 6
  }, React.createElement(ChipGroup, {
    name: "best",
    value: bestContact,
    onChange: setBestContact,
    options: ["Email", "Phone", "Text", "Either"]
  })), React.createElement(Field, {
    label: "Phone",
    required: true,
    span: 6
  }, React.createElement("input", {
    className: "ip",
    type: "tel",
    value: requesterPhone,
    onChange: e => setRequesterPhone(e.target.value),
    placeholder: "(555) 555-5555"
  })), React.createElement(Field, {
    label: "Email",
    required: true,
    span: 6
  }, React.createElement("input", {
    className: "ip",
    type: "email",
    value: requesterEmail,
    onChange: e => setRequesterEmail(e.target.value),
    placeholder: "you@example.com"
  }))));
  const SectionPatient = React.createElement("section", {
    className: "fs"
  }, React.createElement("header", {
    className: "fs-hd"
  }, React.createElement("span", {
    className: "fs-num"
  }, "03"), React.createElement("div", null, React.createElement("h3", {
    className: "fs-title"
  }, "About the patient"), React.createElement("p", {
    className: "fs-sub"
  }, "Just enough so our doctor can prepare. Detailed history is collected by phone before the visit."))), React.createElement("div", {
    className: "fs-grid"
  }, React.createElement(Field, {
    label: "Patient's first name",
    required: true,
    hint: "Use a nickname if you prefer, full legal name collected at the visit.",
    span: 6
  }, React.createElement("input", {
    className: "ip",
    value: patientFirst,
    onChange: e => setPatientFirst(e.target.value),
    placeholder: "Robert"
  })), React.createElement(Field, {
    label: "Age range",
    required: true,
    span: 6
  }, React.createElement(ChipGroup, {
    name: "age",
    value: patientAgeRange,
    onChange: setPatientAgeRange,
    options: ["Under 65", "65–74", "75–84", "85+"]
  })), React.createElement(Field, {
    label: "Mobility",
    required: true,
    span: 6
  }, React.createElement(ChipGroup, {
    name: "mob",
    value: mobility,
    onChange: setMobility,
    options: MOBILITY
  })), React.createElement(Field, {
    label: "Cognitive status",
    required: true,
    span: 6
  }, React.createElement(ChipGroup, {
    name: "cog",
    value: cognitive,
    onChange: setCognitive,
    options: COGNITIVE
  })), detail === "full" && React.createElement(React.Fragment, null, React.createElement(Field, {
    label: "Primary language",
    required: true,
    span: 6
  }, React.createElement("select", {
    className: "ip",
    value: language,
    onChange: e => setLanguage(e.target.value)
  }, LANGUAGES.map(l => React.createElement("option", {
    key: l
  }, l)))), React.createElement(Field, {
    label: "Currently wears glasses?",
    required: true,
    span: 6
  }, React.createElement(ChipGroup, {
    name: "glasses",
    value: hasGlasses,
    onChange: setHasGlasses,
    options: ["Yes, wants update", "Yes, happy with current", "No", "Unsure"]
  })), React.createElement(Field, {
    label: "Approximate last eye exam",
    required: true,
    span: 12
  }, React.createElement(ChipGroup, {
    name: "last",
    value: lastExam,
    onChange: setLastExam,
    options: ["Within 1 year", "1–3 years", "3+ years", "Don't know"]
  })))));
  const SectionLocation = isHome ? React.createElement("section", {
    className: "fs"
  }, React.createElement("header", {
    className: "fs-hd"
  }, React.createElement("span", {
    className: "fs-num"
  }, "04"), React.createElement("div", null, React.createElement("h3", {
    className: "fs-title"
  }, "Home & access details"), React.createElement("p", {
    className: "fs-sub"
  }, "Helps us bring the right setup. We'll confirm the full address on our follow-up call."))), React.createElement("div", {
    className: "fs-grid"
  }, React.createElement(Field, {
    label: "Type of home",
    required: true,
    span: 6
  }, React.createElement(ChipGroup, {
    name: "res",
    value: residenceType,
    onChange: setResidenceType,
    options: ["Single-family home", "Apartment / condo", "Mobile or manufactured home", "Board & care", "Other"]
  })), React.createElement(Field, {
    label: "Stairs to reach exam area?",
    required: true,
    span: 6
  }, React.createElement(ChipGroup, {
    name: "stair",
    value: accessNotes.includes("STAIRS:") ? accessNotes.split("STAIRS:")[1].split(";")[0].trim() : "",
    onChange: v => setAccessNotes(`STAIRS: ${v}; ${accessNotes.replace(/STAIRS:.*?;\s*/, "")}`),
    options: ["None / ground floor", "Few steps to entry", "Elevator available", "Stairs only"]
  })), React.createElement(Field, {
    label: "ZIP code",
    hint: "City and state fill in automatically.",
    required: true,
    span: 4
  }, React.createElement("input", {
    className: "ip",
    inputMode: "numeric",
    autoComplete: "postal-code",
    maxLength: 5,
    value: zip,
    onChange: e => onZip(e.target.value),
    placeholder: "95814"
  })), React.createElement(Field, {
    label: "City",
    required: true,
    span: 4
  }, React.createElement("input", {
    className: "ip",
    value: city,
    onChange: e => setCity(e.target.value),
    placeholder: "Sacramento"
  })), React.createElement(Field, {
    label: "State",
    required: true,
    span: 4
  }, React.createElement("select", {
    className: "ip",
    value: stateAbbr,
    onChange: e => setStateAbbr(e.target.value)
  }, React.createElement("option", {
    value: ""
  }, "Select\u2026"), STATES.map(s => React.createElement("option", {
    key: s
  }, s)), React.createElement("option", {
    value: "Other"
  }, "Other"))))) : React.createElement("section", {
    className: "fs"
  }, React.createElement("header", {
    className: "fs-hd"
  }, React.createElement("span", {
    className: "fs-num"
  }, "04"), React.createElement("div", null, React.createElement("h3", {
    className: "fs-title"
  }, "Facility details"), React.createElement("p", {
    className: "fs-sub"
  }, "For community/facility visits we coordinate with your staff in advance."))), React.createElement("div", {
    className: "fs-grid"
  }, React.createElement(Field, {
    label: "Facility name",
    required: true,
    span: 8
  }, React.createElement("input", {
    className: "ip",
    value: facilityName,
    onChange: e => setFacilityName(e.target.value),
    placeholder: "Sunrise of Sacramento"
  })), React.createElement(Field, {
    label: "Facility type",
    required: true,
    span: 4
  }, React.createElement("select", {
    className: "ip",
    value: facilityType,
    onChange: e => setFacilityType(e.target.value)
  }, React.createElement("option", {
    value: ""
  }, "Select\u2026"), LOCATION_TYPES_FACILITY.map(s => React.createElement("option", {
    key: s
  }, s)))), React.createElement(Field, {
    label: "ZIP code",
    hint: "City and state fill in automatically.",
    required: true,
    span: 4
  }, React.createElement("input", {
    className: "ip",
    inputMode: "numeric",
    autoComplete: "postal-code",
    maxLength: 5,
    value: zip,
    onChange: e => onZip(e.target.value),
    placeholder: "95814"
  })), React.createElement(Field, {
    label: "City",
    required: true,
    span: 5
  }, React.createElement("input", {
    className: "ip",
    value: city,
    onChange: e => setCity(e.target.value),
    placeholder: "Sacramento"
  })), React.createElement(Field, {
    label: "State",
    required: true,
    span: 3
  }, React.createElement("select", {
    className: "ip",
    value: stateAbbr,
    onChange: e => setStateAbbr(e.target.value)
  }, React.createElement("option", {
    value: ""
  }, "Select\u2026"), STATES.map(s => React.createElement("option", {
    key: s
  }, s)), React.createElement("option", {
    value: "Other"
  }, "Other"))), React.createElement(Field, {
    label: "Approximate number of residents to be seen",
    required: true,
    span: 12
  }, React.createElement(ChipGroup, {
    name: "cnt",
    value: accessNotes,
    onChange: setAccessNotes,
    options: ["1 resident", "2–5", "6–15", "15+", "Not sure yet"]
  }))));
  const SectionScheduling = React.createElement("section", {
    className: "fs"
  }, React.createElement("header", {
    className: "fs-hd"
  }, React.createElement("span", {
    className: "fs-num"
  }, "05"), React.createElement("div", null, React.createElement("h3", {
    className: "fs-title"
  }, "Scheduling preferences"), React.createElement("p", {
    className: "fs-sub"
  }, "A guideline, we'll confirm an exact time when we call back."))), React.createElement("div", {
    className: "fs-grid"
  }, React.createElement(Field, {
    label: "Preferred day of the week",
    required: true,
    span: 6,
    hint: "A guideline, we work with your schedule."
  }, React.createElement(ChipGroup, {
    name: "day",
    value: preferredDay,
    onChange: setPreferredDay,
    options: DAYS
  })), React.createElement(Field, {
    label: "Preferred time of day",
    required: true,
    span: 6,
    hint: isHome ? "Many homebound patients do best after morning routines and meds." : "We can also do staggered slots across a half-day."
  }, React.createElement(ChipGroup, {
    name: "time",
    value: preferredTime,
    onChange: setPreferredTime,
    options: TIMES
  })), detail === "full" && React.createElement("div", {
    className: "field span-12"
  }, React.createElement("label", {
    className: "consent"
  }, React.createElement("input", {
    type: "checkbox",
    checked: caregiverAck,
    onChange: e => setCaregiverAck(e.target.checked)
  }), React.createElement("span", null, React.createElement("strong", null, "A caregiver or family member will be on site during the visit."), " For patient safety, our doctors do not see patients without another caregiver present. ", React.createElement("span", {
    className: "req"
  }, "*")))), React.createElement(Field, {
    label: "Anything else?",
    required: true,
    span: 12,
    hint: "Please do not include sensitive medical history here, we'll collect that over a secure phone call."
  }, React.createElement("textarea", {
    className: "ip ip-area",
    rows: 3,
    value: notes,
    onChange: e => setNotes(e.target.value),
    placeholder: isHome ? "e.g. Mom is more alert in the mornings, has hearing aids, prefers female doctor if possible." : "e.g. We have a sunroom we can use for exams, prefer Tuesdays/Thursdays."
  }))));
  const SectionConsent = React.createElement("section", {
    className: "fs fs-consent"
  }, React.createElement("div", {
    className: "hipaa-note"
  }, React.createElement("div", {
    className: "hipaa-ic",
    "aria-hidden": true
  }, React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "22",
    height: "22",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7"
  }, React.createElement("path", {
    d: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"
  }), React.createElement("path", {
    d: "M9 12l2 2 4-4"
  }))), React.createElement("div", null, React.createElement("strong", null, "Your privacy."), " This is a request for a routine on-site eye exam, not a clinical intake. Please do not share medical history, diagnoses, or insurance details here. Our team will follow up by phone (or your preferred method), typically within 1 week, to discuss the visit. See our ", React.createElement("a", {
    href: "doc/notice-of-privacy-practices.pdf",
    target: "_blank",
    rel: "noopener",
    className: "lnk"
  }, "Notice of Privacy Practices"), ".")), React.createElement("label", {
    className: "consent"
  }, React.createElement("input", {
    type: "checkbox",
    checked: consent,
    onChange: e => setConsent(e.target.checked)
  }), React.createElement("span", null, "I authorize Home Optometry to contact me using the information above to schedule a routine on-site eye exam. I understand routine eye exams are ", React.createElement("strong", null, "private pay only"), ", no third-party insurers will be accepted.")));
  const allSections = React.createElement(React.Fragment, null, SectionVisitType, visitType && SectionContact, visitType && SectionPatient, visitType && SectionLocation, visitType && SectionScheduling, visitType && SectionConsent);
  const steppedSection = (() => {
    const s = step;
    if (s === 1) return React.createElement(React.Fragment, null, SectionVisitType, visitType && SectionContact);
    if (s === 2) return SectionPatient;
    if (s === 3) return SectionLocation;
    if (s === 4) return SectionScheduling;
    if (s === 5) return React.createElement(React.Fragment, null, React.createElement(ReviewSummary, {
      isHome: isHome,
      data: {
        requesterName,
        requesterPhone,
        requesterEmail,
        bestContact,
        requesterRole,
        patientFirst,
        patientAgeRange,
        mobility,
        cognitive,
        language,
        residenceType,
        facilityName,
        facilityType,
        city,
        stateAbbr,
        zip,
        accessNotes,
        preferredDay,
        preferredTime,
        notes
      }
    }), SectionConsent);
    return null;
  })();
  return React.createElement("div", {
    className: `form-shell tone-${tone} ${hideSidebar ? "no-side" : ""}`
  }, React.createElement("div", {
    className: "form-main"
  }, React.createElement(FormHeader, {
    copy: copy,
    visitType: visitType
  }), React.createElement("form", {
    onSubmit: handleSubmit,
    noValidate: true
  }, React.createElement("input", {
    ref: hpRef,
    type: "text",
    name: "company_website",
    tabIndex: -1,
    autoComplete: "off",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: "-9999px",
      width: 1,
      height: 1,
      opacity: 0
    }
  }), stepped && React.createElement("ol", {
    className: "stepper"
  }, steps.map((label, i) => React.createElement("li", {
    key: label,
    className: "step " + (step === i + 1 ? "on" : step > i + 1 ? "done" : "")
  }, React.createElement("span", {
    className: "step-n"
  }, i + 1), React.createElement("span", {
    className: "step-l"
  }, label)))), stepped ? steppedSection : allSections, visitType && React.createElement("div", {
    className: "fs-actions"
  }, stepped && step > 1 && React.createElement("button", {
    type: "button",
    className: "btn btn-ghost",
    onClick: prev
  }, "\u2190 Back"), stepped && step < steps.length && React.createElement("button", {
    type: "button",
    className: "btn btn-primary",
    onClick: next,
    disabled: step === 1 && !visitType
  }, "Continue \u2192"), (!stepped || step === steps.length) && React.createElement("button", {
    type: "submit",
    className: "btn btn-primary btn-submit",
    disabled: !canSubmit || sending
  }, sending ? "Sending…" : "Send my request"), mailto ? React.createElement("div", {
    className: "reply-promise",
    role: "alert",
    style: {
      display: "grid",
      gap: 10,
      justifyItems: "end",
      textAlign: "right"
    }
  }, React.createElement("span", null, sendError || "Online requests are temporarily unavailable. Please email your request to " + ((window.HO_CONFIG || {}).fallbackEmail || "info@homeoptometry.com") + "."), React.createElement("a", {
    className: "btn btn-primary",
    href: mailto,
    style: {
      textDecoration: "none"
    }
  }, "Open email with my request")) : missing.length > 0 ? React.createElement("div", {
    className: "reply-promise",
    style: {
      textAlign: "right",
      maxWidth: "48ch",
      marginLeft: "auto"
    }
  }, React.createElement("strong", null, "Please answer every field to send your request."), React.createElement("br", null), "Still needed: ", missing.join(", "), ".") : React.createElement("div", {
    className: "reply-promise",
    role: sendError ? "alert" : undefined,
    style: sendError ? {
      color: "var(--accent-2)"
    } : undefined
  }, sendError || "We typically respond within 1 week.")))), !hideSidebar && React.createElement(Sidebar, {
    isHome: isHome,
    isFacility: isFacility
  }));
}
function FormHeader({
  copy,
  visitType
}) {
  const heroSets = {
    bring: {
      eyebrow: "Request a visit",
      h: "Bringing eye care to you.",
      p: "Compassionate, on-site optometry for your loved one, wherever they call home."
    },
    request: {
      eyebrow: "On-site optometry",
      h: "Request a home visit.",
      p: "Routine eye exams delivered to the patient's door. Tell us a little, we'll handle the rest."
    },
    house: {
      eyebrow: "House calls for your eyes",
      h: "We come to you.",
      p: "Concierge eye exams for homebound patients and senior communities across AZ, CA, CO, NY, and UT."
    }
  };
  const hero = heroSets[copy] || heroSets.bring;
  return React.createElement("div", {
    className: "hero"
  }, React.createElement("div", {
    className: "eyebrow"
  }, hero.eyebrow), React.createElement("h2", {
    className: "hero-h"
  }, hero.h), React.createElement("p", {
    className: "hero-p"
  }, hero.p), !visitType && React.createElement("ul", {
    className: "hero-strip"
  }, React.createElement("li", null, React.createElement("span", null, "1 week"), React.createElement("em", null, "typical response")), React.createElement("li", null, React.createElement("span", null, "5 states"), React.createElement("em", null, "AZ \xB7 CA \xB7 CO \xB7 NY \xB7 UT")), React.createElement("li", null, React.createElement("span", null, "Private-pay"), React.createElement("em", null, "routine exams only"))));
}
function Sidebar({
  isHome,
  isFacility
}) {
  const [open, setOpen] = useState(0);
  const faqs = [{
    q: "How long does a visit take?",
    a: "A routine exam is typically 45 minutes to over an hour per patient, including time to set up and review findings."
  }, {
    q: "What do you bring?",
    a: "A full portable diagnostic suite, retinoscope, handheld slit lamp, indirect ophthalmoscope, rebound tonometer, lensometer, and vision charts. We only need a small flat surface and dim light."
  }, {
    q: "Do you accept insurance?",
    a: "No. Home Optometry is private pay only, no third-party insurers will be accepted. Routine eye exams are not covered by Medicare; we provide a Notice of Exclusion from Medicare Benefits (NEMB)."
  }, {
    q: "Stairs, pets, parking?",
    a: "All workable, just tell us in the access notes. Our doctors regularly visit homes with mobility limitations, pets, and tight parking."
  }, {
    q: "Can the patient still get glasses?",
    a: "Yes. We bring a curated frame gallery on the day of the exam if glasses are needed."
  }];
  return React.createElement("aside", {
    className: "side"
  }, React.createElement("div", {
    className: "side-card side-doc"
  }, React.createElement("div", {
    className: "doc-row"
  }, React.createElement("div", {
    className: "doc-av",
    "aria-hidden": true
  }, "TZ"), React.createElement("div", null, React.createElement("div", {
    className: "doc-name"
  }, "Ting Zhang, OD, FAAO"), React.createElement("div", {
    className: "doc-role"
  }, "Optometrist & founder"))), React.createElement("p", {
    className: "doc-q"
  }, "\"Every patient, at home or in a community, deserves the same standard of care they'd get in a clinic. That's why we bring the clinic to them.\""), React.createElement("div", {
    className: "doc-cred"
  }, React.createElement("span", {
    className: "pill"
  }, "U.S. Air Force officer"), React.createElement("span", {
    className: "pill"
  }, "FAAO"), React.createElement("span", {
    className: "pill"
  }, "NECO doctorate"))), React.createElement("div", {
    className: "side-card side-faq"
  }, React.createElement("h4", null, "Common questions"), faqs.map((f, i) => React.createElement("details", {
    key: i,
    open: open === i,
    onToggle: e => e.target.open && setOpen(i)
  }, React.createElement("summary", null, f.q), React.createElement("p", null, f.a)))));
}
function SubmittedState({
  onReset,
  copy
}) {
  return React.createElement("div", {
    className: "form-shell submitted"
  }, React.createElement("div", {
    className: "form-main"
  }, React.createElement("div", {
    className: "success"
  }, React.createElement("div", {
    className: "success-ic",
    "aria-hidden": true
  }, React.createElement("svg", {
    viewBox: "0 0 64 64",
    width: "64",
    height: "64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("circle", {
    cx: "32",
    cy: "32",
    r: "28"
  }), React.createElement("path", {
    d: "M19 33l9 9 17-19"
  }))), React.createElement("h2", null, "Request received."), React.createElement("p", {
    className: "lede"
  }, "We typically respond within 1 week. If your situation is urgent, please call us directly."), React.createElement("div", {
    className: "success-strip"
  }, React.createElement("div", null, React.createElement("span", null, "What happens next"), React.createElement("em", null, "A real person from our team will reach out by your preferred method to confirm scheduling and gather a short medical history.")), React.createElement("div", null, React.createElement("span", null, "While you wait"), React.createElement("em", null, "If the patient currently wears glasses, having them on hand at the visit helps the doctor reference the current prescription."))), React.createElement("button", {
    type: "button",
    className: "btn btn-ghost",
    onClick: onReset
  }, "Submit another request"))));
}
function ReviewSummary({
  isHome,
  data
}) {
  const row = (k, v) => v ? React.createElement("div", {
    className: "rv-row"
  }, React.createElement("span", {
    className: "rv-k"
  }, k), React.createElement("span", {
    className: "rv-v"
  }, v)) : null;
  return React.createElement("section", {
    className: "fs"
  }, React.createElement("header", {
    className: "fs-hd"
  }, React.createElement("span", {
    className: "fs-num"
  }, "06"), React.createElement("div", null, React.createElement("h3", {
    className: "fs-title"
  }, "Quick review"), React.createElement("p", {
    className: "fs-sub"
  }, "Make sure this looks right, you can go back to edit anything."))), React.createElement("div", {
    className: "rv"
  }, React.createElement("div", {
    className: "rv-group"
  }, React.createElement("div", {
    className: "rv-title"
  }, "You"), row("Name", data.requesterName), row("Phone", data.requesterPhone), row("Email", data.requesterEmail), row("Role", data.requesterRole), row("Best contact", data.bestContact)), React.createElement("div", {
    className: "rv-group"
  }, React.createElement("div", {
    className: "rv-title"
  }, "Patient"), row("Name", data.patientFirst), row("Age range", data.patientAgeRange), row("Mobility", data.mobility), row("Cognitive", data.cognitive), row("Language", data.language)), React.createElement("div", {
    className: "rv-group"
  }, React.createElement("div", {
    className: "rv-title"
  }, isHome ? "Home" : "Facility"), !isHome && row("Facility", data.facilityName), !isHome && row("Type", data.facilityType), isHome && row("Type", data.residenceType), row("City", data.city), row("State", data.stateAbbr), row("ZIP", data.zip), row("Access notes", data.accessNotes)), React.createElement("div", {
    className: "rv-group"
  }, React.createElement("div", {
    className: "rv-title"
  }, "Visit"), row("Preferred day", data.preferredDay), row("Preferred time", data.preferredTime), row("Notes", data.notes))));
}
function HomeIcon() {
  return React.createElement("svg", {
    viewBox: "0 0 32 32",
    width: "34",
    height: "34",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M4 14L16 4l12 10"
  }), React.createElement("path", {
    d: "M7 12v14h18V12"
  }), React.createElement("path", {
    d: "M13 26v-7h6v7"
  }));
}
function BuildingIcon() {
  return React.createElement("svg", {
    viewBox: "0 0 32 32",
    width: "34",
    height: "34",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M5 28V8l11-3v23"
  }), React.createElement("path", {
    d: "M16 28V12l11 3v13"
  }), React.createElement("path", {
    d: "M9 12h2M9 17h2M9 22h2"
  }), React.createElement("path", {
    d: "M20 18h2M20 22h2"
  }), React.createElement("path", {
    d: "M3 28h26"
  }));
}
Object.assign(window, {
  AdaptiveRequestForm
});
