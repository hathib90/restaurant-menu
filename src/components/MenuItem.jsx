import React from 'react'


export default function MenuItem({ name, category, price, description, isVegetarian }) {
return (
<article className="menu-card">
<div className="card-header">
<h3 className="dish-name">{name}</h3>
<span className="price">{price}</span>
</div>
<p className="category">{category}</p>
<p className="description">{description}</p>
{isVegetarian && <span className="veg-badge">Vegetarian</span>}
</article>
)
}