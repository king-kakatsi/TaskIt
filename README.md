# MVVM_TWP
A simple but solid Trello-like application built with **Vue 3** following an MVVM approach.
The goal is straightforward: create, view and manage **tasks, lists and comments** directly in the browser.

On top of that, everything can be backed up using the **Wordpress API** to avoid data loss.

This project is designed to be both a learning exercise and a usable mini-application.


## Screenshots

### Home
![Home view screenshot](./docs/screenshots/home.png)

### Create task
![Home task screenshot](./docs/screenshots/create.png)

### Post details
![Post details view screenshot](./docs/screenshots/details.png)

### Comments
![Comments view screenshot](./docs/screenshots/comments.png)


## Recommended IDE Setup
[VSCode](https://code.visualstudio.com/)



## Customize configuration
See [Vite Configuration Reference](https://vite.dev/config/).



## Project Setup

Hey there! Let's get you started with MVVM_TWP. Follow these simple steps and you'll be up and running in no time!

### Clone the project

git clone git@github.com:EpitechCodingAcademyPromo2025/C-DEV-121-COT-1-1-twp-leroi.kakatsi.git
cd post_it

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```


## Implemented

[x] Create new task, category and comment
[x] Display them
[x] Save to localStorage
[x] Edit and delete them
[x] save them on server api



## 🛠️ Technologies Used
- **Vue 3** (MVVM pattern)
- **Vite** (dev server and build tool)
- **TailwindCSS** (styling)
- **pinia** (state management)
- **sweet alert2** (user alerts)
- **axios** (Api communication)
- **scroll reaveal** (animations on scroll)
- **lottie vue3** (loading animation)



## 🛠️ src folder structure

```
src
├── App.vue
├── assets
│   ├── base.css
│   ├── icons/ (svg + png files)
│   └── main.css
├── components
│   ├── cards
│   │   ├── CategoryCard.vue
│   │   ├── CommentCard.vue
│   │   └── PostCard.vue
│   ├── CategoriesListview.vue
│   ├── CommentListview.vue
│   ├── FooterComponent.vue
│   ├── forms
│   │   ├── CategoryForm.vue
│   │   ├── CommentForm.vue
│   │   └── PostForm.vue
│   ├── HeaderComponent.vue
│   └── __tests__
│       ├── CategoryCard.spec.ts
│       ├── CommentCard.spec.ts
│       └── PostCard.spec.ts
├── helpers
│   ├── DateHelper.js
│   ├── listHelper.js
│   └── validationHelper.js
├── main.js
├── models
│   ├── categoryModel.js
│   ├── commentModel.js
│   └── postModel.js
├── router (vue router setup)
│   └── index.js
├── services
│   ├── apiService.js
│   ├── localStorageService.js
│   └── LocalStorageService.js
├── stores (Pinia store)
│   └── twpStore.js
├── viewmodels (MVVM logic)
│   ├── categoryViewModel.js
│   ├── commentViewmodel.js
│   └── postViewModel.js
└── views (pages)
    ├── AddCategorieView.vue
    ├── HomeView.vue
    └── PostView.vue
```



## Future Enhancements 🚀

Here's what's on our roadmap to make this project even better:

1. **Search functionality**
   Search lists, tasks or comments by title, content or date.

2. **User authentication and autorization system**
   Users can create and manage thier own data. Admins can manage everything.

3. **Voice Command Improvements**
   Allow creating tasks and lists usign speech-to-text.


Feel free to reach out for questions, suggestions, or collaboration!


## Developed by Tek

### 👤 Members:

#### Leroi Kakatsi
- **Email:** leroi.kakatsi@epitech.eu
- **WhatsApp:** +233 53 561 0908
- **Portfolio:** [kingweb.pythonanywhere.com](https://kingweb.pythonanywhere.com)

#### Mystica Houndje
- **Email:** mystica.houndje@epitech.eu
- **WhatsApp:** +229 --
- **Portfolio:** [https://--](www.--)
  
#### Lauret Chacha
- **Email:** lauret.chacha@epitech.eu
- **WhatsApp:** +229 0162166638
- **Portfolio:** [https://--](www.--)


## 📖 License
Free to use and modify.