#!/bin/bash
# AntiJerat Platform - Useful Commands Reference

# ============================================
# DEVELOPMENT COMMANDS
# ============================================

# Start development server
npm run dev
# Access at: http://localhost:3000

# Run build verification
npm run build

# Start production server
npm start

# Run linter
npm run lint

# ============================================
# PROJECT STRUCTURE
# ============================================

# View all source files
find src -type f -name "*.ts*" | sort

# View all page files
find app -type f -name "page.tsx" | sort

# Count lines of code
find src app -name "*.tsx" -o -name "*.ts" | xargs wc -l | tail -1

# ============================================
# BUILD & DEPLOYMENT
# ============================================

# Clean build
rm -rf .next && npm run build

# Check build output
ls -lh .next/standalone/

# Analyze bundle
npm run build -- --analyze

# ============================================
# TESTING & VERIFICATION
# ============================================

# Check TypeScript
npx tsc --noEmit

# Lint code
npm run lint --fix

# Check for unused dependencies
npm list --depth=0

# ============================================
# ADMIN LOGIN
# ============================================

# Demo Admin Credentials:
# Email: admin@antijerat.id
# Password: admin123
# Login at: http://localhost:3000/admin/login

# ============================================
# KEY ROUTES
# ============================================

# Public Routes:
# http://localhost:3000/                      - Landing page
# http://localhost:3000/edukasi               - Articles listing
# http://localhost:3000/edukasi/article-1     - Article detail
# http://localhost:3000/deteksi-risiko        - Risk quiz
# http://localhost:3000/deteksi-risiko/hasil  - Quiz results
# http://localhost:3000/simulasi              - Financial simulator
# http://localhost:3000/lapor                 - Report form
# http://localhost:3000/lapor/sukses          - Success page

# Admin Routes (Protected):
# http://localhost:3000/admin/login           - Admin login
# http://localhost:3000/admin                 - Dashboard
# http://localhost:3000/admin/laporan         - Reports management
# http://localhost:3000/admin/artikel         - Articles management
# http://localhost:3000/admin/kuisioner       - Quiz management

# ============================================
# FILE ORGANIZATION
# ============================================

# Main directories:
# app/              - Next.js pages (routing)
# src/components/   - React components
# src/context/      - State management
# src/data/         - Mock data
# src/lib/          - Utility functions
# src/types/        - TypeScript definitions
# public/           - Static assets

# ============================================
# ENVIRONMENT SETUP
# ============================================

# Install dependencies
npm install

# Install with legacy peer deps (if needed)
npm install --legacy-peer-deps

# Update dependencies
npm update

# Check for outdated packages
npm outdated

# ============================================
# DATABASE / STORAGE (LOCAL ONLY)
# ============================================

# Data is stored in:
# - localStorage: Admin authentication
# - sessionStorage: Quiz results, report IDs
# - Context state: Real-time reports, toasts

# Clear all local storage
# Browser DevTools > Application > Local Storage > Clear All

# ============================================
# PERFORMANCE MONITORING
# ============================================

# Check next.js build stats
npm run build -- --debug

# Analyze production bundle
npm run build -- --stats

# ============================================
# DEBUGGING
# ============================================

# Debug mode
NODE_OPTIONS='--inspect' npm run dev

# Verbose output
npm run build -- --verbose

# Check environment variables
env | grep NEXT

# ============================================
# GIT WORKFLOW
# ============================================

# Check git status
git status

# View changes
git diff

# Stage changes
git add .

# Commit
git commit -m "message"

# View logs
git log --oneline

# ============================================
# DOCKER (Optional)
# ============================================

# Build docker image
docker build -t antijerat:latest .

# Run container
docker run -p 3000:3000 antijerat:latest

# ============================================
# TROUBLESHOOTING
# ============================================

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Clear npm cache
npm cache clean --force

# Reset node_modules
rm -rf node_modules package-lock.json && npm install

# Clear Next.js cache
rm -rf .next

# Check Node version
node --version

# Check npm version
npm --version

# ============================================
# PROJECT STATISTICS
# ============================================

# Count total lines of code
find src -type f \( -name "*.ts" -o -name "*.tsx" \) -exec wc -l {} + | tail -1

# Count number of components
ls -R src/components | grep "\.tsx$" | wc -l

# Count number of pages
ls -R app | grep "page\.tsx$" | wc -l

# List all TypeScript files
find . -name "*.ts*" -not -path "./node_modules/*" -not -path "./.next/*"

# ============================================
# DOCUMENTATION
# ============================================

# View build summary
cat BUILD_SUMMARY.md

# View quick start guide
cat QUICKSTART.md

# View completion checklist
cat COMPLETION_CHECKLIST.md

# ============================================
# DEPLOYMENT CHECKLIST
# ============================================

# 1. Run build
npm run build

# 2. Check for errors
# - No TypeScript errors
# - No ESLint errors
# - Build completes successfully

# 3. Test locally
npm start

# 4. Verify all routes work

# 5. Check admin login (admin@antijerat.id / admin123)

# 6. Deploy to hosting
# - Vercel: git push (auto-deploys)
# - Traditional: npm run build && npm start

# ============================================
# USEFUL ALIASES (Add to .bashrc or .zshrc)
# ============================================

# alias dev='npm run dev'
# alias build='npm run build'
# alias start='npm start'
# alias lint='npm run lint'
# alias type-check='npx tsc --noEmit'

# ============================================
# ADDITIONAL RESOURCES
# ============================================

# Official Documentation:
# - Next.js: https://nextjs.org/docs
# - Tailwind CSS: https://tailwindcss.com/docs
# - React: https://react.dev
# - TypeScript: https://www.typescriptlang.org/docs

# ============================================
