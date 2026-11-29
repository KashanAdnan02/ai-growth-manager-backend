# AI Growth Manager — Login Page (React + Vite)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Folder structure

```
src/
├─ main.jsx, App.jsx
├─ styles/global.css            # tokens, reset, fluid root font-size
├─ pages/Login/                 # LoginPage.jsx + LoginPage.css (page layout)
├─ features/auth/LoginForm/     # LoginForm.jsx + LoginForm.css
├─ components/
│  ├─ ui/                       # Button, TextField, PasswordField, Checkbox, Badge, TextLink
│  ├─ brand/                    # BrandLogo, BrandPanel, PlanCard
│  └─ icons/
├─ hooks/useLoginForm.js        # form state + validation + submit
├─ services/authService.js      # API call (VITE_API_URL)
├─ utils/validators.js
└─ data/weeklyPlan.js
```

Har component ki apni `.jsx` + `.css` file usi folder mein hai.
Real API ke liye `.env` mein `VITE_API_URL=https://your-api.com` set karein.
