<style>
    .header.flex{
        display: flex;
        align-items: bottom;
    }

    .header h2{
        font-size: 4rem;
        color: white;
    }
</style>

<div class="flex header items-center justify-start">

<img src="searah-coffe-fe/public/images/logo/Logo.png" style="object-fit:cover;" height="100" alt="searah-logo" />

<h2>Coffee</h2>
</div>

Sebuah aplikasi website profil perusahaan menggunakan NEXT.JS dan Laravel.

## Authors

- [@yusufhikam](https://www.github.com/yusufhikam)

## Table of Contents

- [Authors](#authors)
- [Table of Contents](#table-of-contents)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
  - [**1. Clone repo**](#1-clone-repo)
  - [**2. Dependencies Installation**](#2-dependencies-installation)
  - [**3. Project Configuration**](#3-project-configuration)
- [Project Preview](#project-preview)

## [Features](#features)

- `Project Summary Features`:
  - Using [GSAP](https://gsap.com/docs/v3/) for animation.
  - Using [Redux](https://redux-toolkit.js.org/) Toolkit (RTK) for state management.
  - Using [TailwindCSS](https://tailwindcss.com) for styled CSS.
  - Using [ShadcnUI](https://ui.shadcn.com) for UI Component.
  - Responsive design with mobile device.
  - Modern web design.
- `Admin Dashboard` :
  - Category CRUD
  - Product CRUD includes images
  - Authentication

## Tech Stack

This project was build with this technologies :

[![NEXT.JS](https://img.shields.io/badge/Next.js-black?logo=nextdotjs)](https://nextjs.org)
[![Typescript](https://img.shields.io/badge/Typescript-blue?logo=typescript&logoColor=white)](https://choosealicense.com/licenses/mit/)
[![Laravel](https://img.shields.io/badge/Laravel-grey?logo=laravel)](https://choosealicense.com/licenses/mit/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-white?logo=tailwindcss)](https://tailwindcss.com)
[![Shadcn UI](https://img.shields.io/badge/Shadcn_UI-black?logo=shadcnui)](https://ui.shadcn.com)
[![GSAP](https://img.shields.io/badge/GSAP-grey?logo=gsap)](https://gsap.com)

## Installation

### **1. [Clone repo](#clone-repo)**

```bash
git clone https://github.com/yusufhikam/searah-coffe.git
```

### **2. [Dependencies Installation](#install-dependency)**

- Frontend

```bash
    cd searah-coffe-fe
    npm install
    npm run dev
```

- Backend

```bash
    cd searah-coffe-be
    composer install
```

### **3. [Project Configuration](#project-config)**

- Laravel
  - environment
  ```bash
      cp .env.example .env
  ```
  - database migration
    1. Run local server with XAMP/LARAGON
    2. Open 'db' folder => 'searah-coffe/db/searah-coffe.sql'
    3. Create new database on [`phpmyadmin`](http://localhost/phpmyadmin)
    4. Import and select the file in db folder
    5. In the vsCode Laravel project's terminal after [STEP:2](#change-folder), type this command to migrate the project database:
       ```bash
       php artisan migrate
       ```
    6. Run the Laravel project server
       ```bash
       php artisan serve
       ```

## Project Preview

- ### [Tablet with width >= 768px]()

  <video src="assets/desktop-preview.mp4" autoplay loop muted playsinline width="100%">
  Your browser is not support video tag
  </video>

- ### [mobile with width =< 767px]()

  <video src="assets/mobile-preview.mp4" autoplay loop muted playsinline width="100%">
  Your browser is not support video tag
  </video>
