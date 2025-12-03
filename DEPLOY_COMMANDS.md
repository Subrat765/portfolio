# 🚀 One-Line Deployment Commands

## Test Locally First
```bash
npm run dev
# Visit http://localhost:3000
# Press Ctrl+C to stop
```

## Build for Production
```bash
npm run build
```

## Option 1: GitHub + Vercel (RECOMMENDED)

### 1. Create GitHub Repository
Go to https://github.com/new and create a new repository named "portfolio"

### 2. Push Your Code
```bash
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### 3. Deploy on Vercel
1. Go to https://vercel.com
2. Click "New Project"
3. Select your portfolio repository
4. Click "Deploy"

✨ **Done! Your portfolio is live!**

---

## Option 2: Direct Vercel Deployment
```bash
npx vercel
# Follow prompts
# Wait for deployment
```

---

## Option 3: Manual Production Deploy
```bash
npm run build
npx vercel --prod
```

---

## Add Custom Domain (Optional)
1. In Vercel Dashboard, go to project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records (Vercel will show instructions)
5. Wait 24-48 hours for propagation

---

## After Deployment Checklist
- [ ] Visit your live URL
- [ ] Test all links work
- [ ] Check mobile view
- [ ] Verify all pages load
- [ ] Share on LinkedIn
- [ ] Add to resume
- [ ] Send to recruiters

---

## Keep It Updated
```bash
# Every time you make changes:
git add .
git commit -m "Update: description of changes"
git push origin main
# Vercel auto-deploys!
```

---

## Troubleshooting

**Q: Build failing?**
```bash
npm run build 2>&1 | tail -20
```

**Q: Want to check your git status?**
```bash
git status
```

**Q: Need to see recent commits?**
```bash
git log --oneline -10
```

**Q: Forgot to add files?**
```bash
git add .
git status
```

---

That's it! Your top-1% portfolio is live! 🎉
