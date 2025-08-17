# Workcity Chat Frontend (Next.js + Tailwind + Zustand)

Frontend UI for Workcity Chat.  
Provides a clean interface for login, inbox, and real-time chat.

---

## ⚙️ Setup

### Local
```bash
git clone  https://github.com/Caryourdaysbm/workcity-chat-frontend
cd workcity-chat-frontend-v3
touch .env.local  
npm install
npm run dev
```
Runs on `http://localhost:3000`

**.env.local**
```env
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

### Deployment (for live)
1. Push repo to GitHub.  
2. Import into Vercel.  
3. Add environment variable:
you will need to have your backend live
   ```env
   NEXT_PUBLIC_API_BASE=https://<your-backend-url>
   ```

---

## 🛠️ Technologies
- Next.js (App Router)  
- Tailwind CSS  
- Zustand  
- socket.io-client  
- SWR  

---

## ⚡ Challenges & Solutions
- **Socket reconnections**: fixed with retry/backoff.  
- **Unread messages**: tracked with Zustand synced with backend.  
- **Responsive design**: built with Tailwind breakpoints.  

---

## 📝 Instructions
- `/` → login/signup  
- `/chat` → inbox & real-time chat  
- Test with backend 
- Typing indicators and timestamps should display correctly
