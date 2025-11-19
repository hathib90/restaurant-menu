import React from 'react'
import MenuItem from './components/MenuItem'
import { mainCourses, desserts } from './data/menuData'


export default function App() {
const totalItems = mainCourses.length + desserts.length


return (
<div className="app-container">
<header className="header">
<h1 className="title">Savory Spoon</h1>
<p className="tagline">Delicious Food, Made Fresh Daily</p>
</header>


<main className="main">
<section className="info">
<p><strong>Total items:</strong> {totalItems}</p>
<p><strong>Open Daily:</strong> 11 AM - 10 PM</p>
<p><strong>Contact:</strong> +1 (555) 123-4567</p>
</section>


<section className="category">
<h2>Main Courses</h2>
<div className="grid">
{mainCourses.map((item, idx) => (
<MenuItem
key={`${item.name}-${idx}`}
name={item.name}
category={item.category}
price={item.price}
description={item.description}
isVegetarian={item.isVegetarian}
/>
))}
</div>
</section>


<section className="category">
<h2>Desserts</h2>
<div className="grid">
{desserts.map((item, idx) => (
<MenuItem
key={`${item.name}-${idx}`}
name={item.name}
category={item.category}
price={item.price}
description={item.description}
isVegetarian={item.isVegetarian}
/>
))}
</div>
</section>
</main>


<footer className="footer">
<p>Savory Spoon — <a href="mailto:hello@savoryspoon.example">hello@savoryspoon.example</a></p>
<p>© {new Date().getFullYear()} Savory Spoon</p>
</footer>
</div>
)
}