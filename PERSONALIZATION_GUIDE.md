# 📝 Personalization Guide - What To Update

## 🔴 CRITICAL - Update These Immediately

### 1. Hero Section (`components/Hero.tsx`)
```tsx
// Change to YOUR positioning:
"Crafting production-grade data pipelines, real-time streaming architectures, and AI-ready infrastructure. Specializing in modern data stacks with Apache Spark, Kafka, and cloud platforms."

// Make it YOUR story:
"Building [your specialty]. Expert in [your technologies]."
```

### 2. Experience (`components/Experience.tsx`)
```tsx
// Add YOUR actual companies, dates, and achievements:
- Company names (Tech Corp → YOUR company)
- Your actual job titles
- Your real achievements with metrics
- Technologies you actually used
- Duration of employment
```

### 3. Case Studies (`components/CaseStudies.tsx`)
```tsx
// These are templates - add YOUR real projects:
const studies = [
  {
    title: "YOUR PROJECT TITLE",
    metric: "YOUR KEY METRIC",
    challenge: "THE REAL PROBLEM YOU SOLVED",
    solution: "WHAT YOU DID",
    results: ["RESULT 1", "RESULT 2", ...],
  }
]
```

### 4. Stats (`components/Stats.tsx`)
```tsx
// Update to YOUR actual numbers:
- 1B+ events/day → Your scale
- 500+ servers → Your infrastructure
- $2M+ saved → Your business impact
- 99.95% uptime → Your reliability
- 10x improvement → Your optimization wins
```

### 5. Certifications (`components/Certifications.tsx`)
```tsx
const certs = [
  // Add ONLY certifications you actually have
  { name: "YOUR CERT NAME", issuer: "ISSUER", year: "YEAR" }
]
```

### 6. Open Source (`components/OpenSource.tsx`)
```tsx
const projects = [
  // Add ONLY your real GitHub projects with actual star counts
  { name: "repo-name", stars: "ACTUAL NUMBER", ... }
]
```

### 7. Publications (`components/Publications.tsx`)
```tsx
const publications = [
  // Add ONLY articles you've actually published
  { title: "YOUR ARTICLE", publication: "MEDIUM/DEV.TO", views: "ACTUAL" }
]

const speaking = [
  // Add ONLY conferences you've actually spoken at
  { event: "CONFERENCE NAME", topic: "YOUR TALK", date: "DATE" }
]
```

### 8. Testimonials (`components/Testimonials.tsx`)
```tsx
const testimonials = [
  // IMPORTANT: Get permission! Use real names and titles
  {
    text: "ACTUAL QUOTE FROM YOUR COLLEAGUE",
    author: "REAL NAME",
    role: "REAL JOB TITLE",
    company: "REAL COMPANY"
  }
]
```

---

## 🟡 IMPORTANT - Update These Soon

### 9. Contact Section (`app/page.tsx`)
```tsx
// Update email to YOUR email
<a href="mailto:subrat@example.com" ...>

// Update LinkedIn link to YOUR profile
<a href="https://linkedin.com/in/YOUR-PROFILE" ...>
```

### 10. Metadata (`app/layout.tsx`)
```tsx
export const metadata = {
  title: "Subrat | Data Engineer Portfolio",
  description: "Top-tier Data Engineering Portfolio",
};

// Change to:
export const metadata = {
  title: "YOUR NAME | Data Engineer",
  description: "YOUR SHORT DESCRIPTION (60 chars)",
};
```

### 11. Blog Content (`app/blog/`)
```tsx
// Update featured article:
- Title: YOUR ARTICLE TITLE
- Content: YOUR ACTUAL ARTICLE
- Date: PUBLICATION DATE

// Add more articles that you've written
```

### 12. Project Pages
Update each project page:
- `/app/projects/realtime/page.tsx`
- `/app/projects/mds/page.tsx`
- `/app/projects/lakehouse/page.tsx`

---

## 🟢 NICE-TO-HAVE - Polish These

### 13. LinkedIn Integration
Update header navigation:
```tsx
<a href="https://linkedin.com/in/YOUR-PROFILE">LinkedIn</a>
<a href="https://github.com/YOUR-USERNAME">GitHub</a>
<a href="https://twitter.com/YOUR-HANDLE">Twitter</a>
```

### 14. Profile Photo
Add your professional photo (optional):
```tsx
// Add avatar section
<img src="/avatar.jpg" alt="Your Name" />
```

### 15. Blog Article Enhancement
For `/app/blog/pipeline-design.mdx`:
- Expand with YOUR content
- Add code examples
- Add diagrams/images
- Link to YOUR actual projects

---

## 📋 Copy-Paste Template

Use this to quickly fill in your info:

```tsx
// EXPERIENCE TEMPLATE
{
  title: "YOUR JOB TITLE",
  company: "YOUR COMPANY NAME",
  duration: "2023 - Present",
  description: "WHAT YOU DID IN 1-2 SENTENCES",
  highlights: ["TECH 1", "TECH 2", "TECH 3"],
  icon: "EMOJI"
}

// CASE STUDY TEMPLATE
{
  title: "PROJECT NAME/TITLE",
  metric: "KEY RESULT (E.G., 80% FASTER)",
  challenge: "WHAT WAS THE PROBLEM?",
  solution: "WHAT DID YOU DO?",
  results: [
    "MEASURABLE RESULT 1",
    "MEASURABLE RESULT 2",
    "MEASURABLE RESULT 3",
  ],
  icon: "EMOJI"
}

// TESTIMONIAL TEMPLATE
{
  text: "ACTUAL QUOTE - BE SPECIFIC",
  author: "REAL NAME",
  role: "THEIR JOB TITLE",
  company: "THEIR COMPANY",
  avatar: "👨‍💼"
}
```

---

## ✅ Verification Checklist

Before publishing:

- [ ] All companies/dates are accurate
- [ ] All achievements are quantified
- [ ] Certifications are real and current
- [ ] Open-source stars are real numbers
- [ ] Publications have real links
- [ ] Speaking engagements are real
- [ ] Testimonials are from real people
- [ ] Contact email is YOUR email
- [ ] LinkedIn URL is YOUR profile
- [ ] GitHub URL is YOUR account
- [ ] No typos or grammatical errors
- [ ] All formatting is consistent
- [ ] Mobile view looks good
- [ ] Build completes without errors

---

## 🚀 Deployment Steps

1. **Update all content** (use templates above)
2. **Test locally**: `npm run dev`
3. **Build**: `npm run build`
4. **Deploy to Vercel**:
   ```bash
   npm install -g vercel
   vercel
   ```
5. **Add custom domain** (optional):
   - Go to Vercel dashboard
   - Add your domain
   - Update DNS settings

---

## 💡 Tips for Best Results

### Metrics Tips
- Always quantify: "80% improvement" not "much faster"
- Use real numbers: "$2M saved" not "significant savings"
- Add timeframe: "in Q4 2024" for context
- Use comparison: "from 30 min to 5s queries"

### Testimonial Tips
- Get permission from the person
- Make quotes specific to YOUR work
- Include their actual title and company
- Mix of different roles (manager, peer, leader)

### Project Tips
- Use real project names
- Explain the business problem first
- Show your specific contribution
- Quantify the impact

### Article Tips
- Write about topics you're expert in
- Include code examples
- Reference real experiences
- Aim for 5-10 min read time

---

## ❓ Common Questions

**Q: Can I change the design?**
A: Yes! Feel free to customize colors, fonts, and layout.

**Q: Can I add more sections?**
A: Absolutely! The structure is flexible and extensible.

**Q: Should I include a photo?**
A: Optional, but professional headshot adds personal touch.

**Q: How often should I update?**
A: Update after major projects or achievements (quarterly).

**Q: Can I keep template values for now?**
A: Better not - employers appreciate authenticity over templates.

---

## 🎯 Your Portfolio Is Ready!

Now go make it yours with YOUR incredible achievements! 🚀
