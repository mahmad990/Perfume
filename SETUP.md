# AURA Perfume Site — Setup Instructions

## ⚠️ IMPORTANT: Follow these steps exactly

### Step 1: Delete old files
If you have a previous version, DELETE the entire old folder first.

### Step 2: Extract
Extract this zip to get the `aura-perfume` folder.

### Step 3: Open terminal IN the folder
```
cd aura-perfume
```

### Step 4: Delete old cache (if any)
```
rmdir /s /q node_modules
rmdir /s /q .vite
```

### Step 5: Install and run
```
npm install
npm run dev
```

## If you get errors, run this cleanup first:
```
rmdir /s /q node_modules
del package-lock.json
npm cache clean --force
npm install
npm run dev
```
