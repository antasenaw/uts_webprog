# AntiJerat Platform - Quick Start Guide

## 🚀 Getting Started

### Installation
```bash
cd uts_webprog
npm install
```

### Development
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

### Production Build
```bash
npm run build
npm start
```

---

## 👤 Admin Access

### Login Credentials
- **Email**: `admin@antijerat.id`
- **Password**: `admin123`

### Admin Dashboard Routes
- **Dashboard**: http://localhost:3000/admin
- **Reports Management**: http://localhost:3000/admin/laporan
- **Articles Management**: http://localhost:3000/admin/artikel
- **Quiz Management**: http://localhost:3000/admin/kuisioner

---

## 📱 Public Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, and latest articles |
| `/edukasi` | Educational articles listing with search and filters |
| `/edukasi/[id]` | Full article content with related articles |
| `/deteksi-risiko` | 6-question risk assessment quiz |
| `/deteksi-risiko/hasil` | Quiz results with risk level and recommendations |
| `/simulasi` | Financial calculator for pinjol and judol |
| `/lapor` | Submit reports of illegal activities |
| `/lapor/sukses` | Success confirmation with reference number |

---

## 🎨 Design System

### Primary Colors
```
Primary: #1E3A5F (Navy Blue)
Danger:  #DC2626 (Red)
Accent:  #F59E0B (Amber)
Success: #16A34A (Green)
```

### Component Variants

#### Buttons
- `variant="primary"` - Main call-to-action
- `variant="danger"` - Destructive actions
- `variant="outline"` - Secondary actions
- `variant="ghost"` - Minimal actions

#### Sizes
- `size="sm"` - Compact buttons
- `size="md"` - Default size
- `size="lg"` - Large buttons

---

## 🔑 Key Features

### Public Features
✅ Educational articles on digital literacy  
✅ Risk detection quiz (6 questions)  
✅ Financial simulator with calculations  
✅ Anonymous reporting system  
✅ Mobile-responsive design  

### Admin Features
✅ Dashboard with live statistics  
✅ Category and status distribution charts  
✅ Reports management with filters and pagination  
✅ Articles CRUD operations  
✅ Quiz question management  
✅ Role-based access control  

---

## 📊 Mock Data

### Articles
- **Total**: 9 articles (3 per category)
- **Categories**: Pinjol Ilegal, Judi Online, Keamanan Digital
- **Content**: 400+ words each with realistic Indonesian context

### Reports
- **Total**: 15+ sample reports
- **Statuses**: Pending, Verified, Rejected, Published
- **Types**: Link, Nomor, Akun, Aplikasi

### Quiz Questions
- **Total**: 6 questions
- **Max Score**: 12 points
- **Risk Levels**: Low (0-3), Medium (4-7), High (8-12)

---

## 🛠️ Development Tips

### Adding a New Page
1. Create file in `app/[route]/page.tsx`
2. Import necessary components
3. Add 'use client' if using hooks/interactivity
4. Use existing components (Button, Card, Badge, etc.)

### Creating a New Component
1. Place in `src/components/[category]/`
2. Export as default function
3. Add TypeScript types for props
4. Use Tailwind classes for styling

### Adding Toast Notifications
```tsx
const { addToast } = useToast();
addToast('Success message', 'success');
addToast('Error message', 'error');
```

### Using Context Data
```tsx
import { useReports } from '@/context/ReportContext';
const { reports, addReport } = useReports();
```

---

## 📁 Project Structure

```
uts_webprog/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Protected admin section
│   ├── edukasi/           # Educational content
│   ├── deteksi-risiko/    # Quiz section
│   ├── lapor/             # Reporting section
│   ├── simulasi/          # Calculator
│   └── layout.tsx         # Root layout with providers
│
├── src/
│   ├── components/        # React components
│   ├── context/           # State management (Auth, Report, Toast)
│   ├── data/              # Mock data
│   ├── lib/               # Utility functions
│   └── types/             # TypeScript definitions
│
└── public/                # Static assets
```

---

## 🔐 Security Notes

- Admin login credentials are demo credentials (for development)
- Authentication persists in localStorage
- Protected routes redirect unauthorized users to login
- All operations are frontend-only (no backend required)

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Module Not Found Errors
```bash
# Clear Next.js cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

### TypeScript Errors
```bash
# Rebuild TypeScript
npm run build
```

---

## 📚 Component Usage Examples

### Using Button Component
```tsx
import Button from '@/components/common/Button';

<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>
```

### Using Modal
```tsx
import Modal from '@/components/common/Modal';

<Modal isOpen={isOpen} onClose={handleClose} title="Confirm Action">
  <p>Are you sure?</p>
</Modal>
```

### Using Toast
```tsx
import { useToast } from '@/context/ToastContext';

const { addToast } = useToast();
addToast('Operation successful!', 'success');
```

---

## 📞 Support Features

- Emergency hotline banner on articles page
- Anonymous reporting option
- Personalized risk recommendations
- Financial calculation tools

---

**Happy coding! 🎉**
