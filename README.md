# Cine Vault

Catálogo y panel de administración de películas conectado a una API local con `json-server`.

## Funcionalidades

- **Catálogo (`index.html`):** visualización de películas y acceso directo al panel de administración.
- **Panel de administración (`pages/admon.html`):** `GET`, `POST`, `PUT`, `DELETE` 

## Tecnologías

- HTML5, CSS y JavaScript (`Fetch API`)
- Bootstrap 
- JSON Server (`http://localhost:3000/peliculas`)
- npx json-server db.json --port 3000
- pages solo fronted

## Estructura


Cine-Vault/
├── css/
│   └── style.css
├── img/
│   └── sala-cine.jpg
├── js/
│   ├── admon.js
│   ├── api.js
│   └── index.js
├── pages/
│   ├── admon.html
│   └── login.html
├── bitacora.md
├── db.json
├── index.html
├── package.json
└── README.md
