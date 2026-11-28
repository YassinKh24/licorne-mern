# Licorne (MERN)
1. `npm run setup`  (installs root + frontend dependencies)
2. Put your MongoDB Atlas URI in `.env` (MONGO_URI=mongodb+srv://user:pass@cluster0.xxxx.mongodb.net/licorne?retryWrites=true&w=majority)
3. `npm run data:import`  (seeds users + products; `npm run data:destroy` wipes them)
4. `npm run dev`  -> front http://localhost:3000, API http://localhost:5000/api/products
Login seed users: test@la.store / 123456 (admin), user@la.store / 123
