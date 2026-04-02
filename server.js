// # პრაქტიკული ქვიზი-პროექტი: "AutoSalon API - ავტოსალონის მართვის სისტემა"
// **🎯 მიზანი:** შექმნათ Express.js REST API, რომელიც შეასრულებს სრულ CRUD (Create, Read, Update, Delete) ოპერაციებს ავტოსალონში არსებული მანქანების აღრიცხვისა და მართვისთვის.
//
// ### 📝 ინსტრუქცია და ნაბიჯები:
//
//     ### ნაბიჯი 1: პროექტის ინიციალიზაცია (15 ქულა)
//
// 1. შექმენით ახალი ფოლდერი სახელად `autosalon-api` და გახსენით ტერმინალში (ან VS Code-ში).
// 2. გაუშვით ბრძანება `npm init -y`.
// 3. დააინსტალირეთ Express: `npm install express`.
// 4. შექმენით მთავარი ფაილი `server.js` (ან `app.js`).
// 5. დააიმპორტეთ Express, გაუშვით სერვერი პორტზე `5000` და **აუცილებლად** ჩართეთ JSON მონაცემების წაკითხვის შუამავალი პროგრამა (Middleware): `app.use(express.json());`
//
// ### ნაბიჯი 2: "მონაცემთა ბაზის" სიმულაცია (10 ქულა)
//
// `server.js` ფაილში შექმენით მასივი `cars`, რომელიც შეასრულებს ჩვენი ავტოსალონის მონაცემთა ბაზის როლს:
//
//     ```jsx
// let cars = [
//   { id: 1, brand: 'Toyota', model: 'Camry', year: 2021, price: 25000, color: 'Black' },
//   { id: 2, brand: 'BMW', model: 'M5', year: 2023, price: 105000, color: 'Blue' },
//   { id: 3, brand: 'Honda', model: 'Civic', year: 2019, price: 18000, color: 'White' }
// ];
// ```
//
// ### ნაბიჯი 3: CRUD მარშრუტების (Endpoints) შექმნა (75 ქულა)
//
// თქვენი ამოცანაა შექმნათ ქვემოთ ჩამოთვლილი 5 მარშრუტი (Endpoint) `/api/cars` მისამართზე. გატესტეთ ისინი Postman-ის ან Thunder Client-ის გამოყენებით.
//
// **1. ავტოსალონის ყველა მანქანის წამოღება (READ - All)**
//
// - **მეთოდი:** `GET`
// - **მისამართი:** `/api/cars`
// - **ქმედება:** უნდა დააბრუნოს მანქანების სრული სია (მასივი) JSON ფორმატში.
// - **სტატუს კოდი:** 200 (OK).
//
// **2. კონკრეტული მანქანის მოძებნა (READ - One)**
//
// - **მეთოდი:** `GET`
// - **მისამართი:** `/api/cars/:id`
// - **ქმედება:** მოძებნოს მანქანა URL-ში გადმოცემული `id`ის მიხედვით.
// - თუ იპოვა: დააბრუნოს მანქანის ობიექტი (200 OK).
// - თუ ვერ იპოვა: დააბრუნოს სტატუსი 404 (Not Found) მესიჯით: `{ error: 'მანქანა ამ ID-ით ვერ მოიძებნა' }`.
//
// **3. ახალი მანქანის დამატება ავტოსალონში (CREATE)**
//
// - **მეთოდი:** `POST`
// - **მისამართი:** `/api/cars`
// - **ქმედება:** `req.body`დან წაიკითხოს მონაცემები (`brand`, `model`, `year`, `price`, `color`). შექმნას ახალი ობიექტი, მიანიჭოს ავტომატური უნიკალური `id` (მაგ: მასივის ბოლო ელემენტის id-ს + 1) და ჩაამატოს `cars` მასივში.
// - **ვალიდაცია:** თუ მომხმარებელმა არ გამოაგზავნა `brand` (ბრენდი) ან `model` (მოდელი), სერვერმა არ უნდა დაამატოს მანქანა და უნდა დააბრუნოს სტატუსი 400 (Bad Request) მესიჯით `{ error: 'ბრენდი და მოდელი სავალდებულოა!' }`.
// - **სტატუს კოდი:** 201 (Created) და პასუხად დააბრუნოს ახლად დამატებული მანქანის ობიექტი.
//
// **4. არსებული მანქანის მონაცემების განახლება (UPDATE)**
//
// - **მეთოდი:** `PUT` (ან `PATCH`)
// - **მისამართი:** `/api/cars/:id`
// - **ქმედება:** მოძებნოს მანქანა `id`ით. თუ იპოვა, განაახლოს მისი მონაცემები იმ მნიშვნელობებით, რაც `req.body`ში მოვიდა (მაგალითად, შეიცვალოს ფასი `price` ან ფერი `color`).
// - **გამონაკლისი:** თუ `id` არასწორია (მანქანა არ არსებობს) - 404 (Not Found).
// - **სტატუს კოდი:** 200 (OK) და პასუხად დააბრუნოს განახლებული მანქანის ობიექტი.
//
// **5. მანქანის გაყიდვა / ბაზიდან წაშლა (DELETE)**
//
// - **მეთოდი:** `DELETE`
// - **მისამართი:** `/api/cars/:id`
// - **ქმედება:** მოძებნოს მანქანა გადმოცემული `id`ით და ამოშალოს `cars` მასივიდან (გამოიყენეთ `.filter()` ან `.splice()`).
// - **გამონაკლისი:** თუ მანქანა ვერ მოიძებნა - 404 (Not Found).
// - **სტატუს კოდი:** 200 (OK) და დააბრუნოს მესიჯი: `{ message: 'მანქანა წარმატებით გაიყიდა (წაიშალა ბაზიდან)' }`.

const express = require('express');
const app = express();
const crypto = require('crypto');
const port = 5000;

app.use(express.json());

let cars = [
    {id: 1, brand: 'Toyota', model: 'Camry', year: 2021, price: 25000, color: 'Black'},
    {id: 2, brand: 'BMW', model: 'M5', year: 2023, price: 105000, color: 'Blue'},
    {id: 3, brand: 'Honda', model: 'Civic', year: 2019, price: 18000, color: 'White'}
];


app.get('/api/cars', (req, res) => {
    res.status(200).json({
        success: true,
        status: 200,
        data: cars
    })
})
app.get('/api/cars/:id', (req, res) => {
    const id = +req.params.id;
    const findCar = cars.find((car) => car.id === id);
    if (!findCar) {
        return res.status(404).json({
            success: false,
            status: 404,
            message: "მანქანა ამ ID-ით ვერ მოიძებნა"
        })
    }
    res.status(200).json({
        success: true,
        status: 200,
        data: findCar
    })
})

app.post('/api/cars', (req, res) => {
    const {brand, model, year, price, color} = req.body;

    if (!brand || !model) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: "ბრენდი და მოდელი სავალდებულოა!"
        });
    }
    const newCar = {
        id: crypto.randomUUID(),
        brand,
        model,
        year: year || null,
        price: price || null,
        color: color || null
    }
    cars.push(newCar);
    res.status(201).json({
        success: true,
        status: 201,
        data: newCar,
    })
})

app.patch('/api/cars/:id', (req, res) => {
    const id = req.params.id;
    const findCar = cars.find((car) => car.id === id);

    if (!findCar) {
        return res.status(404).json({
            success: false,
            status: 404,
            message: "მანქანა ამ ID-ით არ არსებობს"
        })
    }
    if(req.body.brand){
        findCar.brand = req.body.brand
    }
    if(req.body.model){
        findCar.model = req.body.model
    }
    if(req.body.year){
        findCar.year = req.body.year
    }
    if(req.body.price){
        findCar.price = req.body.price
    }
    if(req.body.color){
        findCar.color = req.body.color
    }
    res.status(200).json({
        success: true,
        status: 200,
        data: findCar
    })
})

app.delete('/api/cars/:id', (req, res) => {
    const id = req.params.id;
    const findCar = cars.find((car) => car.id === id);
    if (!findCar) {
        return res.status(404).json({
            success: false,
            status: 404,
            message:"მანქანა ამ ID-ით ვერ მოიძებნა"
        })
    }
    cars=cars.filter((car) => car.id !== id)
    res.status(200).json({
        success: true,
        status: 200,
        message: "მანქანა წარმატებით გაიყიდა (წაიშალა ბაზიდან)"
    })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
