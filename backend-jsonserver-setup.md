# JSON Server backend setup (replaces PHP)

## 1) Install
From this project folder:

```bash
npm install
```

## 2) Run JSON Server
```bash
npm start
```

It will run at:
- http://localhost:3001/api/products

## 3) Expected data shape
The AngularJS code expects product fields:
- `id`
- `name`
- `description`
- `price`

`db.json` provides a `products` collection with those fields.

